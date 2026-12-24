import type { Project } from "@/lib/types";

/**
 * Projects — the first three appear on the home page; every entry appears in
 * the project archive and has a statically generated page at /projects/[slug].
 *
 * - The first entry is featured, followed by the other two home selections.
 * - Put cover images in public/images/projects/ (16:10 works best). Covers
 *   may be screenshots, project artwork, or clearly labelled illustrations.
 *   A missing image renders the "Artwork pending" fallback.
 * - Links set to `null` render as a clear "Not available" state, never as a
 *   clickable button.
 * - The case-study sections (goals, features, challenges, lessons,
 *   improvements) are optional. Only add what can be backed up by the
 *   project's code or documentation; anything left out is hidden on the
 *   details page.
 */
export const projects: Project[] = [
  {
    slug: "sspire",
    title: "SSPIRE",
    tagline: "A premium gaming destination, brought together on the web.",
    summary: "Explore gaming zones, plan a session and discover Fit and Eats at this Khulna gaming destination.",
    overview: [
      "SSPIRE is a responsive website for a gaming destination in Khulna, Bangladesh. It brings five gaming zones, a searchable game library, session pricing, a fitness equipment showcase and a food menu together in one place.",
      "Visitors can build a session request and see an estimated price. The request is generated in the browser and is not a confirmed reservation; availability must be confirmed by email. Login and dashboard screens are currently demonstrations.",
    ],
    cover: { src: "/images/projects/sspire-screen.jpg", alt: "SSPIRE homepage showing a neon-lit gaming arena and the heading Your next level starts here.", fit: "contain" },
    stack: ["nextjs", "react", "typescript", "tailwindcss", "motion"],
    year: "2026",
    status: "In progress",
    features: [
      { title: "Explore the arena", description: "Browse five gaming zones, equipment and a searchable game library with platform filters." },
      { title: "Session price planner", description: "Choose a zone, stations and duration to compare hourly and package estimates, including eligible group discounts." },
      { title: "Fit and Eats", description: "Discover the compact fitness equipment showcase and browse the café menu by category." },
      { title: "Interactive 3D experience", description: "The navigation links to a separate interactive 3D map experience." },
    ],
    links: { live: "https://sspire-ssas.vercel.app", repo: "https://github.com/SSAShawon/sspire" },
  },
  {
    slug: "ss-afterplay",
    title: "SS AFTERPLAY",
    tagline: "A personal gaming archive for the worlds and stories that stay with you.",
    summary: "A cinematic gaming archive to explore game collections, stories, characters and unforgettable moments.",
    overview: [
      "SS AFTERPLAY is a personal gaming archive designed around the stories, characters and memories that remain long after a game ends. It brings a curated game collection, individual stories, character profiles, memorable moments and journal entries into one atmospheric experience.",
      "The collection supports search, filters, sorting and saved games, while story pages provide a more immersive reading experience. The archive also includes an admin interface for managing game entries. Some of the current archive content is sample material.",
    ],
    cover: {
      src: "/images/projects/ss-afterplay-screen.jpg",
      alt: "SS AFTERPLAY homepage with a cinematic gaming scene and the headline Not every journey ends when the game is over.",
      fit: "contain",
    },
    stack: ["react", "typescript", "vite", "tailwindcss", "motion", "mongodb"],
    status: "In progress",
    features: [
      { title: "Explore the collection", description: "Search, sort and filter the gaming archive by status, genre or platform, with grid and list views." },
      { title: "Stories that stay", description: "Read individual game stories alongside dedicated pages for characters, memories and journal entries." },
      { title: "Your saved shelf", description: "Bookmark games and return to a saved-only collection, with preferences stored in the browser." },
      { title: "Archive management", description: "An admin interface manages game entries, with an API for published archive data." },
    ],
    links: { live: "https://ss-afterplay-ssas.vercel.app", repo: "https://github.com/SSAShawon/ss-afterplay" },
  },
  {
    slug: "redora",
    title: "REDORA",
    tagline: "Every drop. A new hope.",
    summary: "A blood donation platform connecting donors and people in need across Bangladesh.",
    overview: [
      "REDORA brings donor discovery and blood donation requests together in one place. Visitors can search for donors by blood group and location, browse pending requests and explore information about blood donation.",
      "The project combines a Next.js frontend with a separate Express and MongoDB backend. It includes role-aware dashboards for donors, volunteers and administrators, as well as funding and an AI donation guide.",
    ],
    cover: {
      src: "/images/projects/redora-screen.jpg",
      alt: "REDORA homepage showing the headline Be someone’s reason to live, donor search and an illustration of a blood donation.",
      fit: "contain",
    },
    stack: ["nextjs", "react", "typescript", "tailwindcss", "motion", "express", "mongodb", "Better Auth", "Stripe"],
    features: [
      { title: "Find blood donors", description: "Search active donors by blood group, district and upazila, with an option to export the results as a PDF." },
      { title: "Donation requests", description: "Browse pending requests, create and manage requests, and let eligible donors accept them." },
      { title: "Role-aware dashboards", description: "Dedicated donor, volunteer and admin experiences help users manage requests and platform activity." },
      { title: "Ask Buddy", description: "An AI-powered guide answers questions about blood donation, preparation and aftercare." },
      { title: "Funding", description: "A Stripe-powered contribution flow supports the platform’s funding feature." },
    ],
    links: { live: "https://redora-ssas.vercel.app", repo: "https://github.com/SSAShawon/redora", serverRepo: "https://github.com/SSAShawon/redora-server" },
  },
  {
    slug: "pizzahub",
    title: "PizzaHub",
    tagline: "A shared table for customers, vendors and administrators.",
    summary: "A full-stack pizza ordering and restaurant management platform with dedicated customer, vendor and admin experiences.",
    overview: [
      "PizzaHub connects customers, vendors and administrators in a single pizza ordering and restaurant management platform. Customers can browse menus and place orders while vendors manage their menus and orders.",
      "The project separates its Next.js frontend and Express backend into two repositories.",
    ],
    cover: { src: "/images/projects/pizzahub-screen.jpg", alt: "PizzaHub homepage with a pizza background and the heading A perfect slice of happiness.", fit: "contain" },
    stack: ["nextjs", "react", "typescript", "tailwindcss", "nodejs", "express", "mongodb"],
    features: [
      { title: "Discover and order", description: "Browse, search and filter pizzas, place orders and review order history." },
      { title: "Vendor workspace", description: "Vendors can manage menu items, availability and customer orders from a dedicated dashboard." },
      { title: "Administration", description: "Admin tools cover users, vendors, menu moderation and transaction records." },
    ],
    links: { live: "https://pizzahub-ssas.vercel.app", repo: "https://github.com/SSAShawon/pizzahub-client", serverRepo: "https://github.com/SSAShawon/pizzahub-server" },
  },
  {
    slug: "rupshora",
    title: "Rupshora",
    tagline: "Small acts, greater impact.",
    summary: "A community service platform for discovering volunteering opportunities and taking part in local events.",
    overview: [
      "Rupshora helps people find community events, participate in volunteering opportunities and contribute to social change.",
      "Visitors can explore and filter events, while authenticated users can create, manage and join them. The project has separate frontend and backend repositories.",
    ],
    cover: { src: "/images/projects/rupshora-screen.jpg", alt: "Rupshora homepage showing volunteers and the heading Small acts, greater impact.", fit: "contain" },
    stack: ["nextjs", "react", "typescript", "tailwindcss", "express", "mongodb"],
    features: [
      { title: "Discover opportunities", description: "Browse events and search by title, description, location or organiser, with category filters." },
      { title: "Create and join events", description: "Authenticated users can manage community events and view those they have joined." },
      { title: "Community gallery", description: "Explore community moments in a photo gallery, with light and dark themes." },
    ],
    links: { live: "https://rupshora-khulna.vercel.app", repo: "https://github.com/SSAShawon/Rupshora", serverRepo: "https://github.com/SSAShawon/Rupshora-backend" },
  },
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
  {
    slug: "bazar-dor",
    title: "BazarDor",
    tagline: "A clearer view of everyday market prices.",
    summary: "A Bangla market price tracker for exploring products and following price changes.",
    overview: ["BazarDor brings daily market prices, product details and price movements together in one place. Visitors can explore products by category and use account features to manage their profile."],
    cover: { src: "/images/projects/bazar-dor.png", alt: "Market-themed artwork used on the BazarDor website." },
    stack: ["nextjs", "react", "typescript", "tailwindcss", "mongodb"],
    features: [
      { title: "Market prices", description: "Browse product prices and units in Bangla and explore categories." },
      { title: "Price movements", description: "See price changes and view individual product information." },
    ],
    links: { live: "https://bazar-dor-gules.vercel.app", repo: "https://github.com/SSAShawon/bazar-dor" },
  },
  {
    slug: "fit-log",
    title: "FITLOG",
    tagline: "Find your workout. Build your plan.",
    summary: "A workout library and planning app for discovering exercises and organising daily training.",
    overview: ["FITLOG brings workout discovery and planning together. Browse workout details, add sessions to a daily plan and save exercises for later."],
    cover: { src: "/images/projects/fit-log.png", alt: "Fitness banner artwork from the FITLOG project." },
    stack: ["nextjs", "react", "typescript", "tailwindcss"],
    features: [
      { title: "Workout library", description: "Explore exercises by details such as muscle group, equipment, duration and difficulty." },
      { title: "Today’s plan", description: "Add workouts to a daily plan, save them for later and sort planned workouts." },
    ],
    links: { live: "https://fit-log-blue.vercel.app", repo: "https://github.com/SSAShawon/fit-log" },
  },
  {
    slug: "dev-stack",
    title: "Dev Stack",
    tagline: "Explore the tools. Build your stack.",
    summary: "A web app for exploring technologies and assembling a personal development stack.",
    overview: ["Dev Stack lets developers explore technologies, choose the tools they need and manage their own selection in one place."],
    cover: { src: "/images/projects/dev-stack.png", alt: "Technology-themed banner artwork from the Dev Stack project." },
    stack: ["react", "typescript", "tailwindcss", "vite"],
    features: [
      { title: "Technology explorer", description: "Browse technologies and choose the ones to add to your stack." },
      { title: "Stack management", description: "Review and manage the technologies in your own selection." },
    ],
    links: { live: "https://dev-stack-one-weld.vercel.app", repo: "https://github.com/SSAShawon/dev-stack" },
  },
];

/** Drawing number used on cards and detail pages: "SH-06-01". */
export function drawingNumber(index: number): string {
  return `SH-06-${String(index + 1).padStart(2, "0")}`;
}

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
