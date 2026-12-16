import { Link } from "react-router-dom";

import { imageDimensions } from "@/data/imageDimensions";
import { preloadProjectPage, useOpenProject } from "@/hooks/useOpenProject";
import { splitProjectTitle } from "@/lib/projectTitle";
import { responsive } from "@/lib/responsiveImage";
import type { Project } from "@/types/portfolio";

interface ProjectCardProps {
  project: Project;
  /** "h2" on /projects, where the cards follow the page title. */
  as?: "h2" | "h3";
  /** Image and title only, for the closing strip of a case study. */
  compact?: boolean;
}

/**
 * Project preview shared by the home page, /projects and "More projects". Meant
 * for a raised band: the card is one step lighter than the band.
 * One link per project (a single tab stop): the live site and the code are on
 * the project page. The delegated listener in lib/analytics.ts reads data-track.
 */
export default function ProjectCard({ project, as: Heading = "h3", compact = false }: ProjectCardProps) {
  const imageSrc = project.thumbnailImageUrl || project.imageUrl;
  const dimensions = imageDimensions[imageSrc];
  const { name, kind } = splitProjectTitle(project.title);
  const openProject = useOpenProject(project.id);

  return (
    <Link
      to={`/project/${project.id}`}
      onClick={openProject}
      onPointerEnter={preloadProjectPage}
      data-track="project_open"
      data-track-label={project.id}
      className="group flex h-full flex-col overflow-hidden rounded-lg bg-card shadow-[0_18px_40px_-18px_rgb(0_0_0/0.75)] transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:shadow-[0_32px_56px_-18px_rgb(0_0_0/0.9)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      <img
        src={imageSrc}
        {...responsive(imageSrc, "(min-width: 1152px) 347px, (min-width: 1024px) 30vw, (min-width: 768px) 46vw, calc(100vw - 3rem)")}
        alt={`${project.title}, ${project.category.toLowerCase()} project`}
        width={dimensions?.w}
        height={dimensions?.h}
        className="aspect-[16/10] w-full object-cover object-top"
        loading="lazy"
        decoding="async"
      />

      <div className="flex flex-1 flex-col p-6">
        <Heading className="text-balance text-xl font-bold leading-snug tracking-tight text-foreground">
          <span className="underline decoration-transparent decoration-2 underline-offset-[6px] transition-colors duration-300 group-hover:decoration-[hsl(var(--accent-text))]">
            {name}
          </span>
          {kind && <span className="sr-only"> — </span>}
          {kind && <span className="mt-1 block text-base font-medium tracking-normal text-star">{kind}</span>}
        </Heading>
        {!compact && (
          <>
            <p className="mb-5 mt-3 text-pretty leading-relaxed text-muted-foreground">{project.shortDescription}</p>
            {project.underDevelopment && (
              <p className="-mt-2 mb-5 text-sm text-muted-foreground">Under development</p>
            )}
            <ul aria-label="Built with" className="mt-auto flex flex-wrap gap-2">
              {project.techStack.slice(0, 3).map((tool) => (
                <li key={tool} className="rounded bg-foreground/10 px-2.5 py-1 text-sm font-semibold text-foreground">
                  {tool}
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </Link>
  );
}
