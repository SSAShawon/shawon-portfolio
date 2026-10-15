"use client";

import * as m from "motion/react-m";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type StampProps = {
  children: ReactNode;
  tone?: "cyan" | "violet";
  className?: string;
  /** Final rotation in degrees. */
  rotate?: number;
};

/** A rubber stamp that presses onto the sheet when scrolled into view. */
export function Stamp({ children, tone = "cyan", className, rotate = -6 }: StampProps) {
  return (
    <m.span
      data-reveal
      initial={{ opacity: 0, scale: 1.45, rotate: rotate - 8 }}
      whileInView={{ opacity: 1, scale: 1, rotate }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ type: "spring", stiffness: 520, damping: 26, mass: 0.9, delay: 0.25 }}
      className={cn(
        "inline-flex select-none items-center gap-2 border-2 px-2.5 py-1 font-mono text-[0.6875rem] font-semibold uppercase leading-none tracking-[0.14em] [font-stretch:87.5%]",
        "ring-1 ring-current/45 ring-offset-2 ring-offset-navy",
        tone === "cyan" ? "border-cyan/80 text-cyan" : "border-violet-soft/80 text-violet-soft",
        className,
      )}
    >
      {children}
    </m.span>
  );
}
