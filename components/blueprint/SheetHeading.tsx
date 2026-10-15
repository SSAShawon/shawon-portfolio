import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { TypeText } from "@/components/motion/TypeText";
import { navItems, sheetNumber, sheetTitle, type SectionId } from "@/data/navigation";
import { cn, pad } from "@/lib/utils";
import { Dimension } from "./Dimension";

type SheetHeadingProps = {
  /** Section id — sets the heading id (`${id}-title`) and the sheet number. */
  id: SectionId;
  /** Heading text. Wrap words in *asterisks* for a handwritten redline. */
  title: string;
  intro?: ReactNode;
  /** Short note on the right of the sheet rule, e.g. "3 drawings". */
  aside?: ReactNode;
  className?: string;
};

/**
 * Section heading styled as the top of a drawing sheet: sheet number, drawing
 * title and a dimension rule, then the typed heading and intro.
 */
export function SheetHeading({ id, title, intro, aside, className }: SheetHeadingProps) {
  const number = sheetNumber(id);

  return (
    <header className={cn("grid grid-cols-1 gap-y-9 lg:grid-cols-12 lg:gap-x-12", className)}>
      <div className="eyebrow flex min-w-0 items-center gap-3 text-muted lg:col-span-12">
        <span className="shrink-0 border border-wire-strong bg-navy px-2 py-1 text-cyan">
          Sheet {number}
        </span>
        <span className="shrink-0 text-fg/85">{sheetTitle(id)}</span>
        <Dimension className="min-w-8 flex-1" />
        <span className="hidden shrink-0 sm:inline">
          {aside ?? (
            <>
              {number} / {pad(navItems.length)}
            </>
          )}
        </span>
      </div>

      <h2 id={`${id}-title`} className="font-display text-display text-fg lg:col-span-8">
        <TypeText text={title} />
      </h2>

      {intro && (
        <Reveal delay={0.15} className="max-w-xl text-lead text-muted lg:col-span-4 lg:self-end">
          {typeof intro === "string" ? <p>{intro}</p> : intro}
        </Reveal>
      )}
    </header>
  );
}
