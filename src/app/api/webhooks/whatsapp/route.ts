// ============================================================================
// EDUCAST WHATSAPP WEBHOOK HANDLER
// Meta Graph API Challenge Verification & Inbound Reply Parser
// Handles "1" (confirm), "L" (late), "M" (mute), "STOP" (opt-out)
// ============================================================================

import { NextRequest, NextResponse } from "next/server";
import { WhatsAppAdapter } from "@/lib/messaging/whatsappAdapter";
import { mockDb } from "@/lib/db/mockDb";

const VERIFY_TOKEN = process.env.WHATSAPP_WEBHOOK_VERIFY_TOKEN || "educast_secure_webhook_token";

// GET: Meta Verification Challenge
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const mode = searchParams.get("hub.mode");
  const token = searchParams.get("hub.verify_token");
  const challenge = searchParams.get("hub.challenge");

  if (mode === "subscribe" && token === VERIFY_TOKEN) {
    return new Response(challenge, { status: 200 });
  }

  return new Response("Forbidden", { status: 403 });
}

// POST: Inbound message events
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Check if this is a WhatsApp status update or inbound message
    const entry = body.entry?.[0];
    const changes = entry?.changes?.[0];
    const value = changes?.value;
    const message = value?.messages?.[0];

    if (message && message.type === "text") {
      const fromPhone = message.from;
      const text = message.text?.body || "";

      // Parse reply command
      const actionResult = WhatsAppAdapter.parseInboundReply(text);

      if (actionResult.action === "confirm_attended") {
        // Find today's current lecture
        const todayLectures = mockDb.getTodayLectures();
        if (todayLectures.length > 0) {
          mockDb.markAttendance(todayLectures[0].id, "attended", "Via WhatsApp reply '1'");
        }
      } else if (actionResult.action === "running_late") {
        const todayLectures = mockDb.getTodayLectures();
        if (todayLectures.length > 0) {
          mockDb.flagRunningLate(todayLectures[0].id);
        }
      }

      return NextResponse.json({
        success: true,
        action: actionResult.action,
        replyMessage: actionResult.responseMessage,
      });
    }

    return NextResponse.json({ status: "ignored" });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ error: errorMsg }, { status: 500 });
  }
}
