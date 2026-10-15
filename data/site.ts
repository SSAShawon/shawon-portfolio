import type { SiteConfig } from "@/lib/types";

/**
 * Global site configuration — start customising here.
 *
 * Anything set to `null` is treated as "not configured yet": it never renders
 * as a broken link. With `showPlaceholders: true` it appears as a dashed hint
 * so you can see where it belongs; with `false` it is hidden entirely.
 */
export const site: SiteConfig = {
  // Short name: hero heading, wordmark, drawing caption, "Drawn by".
  name: "Shawon",
  // Full name: About, footer copyright, page titles and search-engine data.
  fullName: "Sarder Shamsul Arefin Shawon",

  roles: ["Web Developer", "CSE Student", "Frontend Enthusiast"],

  intro:
    "I’m a Computer Science and Engineering student passionate about building modern, responsive web experiences. I enjoy turning ideas into interactive interfaces with clean design, thoughtful details, and smooth user experiences.",

  description:
    "Portfolio of Shawon — a Computer Science and Engineering student and web developer focused on modern frontend development and interactive digital experiences.",

  // Shown as "Based in" on Sheet 02 (About). `null` hides the row.
  location: "Khulna, Bangladesh",

  // e.g. "hello@your-domain.com"
  email: "samsul261103@gmail.com",

  // Include the country code, e.g. "+880 1XXX-XXXXXX"
  phone: "+8801781185306",

  // International format, e.g. "+8801XXXXXXXXX" (leave null to hide WhatsApp)
  whatsapp: "+8801781185306",

  // Prefilled greeting for the "Chat on WhatsApp" button.
  whatsappMessage:
    "Hi Shawon, I came across your portfolio and would like to connect with you about your work.",

  // Only set this if you are genuinely available, e.g.
  // { label: "Open to internships", note: "From June 2027" }
  availability: null,

  resume: {
    // Generated from resume/resume.html (see README → "Resume"). If the file is
    // ever missing, the buttons fall back to a "coming soon" note — rebuild
    // after replacing it.
    href: "/resume/shawon-resume.pdf",
    downloadName: "Shawon-Resume.pdf",
    openInNewTab: false,
  },

  portrait: {
    // Square photo shown in the circular "Detail A" frame — 1200×1200, face
    // centred. To swap it, replace the file (same name) and rebuild.
    src: "/images/profile.jpg",
    alt: "Portrait of Shawon",
  },

  // Fixed edition year — see `year` in lib/types.ts.
  year: 2026,

  // Your production URL once deployed, e.g. "https://your-domain.com"
  url: null,

  showPlaceholders: true,
};
