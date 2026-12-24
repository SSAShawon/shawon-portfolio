import type { BrandIconName } from "@/components/icons/brand-paths";
import type { TechKey } from "@/data/tech";

/* -------------------------------------------------------------------------- */
/* Site                                                                       */
/* -------------------------------------------------------------------------- */

export type SiteConfig = {
  /** Short name used in the wordmark, headings and metadata. */
  name: string;
  /** Full name for metadata and structured data. */
  fullName: string;
  /** Rotating designations shown in the hero. The first one is the default. */
  roles: string[];
  /** One- or two-sentence introduction shown in the hero. */
  intro: string;
  /** Meta description used by search engines and link previews. */
  description: string;
  /** City / country — shown in About and Contact. `null` hides it. */
  location: string | null;
  /** Public email address. Enables mailto: links and the compose form. */
  email: string | null;
  /** Phone number with country code, e.g. "+880 1XXX-XXXXXX". */
  phone: string | null;
  /** WhatsApp number in international format, e.g. "+8801XXXXXXXXX". */
  whatsapp: string | null;
  /** Prefilled greeting used for the WhatsApp link. */
  whatsappMessage?: string;
  /**
   * Availability status. Leave `null` unless you really are open to work —
   * nothing about availability is shown otherwise.
   */
  availability: { label: string; note?: string } | null;
  resume: {
    /** Path inside /public. The button only links to it if the file exists. */
    href: string;
    /** File name suggested to the visitor when downloading. */
    downloadName: string;
    /** `true` opens the PDF in a new tab instead of downloading it. */
    openInNewTab: boolean;
  };
  portrait: {
    /** Path inside /public. A designed placeholder renders until it exists. */
    src: string;
    alt: string;
  };
  /**
   * The drawing's date: shown as "Portfolio 2026", in the hero title strip,
   * the footer and the drawing-set code. Fixed on purpose — change it when you
   * publish a new edition.
   */
  year: number;
  /** Production URL, e.g. "https://your-domain.com". Used for SEO metadata. */
  url: string | null;
  /**
   * When `true`, details you haven't filled in yet are shown as dashed
   * "placeholder" hints so you can see where they go. Set to `false` to hide
   * unconfigured items entirely.
   */
  showPlaceholders: boolean;
};

/* -------------------------------------------------------------------------- */
/* Social                                                                     */
/* -------------------------------------------------------------------------- */

export type SocialLink = {
  /** Brand glyph used for the icon. */
  icon: BrandIconName;
  label: string;
  /** Full profile URL (https://…). `null` = not configured yet. */
  href: string | null;
  /**
   * Optional platforms are only rendered once a URL is set. Core platforms
   * (GitHub, LinkedIn, Facebook, Stack Overflow) show a placeholder instead.
   */
  optional?: boolean;
};

/* -------------------------------------------------------------------------- */
/* Skills                                                                     */
/* -------------------------------------------------------------------------- */

export type SkillCategory = {
  id: string;
  /** Full category name. */
  label: string;
  /** Compact label for the category navigation on small screens. */
  short: string;
  description: string;
  skills: TechKey[];
};

/* -------------------------------------------------------------------------- */
/* Education                                                                  */
/* -------------------------------------------------------------------------- */

export type EducationStatus = "ongoing" | "completed";

export type EducationEntry = {
  id: string;
  /** e.g. "Bachelor of Science (BSc)" */
  qualification: string;
  /** Subject, department or group, e.g. "Computer Science and Engineering". */
  field: string | null;
  institution: string | null;
  location?: string | null;
  /** Years or months as written, e.g. { start: "2023", end: null }. */
  period: { start: string | null; end: string | null };
  /** Result exactly as it appears on your certificate, e.g. "GPA 5.00". */
  result: string | null;
  status: EducationStatus;
  /** Optional coursework or achievements worth highlighting. */
  highlights?: string[];
};

/* -------------------------------------------------------------------------- */
/* Experience                                                                 */
/* -------------------------------------------------------------------------- */

export type ExperienceType = "employment" | "internship" | "volunteering" | "leadership";

export type ExperienceEntry = {
  id: string;
  type: ExperienceType;
  role: string;
  organization: string;
  organizationUrl?: string | null;
  location?: string | null;
  /** e.g. "Jan 2026" */
  start: string;
  /** `null` means open-ended; shown as "From [start]". */
  end: string | null;
  summary?: string;
  responsibilities: string[];
  /** Only add achievements you can stand behind. */
  achievements?: string[];
  stack?: TechRef[];
};

/* -------------------------------------------------------------------------- */
/* Projects                                                                   */
/* -------------------------------------------------------------------------- */

/** A key from data/tech.ts (with icon) or any plain technology name. */
export type TechRef = TechKey | (string & {});

export type ProjectStatus = "Completed" | "In progress" | "Prototype";

export type ProjectFeature = { title: string; description: string };

export type ProjectChallenge = {
  title: string;
  /** What made it hard. */
  problem: string;
  /** How it was solved or what you learned. Leave out until you know. */
  solution?: string;
};

export type Project = {
  /** URL segment: /projects/[slug]. Lowercase, hyphen-separated. */
  slug: string;
  title: string;
  /** One-line hook shown under the title on the details page. */
  tagline: string;
  /** Brief description used on the project card. */
  summary: string;
  /** Longer overview paragraphs for the details page. */
  overview: string[];
  cover: {
    src: string;
    alt: string;
    /** Optional focal point (CSS object-position), e.g. "30% 50%". */
    position?: string;
    /** Use contain for screenshots that should remain fully visible. */
    fit?: "cover" | "contain";
  };
  stack: TechRef[];
  year?: string | null;
  role?: string | null;
  status?: ProjectStatus | null;
  /*
   * Case-study sections. Each one is optional: leave it out (or empty) when
   * there's no reliable information, and the details page hides that section
   * — and its entry in the page's table of contents — instead of rendering an
   * empty heading.
   */
  goals?: string[];
  features?: ProjectFeature[];
  challenges?: ProjectChallenge[];
  lessons?: string[];
  improvements?: string[];
  links: {
    /** Deployed project URL. `null` shows a disabled state. */
    live: string | null;
    /** Repository for the client-side (frontend) code. */
    repo: string | null;
    /** Optional separate backend repository. */
    serverRepo?: string | null;
  };
};
