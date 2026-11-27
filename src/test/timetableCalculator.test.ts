import { describe, it, expect } from "vitest";
import {
  timeStringToMinutes,
  minutesToTimeString,
  formatTimeDisplay,
  calculateLeaveByTime,
  calculateNextUp,
  calculateSmartGaps,
  calculateAttendanceBuffer,
} from "../lib/timetable/calculator";
import { LectureInstance } from "../lib/db/types";

describe("Timetable Calculator", () => {
  it("converts time string to minutes and back", () => {
    expect(timeStringToMinutes("09:40")).toBe(580);
    expect(minutesToTimeString(580)).toBe("09:40");
    expect(formatTimeDisplay("09:40")).toBe("9:40");
    expect(formatTimeDisplay("14:30")).toBe("2:30");
  });

  it("calculates leave-by time correctly based on walk time", () => {
    // 09:00 AM class with 8 min walk from hostel => leave by 08:52 AM
    expect(calculateLeaveByTime("09:00", 8)).toBe("08:52");
    // 14:00 class with 12 min walk => leave by 13:48
    expect(calculateLeaveByTime("14:00", 12)).toBe("13:48");
  });

  it("calculates Next Up hero correctly with remaining time and leave-by", () => {
    const mockLectures: LectureInstance[] = [
      {
        id: "l1",
        batch_id: "b1",
        subject_id: "s1",
        room_id: "r1",
        faculty_id: "f1",
        date: "2026-11-21",
        start_time: "10:00",
        end_time: "10:50",
        status: "scheduled",
        subject: { id: "s1", batch_id: "b1", name: "Thermodynamics", code: "ME201", monogram: "TD" },
        room: { id: "r1", building_id: "b1", code: "Room 304", floor: 3, capacity: 60 },
        building: { id: "b1", college_id: "c1", name: "LHC", code: "LHC", default_walk_from_hostel_min: 8 },
      },
    ];

    // Reference time: 09:37 (23 minutes before 10:00)
    const result = calculateNextUp(mockLectures, 8, "09:37");
    expect(result.hasLecture).toBe(true);
    expect(result.minutesRemaining).toBe(23);
    // 10:00 - 8 min = 09:52 (displayed as 9:52)
    expect(result.leaveByTimeStr).toBe("9:52");
    expect(result.headline).toContain("Thermodynamics. Room 304. In 23 min. Leave by 9:52.");
  });

  it("detects smart gaps between lectures", () => {
    const mockLectures: LectureInstance[] = [
      {
        id: "l1",
        batch_id: "b1",
        subject_id: "s1",
        room_id: "r1",
        faculty_id: "f1",
        date: "2026-11-21",
        start_time: "09:00",
        end_time: "09:50",
        status: "scheduled",
      },
      {
        id: "l2",
        batch_id: "b1",
        subject_id: "s2",
        room_id: "r2",
        faculty_id: "f2",
        date: "2026-11-21",
        start_time: "10:45",
        end_time: "11:35",
        status: "scheduled",
      },
    ];

    const gaps = calculateSmartGaps(mockLectures);
    expect(gaps.length).toBe(1);
    expect(gaps[0].durationMinutes).toBe(55); // 09:50 to 10:45 = 55 min
    expect(gaps[0].suggestion).toContain("55 min free.");
  });

  it("calculates attendance buffer and skippable classes correctly", () => {
    // 30 attended out of 36 held = 83.3% (> 75% target)
    const safeResult = calculateAttendanceBuffer(30, 36, 75);
    expect(safeResult.isSafe).toBe(true);
    expect(safeResult.percentage).toBe(83);
    expect(safeResult.canSkipCount).toBeGreaterThanOrEqual(4);

    // 25 attended out of 36 held = 69% (< 75% target)
    const riskResult = calculateAttendanceBuffer(25, 36, 75);
    expect(riskResult.isSafe).toBe(false);
    expect(riskResult.percentage).toBe(69);
    expect(riskResult.mustAttendCount).toBeGreaterThanOrEqual(1);
  });
});
