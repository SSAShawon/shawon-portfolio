/** Join class names, skipping falsy values. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

/** Zero-pad a number: 3 → "03". */
export function pad(value: number, length = 2): string {
  return String(value).padStart(length, "0");
}

export function hasText(value: string | null | undefined): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

/** Only absolute http(s) URLs count as configured links. */
export function isHttpUrl(value: string | null | undefined): value is string {
  if (!hasText(value)) return false;
  try {
    const url = new URL(value.trim());
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

export function isEmail(value: string | null | undefined): value is string {
  return hasText(value) && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

/** Build a tel: href, or null when the number is not plausible. */
export function toTelHref(phone: string | null | undefined): string | null {
  if (!hasText(phone)) return null;
  const trimmed = phone.trim();
  const digits = trimmed.replace(/\D/g, "");
  if (digits.length < 6 || digits.length > 15) return null;
  return `tel:${trimmed.startsWith("+") ? "+" : ""}${digits}`;
}

/**
 * Build a wa.me link. WhatsApp needs the full international number without
 * "+", spaces or a leading zero; anything else is treated as not configured.
 */
export function toWhatsAppHref(number: string | null | undefined, message?: string): string | null {
  if (!hasText(number)) return null;
  const digits = number.replace(/\D/g, "");
  if (digits.length < 8 || digits.length > 15 || digits.startsWith("0")) {
    return null;
  }
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${digits}${text}`;
}

/** Strip the protocol and trailing slash for display: "github.com/you". */
export function prettyUrl(url: string): string {
  return url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
}

/** Parse "Text with *serif* words" into segments for headings. */
export function parseEmphasis(text: string): Array<{ text: string; em: boolean }> {
  return text
    .split("*")
    .map((part, index) => ({ text: part, em: index % 2 === 1 }))
    .filter((segment) => segment.text.length > 0);
}

/** Heading text without emphasis markers (for aria labels / metadata). */
export function plainText(text: string): string {
  return text.replaceAll("*", "");
}
