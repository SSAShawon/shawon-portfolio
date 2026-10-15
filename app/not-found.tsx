import type { Metadata } from "next";
import { CropMarks } from "@/components/blueprint/CropMarks";
import { Dimension } from "@/components/blueprint/Dimension";
import { BlankSheetCross } from "@/components/motion/BlankSheetCross";
import { ButtonArrow, ButtonLink } from "@/components/ui/Button";
import { DRAWING_SET } from "@/data/navigation";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <section
      aria-labelledby="not-found-title"
      className="relative flex min-h-svh items-center pb-20 pt-[calc(var(--header-h)+3rem)] lg:pb-[calc(var(--frame-b)+3rem)]"
    >
      <div className="shell grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="eyebrow text-cyan">Error 404 — Drawing not found</p>
          <h1
            id="not-found-title"
            className="mt-6 font-display text-[clamp(2rem,4.6vw,3.6rem)] leading-[1.05] tracking-[-0.055em] text-fg"
          >
            This sheet isn’t in the set.
          </h1>
          <p aria-hidden="true" className="redline mt-3 text-[clamp(1.4rem,2.6vw,1.9rem)] [transform:rotate(-2deg)]">
            check the drawing number?
          </p>
          <p className="mt-6 max-w-lg leading-relaxed text-muted">
            The link may be outdated or mistyped. Every other sheet in {DRAWING_SET} is just a click
            away.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href="/" variant="primary" transitionTypes={["nav-back"]}>
              Back to home
              <ButtonArrow />
            </ButtonLink>
            <ButtonLink href="/#projects" variant="secondary" transitionTypes={["nav-back"]}>
              View projects
            </ButtonLink>
          </div>
        </div>

        <div aria-hidden="true" className="lg:col-span-6">
          <Dimension label="Sheet ? of 07" className="mb-3" trigger="mount" />
          <div className="relative aspect-[1.414] border border-dashed border-wire-strong">
            <BlankSheetCross />
            <CropMarks size="size-4" />
            <div className="absolute inset-0 grid place-items-center">
              <span className="text-outline bg-navy px-4 font-mono text-[clamp(4.5rem,13vw,10rem)] font-extrabold leading-none [--outline-color:rgb(34_211_238/0.6)] [font-stretch:112.5%]">
                404
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
