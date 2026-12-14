export function buildWhatsAppUrl(
  rawNumber: string,
  message?: string
): string {
  const digits = rawNumber.replace(/[^\d]/g, "");
  const cleanNumber =
    digits.length >= 8 ? digits : "919840000000"; // Fallback placeholder digits when [WHATSAPP_NUMBER] is unset
  const base = `https://wa.me/${cleanNumber}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function isPlaceholderLink(url: string): boolean {
  return !url || url.startsWith("[") || url.includes("WHATSAPP_NUMBER");
}
