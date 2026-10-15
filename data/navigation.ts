import { site } from "@/data/site";

/**
 * Primary navigation. Each `id` must match a section id on the home page.
 *
 * The site is presented as a drawing set: every section is a numbered sheet
 * and `sheet` is its drawing title (shown in labels and the menu).
 */
export const navItems = [
  { id: "home", label: "Home", sheet: "General arrangement" },
  { id: "about", label: "About", sheet: "Specification" },
  { id: "skills", label: "Skills", sheet: "Component schematic" },
  { id: "education", label: "Education", sheet: "Revision history" },
  { id: "experience", label: "Experience", sheet: "Field log" },
  { id: "projects", label: "Projects", sheet: "Detail drawings" },
  { id: "contact", label: "Contact", sheet: "Request for information" },
] as const;

export type SectionId = (typeof navItems)[number]["id"];

export const sectionIds: readonly SectionId[] = navItems.map((item) => item.id);

/** Drawing-set code used in title blocks. */
export const DRAWING_SET = `SH-${site.year}`;

/** "03" for the third sheet. */
export function sheetNumber(id: string): string {
  const index = navItems.findIndex((item) => item.id === id);
  return String(index + 1).padStart(2, "0");
}

export function sheetTitle(id: string): string {
  return navItems.find((item) => item.id === id)?.sheet ?? "";
}
