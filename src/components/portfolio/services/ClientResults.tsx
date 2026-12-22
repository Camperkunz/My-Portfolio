import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { imgSize } from "@/data/imageDimensions";
import { getProjectLook } from "@/data/projectLooks";
import { preloadProjectPage } from "@/hooks/useOpenProject";

/**
 * One figure per client, in plain words. The full story and the original
 * wording of each figure are in the case study (`metrics` in src/data/projects).
 */
const results = [
  { id: "unique-ecommerce", client: "Unique Fabric Panels", value: "+74%", label: "store visits within 3 months" },
  { id: "diana-wedding", client: "Diana Voloshina", value: "−8 sec", label: "of loading time on phones" },
  { id: "tuta-georgian-kitchen", client: "TUTA", value: "52 → 100", label: "mobile speed score, out of 100" },
  { id: "cican-campus-living-labs", client: "CICan", value: "8", label: "colleges in one bilingual website" },
];

/** A compact row of client results, each linked to its case study. */
export default function ClientResults() {
  return (
    <ul className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
      {results.map(({ id, client, value, label }) => {
        const { logo } = getProjectLook(id);
        const size = imgSize(logo);
        return (
          <li key={id} className="border-t border-border">
            <Link
              to={`/project/${id}`}
              onPointerEnter={preloadProjectPage}
              data-track="project_open"
              data-track-label={id}
              className="group grid h-full grid-cols-[1fr_auto] items-center gap-x-6 py-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:flex sm:flex-col sm:items-start"
            >
              <img
                src={logo}
                alt={client}
                width={size?.w}
                height={size?.h}
                loading="lazy"
                decoding="async"
                className="client-logo order-2 h-9 w-auto max-w-[7rem] object-contain object-left sm:order-none sm:h-10 sm:max-w-full"
              />
              <span className="sm:mt-5">
                <span className="block whitespace-nowrap text-4xl font-extrabold leading-none tracking-tight text-star">
                  {value}
                </span>
                <span className="mt-2.5 block max-w-[26ch] text-pretty leading-snug text-foreground">{label}</span>
              </span>
              <span className="mt-auto hidden items-center gap-1.5 pt-4 text-sm font-medium text-muted-foreground transition-colors group-hover:text-foreground sm:inline-flex">
                See the project <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
