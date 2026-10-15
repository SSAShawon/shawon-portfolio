import { DRAWING_SET } from "@/data/navigation";
import { site } from "@/data/site";
import { CursorReadout } from "./CursorReadout";

const COLUMNS = ["A", "B", "C", "D", "E", "F", "G", "H"];
const ROWS = ["1", "2", "3", "4", "5", "6"];

/**
 * The fixed drawing frame around the viewport on large screens: margins with
 * zone markers and a CAD-style status bar. Purely decorative and never
 * intercepts the pointer.
 */
export function DrawingFrame() {
  return (
    <div
      aria-hidden="true"
      style={{ viewTransitionName: "drawing-frame" }}
      className="pointer-events-none fixed inset-0 z-40 hidden select-none lg:block"
    >
      {/* Margins */}
      <div className="absolute inset-x-0 top-0 h-[var(--frame)] bg-ink" />
      <div className="absolute inset-x-0 bottom-0 h-[var(--frame-b)] bg-ink" />
      <div className="absolute inset-y-0 left-0 w-[var(--frame)] bg-ink" />
      <div className="absolute inset-y-0 right-0 w-[var(--frame)] bg-ink" />

      {/* Border line */}
      <div className="absolute inset-[var(--frame)] bottom-[var(--frame-b)] border border-wire" />

      {/* Zone markers */}
      <div className="absolute inset-x-[var(--frame)] top-0 flex h-[var(--frame)]">
        {COLUMNS.map((column) => (
          <span
            key={column}
            className="flex flex-1 items-center justify-center border-l border-wire font-mono text-[0.5rem] leading-none text-muted/60 first:border-l-0"
          >
            {column}
          </span>
        ))}
      </div>
      <div className="absolute bottom-[var(--frame-b)] left-0 top-[var(--frame)] flex w-[var(--frame)] flex-col">
        {ROWS.map((row) => (
          <span
            key={row}
            className="flex flex-1 items-center justify-center border-t border-wire font-mono text-[0.5rem] leading-none text-muted/60 first:border-t-0"
          >
            {row}
          </span>
        ))}
      </div>
      <div className="absolute bottom-[var(--frame-b)] right-0 top-[var(--frame)] flex w-[var(--frame)] flex-col">
        {ROWS.map((row) => (
          <span
            key={row}
            className="flex flex-1 items-center justify-center border-t border-wire font-mono text-[0.5rem] leading-none text-muted/60 first:border-t-0"
          >
            {row}
          </span>
        ))}
      </div>

      {/* Status bar */}
      <div className="eyebrow absolute inset-x-[var(--frame)] bottom-0 flex h-[var(--frame-b)] items-center justify-between gap-6 px-3 text-[0.625rem] text-muted/85">
        <span className="truncate">
          <span className="text-cyan">{DRAWING_SET}</span> — {site.name} / Portfolio
        </span>
        <span className="hidden xl:inline">Units px · Grid 16 · Scale 1:1</span>
        <CursorReadout />
      </div>
    </div>
  );
}
