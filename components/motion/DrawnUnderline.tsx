"use client";

import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { cn } from "@/lib/utils";

/** A hand-drawn redline stroke that draws itself when scrolled into view. */
export function DrawnUnderline({ className, delay = 0.3 }: { className?: string; delay?: number }) {
  const reduceMotion = useReducedMotion();

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 300 14"
      preserveAspectRatio="none"
      className={cn("block overflow-visible", className)}
      fill="none"
    >
      <m.path
        d="M3 9C60 4 120 3 170 5.5S260 10 297 6M40 12.5C110 9.5 190 9 250 10.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        transition={{ duration: reduceMotion ? 0 : 1.1, delay, ease: [0.65, 0, 0.35, 1] }}
      />
    </svg>
  );
}
