import { cn } from "@/lib/utils";

type CoverFallbackProps = {
  title: string;
  drawingNo: string;
  className?: string;
};

/**
 * Shown when a project's cover image is missing, so a card never renders a
 * broken image: a hatched "awaiting artwork" sheet with the drawing number.
 */
export function CoverFallback({ title, drawingNo, className }: CoverFallbackProps) {
  return (
    <div
      role="img"
      aria-label={`${title} — cover image coming soon`}
      className={cn("@container absolute inset-0 overflow-hidden bg-navy", className)}
    >
      <div className="hatch absolute inset-0 [--hatch-color:rgb(34_211_238/0.08)] [--hatch-gap:10px]" />
      <div className="bg-grid absolute inset-0 opacity-80 [--grid-size:2rem]" />
      <svg
        aria-hidden="true"
        className="absolute inset-[8%] size-[84%] overflow-visible"
        fill="none"
        stroke="rgb(34 211 238 / 0.3)"
      >
        <rect x="0" y="0" width="100%" height="100%" strokeDasharray="6 4" />
        <line x1="0" y1="0" x2="100%" y2="100%" />
        <line x1="100%" y1="0" x2="0" y2="100%" />
      </svg>
      <div aria-hidden="true" className="absolute inset-0 grid place-items-center p-[8cqw] text-center">
        <div className="border border-wire bg-ink px-[4cqw] py-[3cqw]">
          <span className="eyebrow block text-cyan">{drawingNo} · Artwork pending</span>
          <span className="mt-[1.4cqw] block font-display text-[clamp(1.1rem,5cqw,2.6rem)] leading-[1.05] tracking-[-0.05em] text-fg">
            {title}
          </span>
        </div>
      </div>
    </div>
  );
}
