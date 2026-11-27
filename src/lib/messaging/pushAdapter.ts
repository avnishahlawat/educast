// ============================================================================
// EDUCAST WEB PUSH ADAPTER (VAPID / Browser Push + Mock Mode)
// ============================================================================

import { MessagingAdapter, SendMessagePayload, SendResult } from "./types";
import { renderTemplate } from "./templates";

export class WebPushAdapter implements MessagingAdapter {
  name = "Web Push";

  async send(payload: SendMessagePayload): Promise<SendResult> {
    const renderedBody = renderTemplate(payload.templateName, payload.variables, payload.language);

    // Mock implementation for Web Push
    return {
      success: true,
      messageId: `mock_push_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      channel: "push",
      status: "delivered",
      rawResponse: {
        mock: true,
        title: "Educast Alert",
        body: renderedBody,
        icon: "/icons/icon-192.png",
      },
    };
  }
}
