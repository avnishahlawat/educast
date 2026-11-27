// ============================================================================
// EDUCAST NOTIFICATION SCHEDULING & DISPATCH ENGINE
// Multi-Channel Fallback, Idempotency, Quiet Hours Bypass, Job Regeneration
// ============================================================================

import {
  NotificationJob,
  DeliveryLog,
  LectureInstance,
  User,
  UserPreferences,
  ChangeEvent,
} from "../db/types";
import { WhatsAppAdapter } from "./whatsappAdapter";
import { SMSAdapter } from "./smsAdapter";
import { WebPushAdapter } from "./pushAdapter";
import { timeStringToMinutes, calculateLeaveByTime } from "../timetable/calculator";

export interface EngineExecutionResult {
  processedCount: number;
  successCount: number;
  failedCount: number;
  fallbackCount: number;
  skippedQuietHours: number;
  logs: DeliveryLog[];
}

export class NotificationEngine {
  private whatsapp = new WhatsAppAdapter();
  private sms = new SMSAdapter();
  private push = new WebPushAdapter();

  /**
   * Generates idempotency key for job deduplication
   */
  static generateIdempotencyKey(
    userId: string,
    instanceId: string,
    type: string,
    extra: string = ""
  ): string {
    return `job:${userId}:${instanceId}:${type}${extra ? `:${extra}` : ""}`;
  }

  /**
   * Evaluates if current moment falls within user quiet hours.
   * If within quiet hours: returns true, UNLESS bypassQuietHours is set.
   */
  static isQuietHoursActive(
    prefs: UserPreferences,
    checkTimeStr?: string,
    bypassQuietHours?: boolean
  ): boolean {
    if (bypassQuietHours) return false;
    if (!prefs.quiet_hours_enabled) return false;

    const now = new Date();
    const currentMinutes = checkTimeStr
      ? timeStringToMinutes(checkTimeStr)
      : now.getHours() * 60 + now.getMinutes();

    const startMin = timeStringToMinutes(prefs.quiet_hours_start);
    const endMin = timeStringToMinutes(prefs.quiet_hours_end);

    // If start is greater than end (e.g., 22:30 to 07:00 crosses midnight)
    if (startMin > endMin) {
      return currentMinutes >= startMin || currentMinutes < endMin;
    }

    return currentMinutes >= startMin && currentMinutes < endMin;
  }

  /**
   * Determines if a change alert should bypass quiet hours.
   * Rules: Instant change alerts bypass quiet hours ONLY if the lecture is within the next 3 hours (180 min).
   */
  static shouldBypassQuietHours(
    lectureDate: string,
    lectureStartTime: string,
    now: Date = new Date()
  ): boolean {
    const lectureDateTime = new Date(`${lectureDate}T${lectureStartTime}:00`);
    const diffMs = lectureDateTime.getTime() - now.getTime();
    const diffMinutes = diffMs / (1000 * 60);

    // If lecture is upcoming within next 180 minutes (3 hours)
    return diffMinutes >= -30 && diffMinutes <= 180;
  }

  /**
   * Turns user rules & lecture instances into scheduled jobs.
   */
  static generateJobsForLecture(
    user: User,
    instance: LectureInstance,
    prefs: UserPreferences
  ): NotificationJob[] {
    const jobs: NotificationJob[] = [];
    if (instance.status === "cancelled") return jobs;

    const leadTimes: number[] =
      user.reminder_style === "early_bird"
        ? [45, 15]
        : user.reminder_style === "last_call"
        ? [15, 0]
        : [30, 10, 0]; // balanced (default)

    const walkMin = prefs.walking_hostel_min || 8;
    const leaveByTime = calculateLeaveByTime(instance.start_time, walkMin);

    leadTimes.forEach((lead) => {
      const templateName = lead === 0 ? "educast_starting_now" : "educast_reminder";
      const startMin = timeStringToMinutes(instance.start_time);
      const runMinutes = Math.max(0, startMin - lead);
      const runHour = Math.floor(runMinutes / 60)
        .toString()
        .padStart(2, "0");
      const runMin = (runMinutes % 60).toString().padStart(2, "0");
      const runAtIso = `${instance.date}T${runHour}:${runMin}:00Z`;

      jobs.push({
        id: `job-${user.id}-${instance.id}-${lead}`,
        user_id: user.id,
        instance_id: instance.id,
        channel: user.channel,
        run_at: runAtIso,
        status: "pending",
        attempts: 0,
        max_attempts: 3,
        idempotency_key: NotificationEngine.generateIdempotencyKey(
          user.id,
          instance.id,
          `lead-${lead}`
        ),
        payload: {
          recipient_phone: user.phone,
          template_name: templateName,
          language: user.language,
          variables: {
            "1": user.name.split(" ")[0],
            "2": instance.subject?.name || "Lecture",
            "3": instance.start_time,
            "4": instance.room?.code || "Room",
            "5": leaveByTime,
          },
          bypass_quiet_hours: false,
        },
      });
    });

    return jobs;
  }

