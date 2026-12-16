import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import BackLink from "@/components/portfolio/BackLink";
import Layout from "@/components/portfolio/Layout";
import ProjectCard from "@/components/portfolio/ProjectCard";
import Band, { smallHeadingClass } from "@/components/portfolio/Section";
import { PageSky } from "@/components/portfolio/brand/PageSky";
import { Button } from "@/components/ui/button";
import { projects } from "@/data/projects";

export default function AllProjectsPage() {
  return (
    <Layout>
      <div className="relative isolate">
        <PageSky />
        <div className="wrapper pb-16 pt-28 md:pb-20 md:pt-36">
          <BackLink to="/">Back home</BackLink>
          <h1 className="mt-5 text-5xl font-extrabold leading-none tracking-tight text-foreground sm:text-6xl lg:text-7xl">
            All projects
          </h1>
          <p className="mt-6 max-w-[54ch] text-pretty text-lg leading-relaxed text-foreground">
            A fabric shop, a restaurant, a wedding planner, eight colleges. What each of them needed,
            what I made and what came out of it.
          </p>
        </div>
      </div>

      <Band tone="dusk">
        <ul className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <li key={project.id}>
              <ProjectCard project={project} as="h2" />
            </li>
          ))}
          {/* Closes the last row of the grid. */}
          <li className="band band-mist flex flex-col items-start justify-center gap-6 rounded-lg p-6 sm:p-8 lg:col-span-2 lg:p-12">
            <h2 className={smallHeadingClass}>
              Want a website of your own?
            </h2>
            <p className="max-w-[46ch] text-pretty text-lg leading-relaxed text-foreground/90">
              It doesn&apos;t have to be a big project. Look at the packages and prices first, or
              fill in the short brief and get an estimate right on the page.
            </p>
            <Button variant="accent" size="lg" className="h-auto min-h-11 whitespace-normal" asChild>
              <Link to="/services" data-track="projects_services_cta">
                See packages and prices <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </li>
        </ul>
      </Band>
    </Layout>
  );
}
