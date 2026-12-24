import { ArrowUpRight, Briefcase, GraduationCap, HandHeart, Users } from "lucide-react";
import { CropMarks } from "@/components/blueprint/CropMarks";
import { SheetHeading } from "@/components/blueprint/SheetHeading";
import { BlankSheetCross } from "@/components/motion/BlankSheetCross";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonArrow, ButtonLink } from "@/components/ui/Button";
import { TechTags } from "@/components/ui/TechTags";
import { experience } from "@/data/experience";
import type { ExperienceEntry, ExperienceType } from "@/lib/types";
import { isHttpUrl, pad } from "@/lib/utils";

const TYPES: Record<ExperienceType, { label: string; icon: typeof Briefcase }> = {
  employment: { label: "Employment", icon: Briefcase },
  internship: { label: "Internship", icon: GraduationCap },
  volunteering: { label: "Volunteering", icon: HandHeart },
  leadership: { label: "Leadership", icon: Users },
};

export function Experience() {
  const hasEntries = experience.length > 0;

  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      tabIndex={-1}
      className="relative border-t border-wire py-24 md:py-32"
    >
      <div className="shell">
        <SheetHeading
          id="experience"
          title={hasEntries ? "Where I’ve *contributed.*" : "Experience, *in progress.*"}
          aside={hasEntries ? `${experience.length} entries` : "Reserved"}
          intro={
            hasEntries
              ? "Roles, internships, volunteering and leadership — and what I took away from each."
              : undefined
          }
        />
        {hasEntries ? <WorkOrders entries={experience} /> : <BlankSheet />}
      </div>
    </section>
  );
}

/** Honest empty state: a sheet deliberately left blank, ready to be filled. */
function BlankSheet() {
  return (
    <Reveal className="relative mt-16 md:mt-24">
      <div className="relative overflow-hidden border border-dashed border-wire-strong px-5 py-14 sm:px-10 md:py-20">
        <BlankSheetCross />
        <CropMarks size="size-4" />

        <div className="relative mx-auto max-w-2xl border border-wire bg-navy px-6 py-10 text-center sm:px-10 md:py-12">
          <p className="eyebrow text-cyan">Sheet 05 — Status: open</p>
          <p className="mt-6 font-display text-[clamp(1.35rem,3.4vw,2.3rem)] uppercase leading-[1.1] tracking-[-0.04em] text-fg">
            This sheet is intentionally left blank
          </p>
          <p aria-hidden="true" className="redline mt-2 text-[clamp(1.5rem,3vw,2.1rem)] [transform:rotate(-2deg)]">
            …for now.
          </p>
          <p className="mx-auto mt-6 max-w-lg leading-relaxed text-muted">
            Internships, volunteering, leadership roles and work experience will be logged here as
            they happen. Until then, my projects are the best way to see how I work.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <ButtonLink href="#projects" variant="primary">
              See my projects
              <ButtonArrow direction="down" />
            </ButtonLink>
            <ButtonLink href="#contact" variant="secondary">
              Get in touch
            </ButtonLink>
          </div>
        </div>

        <div className="relative mx-auto mt-10 max-w-2xl">
          <p className="eyebrow text-center text-muted">Reserved for</p>
          <ul className="mt-4 grid grid-cols-2 gap-px bg-wire p-px sm:grid-cols-4">
            {Object.values(TYPES).map(({ label, icon: Icon }, index) => (
              <li key={label} className="flex min-w-0 flex-col gap-4 bg-navy px-4 py-3.5">
                <span className="flex items-center justify-between gap-2">
                  <span aria-hidden="true" className="whitespace-nowrap font-mono text-[0.5625rem] text-cyan">
                    WO-{pad(index + 1)}
                  </span>
                  <Icon aria-hidden="true" strokeWidth={1.5} className="size-4 shrink-0 text-muted" />
                </span>
                <span className="text-sm text-fg/85">{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Reveal>
  );
}

/** Populated state: each entry is a numbered work order. */
function WorkOrders({ entries }: { entries: ExperienceEntry[] }) {
  return (
    <ol className="mt-16 space-y-8 md:mt-24">
      {entries.map((entry, index) => {
        const type = TYPES[entry.type];
        const Icon = type.icon;
        const orgUrl = isHttpUrl(entry.organizationUrl) ? entry.organizationUrl : null;

        return (
          <Reveal as="li" key={entry.id} className="border border-wire bg-ink/30">
            <div className="eyebrow flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-wire px-5 py-3 text-muted sm:px-7">
              <span className="text-cyan">WO-{pad(entries.length - index)}</span>
              <span className="inline-flex items-center gap-2 text-fg/85">
                <Icon aria-hidden="true" strokeWidth={1.6} className="size-3.5 text-violet-soft" />
                {type.label}
              </span>
              <span className="ml-auto font-mono text-fg">
                {entry.end ? `${entry.start} — ${entry.end}` : `From ${entry.start}`}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-8 px-5 py-8 sm:px-7 md:py-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-4">
                <h3 className="font-display text-title text-fg">{entry.role}</h3>
                <p className="mt-3 text-lg text-fg/85">
                  {orgUrl ? (
                    <a
                      href={orgUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-underline inline-flex items-center gap-1.5 hover:text-fg"
                    >
                      {entry.organization}
                      <ArrowUpRight aria-hidden="true" className="size-4 text-cyan" />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : (
                    entry.organization
                  )}
                </p>
                {entry.location && <p className="mt-2 text-sm text-muted">{entry.location}</p>}
              </div>

              <div className="min-w-0 lg:col-span-8">
                {entry.summary && <p className="max-w-2xl leading-relaxed text-muted">{entry.summary}</p>}
                <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-2">
                  <div>
                    <h4 className="eyebrow text-muted">Responsibilities</h4>
                    <ul className="mt-4 space-y-3">
                      {entry.responsibilities.map((item) => (
                        <li key={item} className="flex gap-3 leading-relaxed text-fg/85">
                          <span aria-hidden="true" className="mt-2.5 h-px w-3 shrink-0 bg-cyan" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  {entry.achievements && entry.achievements.length > 0 && (
                    <div>
                      <h4 className="eyebrow text-muted">Achievements</h4>
                      <ul className="mt-4 space-y-3">
                        {entry.achievements.map((item) => (
                          <li key={item} className="flex gap-3 leading-relaxed text-fg/85">
                            <span aria-hidden="true" className="mt-2.5 h-px w-3 shrink-0 bg-violet-soft" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
                {entry.stack && entry.stack.length > 0 && (
                  <TechTags
                    items={entry.stack}
                    className="mt-8"
                    label={`Technologies used at ${entry.organization}`}
                  />
                )}
              </div>
            </div>
          </Reveal>
        );
      })}
    </ol>
  );
}
