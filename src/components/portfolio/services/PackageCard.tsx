import { useId, useState } from "react";
import { ArrowRight, Check, ChevronDown, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { formatRange, type ServicePackage } from "@/data/services";

interface PackageCardProps {
  pkg: ServicePackage;
  onSelect: (packageId: string) => void;
}

/**
 * One package, kept scannable: name, price, timeline, who it fits, one button,
 * what is included. The rows are a subgrid of the parent grid, so prices,
 * buttons and lists line up across the cards whatever the length of the copy.
 * The longer pitch (`bestFor`) shows in the brief's summary once the package is
 * picked, and the platform lives in the comparison table. The `featured`
 * package gets the gold border, badge and solid button. On phones the list
 * folds away, so the four cards can be compared without a long scroll.
 */
export default function PackageCard({ pkg, onSelect }: PackageCardProps) {
  const featured = Boolean(pkg.featured);
  const [showList, setShowList] = useState(false);
  const listId = useId();

  return (
    <article
      className={cn(
        "relative row-span-5 grid grid-rows-subgrid gap-y-5 rounded-lg border bg-card p-6 shadow-[0_18px_40px_-18px_rgb(0_0_0/0.75)] lg:p-5 xl:p-6",
        featured ? "border-star" : "border-transparent",
      )}
    >
      {featured && (
        <span className="absolute -top-3.5 left-5 rounded bg-star px-2.5 py-1 text-sm font-semibold leading-none text-background xl:left-6">
          Recommended
        </span>
      )}

      <div className="pt-1">
        <h3 className="text-2xl font-bold leading-tight tracking-tight text-foreground lg:text-xl xl:text-2xl">{pkg.name}</h3>
        <p className="mt-1 font-medium text-star">{pkg.tagline.charAt(0).toUpperCase() + pkg.tagline.slice(1)}</p>
      </div>

      <div>
        <p className="whitespace-nowrap text-[1.625rem] font-extrabold leading-none tracking-tight text-foreground lg:text-xl xl:text-[1.625rem]">
          {formatRange(pkg.price)}
        </p>
        <p className="mt-2.5 flex items-center gap-1.5 text-sm text-muted-foreground">
          <Clock className="h-4 w-4" aria-hidden="true" />
          {pkg.timeline}
        </p>
      </div>

      {/* Who it fits: the line a visitor recognises themselves in. */}
      <p className="text-pretty text-[0.9375rem] leading-relaxed text-foreground/85">{pkg.bestFitIf}</p>

      <Button
        type="button"
        variant={featured ? "accent" : "quiet"}
        size="lg"
        className="w-full px-4"
        onClick={() => onSelect(pkg.id)}
        data-track="services_package_select"
        data-track-label={pkg.id}
      >
        Choose this
        <span className="sr-only">: {pkg.name}</span>
        <ArrowRight aria-hidden="true" />
      </Button>

      <div className="border-t border-border pt-2 md:pt-5">
        <button
          type="button"
          aria-expanded={showList}
          aria-controls={listId}
          onClick={() => setShowList((current) => !current)}
          className="flex min-h-11 w-full items-center justify-between gap-4 text-left font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:hidden"
        >
          What's included
          <ChevronDown
            className={cn("h-4 w-4 text-muted-foreground transition-transform motion-reduce:transition-none", showList && "rotate-180")}
            aria-hidden="true"
          />
        </button>
        <ul
          id={listId}
          className={cn(
            "grid content-start gap-2.5 text-[0.9375rem] leading-snug text-muted-foreground max-md:pb-1 max-md:pt-2",
            !showList && "max-md:hidden",
          )}
        >
          {pkg.includes.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-star" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
