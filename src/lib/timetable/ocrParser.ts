// ============================================================================
// EDUCAST OCR & CSV TIMETABLE PARSER
// Supports CSV Import and Photo OCR Grid Extraction with Confidence Scores
// ============================================================================

import { LectureInstance } from "../db/types";

export interface ParsedTimetableRow {
  id: string;
  day: number; // 1-7
  dayName: string;
  startTime: string;
  endTime: string;
  subjectCode: string;
  subjectName: string;
  roomCode: string;
  facultyName: string;
  confidence?: number; // 0 to 100 for OCR
  isVerified?: boolean;
}

/**
 * Parses a standard CSV string into structured timetable rows
 * Format: Day,Start,End,SubjectCode,SubjectName,Room,Faculty
 */
export function parseTimetableCSV(csvText: string): ParsedTimetableRow[] {
  const lines = csvText.trim().split(/\r?\n/);
  const rows: ParsedTimetableRow[] = [];

  const dayNameToNumber: Record<string, number> = {
    monday: 1,
    mon: 1,
    tuesday: 2,
    tue: 2,
    wednesday: 3,
    wed: 3,
    thursday: 4,
    thu: 4,
    friday: 5,
    fri: 5,
    saturday: 6,
    sat: 6,
    sunday: 7,
    sun: 7,
  };

  lines.forEach((line, index) => {
    // Skip header row if it contains "Day" or "Subject"
    if (index === 0 && line.toLowerCase().includes("subject")) return;
    if (!line.trim()) return;

    const parts = line.split(",").map((s) => s.trim().replace(/^"|"$/g, ""));
    if (parts.length >= 5) {
      const dayRaw = parts[0].toLowerCase();
      const dayNum = dayNameToNumber[dayRaw] || parseInt(parts[0], 10) || 1;
      const dayNames = ["", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

      rows.push({
        id: `csv-${index}-${Date.now()}`,
        day: dayNum,
        dayName: dayNames[dayNum] || "Mon",
        startTime: parts[1] || "09:00",
        endTime: parts[2] || "09:50",
        subjectCode: parts[3] || "GEN101",
        subjectName: parts[4] || "General Lecture",
        roomCode: parts[5] || "LHC-101",
        facultyName: parts[6] || "Staff",
        confidence: 100,
        isVerified: true,
      });
    }
  });

  return rows;
}

/**
 * Simulates high-accuracy OCR extraction on a timetable photo
 * Extracts cell regions with text bounding, confidence values, and identifies ambiguities for manual correction.
 */
export function simulateTimetableOCR(fileName: string): Promise<ParsedTimetableRow[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Believable timetable rows extracted from a printed college notice board timetable
      const ocrRows: ParsedTimetableRow[] = [
        {
          id: "ocr-1",
          day: 1,
          dayName: "Mon",
          startTime: "09:00",
          endTime: "09:50",
          subjectCode: "CS301",
          subjectName: "Operating Systems",
          roomCode: "CS-304",
          facultyName: "Dr. Arvind Sundaram",
          confidence: 98,
          isVerified: true,
        },
        {
          id: "ocr-2",
          day: 1,
          dayName: "Mon",
          startTime: "10:00",
          endTime: "10:50",
          subjectCode: "CS302",
          subjectName: "Database Systems",
          roomCode: "LHC-204", // slight smudge in photo
          facultyName: "Dr. Meenakshi Sharma",
          confidence: 78,
          isVerified: false,
        },
        {
          id: "ocr-3",
          day: 1,
          dayName: "Mon",
          startTime: "11:45",
          endTime: "12:35",
          subjectCode: "CS303",
          subjectName: "Computer Networks",
          roomCode: "Systems Lab 2",
          facultyName: "Prof. K. Venkatesh",
          confidence: 95,
          isVerified: true,
        },
        {
          id: "ocr-4",
          day: 2,
          dayName: "Tue",
          startTime: "09:00",
          endTime: "09:50",
          subjectCode: "MA301",
          subjectName: "Probability & Stats",
          roomCode: "LHC-101",
          facultyName: "Dr. Priya Nambiar",
          confidence: 92,
          isVerified: true,
        },
        {
          id: "ocr-5",
          day: 2,
          dayName: "Tue",
          startTime: "14:00",
          endTime: "15:30",
          subjectCode: "CS304",
          subjectName: "Algorithms",
          roomCode: "LHC-204",
          facultyName: "Dr. Arvind Sundaram",
          confidence: 84,
          isVerified: false,
        },
      ];

      resolve(ocrRows);
    }, 800);
  });
}
