"use client";

import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { EASE_IN_OUT_QUART } from "./easing";

type PlotRevealProps = {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  delay?: number;
  duration?: number;
  /** Show the glowing plotter head that rides along the reveal edge. */
  head?: boolean;
  as?: "div" | "figure" | "li" | "span";
};

const VIEWPORT = { once: true, margin: "0px 0px -10% 0px" } as const;

/**
 * Reveals content left → right like a plotter drawing a sheet: a clip-path
 * sweep led by a thin cyan scan line. Instant under reduced motion; visible
 * without JavaScript via the [data-reveal] noscript rule.
 */
export function PlotReveal({
  children,
  className,
  style,
  delay = 0,
  duration = 1.15,
  head = true,
  as = "div",
}: PlotRevealProps) {
  const reduceMotion = useReducedMotion();
  const Element = m[as] as typeof m.div;
  const transition = { duration: reduceMotion ? 0 : duration, delay, ease: EASE_IN_OUT_QUART };

  return (
    <Element
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
      className={cn("relative", className)}
      style={style}
    >
      <m.div
        data-reveal
        className="h-full"
        variants={{
          hidden: { clipPath: "inset(-2% 100% -2% 0%)" },
          visible: {
            clipPath: "inset(-2% 0% -2% 0%)",
            transition,
            transitionEnd: { clipPath: "none" },
          },
        }}
      >
        {children}
      </m.div>
      {/* Always rendered so server and client markup match; hidden by CSS for reduced motion. */}
      {head && (
        <m.span
          aria-hidden="true"
          data-scan=""
          className="plot-head top-0 bottom-0"
          variants={{
            hidden: { left: "0%", opacity: 0 },
            visible: {
              left: ["0%", "100%"],
              opacity: [1, 1, 0],
              transition: { ...transition, opacity: { ...transition, times: [0, 0.85, 1] } },
            },
          }}
        />
      )}
    </Element>
  );
}
