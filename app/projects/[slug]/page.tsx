import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageTransition } from "@/components/motion/PageTransition";
import { MoreProjects, ProjectDetail } from "@/components/projects/ProjectDetail";
import { getProject, projects } from "@/data/projects";
import { site } from "@/data/site";
import { resolvePublicFile } from "@/lib/public-files";

// One static page per project, generated at build time.
export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project not found" };

  // The project's cover (a real screenshot) is its social preview. Open Graph
  // and Twitter get the same title, description and image so every platform
  // shows a consistent card.
  const cover = resolvePublicFile(project.cover.src);
  const title = `${project.title} — ${site.name}`;
  const images = cover ? [{ url: cover, alt: project.cover.alt }] : undefined;
  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      type: "website",
      siteName: `${site.name} — Portfolio`,
      locale: "en_US",
      title,
      description: project.summary,
      ...(images ? { images } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: project.summary,
      ...(images ? { images } : {}),
    },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const index = projects.findIndex((project) => project.slug === slug);
  const project = projects[index];
  if (!project) notFound();

  const next = projects[(index + 1) % projects.length] ?? project;

  return (
    <PageTransition>
      <ProjectDetail
        project={project}
        index={index}
        total={projects.length}
        coverSrc={resolvePublicFile(project.cover.src)}
      />
      {projects.length > 1 && <MoreProjects current={project} projects={projects} next={next} />}
    </PageTransition>
  );
}
