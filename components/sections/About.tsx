import { Fragment } from "react";
import { Balloon } from "@/components/blueprint/Balloon";
import { SheetHeading } from "@/components/blueprint/SheetHeading";
import { StickyWhenFits } from "@/components/layout/StickyWhenFits";
import { DrawnUnderline } from "@/components/motion/DrawnUnderline";
import { PlotReveal } from "@/components/motion/PlotReveal";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { Placeholder } from "@/components/ui/Placeholder";
import { about, type AboutChapter } from "@/data/about";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

export function About() {
  const spec = [
    { label: "Name", value: site.fullName },
    { label: "Designation", value: site.roles.join(" · ") },
    ...about.facts,
  ];

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      tabIndex={-1}
      className="relative py-24 md:py-32"
    >
      <div className="shell">
        <SheetHeading id="about" title={about.heading} intro={about.intro} aside="Who I am" />

        <div className="mt-16 grid grid-cols-1 gap-x-14 gap-y-16 md:mt-24 lg:grid-cols-12">
          {/* Specification + redline */}
          <div className="min-w-0 lg:col-span-5">
            <StickyWhenFits className="lg:sticky lg:top-[calc(var(--header-h)+2.5rem)]">
              <PlotReveal>
                <p className="eyebrow mb-3 flex items-center justify-between gap-4 text-muted">
                  <span>Part specification</span>
                  <span className="text-cyan">Tab. 02-A</span>
                </p>
                <dl className="grid grid-cols-[7.25rem_minmax(0,1fr)] gap-px bg-wire p-px sm:grid-cols-[9rem_minmax(0,1fr)]">
                  {spec.map((row) => (
                    <Fragment key={row.label}>
                      <dt className="eyebrow flex items-center bg-navy px-3 py-3.5 text-muted">
                        {row.label}
                      </dt>
                      <dd className="flex items-center bg-navy px-3.5 py-3 text-[0.95rem] leading-snug text-fg">
                        {row.value}
                      </dd>
                    </Fragment>
                  ))}
                  {(site.location || site.showPlaceholders) && (
                    <>
                      <dt className="eyebrow flex items-center bg-navy px-3 py-3.5 text-muted">
                        Based in
                      </dt>
                      <dd className="flex min-w-0 items-center bg-navy px-3.5 py-3 text-[0.95rem] text-fg">
                        {site.location ?? (
                          <Placeholder hint="Set `location` in data/site.ts">
                            Add your city
                          </Placeholder>
                        )}
                      </dd>
                    </>
                  )}
                </dl>
              </PlotReveal>

              <Reveal as="figure" delay={0.1} className="relative mt-14 max-w-[30rem] pl-1">
                <span aria-hidden="true" className="eyebrow mb-4 block text-violet-soft">
                  Redline —
                </span>
                <blockquote className="redline text-[clamp(1.45rem,2.3vw,1.9rem)] leading-[1.32] [transform:rotate(-1.2deg)]">
                  <p>“{about.quote}”</p>
                </blockquote>
                <DrawnUnderline className="mt-3 h-3 w-2/3 text-violet-soft/80" />
                <figcaption className="eyebrow mt-4 text-muted">— {site.name}</figcaption>
              </Reveal>
            </StickyWhenFits>
          </div>

          {/* General notes */}
          <div className="min-w-0 lg:col-span-7">
            <p className="eyebrow flex items-center gap-3 text-muted">
              <span className="shrink-0">General notes</span>
              <span aria-hidden="true" className="dashed-x h-px flex-1" />
              <span className="shrink-0 text-cyan">{about.chapters.length} notes</span>
            </p>
            <ol className="mt-2">
              {about.chapters.map((chapter, index) => (
                <Reveal
                  as="li"
                  key={chapter.title}
                  className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-4 border-b border-wire py-9 last:border-b-0 md:grid-cols-[3.5rem_minmax(0,1fr)] md:py-11"
                >
                  <Balloon className="mt-0.5">{index + 1}</Balloon>
                  <div className="min-w-0">
                    <h3 className="font-display text-title text-fg">{chapter.title}</h3>
                    <p className="mt-4 max-w-[40rem] text-[1.0625rem] leading-[1.75] text-muted">
                      {chapter.body}
                    </p>
                    {chapter.tags && <ChapterTags kind={chapter.tags} />}
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

type TagKind = NonNullable<AboutChapter["tags"]>;

/** Accessible names for the tag lists (also used in placeholders). */
const TAG_LABELS: Record<TagKind, string> = {
  interests: "Interests",
  learning: "Learning approach",
  hobbies: "Hobbies",
};

function ChapterTags({ kind }: { kind: TagKind }) {
  const items = about[kind];
  const label = TAG_LABELS[kind];

  if (items.length === 0) {
    return (
      <div className="mt-6">
        <Placeholder hint={`Add ${kind} in data/about.ts`}>
          Add your {label.toLowerCase()} in data/about.ts
        </Placeholder>
      </div>
    );
  }

  return (
    <RevealGroup as="ul" stagger={0.06} className="mt-6 flex flex-wrap gap-2" aria-label={label}>
      {items.map((item) => (
        <RevealItem
          as="li"
          key={item}
          y={10}
          className="inline-flex items-center gap-2.5 border border-wire bg-ink/30 px-3 py-1.5 text-sm text-fg/85"
        >
          <span
            aria-hidden="true"
            className={cn("size-1.5", kind === "learning" ? "bg-violet-soft" : "bg-cyan")}
          />
          {item}
        </RevealItem>
      ))}
    </RevealGroup>
  );
}
