# Shawon — Portfolio

A data-driven personal portfolio for **Shawon**, a CSE student and web developer — designed as an
**engineering blueprint**. Built with Next.js (App Router), TypeScript, Tailwind CSS, Motion for
React and Lucide.

![Portfolio hero](public/images/projects/personal-portfolio-homepage.jpg)

- **A drawing set, not a template** — every section is a numbered sheet (`SHEET 01–07`) on navy
  drafting paper: cyan linework, dimension lines, title blocks, callout balloons and violet
  handwritten "redline" notes. Skills are a circuit schematic, education is a revision history,
  projects are detail drawings.
- **Everything is data** — content lives in typed files in `data/`. No copy is hard-coded in components.
- **Honest by default** — details that haven't been provided show up as clearly-labelled placeholders, never as fake info or broken links.
- **Static and fast** — every page is prerendered at build time (enforced with `ensureStatic`), images go through `next/image`, and animation code is lazy-loaded.
- **Accessible** — semantic landmarks, skip link, keyboard-friendly menu, visible focus, reduced-motion support, and it still works without JavaScript.

---

## Getting started

Requires **Node.js 20.9+**.

```bash
npm install
npm run dev        # http://localhost:3000
```

| Command         | What it does                         |
| --------------- | ------------------------------------ |
| `npm run dev`   | Development server with Turbopack    |
| `npm run build` | Production build (all pages static)  |
| `npm run start` | Serve the production build           |
| `npm run lint`  | ESLint (Next.js core-web-vitals + TS) |

> **Good to know:** the resume, portrait and project covers are detected when pages are
> prerendered. After adding one of those files, restart `npm run dev` or run `npm run build` again.

---

## Project structure

```
app/
  layout.tsx              Fonts, metadata, drawing frame, navbar, footer, motion provider
  page.tsx                Home: hero → about → skills → education → experience → projects → contact
  projects/page.tsx       Complete project archive
  projects/[slug]/page.tsx  One statically generated detail drawing per project
  not-found.tsx           Custom 404 ("drawing not found")
  opengraph-image.tsx     Generated link-preview image (blueprint sheet)
  globals.css             Design tokens (@theme), blueprint utilities, keyframes, reduced-motion rules
components/
  blueprint/              Drawing primitives: SheetHeading, Dimension, MeasuredDimension, Balloon,
                          CropMarks/Grips, Stamp
  layout/                 Navbar (title block), MobileMenu (native <dialog> "drawing register"),
                          DrawingFrame + CursorReadout, GlowCursor, Footer, Wordmark
  sections/               One folder/file per home-page section
  projects/               ProjectSheet (card), ProjectDetail, ProjectLinks, ProjectToc, CoverFallback
  ui/                     Button, ResumeButton, SocialLinks, Placeholder, TechTags, SectionLink
  motion/                 PlotReveal, TypeText, Reveal, DrawnUnderline, BlankSheetCross,
                          PageTransition, MotionProvider
  icons/                  Brand glyphs (Simple Icons, CC0) + TechIcon
data/                     ← all editable content lives here
lib/                      Types, helpers, hooks, build-time file checks
public/
  images/profile.jpg      Your photo (square, shown in the hero's circular "Detail A")
  images/projects/        Project covers
  resume/                 shawon-resume.pdf — the file the resume buttons download
resume/resume.html        Previous resume HTML (not the source of the current PDF)
```

---

## Customising

Everything below is an edit to a file in `data/`, plus adding files to `public/` where noted.

### 1. Personal details — `data/site.ts`

| Field              | Notes                                                                 |
| ------------------ | --------------------------------------------------------------------- |
| `name`             | Short name: hero heading, wordmark, drawing caption, "Drawn by".      |
| `fullName`         | About, footer copyright, page titles and search-engine data.          |
| `roles`            | Designations that rotate in the hero (it settles on the first one).   |
| `intro`            | The short introduction under your name.                               |
| `email`            | Enables the big `mailto:` link, copy button and the compose form.     |
| `phone`            | Include the country code. Becomes a `tel:` link.                      |
| `whatsapp`         | International format. Only linked (`wa.me`) if the number is valid.   |
| `location`         | Shown in About.                                                       |
| `availability`     | Leave `null` unless you really are available — nothing is shown otherwise. |
| `year`             | Fixed edition year: "Portfolio 2026", the title strips and `SH-2026`. |
| `url`              | Your production URL. Used for SEO metadata, `sitemap.xml` and `robots.txt`. |
| `showPlaceholders` | `true` shows dashed hints for missing details; `false` hides them.   |

