"use client";

import * as m from "motion/react-m";
import Link from "next/link";
import type { MouseEventHandler, ReactNode } from "react";
import { cn } from "@/lib/utils";

const MotionLink = m.create(Link);

export type ButtonVariant = "primary" | "secondary" | "accent" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

export function buttonClasses(
  variant: ButtonVariant = "primary",
  size: ButtonSize = "md",
  className?: string,
) {
  return cn(
    "group/btn relative inline-flex select-none items-center justify-center gap-2.5 whitespace-nowrap font-mono font-medium uppercase leading-none tracking-[0.06em] [font-stretch:87.5%] transition-[background-color,border-color,color,box-shadow] duration-300 ease-out focus-visible:outline-offset-4",
    size === "sm" && "h-9 px-3.5 text-[0.6875rem]",
    size === "md" && "h-11 px-5 text-xs",
    size === "lg" && "h-[3.25rem] px-6 text-[0.8125rem]",
    variant === "primary" &&
      "bg-cyan text-ink shadow-[0_0_0_1px_rgb(34_211_238/0.5),0_10px_34px_-14px_rgb(34_211_238/0.9)] hover:bg-cyan-soft",
    variant === "secondary" &&
      "border border-line-strong bg-ink/40 text-fg hover:border-wire-strong hover:bg-cyan/[0.06]",
    variant === "accent" &&
      "border border-violet-soft/50 bg-violet/[0.08] text-fg hover:border-violet-soft hover:bg-violet/[0.16]",
    variant === "ghost" && "text-fg hover:bg-cyan/[0.06]",
    className,
  );
}

/** CAD grips that appear at the corners on hover / focus (decorative). */
function HoverGrips({ variant }: { variant: ButtonVariant }) {
  const tone = variant === "accent" ? "bg-violet-soft" : variant === "primary" ? "bg-fg" : "bg-cyan";
  const base = cn(
    "absolute size-[5px] scale-0 transition-transform duration-300 ease-out group-hover/btn:scale-100 group-focus-visible/btn:scale-100",
    tone,
  );
  return (
    <span aria-hidden="true" className="pointer-events-none absolute inset-0">
      <span className={cn(base, "-left-[3px] -top-[3px]")} />
      <span className={cn(base, "-right-[3px] -top-[3px]")} />
      <span className={cn(base, "-bottom-[3px] -left-[3px]")} />
      <span className={cn(base, "-bottom-[3px] -right-[3px]")} />
    </span>
  );
}

const TAP = { scale: 0.975 };

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  /** Opens in a new tab with safe rel attributes. */
  external?: boolean;
  /** View-transition types for client-side navigations (e.g. "nav-forward"). */
  transitionTypes?: string[];
  onClick?: MouseEventHandler<HTMLAnchorElement>;
  "aria-label"?: string;
  download?: string | true;
};

/** Link styled as a technical button (tap feedback is skipped for reduced motion). */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  size,
  className,
  external = false,
  transitionTypes,
  ...rest
}: ButtonLinkProps) {
  const classes = buttonClasses(variant, size, className);
  const isNative = external || /^(#|mailto:|tel:)/.test(href) || rest.download !== undefined;

  if (isNative) {
    return (
      <m.a
        href={href}
        className={classes}
        whileTap={TAP}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...rest}
      >
        <HoverGrips variant={variant} />
        {children}
        {external && <span className="sr-only"> (opens in a new tab)</span>}
      </m.a>
    );
  }

  return (
    <MotionLink
      href={href}
      className={classes}
      whileTap={TAP}
      transitionTypes={transitionTypes}
      {...rest}
    >
      <HoverGrips variant={variant} />
      {children}
    </MotionLink>
  );
}

type ButtonProps = {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  "aria-describedby"?: string;
  "aria-label"?: string;
  "aria-pressed"?: boolean;
};

export function Button({
  children,
  variant = "primary",
  size,
  className,
  type = "button",
  disabled,
  ...rest
}: ButtonProps) {
  return (
    <m.button
      type={type}
      disabled={disabled}
      className={cn(
        buttonClasses(variant, size, className),
        "disabled:cursor-not-allowed disabled:opacity-45",
      )}
      whileTap={disabled ? undefined : TAP}
      {...rest}
    >
      {!disabled && <HoverGrips variant={variant} />}
      {children}
    </m.button>
  );
}

type ArrowDirection = "right" | "up-right" | "down" | "left" | "up";

const ARROW_PATHS: Record<ArrowDirection, string> = {
  right: "M2.5 8h11M9.5 4l4 4-4 4",
  "up-right": "M4.5 11.5l7-7M5.5 4.5h6v6",
  down: "M8 2.5v11M4 9.5l4 4 4-4",
  left: "M13.5 8h-11M6.5 4l-4 4 4 4",
  up: "M8 13.5v-11M4 6.5l4-4 4 4",
};

const ARROW_HOVER: Record<ArrowDirection, string> = {
  right: "group-hover/btn:translate-x-0.5",
  "up-right": "group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5",
  down: "group-hover/btn:translate-y-0.5",
  left: "group-hover/btn:-translate-x-0.5",
  up: "group-hover/btn:-translate-y-0.5",
};

/** Small orthogonal arrow that nudges on hover — used inside buttons. */
export function ButtonArrow({
  className,
  direction = "right",
}: {
  className?: string;
  direction?: ArrowDirection;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      className={cn(
        "size-4 shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
        ARROW_HOVER[direction],
        className,
      )}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="square"
      strokeLinejoin="miter"
    >
      <path d={ARROW_PATHS[direction]} />
    </svg>
  );
}
