// ============================================================================
// EDUCAST WHATSAPP BUSINESS CLOUD API & TWILIO GATEWAY ADAPTER
// Supports Meta Cloud API + Twilio WhatsApp + Zero-Config Mock Sandbox
// ============================================================================

import { MessagingAdapter, SendMessagePayload, SendResult, ParsedReplyAction } from "./types";
import { renderTemplate } from "./templates";
import { formatWhatsAppAddress, normalizeE164Phone } from "./phoneUtils";

export class WhatsAppAdapter implements MessagingAdapter {
  name = "WhatsApp Cloud & Twilio Gateway";

  async send(payload: SendMessagePayload): Promise<SendResult> {
    const token = process.env.WHATSAPP_API_TOKEN;
    const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
    const twilioSid = process.env.TWILIO_ACCOUNT_SID;
    const twilioToken = process.env.TWILIO_AUTH_TOKEN;
    const twilioWaFrom =
      process.env.TWILIO_WHATSAPP_NUMBER ||
      process.env.TWILIO_WHATSAPP_FROM ||
      "whatsapp:+14155238886";

    const cleanPhone = normalizeE164Phone(payload.toPhone);
    const renderedBody =
      payload.variables?.customText ||
      renderTemplate(payload.templateName, payload.variables, payload.language);

    // 1. Meta WhatsApp Cloud API (Primary Business API)
    if (token && phoneNumberId) {
      try {
        const url = `https://graph.facebook.com/v20.0/${phoneNumberId}/messages`;

        const components = [
          {
            type: "body",
            parameters: Object.keys(payload.variables).map((key) => ({
              type: "text",
              text: payload.variables[key],
            })),
          },
        ];

        const response = await fetch(url, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            messaging_product: "whatsapp",
            to: cleanPhone.replace(/^\+/, ""),
            type: "template",
            template: {
              name: payload.templateName,
              language: {
                code: payload.language === "hi" ? "hi" : "en_US",
              },
              components,
            },
          }),
        });

        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.error?.message || "WhatsApp Cloud API returned an error");
        }

        const messageId = data.messages?.[0]?.id || `wa-${Date.now()}`;
        return {
          success: true,
          messageId,
          channel: "whatsapp",
          status: "sent",
          rawResponse: data,
        };
      } catch (err: unknown) {
        const errorMsg = err instanceof Error ? err.message : String(err);
        return {
          success: false,
          messageId: `failed-${Date.now()}`,
          channel: "whatsapp",
          status: "failed",
          error: errorMsg,
        };
      }
    }

    // 2. Twilio WhatsApp Gateway (Sandbox & Twilio WhatsApp Enabled)
    if (twilioSid && twilioToken) {
      const sendTwilioRequest = async (params: URLSearchParams) => {
        const auth = Buffer.from(`${twilioSid}:${twilioToken}`).toString("base64");
        const res = await fetch(
          `https://api.twilio.com/2010-04-01/Accounts/${twilioSid}/Messages.json`,
          {
            method: "POST",
            headers: {
              Authorization: `Basic ${auth}`,
              "Content-Type": "application/x-www-form-urlencoded",
            },
            body: params.toString(),
          }
        );
        return { ok: res.ok, data: await res.json() };
      };

      const sanitizeVar = (val: string) =>
        val.replace(/[\r\n\t]+/g, " ").replace(/\s{2,}/g, " ").trim().slice(0, 240);

      try {
        const formattedTo = formatWhatsAppAddress(cleanPhone);
        const formattedFrom = formatWhatsAppAddress(twilioWaFrom);
        const configuredContentSid = process.env.TWILIO_WHATSAPP_CONTENT_SID;

        let result: { ok: boolean; data: Record<string, any> };

        if (configuredContentSid) {
          const v1 = sanitizeVar(
            payload.variables?.templateVar1 || payload.variables?.["1"] || "Scheduled Lecture"
          );
          const v2 = sanitizeVar(
            payload.variables?.templateVar2 || payload.variables?.["2"] || renderedBody
          );
          result = await sendTwilioRequest(
            new URLSearchParams({
              To: formattedTo,
              From: formattedFrom,
              ContentSid: configuredContentSid,
              ContentVariables: JSON.stringify({ "1": v1, "2": v2 }),
            })
          );
        } else {
          // Try freeform Body first (works in active 24h sessions / paid WhatsApp senders)
          result = await sendTwilioRequest(
            new URLSearchParams({
              To: formattedTo,
              From: formattedFrom,
              Body: renderedBody,
            })
          );

          // Automatic fallback for Twilio Trial WhatsApp (`ContentSid Required` / code 21654)
          const msg = String(result.data?.message || "");
          if (!result.ok && (msg.toLowerCase().includes("contentsid") || result.data?.code === 21654)) {
            const v1 = sanitizeVar(
              payload.variables?.templateVar1 ||
                payload.variables?.["1"] ||
                payload.variables?.["2"] ||
                "Upcoming Lecture"
            );
            const v2 = sanitizeVar(
              payload.variables?.templateVar2 || payload.variables?.["3"] || renderedBody
            );
            result = await sendTwilioRequest(
              new URLSearchParams({
                To: formattedTo,
                From: formattedFrom,
                ContentSid: "HXb5b62575e6e4ff6129ad7c8efe1f983e",
                ContentVariables: JSON.stringify({ "1": v1, "2": v2 }),
              })
            );
          }
        }

        if (!result.ok) {
          throw new Error(result.data?.message || "Twilio WhatsApp API returned an error");
        }

        return {
          success: true,
          messageId: result.data.sid || `tw-wa-${Date.now()}`,
          channel: "whatsapp",
          status: "sent",
          rawResponse: result.data,
        };
      } catch (err: unknown) {
        const errorMsg = err instanceof Error ? err.message : String(err);
        return {
          success: false,
          messageId: `failed-tw-wa-${Date.now()}`,
          channel: "whatsapp",
          status: "failed",
          error: errorMsg,
        };
      }
    }

    // 3. Zero-Config Mock Sandbox Execution (Delivers realistic notifications instantly)
    await new Promise((r) => setTimeout(r, 20));

    return {
      success: true,
      messageId: `mock_wa_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      channel: "whatsapp",
      status: "delivered",
      rawResponse: {
        mock: true,
        to: cleanPhone,
        renderedText: renderedBody,
      },
    };
  }

  /**
   * Parse student reply on WhatsApp:
   * "1" -> confirm attendance
   * "L" / "late" -> running late
   * "M" -> mute today
   * "STOP" -> opt out
   */
  static parseInboundReply(text: string): ParsedReplyAction {
    const clean = text.trim().toUpperCase();

    if (clean === "1" || clean === "YES" || clean === "P") {
      return {
        action: "confirm_attended",
        rawText: text,
        responseMessage: "Attendance recorded. Have a good lecture.",
      };
    }

    if (clean === "L" || clean === "LATE") {
      return {
        action: "running_late",
        rawText: text,
        responseMessage: "Noted. Your class rep has been notified that you are on your way.",
      };
    }

    if (clean === "M" || clean === "MUTE") {
      return {
        action: "mute_today",
        rawText: text,
        responseMessage: "Muted. No more reminders will be sent today.",
      };
    }

    if (clean === "STOP" || clean === "UNSUBSCRIBE" || clean === "0") {
      return {
        action: "opt_out",
        rawText: text,
        responseMessage: "You have unsubscribed from Educast WhatsApp reminders. Reply START anytime to re-enable.",
      };
    }

    return {
      action: "unknown",
      rawText: text,
      responseMessage: "Reply '1' to confirm attendance, 'L' for late, 'M' to mute today.",
    };
  }
}