Anything set to `null` is treated as **not configured**: it is never rendered as a link.

### 2. Resume

The resume lives at **`public/resume/shawon-resume.pdf`**. Visitors download it as
`Shawon-Resume.pdf` (`site.resume.downloadName`) from the hero, the navbar and the mobile menu.

The current PDF was supplied directly. To update it, replace `public/resume/shawon-resume.pdf`
with the new PDF and rebuild. The older `resume/resume.html` is retained for reference; it does
not represent the current PDF and should not be used to regenerate it without updating its content.

- Set `site.resume.openInNewTab: true` to open the PDF in a new tab instead of downloading it.
- If the file is ever missing, the buttons stay visible and explain that the resume is coming
  soon — they never link to a missing file.

### 3. Portrait

Your photo is **`public/images/profile.jpg`** (1200×1200, face centred), shown in the hero's
circular "Detail A" view. To change it, replace the file with another **square photo with your
face centred** (at least 1000×1000) and rebuild. If the file is missing, a drawn wireframe
placeholder is shown instead. `site.portrait.alt` holds the alt text.

### 4. Social links — `data/social-links.ts`

Paste full profile URLs (they must start with `https://`). GitHub, LinkedIn, Facebook and
Stack Overflow are always part of the layout. Entries marked `optional` (X, LeetCode,
Codeforces, HackerRank, DEV, Medium, Instagram, YouTube) appear only once they have a URL.
External links open in a new tab with `rel="noopener noreferrer"`.

### 5. About — `data/about.ts`

Sheet 02's content — confirmed by you. `facts` are the rows of the specification table (Name and
Designation come from `data/site.ts`, "Based in" from `site.location`); `chapters` are the five
numbered notes, and `interests`, `learning` and `hobbies` are the tag lists under notes 2, 4 and 5.
**Keep it true:** only add details you can stand behind. In headings, wrap words in `*asterisks*`
to pen them in as a handwritten violet redline, e.g. `"The story *so far.*"`.

### 6. Skills — `data/skills.ts` and `data/tech.ts`

Each category lists technology keys from `data/tech.ts`. Keep it honest: remove anything you
haven't used. There are deliberately no percentages or "expert" labels.

To add a technology:

