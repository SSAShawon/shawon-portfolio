import type { BrandIconName } from "@/components/icons/brand-paths";

/**
 * Technology registry — shared by the Skills section and project stacks.
 *
 * Add a technology here once, then reference it by key in data/skills.ts or
 * in a project's `stack`. Projects may also list plain strings for anything
 * not in this registry (they render as text-only tags).
 *
 * `icon` is either a brand glyph from components/icons/brand-paths.ts or a
 * Lucide icon for concepts that have no logo.
 * `color` is the hover tint — pick a shade that reads well on a dark background.
 */

/** Lucide icons available to the registry (mapped in components/icons/TechIcon.tsx). */
export type LucideIconName =
  "Accessibility" | "Coffee" | "MonitorSmartphone" | "Network" | "Spline" | "SquareCode";

type TechDefinition = {
  name: string;
  icon: { brand: BrandIconName } | { lucide: LucideIconName };
  color: string;
};

export const tech = {
  /* Languages */
  c: { name: "C", icon: { brand: "c" }, color: "#A8B9CC" },
  cpp: { name: "C++", icon: { brand: "cplusplus" }, color: "#6295CB" },
  java: { name: "Java", icon: { lucide: "Coffee" }, color: "#F89820" },
  python: { name: "Python", icon: { brand: "python" }, color: "#6BA6DE" },
  javascript: { name: "JavaScript", icon: { brand: "javascript" }, color: "#F7DF1E" },
  typescript: { name: "TypeScript", icon: { brand: "typescript" }, color: "#4F94E0" },
  php: { name: "PHP", icon: { brand: "php" }, color: "#8892BF" },
  kotlin: { name: "Kotlin", icon: { brand: "kotlin" }, color: "#A97BFF" },
  dart: { name: "Dart", icon: { brand: "dart" }, color: "#40C4FF" },

  /* Frontend */
  html: { name: "HTML5", icon: { brand: "html5" }, color: "#F06A3B" },
  css: { name: "CSS", icon: { brand: "css" }, color: "#9D6FE8" },
  sass: { name: "Sass", icon: { brand: "sass" }, color: "#E06FA6" },
  responsive: {
    name: "Responsive Design",
    icon: { lucide: "MonitorSmartphone" },
    color: "#22D3EE",
  },
  accessibility: { name: "Web Accessibility", icon: { lucide: "Accessibility" }, color: "#A78BFA" },

  /* Backend */
  nodejs: { name: "Node.js", icon: { brand: "nodedotjs" }, color: "#6CC24A" },
  express: { name: "Express.js", icon: { brand: "express" }, color: "#F5F7FF" },
  rest: { name: "REST APIs", icon: { lucide: "Network" }, color: "#22D3EE" },

  /* Databases */
  mysql: { name: "MySQL", icon: { brand: "mysql" }, color: "#5D93C9" },
  postgresql: { name: "PostgreSQL", icon: { brand: "postgresql" }, color: "#5C8FD6" },
  mongodb: { name: "MongoDB", icon: { brand: "mongodb" }, color: "#4FAA4D" },
  firebase: { name: "Firebase", icon: { brand: "firebase" }, color: "#FFCA28" },
  supabase: { name: "Supabase", icon: { brand: "supabase" }, color: "#3ECF8E" },
  prisma: { name: "Prisma", icon: { brand: "prisma" }, color: "#F5F7FF" },

  /* Frameworks & libraries */
  react: { name: "React", icon: { brand: "react" }, color: "#61DAFB" },
  nextjs: { name: "Next.js", icon: { brand: "nextdotjs" }, color: "#F5F7FF" },
  tailwindcss: { name: "Tailwind CSS", icon: { brand: "tailwindcss" }, color: "#38BDF8" },
  motion: { name: "Motion", icon: { lucide: "Spline" }, color: "#C4B5FD" },
  bootstrap: { name: "Bootstrap", icon: { brand: "bootstrap" }, color: "#9A6FD9" },
  redux: { name: "Redux", icon: { brand: "redux" }, color: "#9B72CF" },
  flutter: { name: "Flutter", icon: { brand: "flutter" }, color: "#54C5F8" },
  gsap: { name: "GSAP", icon: { brand: "gsap" }, color: "#0AE448" },
  leaflet: { name: "Leaflet", icon: { brand: "leaflet" }, color: "#4CC23A" },

  /* Tools & deployment */
  git: { name: "Git", icon: { brand: "git" }, color: "#F05032" },
  github: { name: "GitHub", icon: { brand: "github" }, color: "#F5F7FF" },
  vscode: { name: "VS Code", icon: { lucide: "SquareCode" }, color: "#3BA4F0" },
  vercel: { name: "Vercel", icon: { brand: "vercel" }, color: "#F5F7FF" },
  netlify: { name: "Netlify", icon: { brand: "netlify" }, color: "#32E6E2" },
  figma: { name: "Figma", icon: { brand: "figma" }, color: "#F24E1E" },
  vite: { name: "Vite", icon: { brand: "vite" }, color: "#A970FF" },
  npm: { name: "npm", icon: { brand: "npm" }, color: "#E04A4A" },
  postman: { name: "Postman", icon: { brand: "postman" }, color: "#FF6C37" },
  docker: { name: "Docker", icon: { brand: "docker" }, color: "#3AA4F2" },
} satisfies Record<string, TechDefinition>;

export type TechKey = keyof typeof tech;

export function isTechKey(value: string): value is TechKey {
  return Object.hasOwn(tech, value);
}

/** Display name for a registry key or a plain technology string. */
export function techName(ref: string): string {
  return isTechKey(ref) ? tech[ref].name : ref;
}
