import { SheetHeading } from "@/components/blueprint/SheetHeading";
import { CoverFallback } from "@/components/projects/CoverFallback";
import { ProjectSheet } from "@/components/projects/ProjectSheet";
import { TechTags } from "@/components/ui/TechTags";
import { drawingNumber, projects } from "@/data/projects";
import { resolvePublicFile } from "@/lib/public-files";
import { pad } from "@/lib/utils";

/**
 * Gallery rhythm: every third project (the 1st, 4th, 7th…) is a full-width
 * featured drawing and the others pair up. A last project left without a
 * partner (with 2, 5, 8… projects) also takes the full width, so the gallery
 * never ends on a half-empty row.
 */
function galleryLayout(index: number, total: number) {
  const featured = index % 3 === 0;
  const unpaired = index % 3 === 1 && index === total - 1;
  return { wide: featured || unpaired, featured };
}

export function Projects() {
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
          aside={`${pad(projects.length)} drawings`}
          intro="Projects I’ve built to put what I’m learning into practice. Open a drawing to see what each one does and how it’s built."
        />

        <div className="mt-16 grid grid-cols-1 gap-y-20 md:mt-24 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-28">
          {projects.map((project, index) => {
            const { wide, featured } = galleryLayout(index, projects.length);
            return (
              <ProjectSheet
                key={project.slug}
                slug={project.slug}
                title={project.title}
                summary={project.summary}
                index={index}
                total={projects.length}
                drawingNo={drawingNumber(index)}
                feature={wide}
                kicker={featured ? "Featured drawing" : "Detail drawing"}
                coverSrc={resolvePublicFile(project.cover.src)}
                coverPosition={project.cover.position}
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
      </div>
    </section>
  );
}
