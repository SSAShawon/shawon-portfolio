import { SheetHeading } from "@/components/blueprint/SheetHeading";
import { Stamp } from "@/components/blueprint/Stamp";
import { Reveal } from "@/components/motion/Reveal";
import { Placeholder } from "@/components/ui/Placeholder";
import { education } from "@/data/education";
import { site } from "@/data/site";
import type { EducationEntry } from "@/lib/types";
import { cn } from "@/lib/utils";
import { RevisionAxis } from "./RevisionAxis";

const STATUS_LABEL: Record<EducationEntry["status"], string> = {
  ongoing: "In progress",
  completed: "Completed",
};

/** Oldest entry is revision A; the current degree is the latest revision. */
function revisionOf(index: number, total: number): string {
  return String.fromCharCode(65 + (total - 1 - index));
}

/** "Bachelor of Science (BSc)" → "BSc". */
function shortName(qualification: string): string {
  return qualification.match(/\(([^)]+)\)/)?.[1] ?? qualification.split(" ")[0] ?? qualification;
}

export function Education() {
  const total = education.length;

  return (
    <section
      id="education"
      aria-labelledby="education-title"
      tabIndex={-1}
      className="relative border-t border-wire py-24 md:py-32"
    >
      <div className="shell">
        <SheetHeading
          id="education"
          title="Learning, *formally.*"
          aside={`${total} revisions`}
          intro="The academic foundation behind my work — currently studying for a degree in Computer Science and Engineering."
        />

        <RevisionAxis
          className="mt-16 md:mt-24"
          nodes={[...education]
            .map((entry, index) => ({
              id: entry.id,
              rev: revisionOf(index, total),
              name: shortName(entry.qualification),
              ongoing: entry.status === "ongoing",
            }))
            .reverse()}
        />

        <div className="mt-12 md:mt-16">
          {/* Column headings (desktop) */}
          <div
            aria-hidden="true"
            className="eyebrow hidden grid-cols-[7rem_minmax(0,1fr)_minmax(0,29rem)_9rem] gap-x-8 border-b border-wire-strong pb-3 text-muted lg:grid"
          >
            <span>Rev</span>
            <span>Description</span>
            <span className="grid grid-cols-[12rem_minmax(0,1fr)] gap-x-8">
              <span>Period</span>
              <span>Institution · Result</span>
            </span>
            <span className="text-right">Status</span>
          </div>

          <ol>
            {education.map((entry, index) => (
              <EducationRow
                key={entry.id}
                entry={entry}
                rev={revisionOf(index, total)}
                current={index === 0}
              />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function EducationRow({
  entry,
  rev,
  current,
}: {
  entry: EducationEntry;
  rev: string;
  current: boolean;
}) {
  const ongoing = entry.status === "ongoing";

  return (
    <Reveal
      as="li"
      className={cn(
        "relative grid grid-cols-[4.5rem_minmax(0,1fr)] gap-x-5 gap-y-6 border-b border-wire py-9 sm:grid-cols-[6rem_minmax(0,1fr)] lg:grid-cols-[7rem_minmax(0,1fr)_minmax(0,29rem)_9rem] lg:items-start lg:gap-x-8 lg:py-11",
        current && "lg:bg-[linear-gradient(90deg,rgb(34_211_238/0.05),transparent_60%)]",
      )}
    >
      {current && (
        <span aria-hidden="true" className="absolute inset-y-0 left-0 w-px bg-cyan lg:-left-4" />
      )}

      {/* Revision letter */}
      <p className="row-span-2 lg:row-span-1">
        <span className="sr-only">Revision {rev}</span>
        <span
          aria-hidden="true"
          className={cn(
            "text-outline block font-mono text-[clamp(3.5rem,8vw,5.5rem)] font-extrabold leading-[0.8] [font-stretch:112.5%]",
            current && "[--outline-color:rgb(34_211_238/0.8)]",
          )}
        >
          {rev}
        </span>
      </p>

      {/* Description */}
      <div className="min-w-0">
        <p className="eyebrow text-cyan">{current ? "Current revision" : `Revision ${rev}`}</p>
        <h3 className="mt-3 font-display text-title text-fg">{entry.qualification}</h3>
        {entry.field ? (
          <p className="mt-2 text-lg text-fg/80">{entry.field}</p>
        ) : (
          site.showPlaceholders && (
            <p className="mt-3">
              <Placeholder hint="data/education.ts">Add subject or group</Placeholder>
            </p>
          )
        )}
        {entry.highlights && entry.highlights.length > 0 && (
          <ul aria-label="Highlights" className="mt-5 flex flex-wrap gap-1.5">
            {entry.highlights.map((item) => (
              <li key={item} className="border border-wire px-2.5 py-1 text-sm text-fg/80">
                {item}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Specs: period, institution, result */}
      <dl className="col-start-2 grid min-w-0 grid-cols-1 gap-4 xs:grid-cols-2 lg:col-start-auto lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-x-8">
        <div className="min-w-0 lg:row-span-2">
          <dt className="eyebrow text-muted lg:sr-only">Period</dt>
          <dd className="mt-1.5 lg:mt-0">
            <Period entry={entry} />
          </dd>
        </div>
        <Detail label="Institution" value={entry.institution} placeholder="Add institution" />
        <Detail label="Result" value={entry.result} placeholder="Add result" />
      </dl>

      {/* Status stamp */}
      <div className="col-start-2 lg:col-start-auto lg:flex lg:justify-end lg:pt-2">
        <Stamp tone={ongoing ? "cyan" : "violet"} rotate={ongoing ? -5 : -3}>
          {ongoing && <span aria-hidden="true" className="size-1.5 rounded-full bg-cyan" />}
          {STATUS_LABEL[entry.status]}
        </Stamp>
      </div>
    </Reveal>
  );
}

function Period({ entry }: { entry: EducationEntry }) {
  const { start, end } = entry.period;
  const ongoing = entry.status === "ongoing";

  let text: string | null = null;
  if (start && end) text = `${start} — ${end}`;
  else if (start && ongoing) text = `${start} — Present`;
  else if (start) text = `From ${start}`;
  else if (end) text = ongoing ? `Until ${end}` : `Completed ${end}`;

  if (text) {
    return <span className="font-mono text-sm text-fg [font-stretch:87.5%]">{text}</span>;
  }
  return (
    <Placeholder hint="Add `period` in data/education.ts">
      {ongoing ? "Start year — Present" : "Add study period"}
    </Placeholder>
  );
}

function Detail({
  label,
  value,
  placeholder,
}: {
  label: string;
  value: string | null;
  placeholder: string;
}) {
  if (!value && !site.showPlaceholders) return null;
  return (
    <div className="min-w-0">
      <dt className="eyebrow text-muted">{label}</dt>
      <dd className="mt-1.5 text-fg">
        {value ?? <Placeholder hint="data/education.ts">{placeholder}</Placeholder>}
      </dd>
    </div>
  );
}
