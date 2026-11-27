// ============================================================================
// EDUCAST MESSAGING ADAPTER INTERFACES
// ============================================================================

export interface SendMessagePayload {
  toPhone: string;
  templateName: string;
  language: "en" | "hi";
  variables: Record<string, string>;
  fallbackSms?: boolean;
}

export interface SendResult {
  success: boolean;
  messageId: string;
  channel: "whatsapp" | "sms" | "push";
  status: "sent" | "delivered" | "failed";
  error?: string;
  rawResponse?: unknown;
}

export interface InboundReply {
  fromPhone: string;
  text: string;
  timestamp: string;
  channel: "whatsapp" | "sms";
}

export interface ParsedReplyAction {
  action: "confirm_attended" | "running_late" | "mute_today" | "opt_out" | "unknown";
  rawText: string;
  responseMessage: string;
}

export interface MessagingAdapter {
  name: string;
  send(payload: SendMessagePayload): Promise<SendResult>;
}
