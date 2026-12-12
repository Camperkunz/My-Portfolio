import { ArrowRight, Download } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { imgSize } from "@/data/imageDimensions";
import { personalInfo } from "@/data/personalInfo";
import { experiences } from "@/data/workExperienceInfo";
import Band, { sectionHeadingClass } from "../Section";

/**
 * Work history, the part of the page a recruiter scans. On wide screens the
 * title and the résumé button stay in view while the jobs scroll past.
 */
export default function ExperienceSection() {
  return (
    <Band id="experience">
      <div className="grid gap-x-16 gap-y-14 lg:grid-cols-12">
        <div className="lg:sticky lg:top-32 lg:col-span-4 lg:self-start">
          <h2 className={sectionHeadingClass}>Work experience</h2>
          <p className="mt-6 max-w-[30ch] text-pretty text-lg leading-relaxed text-foreground">
            I'm looking for a full-time job as a <span className="whitespace-nowrap">full-stack</span> developer,
            in Ottawa or remote in Canada.
          </p>
          <Button variant="accent" size="lg" className="mt-8 h-14 w-full font-semibold sm:w-auto [&_svg]:size-5" asChild>
            <a
              href={personalInfo.resume}
              target="_blank"
              rel="noopener"
              data-track="resume_click"
              data-track-label="experience"
            >
              <Download aria-hidden="true" /> Download résumé (PDF)
            </a>
          </Button>
        </div>

        <ol className="divide-y divide-border lg:col-span-8">
          {experiences.map((exp) => {
            const size = imgSize(exp.project?.logo);
            return (
              <li key={`${exp.company}-${exp.period}`} className="py-12 first:pt-0 last:pb-0">
                <div className="flex flex-col gap-x-10 gap-y-6 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0 max-w-[34rem]">
                    <h3 className="text-balance text-2xl font-bold tracking-tight text-foreground md:text-3xl">{exp.role}</h3>
                    <p className="mt-2 text-lg leading-snug text-muted-foreground">
                      {exp.company}, <span className="whitespace-nowrap">{exp.period}</span>
                    </p>
                  </div>
                  {exp.project && (
                    <Link
                      to={`/project/${exp.project.id}`}
                      data-track="project_open"
                      data-track-label={exp.project.id}
                      className="group flex shrink-0 flex-col items-start gap-3 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background sm:items-end"
                    >
                      {/* White silhouette, as in the strip under the hero. */}
                      <img
                        src={exp.project.logo}
                        alt={exp.project.client}
                        width={size?.w}
                        height={size?.h}
                        loading="lazy"
                        decoding="async"
                        className="h-11 w-auto max-w-[10rem] object-contain brightness-0 invert"
                      />
                      <span className="inline-flex items-center gap-1.5 font-medium text-foreground underline decoration-foreground/30 underline-offset-4 transition-colors group-hover:decoration-foreground">
                        See the project <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </Link>
                  )}
                </div>

                <div className="mt-8 grid gap-x-10 gap-y-6 md:grid-cols-[13rem_1fr]">
                  {exp.highlight && (
                    <p className="leading-snug text-foreground">
                      <strong className="block text-6xl font-extrabold leading-none tracking-tight text-star">
                        {exp.highlight.value}
                      </strong>
                      <span className="mt-3 block max-w-[34ch] text-pretty">{exp.highlight.label}</span>
                    </p>
                  )}
                  <ul className="max-w-[62ch] list-disc space-y-2 text-pretty pl-5 leading-relaxed text-muted-foreground marker:text-star">
                    {exp.description.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </Band>
  );
}
