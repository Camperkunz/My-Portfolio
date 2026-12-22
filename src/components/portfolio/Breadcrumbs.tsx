import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

interface BreadcrumbsProps {
  /** The pages above this one, from the top. */
  parents: { label: string; to: string }[];
  current: string;
}

/** Where a page sits on the site. Its JSON-LD twin is in `src/lib/seo.ts`. */
export default function Breadcrumbs({ parents, current }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex items-center gap-x-2 text-foreground/80">
        {parents.map(({ label, to }) => (
          <li key={to} className="flex shrink-0 items-center gap-x-2">
            <Link
              to={to}
              className="inline-flex min-h-11 items-center transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {label}
            </Link>
            <ChevronRight className="h-4 w-4 text-foreground/50" aria-hidden="true" />
          </li>
        ))}
        <li aria-current="page" className="min-w-0 truncate text-foreground">
          {current}
        </li>
      </ol>
    </nav>
  );
}
