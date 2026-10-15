"use client";

import * as m from "motion/react-m";
import type { CSSProperties, ReactNode } from "react";
import { EASE_OUT_EXPO } from "./easing";

const elements = {
  article: m.article,
  aside: m.aside,
  blockquote: m.blockquote,
  dd: m.dd,
  div: m.div,
  dl: m.dl,
  figure: m.figure,
  footer: m.footer,
  header: m.header,
  li: m.li,
  ol: m.ol,
  p: m.p,
  span: m.span,
  ul: m.ul,
};

type RevealTag = keyof typeof elements;

const VIEWPORT = { once: true, margin: "0px 0px -12% 0px" } as const;

type BaseProps = {
  as?: RevealTag;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  id?: string;
  "aria-label"?: string;
  "aria-labelledby"?: string;
};

type RevealProps = BaseProps & {
  delay?: number;
  /** Vertical offset in px before the element is revealed. */
  y?: number;
};

/** Fades and lifts its content into view once, when scrolled into the viewport. */
export function Reveal({ as = "div", delay = 0, y = 28, children, ...rest }: RevealProps) {
  const Element = elements[as] as typeof m.div;
  return (
    <Element
      data-reveal
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: 0.9, delay, ease: EASE_OUT_EXPO }}
      {...rest}
    >
      {children}
    </Element>
  );
}

type RevealGroupProps = BaseProps & {
  stagger?: number;
  delay?: number;
};

/** Staggers the reveal of its <RevealItem> children. */
export function RevealGroup({
  as = "div",
  stagger = 0.08,
  delay = 0,
  children,
  ...rest
}: RevealGroupProps) {
  const Element = elements[as] as typeof m.div;
  return (
    <Element
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: stagger, delayChildren: delay } },
      }}
      {...rest}
    >
      {children}
    </Element>
  );
}

type RevealItemProps = BaseProps & { y?: number };

export function RevealItem({ as = "div", y = 24, children, ...rest }: RevealItemProps) {
  const Element = elements[as] as typeof m.div;
  return (
    <Element
      data-reveal
      variants={{
        hidden: { opacity: 0, y },
        visible: { opacity: 1, y: 0, transition: { duration: 0.85, ease: EASE_OUT_EXPO } },
      }}
      {...rest}
    >
      {children}
    </Element>
  );
}

/** A hairline that draws itself from left to right. */
export function RevealLine({ className, delay = 0 }: { className?: string; delay?: number }) {
  return (
    <m.span
      aria-hidden="true"
      data-reveal
      className={className}
      style={{ transformOrigin: "left center" }}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={VIEWPORT}
      transition={{ duration: 1.4, delay, ease: EASE_OUT_EXPO }}
    />
  );
}
