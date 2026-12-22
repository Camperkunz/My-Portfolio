import { useCallback, useEffect, useState, type CSSProperties } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { ExternalLink, Github } from "lucide-react";

import Breadcrumbs from "@/components/portfolio/Breadcrumbs";
import Layout from "@/components/portfolio/Layout";
import MissingPage from "@/components/portfolio/MissingPage";
import ProjectCard from "@/components/portfolio/ProjectCard";
import UnderDevelopmentBadge from "@/components/portfolio/UnderDevelopmentBadge";
import { PageSky, Ridge } from "@/components/portfolio/brand/PageSky";
import ProjectComparison from "@/components/portfolio/project/ProjectComparison";
import ProjectLightbox from "@/components/portfolio/project/ProjectLightbox";
import Band, { sectionHeadingClass, smallHeadingClass } from "@/components/portfolio/Section";
import { navigateToSection } from "@/components/navigation";
import { Button } from "@/components/ui/button";
import { imageDimensions, imgSize } from "@/data/imageDimensions";
import { personalInfo } from "@/data/personalInfo";
import { getProjectLook } from "@/data/projectLooks";
import { projects } from "@/data/projects";
import { splitProjectTitle } from "@/lib/projectTitle";
import { responsive } from "@/lib/responsiveImage";
import { cn } from "@/lib/utils";
import type { ProjectMedia } from "@/types/portfolio";

const textLinkClass =
  "font-medium text-foreground underline decoration-foreground/40 underline-offset-4 transition-colors hover:decoration-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

interface ShotProps {
  item: ProjectMedia;
  index: number;
  count: number;
  onOpen: (index: number) => void;
  /** Gallery tile: every shot in the same frame, with a caption. */
  tile?: boolean;
  /** Width on the page, for the browser to pick a file. */
  sizes: string;
}

/** A screenshot that opens in the lightbox. A button, so the keyboard reaches it. */
function Shot({ item, index, count, onOpen, tile = false, sizes }: ShotProps) {
  const dimensions = imageDimensions[item.src];
  return (
    <button
      type="button"
      onClick={() => onOpen(index)}
      className={cn(
        "block w-full cursor-zoom-in rounded-lg text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background",
        tile && "flex h-full flex-col overflow-hidden border border-border bg-card transition-colors hover:border-foreground/40"
      )}
      aria-label={`Open image ${index + 1} of ${count}: ${item.alt}`}
    >
      <img
        src={item.src}
        {...responsive(item.src, sizes)}
        alt={item.alt}
        width={dimensions?.w}
        height={dimensions?.h}
        loading="lazy"
        decoding="async"
        className={
          tile
            ? "aspect-[16/10] w-full bg-background object-contain"
            : "h-auto w-full rounded-lg shadow-[0_28px_60px_-20px_rgb(0_0_0/0.8)]"
        }
      />
      {tile && (
        <span className="flex-1 text-pretty border-t border-border px-5 py-4 text-muted-foreground">
          {item.alt}
        </span>
      )}
    </button>
  );
}

/** The three projects after `id` in display order, wrapping around. */
const pickNextProjects = (id: string | undefined) => {
  const start = projects.findIndex((p) => p.id === id) + 1;
  return [...projects.slice(start), ...projects.slice(0, start)]
    .filter((p) => p.id !== id)
    .slice(0, 3);
};

