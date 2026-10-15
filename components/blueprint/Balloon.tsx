import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type BalloonProps = {
  children: ReactNode;
  className?: string;
  tone?: "cyan" | "violet" | "muted";
  size?: "sm" | "md" | "lg";
};

/** A numbered callout balloon, as used to tag parts on a drawing. */
export function Balloon({ children, className, tone = "cyan", size = "md" }: BalloonProps) {
  return (
    <span
      className={cn(
        "inline-grid shrink-0 place-items-center rounded-full border font-mono leading-none tabular-nums",
        size === "sm" && "size-6 text-[0.5625rem]",
        size === "md" && "size-8 text-[0.625rem]",
        size === "lg" && "size-11 text-xs",
        tone === "cyan" && "border-wire-strong text-cyan",
        tone === "violet" && "border-violet-soft/60 text-violet-soft",
        tone === "muted" && "border-line-strong text-muted",
        className,
      )}
    >
      {children}
    </span>
  );
}
