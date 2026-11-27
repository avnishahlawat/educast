// ============================================================================
// EDUCAST ICALENDAR (.ICS) FEED GENERATOR
// RFC 5545 Compatible Calendar Feed for Google Calendar, Apple Calendar, Outlook
// ============================================================================

import { LectureInstance } from "../db/types";

export function generateICSFeed(lectures: LectureInstance[], batchName: string = "CSE-5B"): string {
  const now = new Date().toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";

  let ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Educast//Living Timetable//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    `X-WR-CALNAME:Educast - ${batchName}`,
    "X-WR-TIMEZONE:Asia/Kolkata",
    "REFRESH-INTERVAL;VALUE=DURATION:PT1H",
    "X-PUBLISHED-TTL:PT1H",
  ];

  lectures.forEach((lecture) => {
    // Format date + time e.g. 20261121T090000
    const dateClean = lecture.date.replace(/-/g, "");
    const startClean = lecture.start_time.replace(/:/g, "") + "00";
    const endClean = lecture.end_time.replace(/:/g, "") + "00";

    const dtStart = `${dateClean}T${startClean}`;
    const dtEnd = `${dateClean}T${endClean}`;

    const summary = lecture.status === "cancelled"
      ? `[CANCELLED] ${lecture.subject?.name || "Lecture"}`
      : `${lecture.subject?.name || "Lecture"} (${lecture.room?.code || "TBD"})`;

    const description = [
      lecture.note ? `Note: ${lecture.note}` : "",
      lecture.faculty ? `Faculty: ${lecture.faculty.name}` : "",
      lecture.building ? `Building: ${lecture.building.name}` : "",
      `Status: ${lecture.status}`,
    ].filter(Boolean).join("\\n");

    const location = `${lecture.room?.code || "Room"}, ${lecture.building?.name || "Campus"}`;

    ics.push(
      "BEGIN:VEVENT",
      `UID:${lecture.id}@educast.app`,
      `DTSTAMP:${now}`,
      `DTSTART;TZID=Asia/Kolkata:${dtStart}`,
      `DTEND;TZID=Asia/Kolkata:${dtEnd}`,
      `SUMMARY:${summary}`,
      `DESCRIPTION:${description}`,
      `LOCATION:${location}`,
      `STATUS:${lecture.status === "cancelled" ? "CANCELLED" : "CONFIRMED"}`,
      "END:VEVENT"
    );
  });

  ics.push("END:VCALENDAR");

  return ics.join("\r\n");
}
