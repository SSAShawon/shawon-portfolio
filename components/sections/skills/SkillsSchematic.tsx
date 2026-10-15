"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { useState, type CSSProperties, type ReactNode } from "react";
import { Grips } from "@/components/blueprint/CropMarks";
import { EASE_OUT_EXPO } from "@/components/motion/easing";
import { cn, pad } from "@/lib/utils";

export type SchematicChip = {
  key: string;
  name: string;
  color: string;
  designator: string;
  icon: ReactNode;
};

export type SchematicModule = {
  id: string;
  code: string;
  label: string;
  short: string;
  description: string;
  chips: SchematicChip[];
};

const ALL = "all";

/**
 * Skills drawn as a circuit schematic: each category is a module (U1…U6) on
 * a shared bus, each skill an IC chip. The layer manager isolates a module.
 */
export function SkillsSchematic({ modules }: { modules: SchematicModule[] }) {
  const [layer, setLayer] = useState(ALL);
  const total = modules.reduce((sum, module) => sum + module.chips.length, 0);
  const active = modules.find((module) => module.id === layer);
  const visible = active ? [active] : modules;

  const layers = [
    { id: ALL, code: "ALL", label: "All layers", short: "All", count: total },
    ...modules.map((module) => ({
      id: module.id,
      code: module.code,
      label: module.label,
      short: module.short,
      count: module.chips.length,
    })),
  ];

  return (
    <div className="mt-16 grid grid-cols-1 gap-10 md:mt-24 lg:grid-cols-12 lg:gap-12">
      {/* Layer manager */}
      <div className="min-w-0 lg:col-span-3">
        <div className="lg:sticky lg:top-[calc(var(--header-h)+2.5rem)]">
          <p id="skills-layers-label" className="eyebrow flex items-center justify-between text-muted">
            <span>Layers</span>
            <span className="text-cyan">Isolate</span>
          </p>
          <div
            role="group"
            aria-labelledby="skills-layers-label"
            className="no-scrollbar -mx-[clamp(1.25rem,4.4vw,4rem)] mt-3 flex gap-2 overflow-x-auto px-[clamp(1.25rem,4.4vw,4rem)] pb-1 lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:border-t lg:border-wire lg:px-0 lg:pb-0"
          >
            {layers.map((option) => {
              const isActive = option.id === layer;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setLayer(option.id)}
                  className={cn(
                    "group relative inline-flex min-h-11 shrink-0 items-center gap-3 border px-3 text-left transition-colors duration-300",
                    "lg:flex lg:min-h-[3.25rem] lg:w-full lg:border-0 lg:border-b lg:border-wire lg:px-2",
                    isActive
                      ? "border-wire-strong text-fg"
                      : "border-line-strong text-muted hover:border-wire hover:text-fg",
                  )}
                >
                  {isActive && (
                    <m.span
                      layoutId="skills-layer-active"
                      aria-hidden="true"
                      transition={{ type: "spring", stiffness: 420, damping: 38 }}
                      className="selection-box absolute inset-0 bg-cyan/[0.06] lg:inset-y-1.5"
                    >
                      <Grips />
                    </m.span>
                  )}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "relative size-2.5 shrink-0 border transition-colors",
                      isActive ? "border-cyan bg-cyan" : "border-wire-strong",
                    )}
                  />
                  <span aria-hidden="true" className="relative w-7 font-mono text-[0.625rem] text-cyan">
                    {option.code}
                  </span>
                  <span className="relative text-sm lg:hidden">{option.short}</span>
                  <span className="relative hidden flex-1 text-sm lg:inline">{option.label}</span>
                  <span className="relative font-mono text-[0.625rem] text-muted">
                    {pad(option.count)}
                  </span>
                </button>
              );
            })}
          </div>
          <p aria-live="polite" className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
            {active
              ? active.description
              : "Every module on the board — everything I’ve worked with so far."}
            <span className="sr-only">
              {" "}
              Showing {active ? active.chips.length : total} skills.
            </span>
          </p>
        </div>
      </div>

      {/* Board */}
      <div className="min-w-0 lg:col-span-9">
        <div className="relative border border-wire bg-ink/35 p-3 sm:p-5 md:p-6">
          <div className="eyebrow mb-5 flex items-center justify-between gap-4 text-muted">
            <span>
              Board <span className="text-fg/85">SK-01</span>
            </span>
            <span>
              {visible.length} {visible.length === 1 ? "module" : "modules"} ·{" "}
              {active ? active.chips.length : total} parts
            </span>
          </div>

          <div className="relative">
            {/* Shared bus between the two columns */}
            {!active && (
              <span
                aria-hidden="true"
                className="absolute inset-y-4 left-1/2 hidden w-px -translate-x-1/2 bg-wire md:block"
              />
            )}
            <div
              className={cn(
                "grid grid-cols-1 gap-5",
                !active && "md:grid-cols-2 md:gap-x-12 md:gap-y-8",
              )}
            >
              <AnimatePresence mode="popLayout" initial={false}>
                {visible.map((module, index) => (
                  <m.div
                    key={module.id}
                    layout
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
                    role="group"
                    aria-labelledby={`module-${module.id}`}
                    className={cn(
                      "relative min-w-0 border bg-navy",
                      active ? "border-wire-strong" : "border-wire",
                    )}
                  >
                    {/* Trace to the bus */}
                    {!active && (
                      <span
                        aria-hidden="true"
                        className={cn(
                          "absolute top-6 hidden h-px w-6 bg-wire md:block",
                          index % 2 === 0 ? "left-full" : "right-full",
                        )}
                      >
                        <span
                          className={cn(
                            "absolute -top-[3px] size-[7px] rounded-full border border-wire-strong bg-navy",
                            index % 2 === 0 ? "-right-[3.5px]" : "-left-[3.5px]",
                          )}
                        />
                      </span>
                    )}

                    <div className="flex items-center justify-between gap-3 border-b border-dashed border-wire px-3 py-2.5 sm:px-4">
                      <h3
                        id={`module-${module.id}`}
                        className="flex min-w-0 items-center gap-2.5 font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-fg [font-stretch:87.5%]"
                      >
                        <span className="text-cyan">{module.code}</span>
                        <span className="min-w-0">{module.label}</span>
                      </h3>
                      <span className="eyebrow shrink-0 text-muted">
                        {pad(module.chips.length)} parts
                      </span>
                    </div>

                    <ul
                      aria-label={module.label}
                      className={cn(
                        "grid grid-cols-2 gap-x-2.5 gap-y-5 p-3 pt-5 sm:gap-x-3 sm:p-5 sm:pt-6",
                        active ? "sm:grid-cols-3 xl:grid-cols-4" : "xl:grid-cols-2 2xl:grid-cols-3",
                      )}
                    >
                      {module.chips.map((chip) => (
                        <Chip key={chip.key} chip={chip} />
                      ))}
                    </ul>
                  </m.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** One skill as a DIP chip: pins, a pin-1 notch, designator and status LED. */
function Chip({ chip }: { chip: SchematicChip }) {
  return (
    <li
      style={{ "--brand": chip.color } as CSSProperties}
      className={cn(
        "group/chip relative flex min-h-[4.25rem] min-w-0 items-center gap-2.5 border border-line-strong bg-ink py-3 pl-3 pr-4 transition-colors duration-300 hover:border-[var(--brand)] sm:gap-3 sm:pl-3.5",
        // pin rows on the top and bottom edges
        "before:absolute before:inset-x-3 before:-top-[5px] before:h-[4px] before:bg-[repeating-linear-gradient(90deg,rgb(34_211_238/0.45)_0_2px,transparent_2px_8px)]",
        "after:absolute after:inset-x-3 after:-bottom-[5px] after:h-[4px] after:bg-[repeating-linear-gradient(90deg,rgb(34_211_238/0.45)_0_2px,transparent_2px_8px)]",
      )}
    >
      {/* pin-1 notch */}
      <span
        aria-hidden="true"
        className="absolute -left-px top-1/2 h-3 w-1.5 -translate-y-1/2 rounded-r-full border border-l-0 border-line-strong bg-navy"
      />
      <span className="text-fg/75 transition-colors duration-300 group-hover/chip:text-[var(--brand)]">
        {chip.icon}
      </span>
      <span className="min-w-0">
        <span className="block break-words text-[0.8125rem] font-medium leading-tight text-fg sm:text-sm">
          {chip.name}
        </span>
        <span aria-hidden="true" className="mt-1 block font-mono text-[0.5625rem] text-muted">
          {chip.designator}
        </span>
      </span>
      {/* status LED */}
      <span
        aria-hidden="true"
        className="absolute right-2 top-2 size-1.5 rounded-full bg-[var(--brand)] opacity-25 transition-[opacity,box-shadow] duration-300 group-hover/chip:opacity-100 group-hover/chip:shadow-[0_0_8px_1px_var(--brand)]"
      />
    </li>
  );
}
