import type { SocialLink } from "@/lib/types";

/**
 * Social profiles.
 *
 * Paste your full profile URLs (they must start with https://). The first
 * four are always part of the design — until a URL is set they render as a
 * placeholder (or are hidden when `site.showPlaceholders` is false).
 * Entries marked `optional` only appear once you add a URL.
 */
export const socialLinks: SocialLink[] = [
  { icon: "github", label: "GitHub", href: "https://github.com/SSAShawon" },
  { icon: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/samsul-shawon/" },
  { icon: "facebook", label: "Facebook", href: "https://www.facebook.com/samsul.shawon" },
  {
    icon: "stackoverflow",
    label: "Stack Overflow",
    href: "https://stackoverflow.com/users/23506347/samsul-shawon",
  },

  // Optional platforms — add a URL to show them.
  { icon: "x", label: "X", href: null, optional: true },
  { icon: "leetcode", label: "LeetCode", href: null, optional: true },
  { icon: "codeforces", label: "Codeforces", href: null, optional: true },
  { icon: "hackerrank", label: "HackerRank", href: null, optional: true },
  { icon: "devdotto", label: "DEV", href: null, optional: true },
  { icon: "medium", label: "Medium", href: null, optional: true },
  { icon: "instagram", label: "Instagram", href: null, optional: true },
  { icon: "youtube", label: "YouTube", href: null, optional: true },
];
