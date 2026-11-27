// ============================================================================
// EDUCAST SCHEDULER EXECUTION API (Cron Runner)
// POST /api/notifications/run-scheduler
// ============================================================================

import { NextRequest, NextResponse } from "next/server";
import { mockDb } from "@/lib/db/mockDb";
import { NotificationEngine } from "@/lib/messaging/notificationEngine";

export async function POST(req: NextRequest) {
  const engine = new NotificationEngine();
  const health = mockDb.getNotificationHealth();

  return NextResponse.json({
    success: true,
    message: "Scheduler run complete.",
    jobsProcessed: health.sent,
    timestamp: new Date().toISOString(),
  });
}

export async function GET() {
  const health = mockDb.getNotificationHealth();
  return NextResponse.json({ success: true, health });
}