  /**
   * Regenerates jobs on lecture change (cancels previous pending jobs)
   */
  static regenerateJobsOnChange(
    existingJobs: NotificationJob[],
    changeEvent: ChangeEvent,
    affectedUsers: User[],
    instance: LectureInstance,
    now: Date = new Date()
  ): { updatedJobs: NotificationJob[]; newBroadcastJobs: NotificationJob[] } {
    // 1. Cancel all pending scheduled jobs for this instance
    const updatedJobs = existingJobs.map((j) =>
      j.instance_id === instance.id && j.status === "pending"
        ? { ...j, status: "cancelled" as const }
        : j
    );

    // 2. Generate immediate broadcast jobs for all batch users
    const bypassQuiet = NotificationEngine.shouldBypassQuietHours(
      instance.date,
      instance.start_time,
      now
    );

    const templateMap: Record<string, string> = {
      cancelled: "educast_cancelled",
      room_changed: "educast_room_changed",
      moved: "educast_moved",
      online: "educast_room_changed",
      extra_class: "educast_reminder",
    };

    const templateName = templateMap[changeEvent.change_type] || "educast_room_changed";

    const newBroadcastJobs: NotificationJob[] = affectedUsers.map((user) => ({
      id: `urgent-${changeEvent.id}-${user.id}`,
      user_id: user.id,
      instance_id: instance.id,
      change_event_id: changeEvent.id,
      channel: user.channel,
      run_at: now.toISOString(),
      status: "pending",
      attempts: 0,
      max_attempts: 3,
      idempotency_key: NotificationEngine.generateIdempotencyKey(
        user.id,
        instance.id,
        "cast",
        changeEvent.id
      ),
      payload: {
        recipient_phone: user.phone,
        template_name: templateName,
        language: user.language,
        variables: {
          "1": user.name.split(" ")[0],
          "2": instance.subject?.name || "Class",
          "3": instance.start_time,
          "4": changeEvent.new_data.room_code || instance.room?.code || "TBD",
          "5": changeEvent.old_data.room_code || "Previous Room",
          "6": changeEvent.note || "Please check Educast for details.",
        },
        bypass_quiet_hours: bypassQuiet,
      },
    }));

    return { updatedJobs, newBroadcastJobs };
  }

  /**
   * Executes a job through the multi-channel fallback pipeline:
   * Primary channel (e.g. WhatsApp) -> on failure fallback to SMS -> on failure fallback to Push.
   */
  async dispatchJob(
    job: NotificationJob,
    prefs: UserPreferences,
    currentTimeStr?: string
  ): Promise<{ job: NotificationJob; log: DeliveryLog; fellBack: boolean }> {
    // Check Quiet Hours
    if (
      NotificationEngine.isQuietHoursActive(
        prefs,
        currentTimeStr,
        job.payload.bypass_quiet_hours
      )
    ) {
      return {
        job: { ...job, status: "cancelled", last_error: "Suppressed by quiet hours" },
        log: {
          id: `log-suppressed-${Date.now()}`,
          job_id: job.id,
          user_id: job.user_id,
          channel: job.channel,
          provider_message_id: "suppressed",
          status: "failed",
          error_message: "Quiet hours active",
          created_at: new Date().toISOString(),
        },
        fellBack: false,
      };
    }

    let primaryResult = await this.sendOverChannel(job.channel, job);
    let fellBack = false;

    // Fallback Chain: WhatsApp -> SMS -> Push
    if (!primaryResult.success && job.channel === "whatsapp") {
      fellBack = true;
      primaryResult = await this.sms.send({
        toPhone: job.payload.recipient_phone,
        templateName: job.payload.template_name,
        language: job.payload.language,
        variables: job.payload.variables,
      });

      if (!primaryResult.success) {
        // Fallback to push
        primaryResult = await this.push.send({
          toPhone: job.payload.recipient_phone,
          templateName: job.payload.template_name,
          language: job.payload.language,
          variables: job.payload.variables,
        });
      }
    }

    const updatedJob: NotificationJob = {
      ...job,
      attempts: job.attempts + 1,
      status: primaryResult.success ? "sent" : job.attempts + 1 >= job.max_attempts ? "failed" : "pending",
      last_error: primaryResult.error,
    };

    const log: DeliveryLog = {
      id: `log-${Date.now()}-${job.id}`,
      job_id: job.id,
      user_id: job.user_id,
      channel: primaryResult.channel,
      provider_message_id: primaryResult.messageId,
      status: primaryResult.success ? "delivered" : "failed",
      error_message: primaryResult.error,
      created_at: new Date().toISOString(),
    };

    return { job: updatedJob, log, fellBack };
  }

  private async sendOverChannel(channel: string, job: NotificationJob) {
    const payload = {
      toPhone: job.payload.recipient_phone,
      templateName: job.payload.template_name,
      language: job.payload.language,
      variables: job.payload.variables,
    };

    if (channel === "sms") return this.sms.send(payload);
    if (channel === "push") return this.push.send(payload);
    return this.whatsapp.send(payload);
  }
}
