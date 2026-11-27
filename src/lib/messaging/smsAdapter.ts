// ============================================================================
// EDUCAST SMS ADAPTER (MSG91 / Twilio Fallback + Mock Mode)
// ============================================================================

import { MessagingAdapter, SendMessagePayload, SendResult } from "./types";
import { renderTemplate } from "./templates";
import { normalizeE164Phone } from "./phoneUtils";

export class SMSAdapter implements MessagingAdapter {
  name = "SMS Gateway (MSG91 / Twilio)";

  async send(payload: SendMessagePayload): Promise<SendResult> {
    const msg91AuthKey = process.env.MSG91_AUTH_KEY;
    const twilioSid = process.env.TWILIO_ACCOUNT_SID;
    const twilioToken = process.env.TWILIO_AUTH_TOKEN;
    const twilioFromNumber = process.env.TWILIO_FROM_NUMBER;

    const cleanPhone = normalizeE164Phone(payload.toPhone);
    const renderedBody =
      payload.variables?.customText ||
      renderTemplate(payload.templateName, payload.variables, payload.language);

    // 1. MSG91 Integration (India High-Speed DLT SMS)
    if (msg91AuthKey) {
      try {
        const res = await fetch("https://control.msg91.com/api/v5/flow/", {
          method: "POST",
          headers: {
            authkey: msg91AuthKey,
            "content-type": "application/json",
          },
          body: JSON.stringify({
            template_id: process.env.MSG91_TEMPLATE_ID || "default_flow",
            short_url: "0",
            recipients: [
              {
                mobiles: cleanPhone.replace(/^\+/, ""),
                VAR1: payload.variables["1"] || "",
                VAR2: payload.variables["2"] || "",
                VAR3: payload.variables["3"] || "",
                VAR4: payload.variables["4"] || "",
                VAR5: payload.variables["5"] || "",
              },
            ],
          }),
        });

        const data = await res.json();
        return {
          success: res.ok,
          messageId: data.message || `msg91-${Date.now()}`,
          channel: "sms",
          status: res.ok ? "sent" : "failed",
          error: !res.ok ? data.message : undefined,
          rawResponse: data,
        };
      } catch (err: unknown) {
        return {
          success: false,
          messageId: `failed-sms-${Date.now()}`,
          channel: "sms",
          status: "failed",
          error: err instanceof Error ? err.message : String(err),
        };
      }
    }

    // 2. Twilio Integration (Global Fallback)
    if (twilioSid && twilioToken && twilioFromNumber) {
      try {
        const auth = Buffer.from(`${twilioSid}:${twilioToken}`).toString("base64");
        const formattedTo = cleanPhone;
        const bodyParams = new URLSearchParams({
          To: formattedTo,
          From: twilioFromNumber,
          Body: renderedBody,
        });

        const res = await fetch(
          `https://api.twilio.com/2010-04-01/Accounts/${twilioSid}/Messages.json`,
          {
            method: "POST",
            headers: {
              Authorization: `Basic ${auth}`,
              "Content-Type": "application/x-www-form-urlencoded",
            },
            body: bodyParams.toString(),
          }
        );

        const data = await res.json();
        return {
          success: res.ok,
          messageId: data.sid || `tw-${Date.now()}`,
          channel: "sms",
          status: res.ok ? "sent" : "failed",
          error: !res.ok ? data.message || "Twilio SMS API returned an error" : undefined,
          rawResponse: data,
        };
      } catch (err: unknown) {
        return {
          success: false,
          messageId: `failed-tw-${Date.now()}`,
          channel: "sms",
          status: "failed",
          error: err instanceof Error ? err.message : String(err),
        };
      }
    }

    // 3. Zero-Config Mock Sandbox Adapter
    await new Promise((r) => setTimeout(r, 20));
    return {
      success: true,
      messageId: `mock_sms_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      channel: "sms",
      status: "delivered",
      rawResponse: {
        mock: true,
        to: cleanPhone,
        text: renderedBody,
      },
    };
  }
}
