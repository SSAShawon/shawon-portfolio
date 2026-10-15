import type { SkillCategory } from "@/lib/types";

/**
 * Skills, grouped by category.
 *
 * Reference technologies by their key in data/tech.ts. Keep this list honest:
 * remove anything you haven't actually used, and add what's missing. There are
 * deliberately no percentages or "expert" labels.
 */
export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    label: "Programming Languages",
    short: "Languages",
    description: "The languages behind my coursework and projects.",
    skills: ["c", "cpp", "java", "python", "javascript", "typescript"],
  },
  {
    id: "frontend",
    label: "Frontend Development",
    short: "Frontend",
    description: "Building interfaces that work on every screen.",
    skills: ["html", "css", "responsive", "accessibility"],
  },
  {
    id: "backend",
    label: "Backend Development",
    short: "Backend",
    description: "Servers and APIs that power the interface.",
    skills: ["nodejs", "express", "rest"],
  },
  {
    id: "databases",
    label: "Databases",
    short: "Databases",
    description: "Storing and querying data, relational and not.",
    skills: ["mysql", "mongodb", "firebase"],
  },
  {
    id: "frameworks",
    label: "Frameworks & Libraries",
    short: "Frameworks",
    description: "The tools I reach for to build faster.",
    skills: ["react", "nextjs", "tailwindcss", "motion"],
  },
  {
    id: "tools",
    label: "Developer Tools & Deployment",
    short: "Tools",
    description: "Version control, design hand-off and shipping.",
    skills: ["git", "github", "vscode", "vercel", "figma"],
  },
];
