// ============================================================================
// EDUCAST BROADCAST & LECTURE NOTIFICATION API
// POST /api/broadcast
// Dispatches Explicit Faculty Lecture Notifications via Twilio WhatsApp / SMS
// ============================================================================

import { NextRequest, NextResponse } from "next/server";
import { WhatsAppAdapter } from "@/lib/messaging/whatsappAdapter";
import { SMSAdapter } from "@/lib/messaging/smsAdapter";
import { SendMessagePayload, SendResult } from "@/lib/messaging/types";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      actorRole,
      facultyName,
      teacherName,
      section,
      subjectName,
      subjectCode,
      roomCode,
      oldRoomCode,
      startTime,
      endTime,
      newStartTime,
      changeType,
      newRoomId,
      note,
      unitNumber,
      unitName,
      topicPlanned,
      topicDiscussed,
      notifyPhone,
      notifyChannel,
    } = body;

    if (!changeType) {
      return NextResponse.json({ error: "Missing required changeType" }, { status: 400 });
    }

    if (actorRole !== "faculty" && actorRole !== "admin") {
      return NextResponse.json(
        { error: "Unauthorized: Only verified faculty or admin accounts can send notifications." },
        { status: 403 }
      );
    }

    if (!notifyPhone || !String(notifyPhone).trim()) {
      return NextResponse.json({
        success: true,
        dispatched: false,
        message: "Saved locally (no phone number selected for WhatsApp/SMS delivery).",
      });
    }

    let messageText = "";
    let templateName = "educast_reminder";
    const variables: Record<string, string> = {};

    const subj = subjectName || "Lecture";
    const subjDisplay = subjectCode ? `${subj} (${subjectCode})` : subj;
    const rm = roomCode || "KC-402";
    const fac = teacherName || facultyName || "Faculty";
    const batchLabel = section || "CSE-15";
    const timeRange = startTime ? (endTime ? `${startTime} – ${endTime}` : startTime) : "Today";

    if (changeType === "lecture_notification") {
      messageText = [
        `*Educast Lecture Notification* (${batchLabel})`,
        `Subject: ${subjDisplay}`,
        `Teacher: ${fac}`,
        `Time: ${timeRange}`,
        `Room: ${rm}`,
        unitNumber || unitName ? `Topic: ${unitNumber ? `${unitNumber} - ` : ""}${unitName || ""}` : "",
        note ? `Note: ${note}` : "",
      ]
        .filter(Boolean)
        .join("\n");
    } else if (changeType === "started") {
      messageText = `*Educast Class Started* (${batchLabel})\nSubject: ${subjDisplay}\nTeacher: ${fac}\nTime: ${timeRange}\nRoom: ${rm}\n${unitNumber || ""}${unitName ? ` - ${unitName}` : ""}\nTopic: ${topicPlanned || "Scheduled lecture"}`;
    } else if (changeType === "ended") {
      messageText = `*Educast Session Summary* (${batchLabel})\nSubject: ${subjDisplay}\nTeacher: ${fac}\nTime: ${timeRange}\nCovered: ${topicDiscussed || "Lecture session completed."}`;
    } else if (changeType === "room_changed") {
      templateName = "educast_room_changed";
      variables["1"] = "Student";
      variables["2"] = subj;
      variables["3"] = startTime || "Today";
      variables["4"] = newRoomId || rm;
      variables["5"] = oldRoomCode || rm;
      variables["6"] = note || `Updated by ${fac}`;
    } else if (changeType === "cancelled") {
      templateName = "educast_cancelled";
      variables["1"] = "Student";
      variables["2"] = subj;
      variables["3"] = startTime || "Today";
      variables["4"] = note || `Cancelled by ${fac}`;
      variables["5"] = "next scheduled class";
    } else if (changeType === "moved") {
      templateName = "educast_moved";
      variables["1"] = "Student";
      variables["2"] = subj;
      variables["3"] = startTime || "original slot";
      variables["4"] = newStartTime || "updated time";
      variables["5"] = rm;
      variables["6"] = note || `Rescheduled by ${fac}`;
    } else {
      messageText = `Educast Alert (${batchLabel}): ${subjDisplay} by ${fac} at ${timeRange} in ${rm}. ${note || ""}`;
    }

    if (messageText) {
      variables.customText = messageText;
    }

    // Populate clean 2-variable fallback fields for Twilio Trial ContentSid templates
    variables.templateVar1 = `${subjDisplay} (${batchLabel}) · ${fac} · Room ${rm}`;
    variables.templateVar2 = `${timeRange}${note ? ` — ${note}` : topicPlanned ? ` — ${topicPlanned}` : topicDiscussed ? ` — ${topicDiscussed}` : ""}`;

    const phones = String(notifyPhone)
      .split(",")
      .map((p) => p.trim())
      .filter(Boolean);

    const channel = (notifyChannel || "whatsapp").toLowerCase();
    const adapter = channel === "sms" ? new SMSAdapter() : new WhatsAppAdapter();

    const results: SendResult[] = [];
    for (const phone of phones) {
      const payload: SendMessagePayload = {
        toPhone: phone,
        templateName,
        language: "en",
        variables,
      };
      const r = await adapter.send(payload);
      results.push(r);
    }

    const firstResult = results[0];
    const allSucceeded = results.every((r) => r.success);
    const isMock = Boolean((firstResult?.rawResponse as Record<string, unknown> | undefined)?.mock);

    return NextResponse.json({
      success: allSucceeded,
      dispatched: true,
      isMock,
      channel: firstResult?.channel || channel,
      status: firstResult?.status || "unknown",
      messageId: results.map((r) => r.messageId).join(", "),
      error: results.find((r) => r.error)?.error,
      recipientCount: results.length,
    });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ error: errorMsg }, { status: 500 });
  }
}
