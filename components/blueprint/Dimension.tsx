"use client";

import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import type { ReactNode } from "react";
import { EASE_IN_OUT_QUART } from "@/components/motion/easing";
import { cn } from "@/lib/utils";

type DimensionProps = {
  /** Text in the gap of the dimension line, e.g. "1 240 PX". */
  label?: ReactNode;
  className?: string;
  /** Draw the line in when it scrolls into view (default) or on mount. */
  trigger?: "view" | "mount";
  delay?: number;
};

const VIEWPORT = { once: true, margin: "0px 0px -8% 0px" } as const;

/**
 * A horizontal engineering dimension: extension ticks, arrowheads and a
 * label sitting in a gap. Purely decorative (aria-hidden).
 */
export function Dimension({ label, className, trigger = "view", delay = 0 }: DimensionProps) {
  const reduceMotion = useReducedMotion();
  const animate = { scaleX: 1, opacity: 1 };
  const motionProps =
    trigger === "view"
      ? { whileInView: animate, viewport: VIEWPORT }
      : { animate };
  const transition = { duration: reduceMotion ? 0 : 1.1, delay, ease: EASE_IN_OUT_QUART };

  return (
    <span aria-hidden="true" className={cn("flex items-center text-wire-strong", className)}>
      <span className="h-3 w-px shrink-0 bg-current" />
      <m.span
        data-reveal
        className="flex min-w-0 flex-1 items-center"
        style={{ transformOrigin: "center" }}
        initial={{ scaleX: 0, opacity: 0 }}
        transition={transition}
        {...motionProps}
      >
        <Arrowhead direction="left" />
        <span className="h-px min-w-3 flex-1 bg-current" />
        {label !== undefined && (
          <span className="eyebrow shrink-0 px-2.5 text-cyan tabular-nums">{label}</span>
        )}
        <span className="h-px min-w-3 flex-1 bg-current" />
        <Arrowhead direction="right" />
      </m.span>
      <span className="h-3 w-px shrink-0 bg-current" />
    </span>
  );
}

export function Arrowhead({
  direction,
  className,
}: {
  direction: "left" | "right" | "up" | "down";
  className?: string;
}) {
  const paths = {
    left: "M0 3 7 0.5v5z",
    right: "M7 3 0 0.5v5z",
    up: "M3 0 0.5 7h5z",
    down: "M3 7 0.5 0h5z",
  } as const;
  const vertical = direction === "up" || direction === "down";
  return (
    <svg
      aria-hidden="true"
      viewBox={vertical ? "0 0 6 7" : "0 0 7 6"}
      className={cn("shrink-0 fill-current", vertical ? "h-[7px] w-1.5" : "h-1.5 w-[7px]", className)}
    >
      <path d={paths[direction]} />
    </svg>
  );
}
