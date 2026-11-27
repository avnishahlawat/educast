import { describe, it, expect } from "vitest";
import { mockDb } from "../lib/db/mockDb";

describe("Calendar Grid & Syllabus Tracking Engine", () => {
  it("aligns August 2026 with Saturday as Day 1", () => {
    const days = mockDb.getCalendarDays(2026, 8);
    expect(days.length).toBe(31);

    // August 1, 2026 is Saturday
    const day1 = days[0];
    expect(day1.date).toBe("2026-08-01");
    expect(day1.dayOfWeek).toBe(6); // 6 is Saturday
    expect(day1.isWeekend).toBe(true);
    expect(day1.lecturesCount).toBe(0);

    // August 3, 2026 is Monday
    const day3 = days[2];
    expect(day3.date).toBe("2026-08-03");
    expect(day3.dayOfWeek).toBe(1); // 1 is Monday
    expect(day3.isWeekend).toBe(false);
    expect(day3.lecturesCount).toBeGreaterThan(0);
  });

  it("aligns November 2026 with Sunday as Day 1", () => {
    const days = mockDb.getCalendarDays(2026, 11);
    expect(days.length).toBe(30);

    // November 1, 2026 is Sunday
    const day1 = days[0];
    expect(day1.date).toBe("2026-11-01");
    expect(day1.dayOfWeek).toBe(0); // 0 is Sunday
    expect(day1.isWeekend).toBe(true);
    expect(day1.lecturesCount).toBe(0);

    // November 2, 2026 is Monday
    const day2 = days[1];
    expect(day2.date).toBe("2026-11-02");
    expect(day2.dayOfWeek).toBe(1);
    expect(day2.isWeekend).toBe(false);
  });

  it("assigns correct class rooms: CSE-14 to KC-401, CSE-15 to KC-402, CSE-16 to KC-403", () => {
    const cse14 = mockDb.getSubjectSemesterReport("BCS501", "CSE-14");
    expect(cse14.roomCode).toBe("KC-401");

    const cse15 = mockDb.getSubjectSemesterReport("BCS501", "CSE-15");
    expect(cse15.roomCode).toBe("KC-402");

    const cse16 = mockDb.getSubjectSemesterReport("BCS501", "CSE-16");
    expect(cse16.roomCode).toBe("KC-403");
  });

  it("orders semester subject lectures chronologically with pedagogical topics", () => {
    const report = mockDb.getSubjectSemesterReport("BCS501", "CSE-15");
    expect(report.lectures.length).toBeGreaterThan(20);

    // Verify chronological order
    for (let i = 1; i < report.lectures.length; i++) {
      const prev = report.lectures[i - 1];
      const curr = report.lectures[i];
      expect(curr.date >= prev.date).toBe(true);
      expect(curr.lectureNumber).toBe(i + 1);
    }

    // Verify first lecture has Unit 1 and topic
    const firstLec = report.lectures[0];
    expect(firstLec.lectureNumber).toBe(1);
    expect(firstLec.unitNumber).toContain("Unit 1");
    expect(firstLec.topic.length).toBeGreaterThan(10);

    // Verify conducted vs upcoming split exists
    expect(report.conductedCount).toBeGreaterThan(0);
    expect(report.totalLectures).toBe(report.conductedCount + report.upcomingCount);
  });
});
