import type { Project } from "@/lib/types";

/**
 * Projects — each entry becomes a card on the home page and a statically
 * generated page at /projects/[slug].
 *
 * - The order here is the order on the page. Every third project (the 1st,
 *   4th, 7th…) is a full-width featured drawing and the rest pair up; a last
 *   project left without a partner also takes the full width.
 * - Put cover images in public/images/projects/ (16:10 works best). Use real
 *   screenshots only — if a cover file is missing, the card shows a hatched
 *   "Artwork pending" drawing instead of a broken image.
 * - Links set to `null` render as a clear "Not available" state, never as a
 *   clickable button.
 * - The case-study sections (goals, features, challenges, lessons,
 *   improvements) are optional. Only add what can be backed up by the
 *   project's code or documentation; anything left out is hidden on the
 *   details page.
 */
export const projects: Project[] = [
  {
    slug: "journey-beyond",
    title: "Journey Beyond",
    tagline:
      "A cinematic travel experience designed to inspire exploration of beautiful destinations around the world.",
    summary:
      "A cinematic and interactive travel website featuring beautiful destinations, smooth animations and an interactive real-world map.",
    overview: [
      "Journey Beyond is a modern, cinematic travel website that offers an immersive way to explore destinations around the world. It combines a visually rich interface with smooth animations, destination information and an interactive real-world map.",
      "The homepage is a series of sections — a world map, destinations, a journey timeline, places to stay, food, a packing list and traveller types — with most of their content kept in typed data files. GSAP and its ScrollTrigger plugin drive the animations, and the Leaflet map is loaded only in the browser.",
    ],
    cover: {
      src: "/images/projects/journey-beyond.jpg",
      alt: "Journey Beyond’s homepage: the headline “The world awaits.” in large serif letters on a dark night sky, with two planes trailing across it, a navigation bar and “Explore the world” and “Discover journeys” buttons.",
    },
    stack: ["nextjs", "react", "typescript", "tailwindcss", "gsap", "leaflet"],
    year: "2026",
    status: "Completed",
    // From the project README.
    goals: [
      "Provide an immersive way to explore destinations around the world.",
      "Combine a visually rich interface with destination information and an interactive map.",
      "Keep the interface dynamic while maintaining usability and readability.",
    ],
    // Checked against the repository code.
    features: [
      {
        title: "Interactive world map",
        description:
          "A Leaflet map with OpenStreetMap tiles, custom pulsing markers and a dashed route between destinations. Selecting a marker flies the map to it and opens a destination card.",
      },
      {
        title: "Scroll-driven animation",
        description:
          "GSAP timelines and ScrollTrigger reveal each section on scroll, alongside a parallax hero and hover effects on the cards.",
      },
      {
        title: "Interactive packing list",
        description:
          "In “Pack the essentials”, visitors pick items to pack, and the suitcase reacts with a short GSAP animation.",
      },
      {
        title: "Custom cursor",
        description:
          "A custom cursor follows mouse and trackpad users, and switches itself off on touch screens and when reduced motion is requested.",
      },
    ],
    links: {
      live: "https://journey-beyond-six.vercel.app/",
      repo: "https://github.com/SSAShawon/Journey-Beyond",
    },
  },
  {
    slug: "materia-medica",
    title: "Materia Medica",
    tagline:
      "A structured, easy-to-navigate Materia Medica reference for Homeopathy and BHMS students.",
    summary:
      "A modern educational Materia Medica reference platform for Homeopathy and BHMS students.",
    overview: [
      "Materia Medica is an educational web platform that gives Homeopathy and BHMS students a structured, easy-to-navigate reference. It presents Materia Medica information in a clean, organised and student-friendly interface for study, revision and academic reference.",
      "Each medicine is stored as a JSON file described by a detailed TypeScript model, and gets its own page with study sections such as the drug picture, key symptoms, mind and modalities.",
    ],
    cover: {
      src: "/images/projects/materia-medica.jpg",
      alt: "Materia Medica’s homepage: the headline “Explore the language of remedies.” beside a search box and a featured remedy card for Arsenicum Album, on a light cream background.",
    },
    stack: ["nextjs", "react", "typescript", "tailwindcss"],
    year: "2026",
    status: "In progress",
    // From the project README.
    goals: [
      "Provide a structured, easy-to-navigate reference for Homeopathy and BHMS students.",
      "Present Materia Medica information in a clean, organised and student-friendly interface.",
      "Support study, revision and academic reference.",
    ],
    // Checked against the repository code.
    features: [
      {
        title: "Medicine library",
        description:
          "A library page lists each medicine with its abbreviation, scientific name, a short general picture and its main spheres of action.",
      },
      {
        title: "Structured medicine pages",
        description:
          "Every medicine has its own page, organised into basic information, drug picture, key symptoms, mind, physical generals and modalities.",
      },
      {
        title: "Revision notes",
        description:
          "Each medicine page ends with a “Remember these” list of key points and an educational note.",
      },
      {
        title: "Typed medicine data",
        description:
          "Medicine content lives in JSON files described by a detailed TypeScript model, keeping the data separate from the interface.",
      },
    ],
    links: {
      live: "https://materia-medica-ten.vercel.app/",
      repo: "https://github.com/SSAShawon/Materia-Medica",
    },
  },
  {
    slug: "personal-portfolio",
    title: "Personal Portfolio",
    tagline: "My portfolio, drawn as an engineering blueprint — the site you’re on right now.",
    summary:
      "This is my personal portfolio website, presented as a set of engineering drawings and built with Next.js, TypeScript, Tailwind CSS and Motion.",
    overview: [
      "This portfolio is presented as an engineering drawing set: every section of the home page is a numbered sheet, with dimension lines, title blocks and handwritten-style redline notes.",
      "All content lives in typed TypeScript data files, so adding a project, a skill or an education entry means editing data rather than markup. Missing details never turn into broken links — they show as labelled placeholders or are left out.",
    ],
    cover: {
      src: "/images/projects/personal-portfolio-homepage.jpg",
      alt: "The portfolio’s homepage: “Hi, I’m Shawon.” drawn on a navy blueprint grid, with a circular detail view of Shawon’s portrait, the role “Web Developer” and a title block along the bottom.",
    },
    stack: ["nextjs", "react", "typescript", "tailwindcss", "motion"],
    year: "2026",
    // "In progress" until the site is published and its URL is verified.
    status: "In progress",
    // The requirements of the original brief.
    goals: [
      "Build a production-quality personal portfolio with a distinctive design.",
      "Give every project its own detail page.",
      "Keep all content in typed, data-driven files.",
      "Work on every screen size without horizontal scrolling.",
      "Respect accessibility and reduced-motion preferences.",
    ],
    // Checked against this codebase.
    features: [
      {
        title: "Data-driven sections",
        description:
          "Projects, skills, education and experience render from typed data files, with an empty state where there’s nothing to show yet.",
      },
      {
        title: "Project detail pages",
        description:
          "Each project has its own statically generated page, built from the same data as its card.",
      },
      {
        title: "Motion with a reduced-motion fallback",
        description:
          "Plotter-style reveals, typed headings, animated dimension lines and page transitions built with Motion. When a visitor asks for reduced motion, the movement is switched off.",
      },
      {
        title: "Accessible navigation",
        description:
          "Active-section tracking, a skip link, visible focus states and a mobile menu built on the native dialog element, with a focus trap and Escape to close.",
      },
    ],
    // Technical problems and how the code solves them — checked against this codebase.
    challenges: [
      {
        title: "Navigation that never hides content",
        problem:
          "A fixed header can cover a section heading after an anchor jump, and the active link has to stay accurate, even for short sections.",
        solution:
          "Anchor jumps are offset with scroll-padding, and the active section is measured against a reading line partway down the viewport, with a check for the very bottom of the page.",
      },
      {
        title: "Animating type without layout shift",
        problem:
          "The hero name is plotted as a thin outline and then inked to full weight. Animating font weight normally changes the width of the text and pushes the layout around.",
        solution:
          "The name is set in Martian Mono, a monospaced variable font, so its width stays the same at every weight and the animation never moves anything else on the page.",
      },
      {
        title: "Motion without excluding anyone",
        problem: "Large movements can be uncomfortable for visitors who are sensitive to motion.",
        solution:
          "Every animation respects the reduced-motion setting: Motion switches off transform and layout animations, and CSS animations finish instantly.",
      },
      {
        title: "Missing details without broken links",
        problem:
          "Some details, such as contact information and project links, aren’t available yet — and a missing link must never become a dead button or a guessed URL.",
        solution:
          "Missing details render as labelled placeholders that one setting can hide, and missing links as disabled “Not available” states.",
      },
    ],
    // Repository and live URL are added once they exist and are verified.
    links: { live: null, repo: null },
  },
];

/** Drawing number used on cards and detail pages: "SH-06-01". */
export function drawingNumber(index: number): string {
  return `SH-06-${String(index + 1).padStart(2, "0")}`;
}

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
