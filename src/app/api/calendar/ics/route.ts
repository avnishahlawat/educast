// ============================================================================
// EDUCAST ICS CALENDAR FEED ENDPOINT
// GET /api/calendar/ics?batch=CSE-5B
// ============================================================================

import { NextRequest, NextResponse } from "next/server";
import { mockDb } from "@/lib/db/mockDb";
import { generateICSFeed } from "@/lib/timetable/icsGenerator";

export async function GET(req: NextRequest) {
  const lectures = mockDb.getTodayLectures();
  const weekMap = mockDb.getWeekLectures();
  const allLectures = [...lectures, ...Object.values(weekMap).flat()];

  const icsData = generateICSFeed(allLectures, "CSE-5B");

  return new NextResponse(icsData, {
    status: 200,
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": 'attachment; filename="educast-timetable.ics"',
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
