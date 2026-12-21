import { SheetHeading } from "@/components/blueprint/SheetHeading";
import { CoverFallback } from "@/components/projects/CoverFallback";
import { ProjectSheet } from "@/components/projects/ProjectSheet";
import { ButtonArrow, ButtonLink } from "@/components/ui/Button";
import { TechTags } from "@/components/ui/TechTags";
import { drawingNumber, projects } from "@/data/projects";
import { resolvePublicFile } from "@/lib/public-files";
import { pad } from "@/lib/utils";

export function Projects() {
  const selected = projects.slice(0, 4);

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      tabIndex={-1}
      className="relative border-t border-wire py-24 md:py-32"
    >
      <div className="shell">
        <SheetHeading
          id="projects"
          title="Selected *work.*"
          aside={`${pad(selected.length)} selected / ${pad(projects.length)} total`}
          intro="A few projects from the drawing board. Explore the full collection for more of what I’ve been building."
        />

        <div className="mt-16 grid grid-cols-1 gap-y-20 md:mt-24 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-28">
          {selected.map((project, index) => {
            const featured = index === 0;
            return (
              <ProjectSheet
                key={project.slug}
                slug={project.slug}
                title={project.title}
                summary={project.summary}
                index={index}
                total={projects.length}
                drawingNo={drawingNumber(index)}
                feature={index < 2}
                kicker={featured ? "Featured drawing" : "Detail drawing"}
                coverSrc={resolvePublicFile(project.cover.src)}
                coverPosition={project.cover.position}
                coverFit={project.cover.fit}
                status={project.status}
                year={project.year}
                tags={
                  <TechTags items={project.stack} label={`Technologies used in ${project.title}`} />
                }
                fallback={<CoverFallback title={project.title} drawingNo={drawingNumber(index)} />}
              />
            );
          })}
        </div>

        <div className="mt-20 flex flex-col gap-6 border-t border-wire pt-8 sm:flex-row sm:items-center sm:justify-between md:mt-28">
          <div>
            <p className="eyebrow text-cyan">The complete drawing register</p>
            <p className="mt-2 text-muted">There’s more on the drawing board. Explore all {pad(projects.length)} projects.</p>
          </div>
          <ButtonLink href="/projects" size="lg" transitionTypes={["nav-forward"]}>
            View all projects <ButtonArrow />
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
