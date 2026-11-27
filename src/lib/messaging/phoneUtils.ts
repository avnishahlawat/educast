// ============================================================================
// EDUCAST PHONE NORMALIZATION UTILITIES
// Normalizes 10-digit Indian mobile numbers to E.164 (+91...) and WhatsApp IDs
// ============================================================================

/**
 * Normalizes raw phone input into E.164 format, defaulting 10-digit Indian numbers to +91.
 */
export function normalizeE164Phone(raw: string): string {
  const clean = raw
    .trim()
    .replace(/^whatsapp:/i, "")
    .replace(/[\s\-()]/g, "");

  if (!clean) return "";
  if (clean.startsWith("+")) return clean;
  if (/^\d{10}$/.test(clean)) return `+91${clean}`;
  if (/^0\d{10}$/.test(clean)) return `+91${clean.slice(1)}`;
  if (/^91\d{10}$/.test(clean)) return `+${clean}`;
  return `+${clean}`;
}

/**
 * Formats a phone number with Twilio's `whatsapp:` prefix using E.164 normalization.
 */
export function formatWhatsAppAddress(raw: string): string {
  const e164 = normalizeE164Phone(raw);
  return e164 ? `whatsapp:${e164}` : "";
}
