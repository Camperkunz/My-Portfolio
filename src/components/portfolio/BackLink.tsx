import type { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

/** The way one level up, above the title of an inner page. */
export default function BackLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link
      to={to}
      className="group inline-flex min-h-11 items-center gap-2 text-foreground/80 transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <ArrowLeft
        className="h-4 w-4 transition-transform group-hover:-translate-x-1 motion-reduce:transition-none"
        aria-hidden="true"
      />
      {children}
    </Link>
  );
}
