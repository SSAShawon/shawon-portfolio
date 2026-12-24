import type { ExperienceEntry } from "@/lib/types";

/**
 * Experience — employment, internships, volunteering and leadership roles.
 *
 * While this list is empty, the Experience section shows an honest empty
 * state instead of inventing anything. Add entries as they happen, most
 * recent first. Example:
 *
 * {
 *   id: "acme-intern",
 *   type: "internship",            // "employment" | "internship" | "volunteering" | "leadership"
 *   role: "Frontend Developer Intern",
 *   organization: "Acme Ltd.",
 *   organizationUrl: "https://acme.example",
 *   location: "Remote",
 *   start: "Jan 2027",
 *   end: null,                     // null = open-ended (shown as "From …")
 *   summary: "One sentence about the team or product.",
 *   responsibilities: ["Built …", "Collaborated with …"],
 *   achievements: ["Only things you can stand behind."],
 *   stack: ["react", "typescript"],
 * }
 */
export const experience: ExperienceEntry[] = [
  {
    id: "aavis-junior-web-developer",
    type: "employment",
    role: "Junior Web Developer",
    organization: "AAVIS IT & Care",
    location: "Full-time · Flexible (remote or office-based)",
    start: "19 Dec 2026",
    end: null,
    summary: "Appointed to contribute to the company’s projects and services as a Junior Web Developer.",
    responsibilities: [
      "Carry out assigned duties responsibly in support of company projects and services.",
      "Maintain professional communication and follow company policies.",
    ],
  },
];
