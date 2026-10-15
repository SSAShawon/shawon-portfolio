"use client";

import { LazyMotion, MotionConfig } from "motion/react";
import type { ReactNode } from "react";
import { EASE_OUT_EXPO } from "./easing";

const loadFeatures = () => import("./features").then((mod) => mod.default);

/**
 * App-wide Motion setup:
 * - LazyMotion keeps animation features out of the critical bundle.
 * - reducedMotion="user" disables transform/layout animations for visitors who
 *   ask their OS for reduced motion (opacity fades remain).
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user" transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}>
        {children}
      </MotionConfig>
    </LazyMotion>
  );
}
