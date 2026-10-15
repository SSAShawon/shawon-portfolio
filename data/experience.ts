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
 *   end: null,                     // null = Present
 *   summary: "One sentence about the team or product.",
 *   responsibilities: ["Built …", "Collaborated with …"],
 *   achievements: ["Only things you can stand behind."],
 *   stack: ["react", "typescript"],
 * }
 */
export const experience: ExperienceEntry[] = [];
