import { describe, it, expect } from "vitest";
import { NotificationEngine } from "../lib/messaging/notificationEngine";
import { WhatsAppAdapter } from "../lib/messaging/whatsappAdapter";
import { normalizeE164Phone, formatWhatsAppAddress } from "../lib/messaging/phoneUtils";
import { User, LectureInstance, UserPreferences, ChangeEvent } from "../lib/db/types";

describe("Notification Engine", () => {
  const mockUser: User = {
    id: "u1",
    college_id: "c1",
    batch_id: "b1",
    name: "Aarav Patel",
    phone: "+919812345678",
    role: "student",
    channel: "whatsapp",
    language: "en",
    reminder_style: "balanced",
  };

  const mockPrefs: UserPreferences = {
    user_id: "u1",
    quiet_hours_enabled: true,
    quiet_hours_start: "22:30",
    quiet_hours_end: "07:00",
    exam_mode: false,
    holiday_mode: false,
    morning_brief_enabled: true,
    morning_brief_time: "07:45",
    min_attendance_target: 75,
    walking_hostel_min: 8,
  };

  const mockInstance: LectureInstance = {
    id: "i1",
    batch_id: "b1",
    subject_id: "s1",
    room_id: "r1",
    faculty_id: "f1",
    date: "2026-11-21",
    start_time: "10:00",
    end_time: "10:50",
    status: "scheduled",
    subject: { id: "s1", batch_id: "b1", name: "Operating Systems", code: "CS301", monogram: "OS" },
    room: { id: "r1", building_id: "b1", code: "CS-304", floor: 3, capacity: 60 },
  };

  it("evaluates quiet hours accurately including midnight wrap-around", () => {
    // 23:15 is inside quiet hours (22:30 to 07:00)
    expect(NotificationEngine.isQuietHoursActive(mockPrefs, "23:15")).toBe(true);
    // 05:30 is inside quiet hours
    expect(NotificationEngine.isQuietHoursActive(mockPrefs, "05:30")).toBe(true);
    // 14:00 is outside quiet hours
    expect(NotificationEngine.isQuietHoursActive(mockPrefs, "14:00")).toBe(false);
    // bypassQuietHours flag forces false
    expect(NotificationEngine.isQuietHoursActive(mockPrefs, "23:15", true)).toBe(false);
  });

  it("allows quiet hour bypass only if lecture is within next 3 hours", () => {
    const fakeNow = new Date("2026-11-21T08:00:00");
    // Lecture at 10:00 AM is 2 hours away (< 3h) -> should bypass
    expect(NotificationEngine.shouldBypassQuietHours("2026-11-21", "10:00", fakeNow)).toBe(true);

    // Lecture tomorrow at 10:00 AM (> 24 hours away) -> should NOT bypass
    expect(NotificationEngine.shouldBypassQuietHours("2026-11-22", "10:00", fakeNow)).toBe(false);
  });

  it("generates balanced reminder jobs for a scheduled lecture (T-30, T-10, T-0)", () => {
    const jobs = NotificationEngine.generateJobsForLecture(mockUser, mockInstance, mockPrefs);
    expect(jobs.length).toBe(3); // 30m, 10m, 0m
    expect(jobs[0].idempotency_key).toContain("lead-30");
    expect(jobs[1].idempotency_key).toContain("lead-10");
    expect(jobs[2].idempotency_key).toContain("lead-0");
  });

  it("cancels old pending jobs and regenerates urgent broadcast jobs when a lecture changes", () => {
    const existingJobs = NotificationEngine.generateJobsForLecture(mockUser, mockInstance, mockPrefs);

    const changeEvent: ChangeEvent = {
      id: "e1",
      instance_id: "i1",
      broadcaster_id: "u-cr",
      change_type: "room_changed",
      old_data: { room_code: "CS-304" },
      new_data: { room_code: "Systems Lab 2" },
      note: "Projector faulty",
      broadcast_at: new Date().toISOString(),
    };

    const { updatedJobs, newBroadcastJobs } = NotificationEngine.regenerateJobsOnChange(
      existingJobs,
      changeEvent,
      [mockUser],
      mockInstance
    );

    // Verify all previous scheduled jobs were cancelled
    expect(updatedJobs.every((j) => j.status === "cancelled")).toBe(true);

    // Verify urgent broadcast job created
    expect(newBroadcastJobs.length).toBe(1);
    expect(newBroadcastJobs[0].payload.template_name).toBe("educast_room_changed");
    expect(newBroadcastJobs[0].payload.variables["4"]).toBe("Systems Lab 2");
  });

  it("parses inbound WhatsApp reply actions accurately", () => {
    expect(WhatsAppAdapter.parseInboundReply("1").action).toBe("confirm_attended");
    expect(WhatsAppAdapter.parseInboundReply("L").action).toBe("running_late");
    expect(WhatsAppAdapter.parseInboundReply("late").action).toBe("running_late");
    expect(WhatsAppAdapter.parseInboundReply("M").action).toBe("mute_today");
    expect(WhatsAppAdapter.parseInboundReply("STOP").action).toBe("opt_out");
  });

  it("normalizes 10-digit Indian mobile numbers to +91 E.164 and WhatsApp format", () => {
    expect(normalizeE164Phone("9812345678")).toBe("+919812345678");
    expect(normalizeE164Phone("09812345678")).toBe("+919812345678");
    expect(normalizeE164Phone("919812345678")).toBe("+919812345678");
    expect(normalizeE164Phone("+91 98123-45678")).toBe("+919812345678");
    expect(normalizeE164Phone("+1 555 123 4567")).toBe("+15551234567");
    expect(formatWhatsAppAddress("9812345678")).toBe("whatsapp:+919812345678");
    expect(formatWhatsAppAddress("whatsapp:+15551234567")).toBe("whatsapp:+15551234567");
  });
});
