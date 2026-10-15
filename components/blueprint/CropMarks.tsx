import { cn } from "@/lib/utils";

type CropMarksProps = {
  className?: string;
  /** Size class of each mark, e.g. "size-3". */
  size?: string;
  /** Border colour class. */
  tone?: string;
};

/**
 * L-shaped registration marks just outside a box's corners (decorative).
 * The parent must be `relative`.
 */
export function CropMarks({ className, size = "size-3", tone = "border-wire-strong" }: CropMarksProps) {
  const base = cn("absolute", size, tone);
  return (
    <span aria-hidden="true" className={cn("pointer-events-none absolute inset-0", className)}>
      <span className={cn(base, "left-0 top-0 -translate-x-full -translate-y-full border-b border-r")} />
      <span className={cn(base, "right-0 top-0 translate-x-full -translate-y-full border-b border-l")} />
      <span className={cn(base, "bottom-0 left-0 -translate-x-full translate-y-full border-r border-t")} />
      <span className={cn(base, "bottom-0 right-0 translate-x-full translate-y-full border-l border-t")} />
    </span>
  );
}

/** Small CAD grips at the inside corners of a selected box (decorative). */
export function Grips({ className, tone = "bg-cyan" }: { className?: string; tone?: string }) {
  const base = cn("absolute size-[5px]", tone);
  return (
    <span aria-hidden="true" className={cn("pointer-events-none absolute inset-0", className)}>
      <span className={cn(base, "-left-[2px] -top-[2px]")} />
      <span className={cn(base, "-right-[2px] -top-[2px]")} />
      <span className={cn(base, "-bottom-[2px] -left-[2px]")} />
      <span className={cn(base, "-bottom-[2px] -right-[2px]")} />
    </span>
  );
}