1. Add it to `data/tech.ts` with a name, hover colour and an icon.
2. For a brand logo, copy its SVG path from [simpleicons.org](https://simpleicons.org) into
   `components/icons/brand-paths.ts` and reference it as `{ brand: "your-key" }`.
3. For concepts without a logo, use one of the Lucide icons listed in `LucideIconName`
   (mapped in `components/icons/TechIcon.tsx`).

### 7. Education — `data/education.ts`

The BSc in CSE comes first (marked *In progress*), followed by HSC and SSC. Fill in the
institution, period and result **exactly as they appear on your certificates**. Leave a field as
`null` to omit it.

### 8. Experience — `data/experience.ts`

Supports `employment`, `internship`, `volunteering` and `leadership` entries with role,
organisation, dates, responsibilities, achievements and stack. The AAVIS IT & Care role is listed
from its appointment date; open-ended roles show “From [start date]”. If the list is empty, the
section shows an honest "next chapter" empty state. There's a commented example in the file.

### 9. Projects — `data/projects.ts`

The first three projects become cards on the home page: **SSPIRE** (featured), **SS AFTERPLAY**,
and **REDORA**. Every entry appears in the archive at `/projects` and has a detail page at
`/projects/[slug]`. Reorder the list to change the home-page selection and archive order.

| Field                         | Notes                                                          |
| ----------------------------- | -------------------------------------------------------------- |
| `slug`                        | URL segment, lowercase with hyphens.                           |
| `title`, `tagline`, `summary` | Card + page header copy.                                       |
| `overview`                    | Paragraphs for the case study.                                 |
| `cover`                       | Project artwork or screenshot in `public/images/projects/` (16:10). Optional `position` sets the focal point. Also used as the page's social-sharing image. |
| `stack`                       | Keys from `data/tech.ts` (with icons) or plain strings.        |
| `year`, `status`, `role`      | Shown in the title block. `role` is optional and hidden when unset. |
| `goals`, `features`           | Optional lists shown on the case study.                        |
| `challenges`                  | Optional `{ title, problem, solution? }` pairs.                |
| `lessons`                     | Optional lessons learned.                                      |
| `improvements`                | Optional future improvements.                                  |
| `links.live`                  | Deployed URL, or `null` for a "Not available" state.           |
| `links.repo`                  | Client-side (frontend) repository.                             |
| `links.serverRepo`            | Optional backend repository. Add the key only if the project has one. |

Every case-study section is optional: only add what the project's code or documentation backs up.
A section that's left out (or empty) is hidden on the details page, together with its entry in the
page's table of contents. Missing links render as a disabled "Not available" state, never as a
clickable button.

The **Personal Portfolio** entry is this site. It stays *In progress* with no live or repository
link until the site is published — add both URLs once they exist and are verified. If a cover image
is missing, a hatched "artwork pending" drawing is shown instead of a broken image. The first project is featured on the home page, with the next two shown below it. Drawing numbers
(`SH-06-01`, …) are generated from the order of the list. Set `cover.fit` to `"contain"` to
keep an entire screenshot visible in its frame.

---

## Design system

The concept: the portfolio is a **drawing set** (`SH-2026`). Sheet titles live next to the
navigation labels in `data/navigation.ts` (`sheet: "Component schematic"`), so renaming a section
updates the header, menu, headings and footer together.

Tokens live in `app/globals.css` (`@theme`):

| Token                       | Value     | Use                        |
| --------------------------- | --------- | -------------------------- |
| `navy`                      | `#101525` | Drafting paper (page background) |
| `ink`                       | `#080A12` | Frame, title blocks, panels |
| `cyan`                      | `#22D3EE` | Linework, primary actions, focus ring |
| `violet` / `violet-soft`    | `#8B5CF6` / `#A78BFA` | Redline annotations / redline text (AA) |
| `fg`                        | `#F5F7FF` | Primary text               |
| `muted`                     | `#9CA3AF` | Secondary text             |
| `grid` / `grid-major`       | cyan at 4.5% / 8.5% | Blueprint grid (16px minor, 96px major) |
| `wire` / `wire-strong`      | cyan at 26% / 50%   | Hairlines, dimension lines, table rules |

Utilities: `eyebrow` (technical labels), `redline` (handwritten notes), `hatch` (section-cut
hatching), `centerline-x/y` (dash-dot centre lines), `dashed-x`, `selection-box` (CAD selection
outline), `text-outline`.

Type — all self-hosted with `next/font/local` from installed Fontsource packages:

- **Martian Mono** (variable width + weight) for display and labels. It's monospaced, so the hero
  name can animate from a hairline to full weight without shifting the layout.
- **IBM Plex Sans** for body copy.
- **Architects Daughter** for the violet redline annotations (used sparingly).

On large screens a fixed **drawing frame** surrounds the viewport: zone markers (A–H, 1–6) and a
status bar with live cursor coordinates. It's decorative, hidden from assistive technology, and
never intercepts clicks.

## Motion and accessibility

- A soft cyan glow follows the mouse and brightens over interactive elements. It never hides the
  native cursor, is disabled for reduced motion and touch-only devices, and stays out of text
  inputs and native dialogs.

- Motion for React powers the plotter-style reveals (a clip sweep led by a cyan scan line), typed
  headings with redlines that pen themselves in, drawn dimension lines, rubber stamps, the CAD
  selection boxes in the navigation, the skills layer filter, card hover depth, the mobile menu and
  page transitions (React `<ViewTransition>` through Motion's `AnimateView`, including a shared
  cover morph between card and detail page).
- The hero name is plotted as a cyan outline and then inked (pure CSS, so it plays before
  hydration); project covers start as a cyan blueprint and are "developed" into full colour.
- With **reduced motion** enabled, everything renders in its final state: no sweeps, no typing,
  the designation stays still, and the ring and cursor loops stop.
- **Without JavaScript**, every section is still visible and the navigation works as plain links.
- The fixed header never covers headings: anchor jumps are offset with `scroll-padding-top`.
- The mobile menu uses a native `<dialog>`: focus stays inside, Escape closes it, and focus
  returns to the menu button.

## Deployment

The site is fully static and works on any Node host. On [Vercel](https://vercel.com), import the
repository and deploy with the defaults. Then set `site.url` in `data/site.ts` to the production URL.

## Before you publish

- [x] Personal details in `data/site.ts` (or leave them `null`)
- [x] Social profile URLs
- [x] Resume PDF in `public/resume/`
- [x] Portrait in `public/images/profile.jpg`
- [x] Education details
- [x] Replace the two sample projects
- [x] Review the About copy and add hobbies
- [ ] `site.url` set, then `showPlaceholders: false`

---

Brand icons from [Simple Icons](https://simpleicons.org) (CC0). UI icons from [Lucide](https://lucide.dev).
