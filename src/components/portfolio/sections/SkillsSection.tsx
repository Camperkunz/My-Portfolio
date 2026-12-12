import { useState } from "react";
import type { IconType } from "react-icons";
import {
  SiAdobeillustrator, SiAdobephotoshop, SiAdobepremierepro, SiAffinity, SiAmazonwebservices, SiBlender,
  SiCanva, SiCloudflare, SiCss3, SiFigma, SiHtml5, SiJavascript, SiMysql, SiNextdotjs, SiNodedotjs, SiPhp,
  SiReact, SiResend, SiSanity, SiShopify, SiSquare, SiSquarespace, SiTailwindcss, SiTypescript, SiVercel,
  SiVite, SiWordpress,
} from "react-icons/si";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { imgSize } from "@/data/imageDimensions";
import { projects } from "@/data/projects";
import { skillGroups } from "@/data/skills";
import { splitProjectTitle } from "@/lib/projectTitle";
import { responsive } from "@/lib/responsiveImage";
import { cn } from "@/lib/utils";
import PickArrow from "../brand/PickArrow";
import Band, { sectionHeadingClass } from "../Section";

const ICONS: Record<string, IconType> = {
  React: SiReact, TypeScript: SiTypescript, JavaScript: SiJavascript, "Next.js": SiNextdotjs,
  "Tailwind CSS": SiTailwindcss, Vite: SiVite, HTML: SiHtml5, CSS: SiCss3, PHP: SiPhp, MySQL: SiMysql,
  "Node.js": SiNodedotjs, "Square API": SiSquare, Resend: SiResend, Sanity: SiSanity,
  "Shopify Liquid": SiShopify, WordPress: SiWordpress, Squarespace: SiSquarespace, Vercel: SiVercel,
  Cloudflare: SiCloudflare, AWS: SiAmazonwebservices, Figma: SiFigma, Photoshop: SiAdobephotoshop,
  Illustrator: SiAdobeillustrator, Affinity: SiAffinity, Canva: SiCanva, "Premiere Pro": SiAdobepremierepro,
  Blender: SiBlender,
};

/** Skills whose name in a project's tech stack is different. */
const STACK_NAMES: Record<string, string> = { "Shopify Liquid": "Liquid" };

/** Lit from the start, so the idea is clear before the first click. */
const FIRST_PROJECT = "diana-wedding";

/**
 * Every tool looks the same until a project is picked, which lights up the ones
 * it was built with. A tool without a case study never looks switched off.
 */
export default function SkillsSection() {
  const [selectedId, setSelectedId] = useState(FIRST_PROJECT);
  const selected = projects.find((project) => project.id === selectedId) ?? projects[0];

  return (
    <Band id="skills" tone="raised">
      <h2 className={sectionHeadingClass}>What I work with</h2>
      <div className="mt-10 grid gap-x-16 gap-y-10 lg:mt-12 lg:grid-cols-12">
        {/* First on a phone, so the tools light up right below the tap. */}
        <div className="relative rounded-lg bg-card p-5 shadow-[0_28px_60px_-24px_rgb(0_0_0/0.8)] sm:p-6 lg:order-2 lg:col-span-4">
          {/* Sits over the picker's right corner and points down into it. On a phone the picker is right under the heading. */}
          <div aria-hidden="true" className="pointer-events-none absolute bottom-full right-8 mb-1 hidden items-start gap-1 lg:flex">
            <span className="mt-1 text-sm font-medium text-starlight">Explore the projects</span>
            <PickArrow className="w-16" />
          </div>
          <h3 className="text-balance text-lg font-semibold text-foreground">Pick a project to light up its tools</h3>
          <ul className="mt-4 grid grid-cols-2 gap-1 lg:grid-cols-1">
            {projects.map((project) => {
              const image = project.thumbnailImageUrl || project.imageUrl;
              const size = imgSize(image);
              const active = project.id === selected.id;
              return (
                <li key={project.id}>
                  <button
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedId(project.id)}
                    className={cn(
                      "flex h-full min-h-11 w-full items-center gap-3 rounded-md p-2 text-left text-sm font-medium leading-snug transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:text-base",
                      active ? "bg-star/10 text-star" : "text-foreground hover:bg-foreground/5"
                    )}
                  >
                    <img
                      src={image}
                      {...responsive(image, "56px")}
                      alt=""
                      width={size?.w}
                      height={size?.h}
                      loading="lazy"
                      decoding="async"
                      className="hidden aspect-[16/10] w-14 shrink-0 rounded-sm object-cover object-top ring-1 ring-white/10 sm:block"
                    />
                    {splitProjectTitle(project.title).name}
                  </button>
                </li>
              );
            })}
          </ul>
          <Link
            to={`/project/${selected.id}`}
            data-track="project_open"
            data-track-label={selected.id}
            className="mt-4 inline-flex min-h-11 items-center gap-1.5 px-2 font-medium text-foreground underline decoration-foreground/40 underline-offset-4 transition-colors hover:decoration-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            See this project <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <dl className="space-y-8 lg:order-1 lg:space-y-11 lg:col-span-8">
          {skillGroups.map((group) => (
            <div key={group.category} className="grid gap-x-8 gap-y-3 sm:grid-cols-[9rem_1fr]">
              <dt className="text-muted-foreground sm:pt-1">{group.category}</dt>
              <dd>
                <ul className="-mx-2.5 -my-1 flex flex-wrap gap-x-2 gap-y-1 text-lg font-semibold tracking-tight md:text-xl">
                  {group.items.map((skill) => {
                    const Icon = ICONS[skill];
                    const lit = selected.techStack.includes(STACK_NAMES[skill] ?? skill);
                    return (
                      <li
                        key={skill}
                        className={cn(
                          "inline-flex items-center gap-2.5 rounded-md px-2.5 py-1 transition-colors duration-300",
                          lit ? "bg-star/10 text-star" : "text-foreground"
                        )}
                      >
                        {Icon && <Icon className="size-5 shrink-0 md:size-6" aria-hidden="true" />}
                        {skill}
                        {lit && <span className="sr-only">(used in this project)</span>}
                      </li>
                    );
                  })}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </Band>
  );
}
