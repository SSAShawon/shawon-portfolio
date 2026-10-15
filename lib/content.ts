import { site } from "@/data/site";
import { socialLinks } from "@/data/social-links";
import type { SocialLink } from "@/lib/types";
import { isEmail, isHttpUrl, toTelHref, toWhatsAppHref } from "@/lib/utils";

export type ResolvedSocialLink = SocialLink & { url: string | null };

/**
 * Social links ready for rendering: configured links get a validated `url`;
 * unconfigured core links are kept only when placeholders are visible.
 */
export function getSocialLinks(): ResolvedSocialLink[] {
  return socialLinks
    .map((link) => ({ ...link, url: isHttpUrl(link.href) ? link.href.trim() : null }))
    .filter((link) => link.url !== null || (!link.optional && site.showPlaceholders));
}

export function getConfiguredSocialUrls(): string[] {
  return getSocialLinks()
    .map((link) => link.url)
    .filter((url): url is string => url !== null);
}

export type ContactChannel = {
  id: "email" | "phone" | "whatsapp";
  label: string;
  /** Display value, or null when not configured. */
  value: string | null;
  href: string | null;
  action: string;
  external: boolean;
  /** Where to configure it (shown in placeholders). */
  hint: string;
};

export function getContactChannels(): ContactChannel[] {
  const email = isEmail(site.email) ? site.email.trim() : null;
  const tel = toTelHref(site.phone);
  const whatsapp = toWhatsAppHref(
    site.whatsapp,
    site.whatsappMessage ??
      `Hi ${site.name}, I came across your portfolio and would like to connect with you about your work.`,
  );

  return [
    {
      id: "email",
      label: "Email",
      value: email,
      href: email ? `mailto:${email}` : null,
      action: "Send an email",
      external: false,
      hint: "Add your email in data/site.ts",
    },
    {
      id: "phone",
      label: "Phone",
      value: tel ? (site.phone?.trim() ?? null) : null,
      href: tel,
      action: "Call",
      external: false,
      hint: "Add your phone number in data/site.ts",
    },
    {
      id: "whatsapp",
      label: "WhatsApp",
      value: whatsapp ? (site.whatsapp?.trim() ?? null) : null,
      href: whatsapp,
      action: "Chat on WhatsApp",
      external: true,
      hint: "Add a WhatsApp number in data/site.ts",
    },
  ];
}

export function getEmail(): string | null {
  return isEmail(site.email) ? site.email.trim() : null;
}
