import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Balloon } from "@/components/blueprint/Balloon";
import { CropMarks } from "@/components/blueprint/CropMarks";
import { Dimension } from "@/components/blueprint/Dimension";
import { TechIcon } from "@/components/icons/TechIcon";
import { SharedCover } from "@/components/motion/PageTransition";
import { PlotReveal } from "@/components/motion/PlotReveal";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { ButtonArrow, ButtonLink } from "@/components/ui/Button";
import { drawingNumber } from "@/data/projects";
import { techName } from "@/data/tech";
import type { Project } from "@/lib/types";
import { cn, pad } from "@/lib/utils";
import { CoverFallback } from "./CoverFallback";
import { ProjectLinks } from "./ProjectLinks";
import { ProjectToc } from "./ProjectToc";

type DetailProps = {
  project: Project;
  index: number;
  total: number;
  coverSrc: string | null;
};

const VIEW_LETTERS = "ABCDEFG";

export function ProjectDetail({ project, index, total, coverSrc }: DetailProps) {
  const drawingNo = drawingNumber(index);
  const goals = project.goals ?? [];
  const features = project.features ?? [];
  const challenges = project.challenges ?? [];
  const lessons = project.lessons ?? [];
  const improvements = project.improvements ?? [];

  // Only sections with content are drawn — and listed in the table of
  // contents — so a project never shows an empty heading. View letters
  // follow the sections that remain.
  const sections = [
    { id: "overview", label: "Overview", show: true },
    { id: "stack", label: "Tech stack", show: project.stack.length > 0 },
    { id: "goals", label: "Goals", show: goals.length > 0 },
    { id: "features", label: "Key features", show: features.length > 0 },
    { id: "challenges", label: "Challenges & solutions", show: challenges.length > 0 },
    { id: "lessons", label: "Lessons learned", show: lessons.length > 0 },
    { id: "roadmap", label: "Future improvements", show: improvements.length > 0 },
  ]
    .filter((section) => section.show)
    .map(({ id, label }, sectionIndex) => ({ id, label, view: VIEW_LETTERS[sectionIndex] ?? "" }));
  const has = (id: string) => sections.some((section) => section.id === id);
  const view = (id: string) => sections.find((section) => section.id === id)?.view ?? "";

  const block = [
    { label: "Dwg no", value: drawingNo },
    { label: "Sheet", value: `${pad(index + 1)} / ${pad(total)}` },
    { label: "Status", value: project.status },
    { label: "Year", value: project.year },
    { label: "Role", value: project.role },
    { label: "Scale", value: "NTS" },
  ].filter((item): item is { label: string; value: string } => Boolean(item.value));

  return (
    <article aria-labelledby="project-title">
      {/* Drawing header */}
      <header className="relative pt-[calc(var(--header-h)+2rem)] md:pt-[calc(var(--header-h)+3rem)]">
        <div className="shell">
          <div className="flex items-center justify-between gap-4 border-b border-wire pb-4">
            <Link
              href="/projects"
              transitionTypes={["nav-back"]}
              className="group inline-flex min-h-11 items-center gap-2.5 font-mono text-xs uppercase tracking-[0.06em] text-muted transition-colors [font-stretch:87.5%] hover:text-fg"
            >
              <ArrowLeft
                aria-hidden="true"
                className="size-4 transition-transform duration-500 group-hover:-translate-x-1"
              />
              All projects
            </Link>
            <p className="eyebrow text-muted">
              <span className="text-cyan">{drawingNo}</span>
              <span className="hidden sm:inline"> · Detail drawing</span>
            </p>
          </div>

          <div className="grid grid-cols-1 gap-10 pb-12 pt-10 md:pb-16 md:pt-14 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="min-w-0 lg:col-span-7">
              <p className="eyebrow animate-fade-in text-muted">
                <span className="text-cyan">Detail drawing</span> — {pad(index + 1)} of {pad(total)}
              </p>
              <h1
                id="project-title"
                className="mt-5 animate-plot font-display text-[clamp(2.4rem,7.4vw,6.2rem)] leading-[0.98] tracking-[-0.06em] text-fg [animation-delay:0.1s]"
              >
                {project.title}
              </h1>
              <p className="mt-6 max-w-[38rem] animate-fade-up text-[clamp(1.15rem,1.8vw,1.45rem)] leading-[1.45] text-fg/80 [animation-delay:0.3s]">
                {project.tagline}
              </p>
            </div>
            <div className="min-w-0 animate-fade-up [animation-delay:0.4s] lg:col-span-5">
              {/* Flex cells stretch to fill each row, so there are never empty holes. */}
              <dl className="flex flex-wrap gap-px bg-wire p-px">
                {block.map((item) => (
                  <div key={item.label} className="min-w-[8.5rem] flex-1 bg-ink px-3.5 py-3">
                    <dt className="eyebrow text-muted">{item.label}</dt>
                    <dd className="mt-1 truncate font-mono text-xs text-fg [font-stretch:87.5%]">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-6 leading-relaxed text-muted">{project.summary}</p>
            </div>
          </div>
        </div>
      </header>

      {/* Cover — the main view */}
      <div className="shell">
        <p aria-hidden="true" className="eyebrow mb-3 flex items-center justify-between text-muted">
          <span>
            <span className="text-cyan">View 0</span> — General view
          </span>
          <span className="hidden sm:inline">Not to scale</span>
        </p>
        <Dimension label="16 : 9" className="mb-3 hidden sm:flex" trigger="mount" delay={0.3} />
        <div className="relative border border-wire bg-ink/45 p-2 sm:p-2.5">
          <CropMarks size="size-3" />
          <div className="relative aspect-[4/3] overflow-hidden bg-navy sm:aspect-[16/9]">
            <SharedCover name={`project-cover-${project.slug}`}>
              <div className="absolute inset-0">
                {coverSrc ? (
                  <Image
                    src={coverSrc}
                    alt={project.cover.alt}
                    fill
                    preload
                    quality={85}
                    sizes="(min-width: 1536px) 1400px, 100vw"
                    className={project.cover.fit === "contain" ? "object-contain" : "object-cover"}
                    style={
                      project.cover.position
                        ? { objectPosition: project.cover.position }
                        : undefined
                    }
                  />
                ) : (
                  <CoverFallback title={project.title} drawingNo={drawingNo} />
                )}
              </div>
            </SharedCover>
          </div>
        </div>
      </div>

      {/* Views */}
      <div className="shell grid grid-cols-1 gap-12 py-20 md:py-28 lg:grid-cols-12 lg:gap-12">
        <aside className="hidden lg:col-span-3 lg:block">
          <div className="sticky top-[calc(var(--header-h)+2.5rem)]">
            <ProjectToc items={sections} />
          </div>
        </aside>

        <div className="min-w-0 lg:col-span-8 lg:col-start-5">
          <DetailSection id="overview" view={view("overview")} title="Overview">
            <div className="space-y-5 text-[1.0625rem] leading-[1.8] text-muted">
              {project.overview.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <ProjectLinks links={project.links} title={project.title} className="mt-10" />
          </DetailSection>

          {has("stack") && (
            <DetailSection
              id="stack"
              view={view("stack")}
              title="Tech stack"
              kicker="Bill of materials"
            >
              <PlotReveal>
                <table className="w-full border-collapse text-left">
                  <caption className="sr-only">Technologies used in {project.title}</caption>
                  <thead>
                    <tr className="eyebrow border-b border-wire-strong text-muted">
                      <th scope="col" className="w-14 py-3 pr-3 font-normal">
                        Item
                      </th>
                      <th scope="col" className="py-3 pr-3 font-normal">
                        Part
                      </th>
                      <th scope="col" className="w-20 py-3 text-right font-normal">
                        Ref
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {project.stack.map((item, itemIndex) => (
                      <tr key={item} className="border-b border-wire">
                        <td className="py-3.5 pr-3 font-mono text-xs text-muted">
                          {pad(itemIndex + 1)}
                        </td>
                        <td className="py-3.5 pr-3">
                          <span className="flex items-center gap-3 text-fg">
                            <TechIcon id={item} className="size-[1.1rem] text-cyan" />
                            {techName(item)}
                          </span>
                        </td>
                        <td className="py-3.5 text-right font-mono text-xs text-muted">
                          B-{pad(itemIndex + 1)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </PlotReveal>
            </DetailSection>
          )}

          {has("goals") && (
            <DetailSection id="goals" view={view("goals")} title="Goals" kicker="Requirements">
              <ol className="grid gap-px bg-wire p-px">
                {goals.map((goal, goalIndex) => (
                  <li key={goal} className="flex gap-5 bg-navy px-4 py-4 sm:px-5">
                    <span
                      aria-hidden="true"
                      className="shrink-0 pt-0.5 font-mono text-xs text-cyan"
                    >
                      R-{pad(goalIndex + 1)}
                    </span>
                    <span className="leading-relaxed text-fg/90">{goal}</span>
                  </li>
                ))}
              </ol>
            </DetailSection>
          )}

          {has("features") && (
            <DetailSection
              id="features"
              view={view("features")}
              title="Key features"
              kicker="Callouts"
            >
              <RevealGroup as="ul" className="grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2">
                {features.map((feature, featureIndex) => (
                  <RevealItem as="li" key={feature.title} className="flex gap-4">
                    <Balloon>{featureIndex + 1}</Balloon>
                    <div className="min-w-0 pt-1">
                      <h3 className="font-mono text-[0.95rem] font-semibold tracking-[-0.03em] text-fg">
                        {feature.title}
                      </h3>
                      <span aria-hidden="true" className="dashed-x mt-3 block h-px w-full" />
                      <p className="mt-3 leading-relaxed text-muted">{feature.description}</p>
                    </div>
                  </RevealItem>
                ))}
              </RevealGroup>
            </DetailSection>
          )}

          {has("challenges") && (
            <DetailSection
              id="challenges"
              view={view("challenges")}
              title="Challenges & solutions"
              kicker="Issue log"
            >
              <div className="space-y-6">
                {challenges.map((challenge, challengeIndex) => (
                  <Reveal key={challenge.title} className="border border-wire bg-ink/30">
                    <h3 className="flex items-baseline gap-4 border-b border-wire px-5 py-4 text-lg font-semibold tracking-[-0.01em] text-fg sm:px-6">
                      <span aria-hidden="true" className="eyebrow shrink-0 font-normal text-cyan">
                        Issue {pad(challengeIndex + 1)}
                      </span>
                      {challenge.title}
                    </h3>
                    <div
                      className={cn(
                        "grid grid-cols-1",
                        challenge.solution && "md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]",
                      )}
                    >
                      <div className="px-5 py-5 sm:px-6">
                        <p className="eyebrow text-muted">Problem</p>
                        <p className="mt-2.5 leading-relaxed text-fg/85">{challenge.problem}</p>
                      </div>
                      {challenge.solution && (
                        <>
                          <span
                            aria-hidden="true"
                            className="hidden items-center text-cyan md:flex"
                          >
                            <ArrowRight className="size-4" strokeWidth={1.5} />
                          </span>
                          <div className="border-t border-wire px-5 py-5 sm:px-6 md:border-t-0">
                            <p className="eyebrow text-cyan">Resolution</p>
                            <p className="mt-2.5 leading-relaxed text-fg/85">
                              {challenge.solution}
                            </p>
                          </div>
                        </>
                      )}
                    </div>
                  </Reveal>
                ))}
              </div>
            </DetailSection>
          )}

          {has("lessons") && (
            <DetailSection
              id="lessons"
              view={view("lessons")}
              title="Lessons learned"
              kicker="Redlines"
            >
              <ul className="space-y-7">
                {lessons.map((lesson) => (
                  <li
                    key={lesson}
                    className="redline relative pl-7 text-[clamp(1.3rem,2.1vw,1.65rem)] leading-[1.35] before:absolute before:left-0 before:top-[0.55em] before:h-px before:w-4 before:bg-violet-soft"
                  >
                    {lesson}
                  </li>
                ))}
              </ul>
            </DetailSection>
          )}

          {has("roadmap") && (
            <DetailSection
              id="roadmap"
              view={view("roadmap")}
              title="Future improvements"
              kicker="Revision plan"
            >
              <ol className="grid gap-3">
                {improvements.map((item, itemIndex) => (
                  <li
                    key={item}
                    className="flex items-start gap-4 border border-dashed border-wire-strong px-5 py-4 leading-relaxed text-fg/90"
                  >
                    <span className="mt-0.5 shrink-0 border border-wire-strong px-2 py-0.5 font-mono text-[0.625rem] uppercase tracking-[0.1em] text-cyan">
                      Rev {String.fromCharCode(66 + itemIndex)}
                    </span>
                    {item}
                  </li>
                ))}
              </ol>
            </DetailSection>
          )}
        </div>
      </div>
    </article>
  );
}

function DetailSection({
  id,
  view,
  title,
  kicker,
  children,
}: {
  id: string;
  view: string;
  title: string;
  kicker?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="border-t border-wire py-12 first:border-t-0 first:pt-0 md:py-16"
    >
      <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
        <span aria-hidden="true" className="eyebrow border border-wire-strong px-2 py-1 text-cyan">
          View {view}
        </span>
        <h2 id={`${id}-heading`} className="font-display text-title text-fg">
          {title}
        </h2>
        {kicker && (
          <span aria-hidden="true" className="eyebrow ml-auto text-muted">
            {kicker}
          </span>
        )}
      </div>
      <div className="mt-8 md:mt-10">{children}</div>
    </section>
  );
}

type MoreProjectsProps = {
  current: Project;
  projects: Project[];
  next: Project;
};

/** End-of-page navigation: next drawing, the drawing register, back to gallery. */
export function MoreProjects({ current, projects, next }: MoreProjectsProps) {
  const nextIndex = projects.findIndex((project) => project.slug === next.slug);

  return (
    <nav aria-label="More projects" className="relative border-t border-wire bg-ink/40">
      <div className="shell py-20 md:py-28">
        <p className="eyebrow text-muted">Next drawing</p>
        <Link
          href={`/projects/${next.slug}`}
          transitionTypes={["nav-forward"]}
          className="group/btn mt-6 flex items-end justify-between gap-6 border-b border-wire pb-8"
        >
          <span className="min-w-0">
            <span className="eyebrow block text-cyan">{drawingNumber(nextIndex)}</span>
            <span className="mt-3 block font-display text-[clamp(2.1rem,7vw,5.8rem)] leading-[0.98] tracking-[-0.06em] text-[#c6cad3] transition-colors duration-500 group-hover/btn:text-fg">
              {next.title}
            </span>
          </span>
          <span className="grid size-14 shrink-0 place-items-center border border-wire-strong text-cyan transition-[background-color,color] duration-500 group-hover/btn:bg-cyan group-hover/btn:text-ink md:size-20">
            <ButtonArrow className="size-5 md:size-6" />
          </span>
        </Link>

        <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow text-muted">All projects</p>
            <ButtonLink
              href="/projects"
              transitionTypes={["nav-back"]}
              variant="secondary"
              className="mt-5"
            >
              <ArrowLeft aria-hidden="true" className="size-4" />
              Back to all projects
            </ButtonLink>
          </div>
          <div className="min-w-0 lg:col-span-8">
            <p className="eyebrow flex justify-between border-b border-wire-strong pb-3 text-muted">
              <span>Drawing register</span>
              <span>{pad(projects.length)} drawings</span>
            </p>
            <ol>
              {projects.map((project, projectIndex) => {
                const isCurrent = project.slug === current.slug;
                return (
                  <li key={project.slug} className="border-b border-wire">
                    {isCurrent ? (
                      <div aria-current="page" className="flex items-center gap-5 py-5 text-fg">
                        <span className="w-20 shrink-0 font-mono text-[0.625rem] text-cyan">
                          {drawingNumber(projectIndex)}
                        </span>
                        <span className="font-medium">{project.title}</span>
                        <span className="eyebrow ml-auto text-cyan">Viewing</span>
                      </div>
                    ) : (
                      <Link
                        href={`/projects/${project.slug}`}
                        transitionTypes={["nav-forward"]}
                        className="group flex items-center gap-5 py-5 transition-colors hover:bg-cyan/[0.03]"
                      >
                        <span className="w-20 shrink-0 font-mono text-[0.625rem] text-muted">
                          {drawingNumber(projectIndex)}
                        </span>
                        <span className="font-medium text-fg/85 transition-colors group-hover:text-fg">
                          {project.title}
                        </span>
                        <span className="hidden min-w-0 truncate text-sm text-muted md:block">
                          {project.tagline}
                        </span>
                        <ArrowRight
                          aria-hidden="true"
                          className="ml-auto size-4 shrink-0 text-muted transition-[color,transform] duration-500 group-hover:translate-x-1 group-hover:text-cyan"
                        />
                      </Link>
                    )}
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </nav>
  );
}
