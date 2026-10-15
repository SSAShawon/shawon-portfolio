"use client";

import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { Fragment } from "react";
import { cn, parseEmphasis } from "@/lib/utils";

type TypeTextProps = {
  /** Heading text; wrap words in *asterisks* for a handwritten redline. */
  text: string;
  className?: string;
  /** Seconds between characters. */
  speed?: number;
  delay?: number;
};

const VIEWPORT = { once: true, margin: "0px 0px -12% 0px" } as const;

/**
 * Types a heading out character by character, like a CAD command line, then
 * pens the *emphasised* words in as a violet redline with a drawn underline.
 * Screen readers get the plain text; the animated copy is aria-hidden.
 */
type Token =
  | { kind: "em"; text: string; trailingSpace: boolean }
  | { kind: "space" }
  | { kind: "word"; chars: Array<{ char: string; at: number }> };

/** Split a heading into words (with per-character delay indexes) and redlines. */
function tokenize(text: string): Token[] {
  const tokens: Token[] = [];
  let at = 0;
  for (const segment of parseEmphasis(text)) {
    if (segment.em) {
      tokens.push({ kind: "em", text: segment.text.trim(), trailingSpace: segment.text.endsWith(" ") });
      continue;
    }
    for (const part of segment.text.split(/(\s+)/)) {
      if (!part) continue;
      if (/^\s+$/.test(part)) {
        tokens.push({ kind: "space" });
        at += part.length;
        continue;
      }
      tokens.push({ kind: "word", chars: Array.from(part).map((char) => ({ char, at: at++ })) });
    }
  }
  return tokens;
}

export function TypeText({ text, className, speed = 0.022, delay = 0 }: TypeTextProps) {
  const reduceMotion = useReducedMotion();
  const tokens = tokenize(text);
  const plain = parseEmphasis(text)
    .map((segment) => segment.text)
    .join("");
  const typedLength = tokens.reduce(
    (sum, token) => sum + (token.kind === "word" ? token.chars.length : token.kind === "space" ? 1 : 0),
    0,
  );
  const typingDone = delay + typedLength * speed;

  return (
    <m.span
      className={cn("block", className)}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
    >
      <span className="sr-only">{plain}</span>
      <span aria-hidden="true">
        {tokens.map((token, tokenIndex) => {
          if (token.kind === "space") return " ";
          if (token.kind === "em") {
            return (
              <Fragment key={tokenIndex}>
                <Redline delay={reduceMotion ? 0 : typingDone + 0.1}>{token.text}</Redline>
                {token.trailingSpace ? " " : null}
              </Fragment>
            );
          }
          // Each word stays unbreakable; its characters appear one by one.
          return (
            <span key={tokenIndex} className="inline-block whitespace-nowrap">
              {token.chars.map(({ char, at }) => (
                <m.span
                  key={at}
                  data-reveal
                  variants={{
                    hidden: { opacity: 0 },
                    visible: {
                      opacity: 1,
                      transition: { duration: 0.01, delay: reduceMotion ? 0 : delay + at * speed },
                    },
                  }}
                >
                  {char}
                </m.span>
              ))}
            </span>
          );
        })}
      </span>
    </m.span>
  );
}

/** Handwritten violet emphasis with an underline that draws itself. */
function Redline({ children, delay }: { children: string; delay: number }) {
  return (
    <span className="redline relative inline-block whitespace-nowrap px-[0.04em] text-[1.12em] leading-none [transform:rotate(-2deg)]">
      <m.span
        data-reveal
        className="inline-block"
        variants={{
          hidden: { clipPath: "inset(-30% 100% -30% 0%)" },
          visible: {
            clipPath: "inset(-30% 0% -30% 0%)",
            transition: { duration: 0.7, delay, ease: [0.65, 0, 0.35, 1] },
            transitionEnd: { clipPath: "none" },
          },
        }}
      >
        {children}
      </m.span>
      <svg
        aria-hidden="true"
        viewBox="0 0 200 12"
        preserveAspectRatio="none"
        className="absolute -bottom-[0.18em] left-0 h-[0.22em] w-full overflow-visible"
        fill="none"
      >
        <m.path
          d="M2 8C40 3 90 2.5 130 4.5S185 8 198 5"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          data-reveal
          variants={{
            hidden: { pathLength: 0, opacity: 0 },
            visible: {
              pathLength: 1,
              opacity: 1,
              transition: { duration: 0.6, delay: delay + 0.45, ease: [0.65, 0, 0.35, 1] },
            },
          }}
        />
      </svg>
    </span>
  );
}
