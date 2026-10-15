import { PenLine } from "lucide-react";
import type { ReactNode } from "react";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

type PlaceholderProps = {
  children: ReactNode;
  /** Where to configure it, shown as a tooltip, e.g. "data/site.ts". */
  hint?: string;
  className?: string;
};

/**
 * A redline markup for content that hasn't been provided yet.
 * Hidden entirely when `site.showPlaceholders` is false.
 */
export function Placeholder({ children, hint, className }: PlaceholderProps) {
  if (!site.showPlaceholders) return null;

  return (
    <span
      data-placeholder=""
      title={hint}
      className={cn(
        "inline-flex max-w-full items-center gap-1.5 border border-dashed border-violet-soft/50 bg-violet/[0.08] px-2 py-1 font-mono text-[0.6875rem] leading-none tracking-[0.01em] text-violet-soft [font-stretch:87.5%]",
        className,
      )}
    >
      <PenLine aria-hidden="true" className="size-3 shrink-0" strokeWidth={1.75} />
      <span className="sr-only">Placeholder: </span>
      <span className="min-w-0 truncate">{children}</span>
    </span>
  );
}
