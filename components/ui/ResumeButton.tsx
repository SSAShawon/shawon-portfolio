"use client";

import { Download } from "lucide-react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { useEffect, useId, useState } from "react";
import { cn } from "@/lib/utils";
import { Button, ButtonLink, type ButtonSize, type ButtonVariant } from "./Button";

type ResumeButtonProps = {
  /** Resolved on the server: the PDF path if the file exists, otherwise null. */
  href: string | null;
  downloadName: string;
  openInNewTab?: boolean;
  label?: string;
  /** Accessible name when the visible label is shortened (e.g. "Resume"). */
  accessibleLabel?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Classes for the button itself. */
  className?: string;
  /** Classes for the outer wrapper (layout / responsive visibility). */
  wrapperClassName?: string;
  /** Which edge the "coming soon" note aligns to. */
  align?: "start" | "end";
  /** Hide the "pending" chip (for very compact placements). */
  compact?: boolean;
};

/**
 * One-click resume download once public/resume/… exists. Until then it stays
 * visible and clickable, and explains that the PDF hasn't been added yet —
 * it never links to a missing file.
 */
export function ResumeButton({
  href,
  downloadName,
  openInNewTab = false,
  label = "Download Resume",
  accessibleLabel,
  variant = "accent",
  size = "md",
  className,
  wrapperClassName,
  align = "start",
  compact = false,
}: ResumeButtonProps) {
  const [notice, setNotice] = useState(false);
  const statusId = useId();

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(false), 4500);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const icon = (
    <Download
      aria-hidden="true"
      strokeWidth={1.75}
      className={cn(
        "size-4 shrink-0 transition-transform duration-500 group-hover/btn:translate-y-0.5",
        variant === "primary" ? "text-ink" : "text-violet-soft",
      )}
    />
  );

  // Layout/visibility classes go on a wrapper so they never fight the
  // button's own display utilities.
  const wrapper = cn("relative", wrapperClassName ?? "inline-flex");

  if (href) {
    return (
      <span className={wrapper}>
        <ButtonLink
          href={href}
          variant={variant}
          size={size}
          className={className}
          aria-label={accessibleLabel}
          {...(openInNewTab ? { external: true } : { download: downloadName })}
        >
          {icon}
          {label}
        </ButtonLink>
      </span>
    );
  }

  return (
    <span className={wrapper}>
      <Button
        variant={variant}
        size={size}
        className={className}
        onClick={() => setNotice(true)}
        aria-describedby={statusId}
        aria-label={accessibleLabel ? `${accessibleLabel} (coming soon)` : undefined}
      >
        {icon}
        {label}
        {!compact && (
          <span
            aria-hidden="true"
            className="border border-dashed border-current/40 px-1.5 py-[3px] text-[0.5625rem] leading-none tracking-[0.14em] opacity-70"
          >
            Pending
          </span>
        )}
        {!accessibleLabel && <span className="sr-only"> (coming soon)</span>}
      </Button>
      <span
        id={statusId}
        role="status"
        className={cn(
          "pointer-events-none absolute top-full z-30 mt-3 w-max max-w-[18rem]",
          align === "end" ? "right-0" : "left-0",
        )}
      >
        <AnimatePresence>
          {notice && (
            <m.span
              key="notice"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.35 }}
              className="block border border-violet-soft/50 bg-ink px-3.5 py-3 text-left text-sm leading-snug text-fg shadow-[0_20px_60px_-20px_rgb(0_0_0/0.8)]"
            >
              <span className="eyebrow mb-1.5 block text-violet-soft">Note</span>
              The resume PDF hasn’t been added yet — check back soon.
            </m.span>
          )}
        </AnimatePresence>
      </span>
    </span>
  );
}
