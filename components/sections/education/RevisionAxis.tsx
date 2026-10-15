"use client";

import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { EASE_IN_OUT_QUART } from "@/components/motion/easing";
import { cn } from "@/lib/utils";

type AxisNode = { id: string; rev: string; name: string; ongoing: boolean };

/** Timeline as a revision axis: A → B → C, the current revision live. */
export function RevisionAxis({ nodes, className }: { nodes: AxisNode[]; className?: string }) {
  const reduceMotion = useReducedMotion();
  const duration = reduceMotion ? 0 : 1.4;

  return (
    <m.div
      aria-hidden="true"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      className={cn("relative px-[6%] sm:px-[8%]", className)}
    >
      <div className="relative h-px">
        <span className="dashed-x absolute inset-0" />
        <m.span
          data-reveal
          className="absolute inset-0 origin-left bg-wire-strong"
          variants={{
            hidden: { scaleX: 0 },
            visible: { scaleX: 1, transition: { duration, ease: EASE_IN_OUT_QUART } },
          }}
        />
      </div>
      <ol className="relative -mt-[0.4375rem] flex justify-between">
        {nodes.map((node, index) => (
          <m.li
            key={node.id}
            data-reveal
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { duration: 0.4, delay: reduceMotion ? 0 : (index / Math.max(1, nodes.length - 1)) * duration },
              },
            }}
            className="flex w-0 flex-col items-center"
          >
            <span className="relative grid size-3.5 place-items-center">
              {node.ongoing && (
                <span className="absolute inset-0 animate-ping-soft rounded-full bg-cyan/60" />
              )}
              <span
                className={cn(
                  "relative size-3.5 rotate-45 border",
                  node.ongoing
                    ? "border-cyan bg-cyan shadow-[0_0_14px_2px_rgb(34_211_238/0.5)]"
                    : "border-violet-soft bg-navy",
                )}
              />
            </span>
            <span className="eyebrow mt-4 whitespace-nowrap text-muted">
              Rev <span className={node.ongoing ? "text-cyan" : "text-violet-soft"}>{node.rev}</span>
            </span>
            <span className="mt-1 whitespace-nowrap font-mono text-xs text-fg [font-stretch:87.5%]">
              {node.name}
            </span>
          </m.li>
        ))}
      </ol>
    </m.div>
  );
}
