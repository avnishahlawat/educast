// ============================================================================
// EDUCAST TIMETABLE CALCULATOR
// Leave-By Times, Next-Up Detection, Smart Gaps & Attendance Math
// ============================================================================

import { LectureInstance } from "../db/types";

export interface NextUpHeroData {
  hasLecture: boolean;
  lecture?: LectureInstance;
  minutesRemaining: number;
  leaveByTimeStr: string;
  leaveByMinutesRemaining: number;
  progressPercent: number; // 0 to 100 (depletes as time nears start)
  headline: string;
  subtext: string;
}

export interface SmartGap {
  id: string;
  startTime: string;
  endTime: string;
  durationMinutes: number;
  suggestion: string;
}

/**
 * Parses "HH:mm" time string into minutes from midnight
 */
export function timeStringToMinutes(timeStr: string): number {
  const [hours, minutes] = timeStr.split(":").map(Number);
  return hours * 60 + (minutes || 0);
}

/**
 * Converts minutes from midnight back to "HH:mm"
 */
export function minutesToTimeString(totalMinutes: number): string {
  const norm = Math.max(0, totalMinutes % (24 * 60));
  const h = Math.floor(norm / 60);
  const m = norm % 60;
  return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}`;
}

/**
 * Formats 24h "HH:mm" to 12h display without extra zeros: "2:41" or "9:40"
 */
export function formatTimeDisplay(timeStr: string): string {
  if (!timeStr) return "";
  const [hours, minutes] = timeStr.split(":").map(Number);
  const h12 = hours % 12 || 12;
  const mStr = minutes.toString().padStart(2, "0");
  return `${h12}:${mStr}`;
}

/**
 * Calculates when the student needs to leave their hostel/home
 */
export function calculateLeaveByTime(startTime: string, walkMinutes: number): string {
  const startMin = timeStringToMinutes(startTime);
  const leaveMin = startMin - walkMinutes;
  return minutesToTimeString(leaveMin);
}

/**
 * Computes the Next Up hero card data
 */
export function calculateNextUp(
  lectures: LectureInstance[],
  walkingMinutes: number = 8,
  currentTimeStr?: string
): NextUpHeroData {
  // If no reference time passed, use live local time
  const now = new Date();
  const currentMinutes = currentTimeStr
    ? timeStringToMinutes(currentTimeStr)
    : now.getHours() * 60 + now.getMinutes();

  // Filter out cancelled lectures and sort chronologically
  const activeLectures = lectures
    .filter((l) => l.status !== "cancelled")
    .sort((a, b) => timeStringToMinutes(a.start_time) - timeStringToMinutes(b.start_time));

  // Find the first lecture whose end_time hasn't passed yet
  const upcoming = activeLectures.find((l) => {
    const endMin = timeStringToMinutes(l.end_time);
    return endMin > currentMinutes;
  });

  if (!upcoming) {
    return {
      hasLecture: false,
      minutesRemaining: 0,
      leaveByTimeStr: "",
      leaveByMinutesRemaining: 0,
      progressPercent: 0,
      headline: "You're all caught up for today.",
      subtext: "No more lectures. Head back to hostel or library.",
    };
  }

  const startMin = timeStringToMinutes(upcoming.start_time);
  const walkTime = upcoming.building?.default_walk_from_hostel_min || walkingMinutes;
  const leaveMin = startMin - walkTime;

  const minutesRemaining = startMin - currentMinutes;
  const leaveByMinutesRemaining = leaveMin - currentMinutes;

  // Calculate progress bar depletion (window of 60 minutes before start)
  const windowMinutes = 60;
  let progressPercent = 0;
  if (minutesRemaining <= 0) {
    // In progress right now
    progressPercent = 100;
  } else if (minutesRemaining <= windowMinutes) {
    progressPercent = Math.round(((windowMinutes - minutesRemaining) / windowMinutes) * 100);
  }

  const subjectName = upcoming.subject?.name || "Lecture";
  const roomCode = upcoming.room?.code || "TBD";
  const leaveByStr = formatTimeDisplay(minutesToTimeString(leaveMin));

  let headline = "";
  if (minutesRemaining <= 0) {
    headline = `${subjectName}. In ${roomCode}. Happening now.`;
  } else if (leaveByMinutesRemaining <= 0) {
    headline = `${subjectName}. ${roomCode}. Leave immediately.`;
  } else {
    headline = `${subjectName}. ${roomCode}. In ${minutesRemaining} min. Leave by ${leaveByStr}.`;
  }

  let subtext = "";
  if (upcoming.status === "room_changed") {
    subtext = "Room changed. Same professor, new walls.";
  } else if (upcoming.assignment_pin) {
    subtext = `Assignment pinned: "${upcoming.assignment_pin.title}".`;
  } else if (upcoming.faculty) {
    subtext = `With ${upcoming.faculty.name}.`;
  }

  return {
    hasLecture: true,
    lecture: upcoming,
    minutesRemaining,
    leaveByTimeStr: leaveByStr,
    leaveByMinutesRemaining,
    progressPercent,
    headline,
    subtext,
  };
}

/**
 * Detects quiet gaps between today's lectures and generates contextual suggestions
 */
export function calculateSmartGaps(lectures: LectureInstance[]): SmartGap[] {
  const sorted = [...lectures]
    .filter((l) => l.status !== "cancelled")
    .sort((a, b) => timeStringToMinutes(a.start_time) - timeStringToMinutes(b.start_time));

  const gaps: SmartGap[] = [];

  for (let i = 0; i < sorted.length - 1; i++) {
    const currentEndMin = timeStringToMinutes(sorted[i].end_time);
    const nextStartMin = timeStringToMinutes(sorted[i + 1].start_time);
    const gapMinutes = nextStartMin - currentEndMin;

    if (gapMinutes >= 25) {
      const startTime = sorted[i].end_time;
      const endTime = sorted[i + 1].start_time;

      let suggestion = `${gapMinutes} min free. Canteen or catch breath?`;
      if (gapMinutes >= 60) {
        suggestion = `${gapMinutes} min free. Library reading room or lunch.`;
      } else if (gapMinutes >= 40) {
        suggestion = `${gapMinutes} min free. Chai break at Nescafe?`;
      } else {
        suggestion = `${gapMinutes} min free. Breathe.`;
      }

      gaps.push({
        id: `gap-${i}`,
        startTime,
        endTime,
        durationMinutes: gapMinutes,
        suggestion,
      });
    }
  }

  return gaps;
}

/**
 * Calculates attendance status and how many classes can still be skipped
 */
export function calculateAttendanceBuffer(
  attended: number,
  total: number,
  targetPercent: number = 75
): {
  percentage: number;
  canSkipCount: number;
  mustAttendCount: number;
  isSafe: boolean;
} {
  if (total === 0) {
    return { percentage: 100, canSkipCount: 0, mustAttendCount: 0, isSafe: true };
  }

  const percentage = Math.round((attended / total) * 100);
  const target = targetPercent / 100;

  if (percentage >= targetPercent) {
    // How many consecutive classes can be skipped:
    // attended / (total + X) >= target => X <= (attended / target) - total
    const canSkipCount = Math.max(0, Math.floor(attended / target - total));
    return {
      percentage,
      canSkipCount,
      mustAttendCount: 0,
      isSafe: true,
    };
  } else {
    // How many consecutive classes must be attended:
    // (attended + Y) / (total + Y) >= target => Y >= (target * total - attended) / (1 - target)
    const mustAttendCount = Math.ceil((target * total - attended) / (1 - target));
    return {
      percentage,
      canSkipCount: 0,
      mustAttendCount: Math.max(1, mustAttendCount),
      isSafe: false,
    };
  }
}
