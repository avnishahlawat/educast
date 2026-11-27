// ============================================================================
// EDUCAST TEST NOTIFICATION DISPATCH API
// POST /api/notifications/test-send
// Tests Real WhatsApp (Twilio/Meta) or SMS (Twilio/MSG91) Delivery
// ============================================================================

import { NextRequest, NextResponse } from "next/server";
import { WhatsAppAdapter } from "@/lib/messaging/whatsappAdapter";
import { SMSAdapter } from "@/lib/messaging/smsAdapter";
import { SendMessagePayload } from "@/lib/messaging/types";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { toPhone, channel, templateName, variables, customMessage, language } = body;

    if (!toPhone) {
      return NextResponse.json(
        { error: "Missing required parameter 'toPhone' (e.g. +919876543210)" },
        { status: 400 }
      );
    }

    const targetChannel = (channel || "whatsapp").toLowerCase();

    const payload: SendMessagePayload = {
      toPhone,
      templateName: templateName || "educast_reminder",
      language: language || "en",
      variables: {
        ...(variables || {
          "1": "Student",
          "2": "Database Management System",
          "3": "02:30 PM",
          "4": "KC-402",
          "5": "02:20 PM",
        }),
        ...(customMessage ? { customText: customMessage } : {}),
      },
    };

    const result =
      targetChannel === "sms"
        ? await new SMSAdapter().send(payload)
        : await new WhatsAppAdapter().send(payload);

    const isMock = Boolean((result.rawResponse as Record<string, unknown> | undefined)?.mock);

    return NextResponse.json({
      success: result.success,
      channel: result.channel,
      status: result.status,
      messageId: result.messageId,
      error: result.error,
      isMock,
      gateway: isMock
        ? "Simulated Sandbox"
        : targetChannel === "sms"
        ? "Twilio / MSG91 Live SMS"
        : "Twilio WhatsApp / Meta Cloud Live",
      rawResponse: result.rawResponse,
    });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ error: errorMsg }, { status: 500 });
  }
}