export default function ProjectPage() {
  const { id } = useParams();
  const project = projects.find((p) => p.id === id);
  const location = useLocation();
  const navigate = useNavigate();

  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const otherProjects = pickNextProjects(id);

  const gallery = project?.gallery ?? [];
  const galleryCount = gallery.length;

  const showPrev = useCallback(() => {
    setOpenIndex((prev) => {
      if (prev === null || galleryCount === 0) return prev;
      return (prev - 1 + galleryCount) % galleryCount;
    });
  }, [galleryCount]);

  const showNext = useCallback(() => {
    setOpenIndex((prev) => {
      if (prev === null || galleryCount === 0) return prev;
      return (prev + 1) % galleryCount;
    });
  }, [galleryCount]);

  // Lock page scroll while the dialog is open, restoring the previous value.
  useEffect(() => {
    if (openIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [openIndex]);

  if (!project) {
    return (
      <MissingPage
        title="Project not found"
        text="This project may have been renamed or removed."
        to="/projects"
        linkLabel="All projects"
      />
    );
  }

  const heroSrc = project.imageUrl || project.thumbnailImageUrl;
  const heroDimensions = heroSrc ? imageDimensions[heroSrc] : undefined;
  const liveLabel = project.liveUrl?.includes("figma.com")
    ? "View the prototype"
    : "Visit the live site";
  // Projects without a public repo still get a code link, pointing at the profile.
  const codeUrl = project.githubUrl ?? personalInfo.github;
  const codeLabel = project.githubUrl ? "View code" : "More code on GitHub";

  const { name, kind } = splitProjectTitle(project.title);
  const look = getProjectLook(project.id);

  // Steps with a screenshot become image rows; the rest are a short list.
  const steps = project.approach.map((step, index) => ({
    ...step,
    shot: gallery.findIndex((item) => item.src === look.shots[index]),
  }));
  const shownSteps = steps.filter((step) => step.shot >= 0);
  const otherSteps = steps.filter((step) => step.shot < 0);

  const logoSize = imgSize(look.logo);
  const facts = [
    { label: "Year", value: project.year },
    { label: "Client", value: project.client },
    { label: "Industry", value: project.sector },
    { label: "My role", value: project.role },
    { label: "Timeline", value: project.timeline },
    { label: "Location", value: project.location },
  ].filter((fact) => Boolean(fact.value));

  return (
    <Layout>
      {/* Keyed, so every project starts with fresh images and sliders. */}
      <article key={project.id} className="overflow-x-clip">
        <div className="relative isolate">
        <PageSky />
        <div className="wrapper pt-28 md:pt-36">
          {/* Above the ridge, which rises into the header from the figure below. */}
          <header className="relative z-20">
            <Breadcrumbs
              parents={[
                { label: "Home", to: "/" },
                { label: "Projects", to: "/projects" },
              ]}
              current={name}
            />

            <h1 className="mt-5 max-w-[18ch] text-balance text-4xl font-extrabold leading-[1.02] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
              {name}
              {kind && <span className="sr-only"> — </span>}
              {kind && (
                <span className="mt-3 block text-2xl font-medium leading-tight tracking-tight text-foreground/80 sm:text-3xl">
                  {kind}
                </span>
              )}
            </h1>

            <p className="mt-6 max-w-[56ch] text-pretty text-lg leading-relaxed text-foreground">
              {project.shortDescription}
            </p>

            <div data-hides-fab className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              {project.underDevelopment ? (
                <UnderDevelopmentBadge />
              ) : project.liveUrl && (
                <Button variant="accent" size="lg" asChild>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-track="project_live_click"
                    data-track-label={project.id}
                  >
                    {liveLabel}
                    <ExternalLink aria-hidden="true" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </Button>
              )}
              <a
                href={codeUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-track="project_source_click"
                data-track-label={project.id}
                className={`inline-flex min-h-11 items-center gap-2 ${textLinkClass}`}
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                {codeLabel}
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
          </header>

          {/* The client's site stands in front of the hero's ridge, and its lower
              part hangs over the next band. Natural aspect ratio:
              screenshots are never cropped, whatever their shape. */}
          <figure className="relative z-10 -mb-[14vw] mt-16 md:mt-24 xl:-mb-48">
            <Ridge />
            {/* Lowercase attribute: React 18 does not map camelCase fetchPriority. */}
            <img
              src={heroSrc}
              {...responsive(heroSrc, "(min-width: 1152px) 1104px, calc(100vw - 3rem)")}
              alt={`${project.title}, home page`}
              width={heroDimensions?.w}
              height={heroDimensions?.h}
              {...{ fetchpriority: "high" }}
              decoding="async"
              data-case-cover={project.id}
              style={{ viewTransitionName: "case-cover" } as CSSProperties}
              className="h-auto w-full rounded-lg shadow-[0_32px_70px_-16px_rgb(0_0_0/0.8)]"
            />
          </figure>
        </div>
        </div>

        <section
          aria-labelledby="project-goal"
          className="band band-raised pb-20 pt-[calc(14vw+4rem)] md:pb-28 xl:pt-72"
        >
          {/* As in "Work experience": the facts stay in view while the story scrolls past. */}
          <div className="wrapper grid gap-x-16 gap-y-14 lg:grid-cols-12">
            <div className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
              {look.logo ? (
                <img
                  src={look.logo}
                  alt={`${project.client} logo`}
                  width={logoSize?.w}
                  height={logoSize?.h}
                  loading="lazy"
                  decoding="async"
                  className="h-14 w-auto max-w-[14rem] object-contain object-left brightness-0 invert"
                />
              ) : (
                <p className="text-2xl font-bold tracking-tight text-foreground">{name}</p>
              )}

              <dl className="mt-8 divide-y divide-border border-y border-border">
                {facts.map((fact) => (
                  <div key={fact.label} className="grid grid-cols-[6rem_1fr] gap-x-4 py-3">
                    <dt className="text-muted-foreground">{fact.label}</dt>
                    <dd className="font-medium text-foreground">{fact.value}</dd>
                  </div>
                ))}
              </dl>

              <p id="project-stack" className="mt-6 text-muted-foreground">Built with</p>
              <ul aria-labelledby="project-stack" className="mt-3 flex flex-wrap gap-2">
                {project.techStack.map((tool) => (
                  <li key={tool} className="rounded bg-foreground/10 px-2.5 py-1 text-sm font-semibold text-foreground">
                    {tool}
                  </li>
                ))}
              </ul>
            </div>

            <div className="divide-y divide-border lg:col-span-8">
              <div className="pb-12 md:pb-16">
                <h2 id="project-goal" className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                  How it started
                </h2>
                <p className="mt-5 max-w-[46ch] text-pretty text-xl font-medium leading-relaxed text-foreground md:text-2xl md:leading-relaxed">
                  {project.goal}
                </p>
                <p className="mt-5 max-w-[65ch] text-pretty text-lg leading-relaxed text-muted-foreground">
                  {project.brief}
                </p>
              </div>

              <div className="pt-12 md:pt-16">
                <h2 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">The challenge</h2>
                <p className="mt-5 max-w-[65ch] text-pretty text-lg leading-relaxed text-muted-foreground">
                  {project.challenge}
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* Right after the challenge, so the strongest facts are seen early. */}
        <Band tone="mist" className="py-16 md:py-20" aria-labelledby="project-numbers">
          <h2 id="project-numbers" className="sr-only">
            In numbers
          </h2>
          <ul className="grid gap-x-12 gap-y-10 md:grid-cols-3">
            {project.metrics.map((metric) => (
              <li key={metric.label}>
                <strong className="block whitespace-nowrap text-6xl font-extrabold leading-none tracking-tight text-star md:text-[2.5rem] lg:text-[3.25rem] xl:text-6xl">
                  {metric.value}
                </strong>
                <span className="mt-4 block max-w-[30ch] text-pretty text-lg leading-snug text-foreground">
                  {metric.label}
                </span>
              </li>
            ))}
          </ul>
        </Band>

        <Band aria-labelledby="project-approach">
          <h2 id="project-approach" className={sectionHeadingClass}>
            What I did
          </h2>
          {shownSteps.length > 0 && (
            <ul className="mt-14 space-y-16 md:space-y-24">
              {shownSteps.map((step, index) => (
                <li key={step.title} className="grid items-center gap-x-12 gap-y-6 lg:grid-cols-12">
                  <div className={cn("lg:col-span-8", index % 2 === 1 && "lg:order-2")}>
                    <Shot
                      item={gallery[step.shot]}
                      index={step.shot}
                      count={galleryCount}
                      onOpen={setOpenIndex}
                      sizes="(min-width: 1152px) 720px, (min-width: 1024px) 62vw, calc(100vw - 3rem)"
                    />
                  </div>
                  <div className="lg:col-span-4">
                    <h3 className="text-balance text-3xl font-extrabold leading-[1.1] tracking-tight text-foreground md:text-4xl md:leading-[1.1] xl:text-[2.75rem]">
                      {step.title}
                    </h3>
                    <p className="mt-4 max-w-[44ch] text-pretty text-lg leading-relaxed text-muted-foreground">{step.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
          {otherSteps.length > 0 && (
            <ul className={cn("grid gap-x-16 gap-y-8 md:grid-cols-2", otherSteps.length > 2 && "lg:grid-cols-3", shownSteps.length > 0 ? "mt-20" : "mt-12")}>
              {otherSteps.map((step) => (
                <li key={step.title} className="border-t border-foreground/25 pt-5">
                  <h3 className="text-balance text-2xl font-bold leading-snug tracking-tight text-foreground">{step.title}</h3>
                  <p className="mt-3 max-w-[52ch] text-pretty text-lg leading-relaxed text-muted-foreground">{step.body}</p>
                </li>
              ))}
            </ul>
          )}
        </Band>

        {project.comparison && project.comparison.length > 0 && (
          <Band tone="raised" aria-labelledby="project-comparison">
            <h2 id="project-comparison" className={`${sectionHeadingClass} mb-10`}>
              Before and after
            </h2>
            <ProjectComparison pairs={project.comparison} />
          </Band>
        )}

        <Band tone="mist" aria-labelledby="project-results">
          <h2 id="project-results" className={sectionHeadingClass}>
            Results
          </h2>
          <p className="mt-10 max-w-[56ch] text-pretty text-xl font-medium leading-relaxed text-foreground md:text-2xl md:leading-relaxed">
            {project.outcome}
          </p>
        </Band>

        {project.deepDive.length > 0 && (
          <Band tone={galleryCount > 0 ? "night" : "raised"} aria-labelledby="project-deep-dive">
            <h2 id="project-deep-dive" className={sectionHeadingClass}>
              Under the hood
            </h2>
            <p className="mt-5 max-w-[56ch] text-pretty text-xl leading-relaxed text-muted-foreground">
              The technical side, for developers and the curious.
            </p>
            {/* Each note spans two shared rows, so the texts start on one line
                however many lines the titles take. */}
            <div className="mt-14 grid gap-x-12 gap-y-12 lg:grid-cols-3 lg:gap-y-5">
              {project.deepDive.map((item) => (
                <div key={item.title} className="lg:row-span-2 lg:grid lg:grid-rows-subgrid">
                  <h3 className="text-balance text-2xl font-bold leading-snug tracking-tight text-star">
                    {item.title}
                  </h3>
                  <p className="mt-4 max-w-[60ch] text-pretty text-lg leading-relaxed text-foreground/90 lg:mt-0">{item.body}</p>
                </div>
              ))}
            </div>
          </Band>
        )}

        {galleryCount > 0 && (
          <Band tone="raised" aria-labelledby="project-gallery">
            <h2 id="project-gallery" className={sectionHeadingClass}>
              All screens
            </h2>
            {/* An odd last shot spans both columns instead of leaving a hole. */}
            <ul className="mt-12 grid gap-6 sm:grid-cols-2 sm:[&>li:last-child:nth-child(odd)]:col-span-2">
              {gallery.map((item, index) => (
                <li key={item.src}>
                  <Shot
                    item={item}
                    index={index}
                    count={galleryCount}
                    onOpen={setOpenIndex}
                    tile
                    sizes={
                      index === galleryCount - 1 && index % 2 === 0
                        ? "(min-width: 1152px) 1104px, calc(100vw - 3rem)"
                        : "(min-width: 1152px) 540px, (min-width: 640px) 46vw, calc(100vw - 3rem)"
                    }
                  />
                </li>
              ))}
            </ul>
          </Band>
        )}

        <Band aria-labelledby="project-cta">
          <div className="grid gap-x-16 gap-y-6 lg:grid-cols-2">
            <div>
              <h2 id="project-cta" className={smallHeadingClass}>
                Need a website, or a developer on your team?
              </h2>
              <p className="mt-4 max-w-[56ch] text-lg leading-relaxed text-foreground/90">
                I build websites for small businesses, and I'm looking for a full-time job as a
                full-stack developer, in Ottawa or remote in Canada. Tell me what you're working on.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 lg:justify-end">
              <Button variant="accent" size="lg" asChild>
                <a
                  href="/#contact"
                  onClick={(event) => {
                    event.preventDefault();
                    navigateToSection("#contact", location.pathname, navigate);
                  }}
                  data-track="project_contact_cta"
                  data-track-label={project.id}
                >
                  Let&rsquo;s talk
                </a>
              </Button>
              <Button variant="quiet" size="lg" asChild>
                <Link to="/services" data-track="project_services_cta" data-track-label={project.id}>
                  Packages and prices
                </Link>
              </Button>
              <a
                href={personalInfo.resume}
                target="_blank"
                rel="noopener"
                data-track="resume_click"
                data-track-label={`project_${project.id}`}
                className={`inline-flex min-h-11 items-center ${textLinkClass}`}
              >
                Résumé (PDF)
              </a>
            </div>
          </div>
        </Band>

        <Band tone="dusk" aria-labelledby="more-projects">
          <h2 id="more-projects" className={sectionHeadingClass}>
            More projects
          </h2>
          <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {otherProjects.map((other) => (
              <li key={other.id}>
                <ProjectCard project={other} compact />
              </li>
            ))}
          </ul>
        </Band>
      </article>
      {openIndex !== null && (
        <ProjectLightbox
          items={gallery}
          index={openIndex}
          title={project.title}
          onClose={() => setOpenIndex(null)}
          onPrev={showPrev}
          onNext={showNext}
        />
      )}
    </Layout>
  );
}
