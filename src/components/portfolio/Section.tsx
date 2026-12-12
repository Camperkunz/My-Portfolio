import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** The section heading of the home page and the case studies. */
export const sectionHeadingClass =
  "text-balance text-4xl font-bold leading-[1.05] tracking-tight text-foreground md:text-5xl lg:text-[3.5rem]";

/** One step down: supporting sections and closing calls to action. */
export const smallHeadingClass =
  "text-balance text-3xl font-bold leading-tight tracking-tight text-foreground md:text-4xl";

/** Written out in full: Tailwind drops class names it cannot find in the source. */
const TONES = {
  night: "",
  raised: "band-raised",
  mist: "band-mist",
  /** Raised, sinking into the night at its foot: the last band before the footer's mountains. */
  dusk: "band-raised band-dusk",
};

interface BandProps {
  id?: string;
  /** Neighbouring bands take different tones, so the page has steps of depth. */
  tone?: keyof typeof TONES;
  className?: string;
  children: ReactNode;
  "aria-labelledby"?: string;
}

/** A full-width section on its own tone (see `.band-*` in index.css). */
export default function Band({ id, tone = "night", className, children, ...rest }: BandProps) {
  return (
    <section
      id={id}
      className={cn("band", TONES[tone], "py-20 md:py-28", className)}
      {...rest}
    >
      <div className="wrapper">{children}</div>
    </section>
  );
}
