import { cn } from "@/lib/utils";

/**
 * "S" monogram in a selected box + lowercase mono name with a cursor.
 * The monogram and cursor are drawn (not text), so the visible label is just
 * the name — matching the accessible name of the links that wrap it.
 */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 text-[0.95rem]", className)}>
      <span
        aria-hidden="true"
        className="relative grid size-[1.85em] place-items-center border border-wire-strong text-cyan"
      >
        <svg viewBox="0 0 16 16" className="size-[1.05em]" fill="none">
          <path
            d="M11.6 4.7C11 3.7 9.8 3.1 8.1 3.1c-2.2 0-3.6 1.1-3.6 2.7 0 1.6 1.2 2.2 3.4 2.7 1.9.4 2.8.9 2.8 2 0 1.2-1.1 1.9-2.9 1.9-1.7 0-2.9-.7-3.5-1.8"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="square"
          />
        </svg>
        <span className="absolute -right-[3px] -top-[3px] size-[5px] bg-cyan" />
        <span className="absolute -bottom-[3px] -left-[3px] size-[5px] bg-cyan" />
      </span>
      <span className="inline-flex items-baseline font-mono font-semibold leading-none tracking-[-0.04em] text-fg">
        shawon
        <span
          aria-hidden="true"
          className="ml-[0.08em] inline-block h-[0.12em] w-[0.5em] animate-blink bg-cyan"
        />
      </span>
    </span>
  );
}
