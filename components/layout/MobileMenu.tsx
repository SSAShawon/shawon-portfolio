"use client";

import { X } from "lucide-react";
import { AnimatePresence, useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { usePathname, useRouter } from "next/navigation";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from "react";
import { Grips } from "@/components/blueprint/CropMarks";
import { EASE_IN_OUT_QUART, EASE_OUT_EXPO } from "@/components/motion/easing";
import { DRAWING_SET } from "@/data/navigation";
import { cn, pad } from "@/lib/utils";
import { Wordmark } from "./Wordmark";

type MenuItem = { id: string; label: string; sheet: string };

type MobileMenuProps = {
  items: readonly MenuItem[];
  currentId: string | null;
  isHome: boolean;
  /** Called with the target section before scrolling (locks the indicator). */
  onSelect: (id: string) => void;
  /** Resume button, socials… rendered at the bottom of the panel. */
  footer: ReactNode;
};

/**
 * Full-screen "drawing register" built on the native <dialog> element: focus
 * is trapped, the page behind is inert, Escape closes it and focus returns to
 * the toggle.
 */
export function MobileMenu({ items, currentId, isHome, onSelect, footer }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const pendingAction = useRef<(() => void) | null>(null);
  const router = useRouter();
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const dialogId = useId();
  const titleId = useId();

  // Close the menu whenever the route changes (adjusting state during render).
  const [lastPathname, setLastPathname] = useState(pathname);
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setOpen(false);
  }

  const openMenu = () => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
    document.documentElement.classList.add("menu-open");
    setOpen(true);
  };

  const closeMenu = useCallback(() => setOpen(false), []);

  // Move focus into the panel once it has rendered.
  useEffect(() => {
    if (open) closeRef.current?.focus();
  }, [open]);

  // Close when the viewport grows into the desktop layout.
  useEffect(() => {
    const query = window.matchMedia("(min-width: 64rem)");
    const onChange = () => {
      if (query.matches) closeMenu();
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, [closeMenu]);

  // Never leave the page scroll-locked if this component unmounts.
  useEffect(() => () => document.documentElement.classList.remove("menu-open"), []);

  const handleExitComplete = () => {
    dialogRef.current?.close();
    document.documentElement.classList.remove("menu-open");
    const action = pendingAction.current;
    pendingAction.current = null;
    if (action) action();
    else toggleRef.current?.focus();
  };

  const handleNavigate = (id: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    event.preventDefault();
    pendingAction.current = () => {
      if (!isHome) {
        router.push(`/#${id}`);
        return;
      }
      const target = document.getElementById(id);
      if (!target) return;
      onSelect(id);
      target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      target.focus({ preventScroll: true });
      window.history.pushState(null, "", `#${id}`);
    };
    closeMenu();
  };

  // The register is pulled down like a sheet from a plan chest.
  const panelVariants = reduceMotion
    ? {
        closed: { opacity: 0 },
        open: { opacity: 1, transition: { duration: 0.25 } },
      }
    : {
        closed: {
          clipPath: "inset(0% 0% 100% 0%)",
          transition: { duration: 0.45, ease: EASE_IN_OUT_QUART },
        },
        open: {
          clipPath: "inset(0% 0% 0% 0%)",
          transition: { duration: 0.65, ease: EASE_IN_OUT_QUART },
        },
      };

  return (
    <>
      <button
        ref={toggleRef}
        type="button"
        onClick={openMenu}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={dialogId}
        className="inline-flex h-9 items-center gap-2.5 border border-line-strong bg-ink/40 pl-3 pr-2.5 transition-colors hover:border-wire-strong hover:bg-cyan/[0.06] lg:hidden"
      >
        <span className="eyebrow text-fg">Menu</span>
        <span aria-hidden="true" className="flex w-4 flex-col items-end gap-[4px]">
          <span className="h-px w-4 bg-fg" />
          <span className="h-px w-4 bg-fg" />
          <span className="h-px w-2.5 bg-cyan" />
        </span>
      </button>

      <dialog
        ref={dialogRef}
        id={dialogId}
        aria-labelledby={titleId}
        className="menu-dialog"
        onCancel={(event) => {
          event.preventDefault();
          closeMenu();
        }}
      >
        <AnimatePresence onExitComplete={handleExitComplete}>
          {open && (
            <m.div
              key="panel"
              variants={panelVariants}
              initial="closed"
              animate="open"
              exit="closed"
              className="relative flex h-full flex-col overflow-hidden bg-ink"
            >
              <div
                aria-hidden="true"
                className="bg-grid pointer-events-none absolute inset-0 opacity-70 [--grid-size:1.5rem]"
              />

              {/* Title block */}
              <div className="relative flex h-14 shrink-0 items-stretch border-b border-wire">
                <div className="flex items-center pl-[clamp(1.25rem,4.4vw,4rem)] pr-4">
                  <Wordmark />
                </div>
                <div className="sr-only xs:not-sr-only xs:flex xs:flex-1 xs:flex-col xs:justify-center xs:border-l xs:border-wire xs:px-4">
                  <h2 id={titleId} className="eyebrow text-fg">
                    Drawing register
                  </h2>
                  <p className="eyebrow text-muted">
                    {DRAWING_SET} · {pad(items.length)} sheets
                  </p>
                </div>
                <div className="ml-auto flex items-center border-l border-wire pl-3 pr-[clamp(1.25rem,4.4vw,4rem)]">
                  <button
                    ref={closeRef}
                    type="button"
                    onClick={closeMenu}
                    className="inline-flex h-9 items-center gap-2 border border-line-strong pl-3 pr-2.5 transition-colors hover:border-wire-strong hover:bg-cyan/[0.06]"
                  >
                    <span className="eyebrow text-fg">Close</span>
                    <X aria-hidden="true" className="size-3.5" strokeWidth={1.75} />
                  </button>
                </div>
              </div>

              <nav
                aria-label="Mobile"
                className="shell relative flex-1 overflow-y-auto pb-6 pt-6"
              >
                <div
                  aria-hidden="true"
                  className="eyebrow grid grid-cols-[3.25rem_minmax(0,1fr)] border-b border-wire pb-2 text-muted"
                >
                  <span>Sheet</span>
                  <span>Title</span>
                </div>
                <m.ul
                  initial="hidden"
                  animate="visible"
                  variants={{
                    hidden: {},
                    visible: {
                      transition: { staggerChildren: 0.05, delayChildren: reduceMotion ? 0 : 0.22 },
                    },
                  }}
                >
                  {items.map((item, index) => {
                    const active = currentId === item.id;
                    return (
                      <m.li
                        key={item.id}
                        variants={{
                          hidden: { opacity: 0, x: -16 },
                          visible: {
                            opacity: 1,
                            x: 0,
                            transition: { duration: 0.6, ease: EASE_OUT_EXPO },
                          },
                        }}
                        className="relative border-b border-wire"
                      >
                        {active && (
                          <span
                            aria-hidden="true"
                            className="selection-box absolute inset-y-1.5 -left-2 -right-2 bg-cyan/[0.05]"
                          >
                            <Grips />
                          </span>
                        )}
                        <a
                          href={isHome ? `#${item.id}` : `/#${item.id}`}
                          onClick={handleNavigate(item.id)}
                          aria-current={active ? "true" : undefined}
                          className="group relative grid grid-cols-[3.25rem_minmax(0,1fr)_auto] items-center py-[clamp(0.65rem,2vh,1rem)]"
                        >
                          <span
                            className={cn(
                              "font-mono text-xs",
                              active ? "text-cyan" : "text-muted",
                            )}
                          >
                            {pad(index + 1)}
                          </span>
                          <span className="min-w-0">
                            <span
                              className={cn(
                                "block font-mono text-[clamp(1.5rem,7vw,2.6rem)] font-semibold leading-none tracking-[-0.05em] transition-colors duration-300",
                                active ? "text-fg" : "text-[#b9bdc8] group-hover:text-fg",
                              )}
                            >
                              {item.label}
                            </span>
                            <span className="eyebrow mt-1.5 block truncate text-muted">
                              {item.sheet}
                            </span>
                          </span>
                          {active && (
                            <span className="eyebrow pl-3 text-cyan">Current</span>
                          )}
                        </a>
                      </m.li>
                    );
                  })}
                </m.ul>
              </nav>

              <m.div
                initial={{ opacity: 0 }}
                animate={{
                  opacity: 1,
                  transition: { delay: reduceMotion ? 0 : 0.45, duration: 0.6 },
                }}
                className="shell relative shrink-0 border-t border-wire bg-ink pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-5"
              >
                {footer}
              </m.div>
            </m.div>
          )}
        </AnimatePresence>
      </dialog>
    </>
  );
}
