"use client";

import { useReducedMotion } from "motion/react";
import { AnimateView } from "motion/react-animate-view";
import type { ReactNode } from "react";
import { EASE_OUT_EXPO } from "./easing";

type Direction = "enter" | "exit";

const OFFSET = 48;

/**
 * Directional page transitions built on React's <ViewTransition> via Motion.
 * Links tagged "nav-forward" slide content left; "nav-back" slides it right.
 * Untagged navigations (browser back/forward) get a quick crossfade.
 */
function slide(types: string[], direction: Direction) {
  const forward = types.includes("nav-forward");
  const back = types.includes("nav-back");
  if (!forward && !back) return {};

  const sign = forward ? 1 : -1;
  const from = direction === "enter" ? OFFSET * sign : 0;
  const to = direction === "enter" ? 0 : -OFFSET * sign;

  return {
    opacity: direction === "enter" ? [0, 1] : [1, 0],
    transform: [`translateX(${from}px)`, `translateX(${to}px)`],
    transition: {
      duration: direction === "enter" ? 0.55 : 0.3,
      delay: direction === "enter" ? 0.08 : 0,
      ease: EASE_OUT_EXPO,
    },
  };
}

export function PageTransition({ children }: { children: ReactNode }) {
  const reduceMotion = useReducedMotion();

  return (
    <AnimateView
      enter={(types) => (reduceMotion ? {} : slide(types, "enter"))}
      exit={(types) => (reduceMotion ? {} : slide(types, "exit"))}
      transition={{ duration: reduceMotion ? 0 : 0.35, ease: EASE_OUT_EXPO }}
    >
      {children}
    </AnimateView>
  );
}

/** Shares a project cover between the gallery card and its details page. */
export function SharedCover({ name, children }: { name: string; children: ReactNode }) {
  const reduceMotion = useReducedMotion();

  return (
    <AnimateView name={name} transition={{ duration: reduceMotion ? 0 : 0.7, ease: EASE_OUT_EXPO }}>
      {children}
    </AnimateView>
  );
}
