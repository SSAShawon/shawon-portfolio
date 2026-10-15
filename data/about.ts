/**
 * About section copy — Sheet 02 "Specification".
 *
 * Everything here has been confirmed by Shawon. Keep it that way: only add
 * details you can stand behind — no invented stories, traits or achievements.
 *
 * In headings, wrap words in *asterisks* to pen them in as a handwritten
 * violet "redline" annotation.
 */

export type AboutChapter = {
  title: string;
  body: string;
  /** Renders a list of tags after the paragraph. */
  tags?: "interests" | "learning" | "hobbies";
};

export const about = {
  heading: "The story *so far.*",

  intro:
    "I’m a Computer Science and Engineering student drawn to the web because it turns ideas into something people can actually use. Here’s the short version of how I got here — and where I’m heading.",

  quote:
    "I like the moment code stops being text and becomes something people can see, touch, and use.",

  // "Part specification" rows, shown after Name and Designation (both from
  // data/site.ts). "Based in" comes from `site.location`.
  facts: [
    {
      label: "Studying",
      value: "BSc in Computer Science & Engineering at North Western University",
    },
    {
      label: "Focus",
      value: "Frontend Development, Modern Web Technologies, Interactive Web Experiences",
    },
    { label: "Approach", value: "Learn by building, then refine" },
    {
      label: "Goal",
      value: "Become a skilled web developer and build useful, high-quality web applications.",
    },
  ],

  chapters: [
    {
      title: "Where it started",
      body: "I started learning programming in 2023 — the same year I began my degree in Computer Science and Engineering. Seeing beautifully designed websites made me want to explore how they were built, and that curiosity has been moving me forward in web development, one step at a time.",
    },
    {
      title: "Why the web",
      body: "I enjoy web development because it lets me create and arrange a digital space according to my own ideas. What I like most is the creative freedom — shaping how a website looks, how it feels and how it works.",
      tags: "interests",
    },
    {
      title: "What I like to build",
      body: "I enjoy building interactive websites, portfolio projects and educational applications. For me, the best projects bring creativity, usability and practical functionality together: they look good, they’re easy to use and they do their job well.",
    },
    {
      title: "How I learn",
      body: "I follow a mixed approach to learning, combining different resources with hands-on practice and building projects of my own. The idea behind it is simple — learn by building, then refine.",
      tags: "learning",
    },
    {
      title: "Off the keyboard",
      body: "Not everything I enjoy happens away from a screen. In my free time, you’ll find me:",
      tags: "hobbies",
    },
  ] satisfies AboutChapter[],

  // Note 2 — what draws me to the web.
  interests: ["Creative freedom", "Look & feel", "Interactive experiences", "Responsive interfaces"],

  // Note 4 — how I learn.
  learning: ["Varied resources", "Hands-on practice", "Project building", "Build, then refine"],

  // Note 5 — free time.
  hobbies: ["Gaming", "Reading", "Coding", "Problem-solving"],
};
