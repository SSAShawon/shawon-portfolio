"use client";

import { useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import * as m from "motion/react-m";
import Image from "next/image";
import Link from "next/link";
import { useState, type PointerEvent, type ReactNode } from "react";
import { CropMarks } from "@/components/blueprint/CropMarks";
import { EASE_IN_OUT_QUART } from "@/components/motion/easing";
import { SharedCover } from "@/components/motion/PageTransition";
import { ButtonArrow, ButtonLink } from "@/components/ui/Button";
import { cn, pad } from "@/lib/utils";

type ProjectSheetProps = {
  slug: string;
  title: string;
  summary: string;
  index: number;
  total: number;
  /** Drawing number, e.g. "SH-06-01". */
  drawingNo: string;
  /** Full-width layout (featured drawings and a last, unpaired project). */
  feature?: boolean;
  /** Label above the title, e.g. "Featured drawing". */
  kicker?: string;
  /** Resolved cover path (null when the file is missing). */
  coverSrc: string | null;
  coverPosition?: string;
  coverFit?: "cover" | "contain";
  status?: string | null;
  year?: string | null;
  /** Server-rendered tech tags. */
  tags: ReactNode;
  /** Server-rendered drawing used when the cover image is missing. */
  fallback: ReactNode;
};

const VIEWPORT = { once: true, margin: "0px 0px -15% 0px" } as const;

/**
 * A project presented as a drawing sheet. The cover starts as a cyan
 * blueprint and a plotter pass develops it into full colour.
 */
export function ProjectSheet({
  slug,
  title,
  summary,
  index,
  total,
  drawingNo,
  feature = false,
  kicker,
  coverSrc,
  coverPosition,
  coverFit = "cover",
  status,
  year,
  tags,
  fallback,
}: ProjectSheetProps) {
  const reduceMotion = useReducedMotion();
  const [hovering, setHovering] = useState(false);
  const href = `/projects/${slug}`;
  const titleId = `project-${slug}-title`;

  // Pointer-driven depth: the image drifts against the cursor.
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 110, damping: 20, mass: 0.6 });
  const smoothY = useSpring(pointerY, { stiffness: 110, damping: 20, mass: 0.6 });
  const imageX = useTransform(smoothX, [-0.5, 0.5], [12, -12]);
  const imageY = useTransform(smoothY, [-0.5, 0.5], [9, -9]);
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);

  const trackPointer = (event: PointerEvent<HTMLAnchorElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5);
    cursorX.set(event.clientX - rect.left);
    cursorY.set(event.clientY - rect.top);
  };

  const handlePointerMove = (event: PointerEvent<HTMLAnchorElement>) => {
    if (event.pointerType !== "mouse" || reduceMotion) return;
    trackPointer(event);
  };

  // Also position on enter: when the page scrolls under a still mouse there
  // is no pointermove, and the badge must not appear at the corner.
  const handlePointerEnter = (event: PointerEvent<HTMLAnchorElement>) => {
    if (event.pointerType !== "mouse" || reduceMotion) return;
    trackPointer(event);
    setHovering(true);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
    setHovering(false);
  };

  const develop = { duration: reduceMotion ? 0 : 1.5, delay: reduceMotion ? 0 : 0.25, ease: EASE_IN_OUT_QUART };
  const developProps = {
    initial: { clipPath: "inset(0% 0% 0% 0%)" },
    whileInView: { clipPath: "inset(0% 0% 0% 100%)", transitionEnd: { visibility: "hidden" as const } },
    viewport: VIEWPORT,
    transition: develop,
  };

  const block = [
    { label: "Dwg no", value: drawingNo },
    { label: "Status", value: status ?? "—" },
    { label: "Year", value: year ?? "—" },
    { label: "Scale", value: "NTS" },
    { label: "Sheet", value: `${pad(index + 1)} / ${pad(total)}` },
  ];

  return (
    <article
      aria-labelledby={titleId}
      className={cn(
        "group/card min-w-0",
        feature ? "lg:col-span-12 lg:grid lg:grid-cols-12 lg:items-end lg:gap-12" : "lg:col-span-6",
      )}
    >
      {/* The sheet */}
      <div className={cn("relative border border-wire bg-ink/45 p-2 sm:p-2.5", feature && "lg:col-span-8")}>
        <CropMarks size="size-2.5" />

        {/* Decorative duplicate link — the "View Details" button is the accessible one. */}
        <Link
          href={href}
          tabIndex={-1}
          aria-hidden="true"
          transitionTypes={["nav-forward"]}
          onPointerMove={handlePointerMove}
          onPointerEnter={handlePointerEnter}
          onPointerLeave={handlePointerLeave}
          className="relative block aspect-[16/10] cursor-pointer overflow-hidden bg-navy"
        >
          <SharedCover name={`project-cover-${slug}`}>
            <div className="absolute inset-0 overflow-hidden">
              <m.div style={{ x: imageX, y: imageY }} className="absolute -inset-4">
                <div className="absolute inset-0 transition-transform duration-[1.4s] ease-[cubic-bezier(0.16,1,0.3,1)] motion-safe:group-hover/card:scale-[1.04]">
                  {coverSrc ? (
                    <Image
                      src={coverSrc}
                      alt=""
                      fill
                      quality={85}
                      sizes={feature ? "(min-width: 1024px) 62vw, 100vw" : "(min-width: 1024px) 46vw, 100vw"}
                      className={coverFit === "contain" ? "object-contain" : "object-cover"}
                      style={coverPosition ? { objectPosition: coverPosition } : undefined}
                    />
                  ) : (
                    fallback
                  )}
                </div>
              </m.div>
            </div>
          </SharedCover>

          {/* Blueprint state, developed away by a plotter pass. Each layer clips
              itself (a clipped wrapper would isolate the blend modes). Always
              rendered so server and client markup match; CSS hides [data-scan]
              for reduced motion. */}
          <m.div
            aria-hidden="true"
            data-scan=""
            className="pointer-events-none absolute inset-0 bg-cyan mix-blend-color"
            {...developProps}
          />
          <m.div
            aria-hidden="true"
            data-scan=""
            className="pointer-events-none absolute inset-0 bg-[#0d1a33]/55 mix-blend-multiply"
            {...developProps}
          />
          <m.div
            aria-hidden="true"
            data-scan=""
            className="bg-grid pointer-events-none absolute inset-0 opacity-80 [--grid-size:1.5rem]"
            {...developProps}
          />
          <m.span
            aria-hidden="true"
            data-scan=""
            className="plot-head inset-y-0"
            initial={{ left: "0%", opacity: 0 }}
            whileInView={{ left: ["0%", "100%"], opacity: [1, 1, 0] }}
            viewport={VIEWPORT}
            transition={{ ...develop, opacity: { ...develop, times: [0, 0.9, 1] } }}
          />

          {/* Corner labels */}
          <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between gap-3 p-3 sm:p-4">
            <span className="eyebrow border border-wire-strong bg-ink/75 px-2 py-1 text-cyan backdrop-blur-sm">
              {drawingNo}
            </span>
          </div>

          {/* Cursor badge (mouse only) */}
          <m.span
            aria-hidden="true"
            style={{ x: cursorX, y: cursorY }}
            initial={false}
            animate={{ scale: hovering ? 1 : 0.6, opacity: hovering ? 1 : 0 }}
            transition={{ duration: 0.3 }}
            className="pointer-events-none absolute left-0 top-0 z-10 hidden pointer-fine:block"
          >
            <span className="absolute -left-6 top-0 h-px w-12 bg-cyan" />
            <span className="absolute -top-6 left-0 h-12 w-px bg-cyan" />
            <span className="eyebrow absolute left-3 top-3 flex items-center gap-1.5 whitespace-nowrap bg-cyan px-2 py-1 text-ink">
              Open dwg
              <ButtonArrow direction="up-right" className="size-3" />
            </span>
          </m.span>
        </Link>

        {/* Title block */}
        <dl className="mt-2 grid grid-cols-3 gap-px bg-wire p-px sm:mt-2.5 sm:grid-cols-5">
          {block.map((cell, cellIndex) => (
            <div
              key={cell.label}
              className={cn("min-w-0 bg-ink px-2.5 py-2 sm:px-3", cellIndex > 2 && "hidden sm:block")}
            >
              <dt className="eyebrow text-[0.5625rem] text-muted">{cell.label}</dt>
              <dd className="mt-0.5 truncate font-mono text-[0.6875rem] text-fg [font-stretch:87.5%]">
                {cell.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Description */}
      <div className={cn("mt-7", feature && "lg:col-span-4 lg:mt-0 lg:pb-2")}>
        <p className="eyebrow flex items-center gap-3 text-muted">
          <span className="text-cyan">{pad(index + 1)}</span>
          <span aria-hidden="true" className="h-px w-6 bg-wire-strong" />
          {kicker ?? (feature ? "Featured drawing" : "Detail drawing")}
        </p>
        <h3
          id={titleId}
          className="mt-4 font-display text-[clamp(1.6rem,3vw,2.5rem)] leading-[1.05] tracking-[-0.055em] text-fg"
        >
          {title}
        </h3>
        <p className="mt-4 max-w-[34rem] leading-relaxed text-muted">{summary}</p>
        <div className="mt-6">{tags}</div>
        <ButtonLink
          href={href}
          transitionTypes={["nav-forward"]}
          variant="secondary"
          className="mt-8"
          aria-label={`View Details: ${title}`}
        >
          View Details
          <ButtonArrow />
        </ButtonLink>
      </div>
    </article>
  );
}
