"use client";

import { AnimatePresence, useScroll, useSpring } from "motion/react";
import * as m from "motion/react-m";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { Grips } from "@/components/blueprint/CropMarks";
import { ResumeButton } from "@/components/ui/ResumeButton";
import { navItems, sectionIds, sheetNumber } from "@/data/navigation";
import { useActiveSection } from "@/lib/hooks";
import { cn, pad } from "@/lib/utils";
import { MobileMenu } from "./MobileMenu";
import { Wordmark } from "./Wordmark";

type NavbarProps = {
  resume: { href: string | null; downloadName: string; openInNewTab: boolean };
  /** Server-rendered extras for the bottom of the mobile menu. */
  menuFooter: ReactNode;
};

/**
 * The header is the drawing's title block: wordmark, sheet tabs with a CAD
 * selection box on the active sheet, a live "sheet" cell and the resume.
 */
export function Navbar({ resume, menuFooter }: NavbarProps) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [activeSection, lockSection] = useActiveSection(sectionIds, isHome);

  const currentId = isHome ? activeSection : (pathname === "/projects" || pathname.startsWith("/projects/")) ? "projects" : null;
  const current = navItems.find((item) => item.id === currentId);

  return (
    <header
      style={{ viewTransitionName: "site-header" }}
      className="fixed inset-x-0 top-0 z-50 lg:inset-x-[var(--frame)] lg:top-[var(--frame)]"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 border-b border-wire bg-ink/90 backdrop-blur-md"
      />

      <div className="flex h-14 items-stretch lg:h-15">
        {/* Wordmark cell */}
        <div className="flex shrink-0 items-center pl-[clamp(1.25rem,4.4vw,4rem)] pr-4 lg:w-48 lg:border-r lg:border-wire lg:px-5 xl:w-60">
          {isHome ? (
            <a href="#home" aria-label="Shawon — back to the top" className="-m-2 p-2">
              <Wordmark />
            </a>
          ) : (
            <Link
              href="/"
              aria-label="Shawon — home"
              className="-m-2 p-2"
              transitionTypes={["nav-back"]}
            >
              <Wordmark />
            </Link>
          )}
        </div>

        {/* Sheet tabs */}
        <nav aria-label="Primary" className="hidden min-w-0 flex-1 lg:flex">
          <ul className="flex flex-1 items-stretch justify-center px-2">
            {navItems.map((item, index) => {
              const active = currentId === item.id;
              const className = cn(
                "relative z-10 flex h-full items-center gap-1.5 px-2.5 font-mono text-[0.6875rem] uppercase tracking-[0.06em] [font-stretch:87.5%] transition-colors duration-300 xl:gap-2 xl:px-3.5",
                active ? "text-fg" : "text-muted hover:text-fg",
              );
              const content = (
                <>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "text-[0.5625rem] transition-colors",
                      active ? "text-cyan" : "text-muted/70",
                    )}
                  >
                    {pad(index + 1)}
                  </span>
                  {item.label}
                </>
              );
              return (
                <li key={item.id} className="relative flex">
                  {active && (
                    <m.span
                      layoutId="nav-selection"
                      aria-hidden="true"
                      className="selection-box absolute inset-x-0.5 inset-y-3 bg-cyan/[0.06]"
                      transition={{ type: "spring", stiffness: 420, damping: 38 }}
                    >
                      <Grips />
                    </m.span>
                  )}
                  {isHome ? (
                    <a
                      href={`#${item.id}`}
                      onClick={() => lockSection(item.id)}
                      aria-current={active ? "true" : undefined}
                      className={className}
                    >
                      {content}
                    </a>
                  ) : (
                    <Link
                      href={`/#${item.id}`}
                      transitionTypes={["nav-back"]}
                      aria-current={active ? "true" : undefined}
                      className={className}
                    >
                      {content}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Live sheet cell */}
        <div
          aria-hidden="true"
          className="hidden w-60 shrink-0 flex-col justify-center overflow-hidden border-l border-wire px-4 min-[87.5rem]:flex"
        >
          <span className="eyebrow text-muted">
            Sheet <span className="text-cyan">{current ? sheetNumber(current.id) : "—"}</span> /{" "}
            {pad(navItems.length)}
          </span>
          <AnimatePresence mode="popLayout" initial={false}>
            <m.span
              key={current?.id ?? "none"}
              initial={{ y: 14, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -14, opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="mt-1 block truncate font-mono text-[0.6875rem] uppercase tracking-[0.04em] text-fg [font-stretch:87.5%]"
            >
              {current?.sheet ?? "Drawing set"}
            </m.span>
          </AnimatePresence>
        </div>

        {/* Actions */}
        <div className="ml-auto flex shrink-0 items-center gap-2 pr-[clamp(1.25rem,4.4vw,4rem)] lg:ml-0 lg:border-l lg:border-wire lg:px-4">
          <span
            aria-hidden="true"
            className="eyebrow mr-1 hidden text-muted sm:inline lg:hidden"
          >
            Sheet <span className="text-cyan">{current ? sheetNumber(current.id) : "—"}</span>/
            {pad(navItems.length)}
          </span>
          <ResumeButton
            {...resume}
            label="Resume"
            accessibleLabel="Download Resume"
            size="sm"
            variant="accent"
            align="end"
            compact
          />
          <MobileMenu
            items={navItems}
            currentId={currentId}
            isHome={isHome}
            onSelect={lockSection}
            footer={
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <ResumeButton {...resume} size="md" variant="accent" />
                {menuFooter}
              </div>
            }
          />
        </div>
      </div>

      <PlotProgress />
    </header>
  );
}

/** Reading progress drawn along the bottom edge of the title block. */
function PlotProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 40, restDelta: 0.001 });

  return (
    <m.div
      aria-hidden="true"
      style={{ scaleX }}
      className="absolute inset-x-0 -bottom-px h-px origin-left bg-cyan shadow-[0_0_8px_rgb(34_211_238/0.8)]"
    />
  );
}
