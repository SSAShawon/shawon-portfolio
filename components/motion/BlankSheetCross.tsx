"use client";

import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";

/**
 * Two diagonals across a blank sheet, drawn in on scroll. No viewBox, so the
 * percentage coordinates stretch while the stroke stays a crisp 1px.
 */
export function BlankSheetCross() {
  const reduceMotion = useReducedMotion();
  const line = {
    hidden: { pathLength: 0 },
    visible: {
      pathLength: 1,
      transition: { duration: reduceMotion ? 0 : 1.6, ease: [0.65, 0, 0.35, 1] as const },
    },
  };

  return (
    <m.svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 size-full"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
    >
      <m.line x1="0" y1="0" x2="100%" y2="100%" variants={line} stroke="rgb(34 211 238 / 0.22)" />
      <m.line x1="100%" y1="0" x2="0" y2="100%" variants={line} stroke="rgb(34 211 238 / 0.22)" />
    </m.svg>
  );
}
