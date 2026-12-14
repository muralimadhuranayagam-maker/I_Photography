/** The studio's WhatsApp enquiry number (country code + number). */
export const DEFAULT_WHATSAPP = "917806996699";

export function buildWhatsAppUrl(
  rawNumber: string,
  message?: string
): string {
  let digits = rawNumber.replace(/[^\d]/g, "").replace(/^0+/, "");
  // A plain 10-digit Indian mobile number: add the country code WhatsApp needs.
  if (digits.length === 10) digits = `91${digits}`;
  const cleanNumber = digits.length >= 11 ? digits : DEFAULT_WHATSAPP; // unset or malformed
  const base = `https://wa.me/${cleanNumber}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function isPlaceholderLink(url: string): boolean {
  return !url || url.startsWith("[") || url.includes("WHATSAPP_NUMBER");
}
