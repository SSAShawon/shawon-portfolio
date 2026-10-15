import { ButtonArrow, ButtonLink } from "@/components/ui/Button";
import { ResumeButton } from "@/components/ui/ResumeButton";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { navItems } from "@/data/navigation";
import { site } from "@/data/site";
import { resolvePublicFile } from "@/lib/public-files";
import { pad } from "@/lib/utils";
import { HeroCrosshair } from "./HeroCrosshair";
import { HeroHeading } from "./HeroHeading";
import { Portrait } from "./Portrait";
import { RoleScramble } from "./RoleScramble";

export function Hero() {
  const year = site.year;
  const resumeHref = resolvePublicFile(site.resume.href);
  const portraitSrc = resolvePublicFile(site.portrait.src);
  const next = navItems[1];

  return (
    <section
      id="home"
      aria-labelledby="home-title"
      tabIndex={-1}
      className="relative isolate overflow-hidden"
    >
      <HeroCrosshair />

      <div className="shell relative flex min-h-svh flex-col pb-8 pt-[calc(var(--header-h)+1.75rem)] lg:pb-[calc(var(--frame-b)+1.25rem)] lg:pt-[calc(var(--header-h)+2rem)]">
        {/* Sheet label */}
        <div className="eyebrow flex animate-fade-in items-center justify-between gap-4 text-muted">
          <p className="flex items-center gap-3">
            <span className="border border-wire-strong px-2 py-1 text-cyan">Sheet 01</span>
            <span className="text-fg/80">General arrangement</span>
          </p>
          {site.availability ? (
            <p className="flex items-center gap-2.5 text-fg">
              <span className="relative flex size-2">
                <span className="absolute inset-0 animate-ping-soft rounded-full bg-cyan" />
                <span className="relative size-2 rounded-full bg-cyan" />
              </span>
              {site.availability.label}
            </p>
          ) : (
            <p className="hidden sm:block">
              Portfolio <span className="text-fg/80">{year}</span>
            </p>
          )}
        </div>

        <div className="grid flex-1 grid-cols-1 content-center gap-x-10 gap-y-14 py-10 lg:grid-cols-12 lg:py-6">
          <div className="min-w-0 lg:col-span-8">
            <HeroHeading name={site.name} />

            {/* Command line */}
            <p className="mt-8 flex min-w-0 animate-fade-up items-baseline gap-3 font-mono text-[clamp(1.05rem,1.9vw,1.45rem)] text-fg [animation-delay:1.1s] sm:mt-9 lg:mt-8">
              <span className="eyebrow shrink-0 text-muted">Role</span>
              <span aria-hidden="true" className="shrink-0 text-cyan">
                ▸
              </span>
              <RoleScramble roles={site.roles} />
            </p>

            <p className="mt-6 max-w-[37rem] animate-fade-up text-lead text-muted [animation-delay:1.2s]">
              <span className="eyebrow mr-2 align-[0.12em] text-cyan">Note —</span>
              {site.intro}
            </p>

            <div className="mt-8 grid animate-fade-up gap-3 [animation-delay:1.3s] xs:flex xs:flex-wrap xs:items-center">
              <ButtonLink href="#projects" variant="primary" size="lg">
                Explore My Work
                <ButtonArrow direction="down" />
              </ButtonLink>
              <ButtonLink href="#contact" variant="secondary" size="lg">
                Contact Me
              </ButtonLink>
              <ResumeButton
                href={resumeHref}
                downloadName={site.resume.downloadName}
                openInNewTab={site.resume.openInNewTab}
                size="lg"
                className="w-full xs:w-auto"
              />
            </div>

            <div className="mt-9 animate-fade-up [animation-delay:1.4s] lg:mt-8">
              <p className="eyebrow text-muted">Connections</p>
              <SocialLinks variant="legend" className="mt-2" />
            </div>
          </div>

          <div className="mx-auto w-full max-w-[21rem] sm:max-w-[24rem] lg:col-span-4 lg:mx-0 lg:max-w-none lg:self-center">
            <Portrait
              src={portraitSrc}
              alt={site.portrait.alt}
              caption={`${site.name} — ${site.roles[0] ?? "Developer"}`}
            />
          </div>
        </div>

        {/* Title strip */}
        <dl className="grid animate-fade-in grid-cols-2 gap-px bg-wire p-px [animation-delay:1.5s] sm:grid-cols-4 lg:grid-cols-[repeat(4,minmax(0,1fr))_minmax(0,1.7fr)]">
          <StripCell label="Drawn by" value={site.name} />
          <StripCell label="Date" value={String(year)} />
          <StripCell label="Scale" value="1 : 1" />
          <StripCell label="Sheet" value={`01 of ${pad(navItems.length)}`} />
          {next && (
            <div className="col-span-2 bg-navy sm:col-span-4 lg:col-span-1">
              <dt className="sr-only">Continued on</dt>
              <dd className="h-full">
                <a
                  href={`#${next.id}`}
                  className="group flex h-full min-h-14 items-center justify-between gap-4 px-4 py-3 transition-colors hover:bg-cyan/[0.06]"
                >
                  <span>
                    <span className="eyebrow block text-muted">Continued on</span>
                    <span className="mt-1 block font-mono text-xs text-fg [font-stretch:87.5%]">
                      Sheet 02 — {next.sheet}
                    </span>
                  </span>
                  <ButtonArrow direction="down" className="text-cyan group-hover:translate-y-0.5" />
                </a>
              </dd>
            </div>
          )}
        </dl>
      </div>
    </section>
  );
}

function StripCell({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-navy px-4 py-3">
      <dt className="eyebrow text-muted">{label}</dt>
      <dd className="mt-1 font-mono text-xs text-fg [font-stretch:87.5%]">{value}</dd>
    </div>
  );
}
