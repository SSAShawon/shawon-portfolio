import type { ReactNode } from "react";
import { ButtonArrow } from "@/components/ui/Button";
import { SectionLink } from "@/components/ui/SectionLink";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { Dimension } from "@/components/blueprint/Dimension";
import { DRAWING_SET, navItems } from "@/data/navigation";
import { site } from "@/data/site";
import { cn, pad } from "@/lib/utils";

/** The closing title block of the drawing set. */
export function Footer() {
  const year = site.year;

  return (
    <footer className="relative isolate overflow-hidden border-t border-wire bg-ink lg:mb-[var(--frame-b)]">
      <div className="bg-grid pointer-events-none absolute inset-0 z-[1] opacity-60 [--grid-size:1.5rem]" />

      <div className="shell pb-10 pt-16 md:pt-24">
        {/* Closing wordmark, drawn as an outline with its dimension. */}
        <div aria-hidden="true" className="select-none">
          <p className="footer-name text-outline whitespace-nowrap font-mono font-extrabold uppercase [paint-order:stroke_fill] [-webkit-text-fill-color:var(--color-ink)] [-webkit-text-stroke:2px_rgb(34_211_238/0.35)]">
            {site.name}
          </p>
          <Dimension label={`${DRAWING_SET} · End of set`} className="relative z-10 mt-5" />
        </div>

        {/* Title block */}
        <div className="relative z-10 mt-14 grid grid-cols-2 gap-px bg-wire p-px md:grid-cols-12">
          <Cell label="Project" className="col-span-2 md:col-span-4">
            <span className="text-fg">{site.name} — Portfolio</span>
          </Cell>
          <Cell label="Drawn by" className="md:col-span-2">
            {site.name}
          </Cell>
          <Cell label="Date" className="md:col-span-2">
            {year}
          </Cell>
          <Cell label="Sheets" className="md:col-span-2">
            {pad(navItems.length)} of {pad(navItems.length)}
          </Cell>
          <Cell label="Scale" className="md:col-span-2">
            1 : 1
          </Cell>

          <nav aria-label="Footer" className="col-span-2 bg-ink px-4 py-4 md:col-span-7">
            <p className="eyebrow text-muted">Sheet index</p>
            <ul className="mt-3 grid grid-cols-1 gap-x-6 min-[360px]:grid-cols-2 lg:grid-cols-3">
              {navItems.map((item, index) => (
                <li key={item.id}>
                  <SectionLink
                    id={item.id}
                    className="group inline-flex min-h-10 items-center gap-3 text-sm text-fg/85 transition-colors hover:text-fg"
                  >
                    <span className="font-mono text-[0.625rem] text-muted group-hover:text-cyan">
                      {pad(index + 1)}
                    </span>
                    <span className="link-underline">{item.label}</span>
                  </SectionLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="col-span-2 bg-ink px-4 py-4 md:col-span-5">
            <p className="eyebrow text-muted">Connections</p>
            <SocialLinks variant="icons" className="mt-3" />
          </div>

          <div className="col-span-2 flex items-center bg-ink px-4 py-4 md:col-span-8">
            <p className="text-sm text-muted">
              © {year} {site.fullName}. All rights reserved.
              <span className="eyebrow ml-3 hidden text-muted/80 lg:inline">
                Next.js · Tailwind CSS · Motion
              </span>
            </p>
          </div>
          <div className="col-span-2 bg-ink md:col-span-4">
            <SectionLink
              id="top"
              className="group/btn flex h-full min-h-14 items-center justify-between gap-4 px-4 py-3 transition-colors hover:bg-cyan/[0.06]"
            >
              <span>
                <span className="eyebrow block text-muted">Back to top</span>
                <span className="mt-1 block font-mono text-xs text-fg [font-stretch:87.5%]">
                  Return to sheet 01
                </span>
              </span>
              <span className="grid size-9 place-items-center border border-wire-strong text-cyan transition-colors group-hover/btn:bg-cyan group-hover/btn:text-ink">
                <ButtonArrow direction="up" />
              </span>
            </SectionLink>
          </div>
        </div>
      </div>
    </footer>
  );
}

function Cell({
  label,
  children,
  className,
}: {
  label: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("bg-ink px-4 py-3.5", className)}>
      <p className="eyebrow text-muted">{label}</p>
      <p className="mt-1.5 font-mono text-xs text-fg/90 [font-stretch:87.5%]">{children}</p>
    </div>
  );
}
