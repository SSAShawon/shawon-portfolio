import type { Metadata } from "next";
import { ArrowDown, ArrowLeft, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { CropMarks } from "@/components/blueprint/CropMarks";
import { PageTransition } from "@/components/motion/PageTransition";
import { CoverFallback } from "@/components/projects/CoverFallback";
import { TechTags } from "@/components/ui/TechTags";
import { drawingNumber, projects } from "@/data/projects";
import { resolvePublicFile } from "@/lib/public-files";
import { pad } from "@/lib/utils";

export const metadata: Metadata = {
  title: "All projects",
  description: "Explore Shawon's complete collection of web projects, experiments and case studies.",
};

export default function ProjectsPage() {
  return (
    <PageTransition>
      <div className="relative overflow-hidden pt-[calc(var(--header-h)+2rem)] md:pt-[calc(var(--header-h)+3rem)]">
        <div aria-hidden="true" className="pointer-events-none absolute right-0 top-20 h-[40rem] w-[40rem] rounded-full bg-cyan/[0.035] blur-[120px]" />
        <div className="shell relative">
          <div className="flex items-center justify-between gap-4 border-b border-wire pb-4">
            <Link href="/#projects" transitionTypes={["nav-back"]} className="group inline-flex min-h-11 items-center gap-2.5 font-mono text-xs uppercase tracking-[0.06em] text-muted transition-colors hover:text-fg">
              <ArrowLeft aria-hidden="true" className="size-4 transition-transform group-hover:-translate-x-1" /> Back to home
            </Link>
            <p className="eyebrow text-muted"><span className="text-cyan">SH-06</span> · Drawing register</p>
          </div>

          <header className="relative grid gap-10 border-b border-wire pb-12 pt-16 md:pb-20 md:pt-24 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-8">
              <p className="eyebrow flex items-center gap-3 text-cyan"><span className="size-2 bg-cyan" /> The complete collection / 2026</p>
              <h1 className="mt-7 font-display text-[clamp(3.1rem,9vw,8.5rem)] leading-[0.91] tracking-[-0.075em] text-fg">
                Ideas, <span className="text-outline">drawn</span><br />into reality<span className="text-cyan">.</span>
              </h1>
              <p className="redline mt-7 text-2xl md:text-3xl">A closer look at the work.</p>
            </div>
            <div className="lg:col-span-4 lg:pb-2">
              <p className="max-w-md text-lg leading-relaxed text-muted">A collection of interfaces, experiments and digital experiences — each one an idea turned into something you can explore.</p>
              <div className="mt-8 flex items-center justify-between border-y border-wire py-4">
                <span className="eyebrow text-muted">Projects in the register</span>
                <span className="font-mono text-2xl text-cyan">{pad(projects.length)}</span>
              </div>
              <a href="#project-register" className="eyebrow mt-6 inline-flex min-h-11 items-center gap-3 text-fg transition-colors hover:text-cyan">Explore the register <ArrowDown aria-hidden="true" className="size-4" /></a>
            </div>
          </header>

          <section id="project-register" aria-labelledby="register-title" className="pb-24 pt-12 md:pb-36 md:pt-16">
            <div className="flex items-center justify-between gap-5 border-b border-wire-strong pb-4">
              <h2 id="register-title" className="eyebrow text-fg">Index of work <span className="ml-2 text-cyan">/ 01—{pad(projects.length)}</span></h2>
              <span className="eyebrow hidden text-muted sm:inline">Select a drawing to explore</span>
            </div>
            <ol>
              {projects.map((project, index) => {
                const cover = resolvePublicFile(project.cover.src);
                const number = drawingNumber(index);
                return (
                  <li key={project.slug} className="border-b border-wire py-10 md:py-14">
                    <article className="group grid gap-7 lg:grid-cols-12 lg:items-center lg:gap-10">
                      <div className="flex items-center justify-between lg:col-span-1 lg:self-start">
                        <span className="font-mono text-3xl leading-none text-cyan/70 md:text-4xl">{pad(index + 1)}</span>
                        <span className="eyebrow text-muted lg:hidden">{number}</span>
                      </div>
                      <Link href={`/projects/${project.slug}`} transitionTypes={["nav-forward"]} data-cursor="open" aria-label={`View ${project.title} project details`} className="relative block min-w-0 border border-wire bg-ink/45 p-2 lg:col-span-5">
                        <CropMarks size="size-2.5" />
                        <div className="relative aspect-[16/10] overflow-hidden bg-navy">
                          {cover ? <Image src={cover} alt="" fill quality={85} sizes="(min-width: 1024px) 40vw, 100vw" className={`${project.cover.fit === "contain" ? "object-contain" : "object-cover"} transition-transform duration-700 motion-safe:group-hover:scale-[1.04]`} style={project.cover.position ? { objectPosition: project.cover.position } : undefined} /> : <CoverFallback title={project.title} drawingNo={number} />}
                          <span className="eyebrow absolute left-3 top-3 border border-wire-strong bg-ink/80 px-2 py-1 text-cyan">{number}</span>
                        </div>
                      </Link>
                      <div className="min-w-0 lg:col-span-6 lg:pl-3">
                        <p className="eyebrow flex flex-wrap items-center gap-3 text-muted"><span className="text-cyan">{index === 0 ? "Featured drawing" : "Project drawing"}</span><span aria-hidden="true">/</span>{project.status ?? "Selected work"}</p>
                        <h3 className="mt-4 font-display text-[clamp(1.9rem,3.5vw,3.5rem)] leading-none tracking-[-0.06em] text-fg"><Link href={`/projects/${project.slug}`} transitionTypes={["nav-forward"]} className="transition-colors hover:text-cyan">{project.title}</Link></h3>
                        <p className="mt-5 max-w-xl leading-relaxed text-muted">{project.summary}</p>
                        <div className="mt-6"><TechTags items={project.stack} label={`Technologies used in ${project.title}`} /></div>
                        <Link href={`/projects/${project.slug}`} transitionTypes={["nav-forward"]} className="eyebrow mt-8 inline-flex min-h-11 items-center gap-3 border-b border-wire-strong text-fg transition-colors hover:border-cyan hover:text-cyan">Open project <ArrowUpRight aria-hidden="true" className="size-4" /></Link>
                      </div>
                    </article>
                  </li>
                );
              })}
            </ol>
            <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <p className="redline text-2xl">More ideas in the making.</p>
              <Link href="/#contact" transitionTypes={["nav-back"]} className="eyebrow inline-flex min-h-11 items-center gap-3 text-fg transition-colors hover:text-cyan">Have a project in mind? <ArrowUpRight aria-hidden="true" className="size-4" /></Link>
            </div>
          </section>
        </div>
      </div>
    </PageTransition>
  );
}
