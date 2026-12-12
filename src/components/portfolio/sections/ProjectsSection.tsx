import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { projects } from "@/data/projects";
import ProjectCard from "../ProjectCard";
import Band, { sectionHeadingClass } from "../Section";

// Two even rows of three: no project is made bigger than the others.
const FEATURED_COUNT = 6;

export default function ProjectsSection() {
  const featuredProjects = projects.filter((p) => p.featured);
  const featured = (featuredProjects.length > 0 ? featuredProjects : projects).slice(0, FEATURED_COUNT);

  return (
    <Band id="projects" tone="raised" className="lg:pb-52">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 className={sectionHeadingClass}>Websites I've made</h2>
        <Button
          variant="quiet"
          size="lg"
          asChild
        >
          <Link to="/projects">
            All {projects.length} projects <ArrowRight aria-hidden="true" />
          </Link>
        </Button>
      </div>
      <ul className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {featured.map((project) => (
          <li key={project.id}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </Band>
  );
}
