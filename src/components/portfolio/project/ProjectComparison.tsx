import { useId, useRef, useState, type KeyboardEvent } from "react";
import { ChevronsLeftRight } from "lucide-react";

import { imageDimensions } from "@/data/imageDimensions";
import { responsive } from "@/lib/responsiveImage";
import type { ProjectComparison as ComparisonPair } from "@/types/portfolio";

const START = 50;

/** The slider fills the content column. */
const SIZES = "(min-width: 1152px) 1104px, calc(100vw - 3rem)";

/**
 * Before/after slider for redesign case studies.
 *
 * The old screen is the base layer; the new one sits on top and is clipped from
 * the left, so dragging right reveals more of the old design. A transparent
 * native range input covers the whole frame: it gives mouse, touch and keyboard
 * (arrow keys, Home/End) control and screen-reader semantics for free, while the
 * visible line and handle only mirror its value.
 *
 * The first render is fixed (first pair, 50 %), so the prerendered HTML and the
 * hydrated tree match.
 */
export default function ProjectComparison({ pairs }: { pairs: ComparisonPair[] }) {
  const [active, setActive] = useState(0);
  const [position, setPosition] = useState(START);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();

  if (pairs.length === 0) return null;

  const pair = pairs[active];
  const dims = imageDimensions[pair.after.src] ?? imageDimensions[pair.before.src];
  const panelId = `${baseId}-panel`;

  const select = (index: number) => {
    setActive(index);
    setPosition(START);
  };

  // Roving focus between tabs, as the WAI-ARIA tabs pattern expects.
  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = pairs.length - 1;
    const next =
      event.key === "ArrowRight" ? (index === last ? 0 : index + 1)
      : event.key === "ArrowLeft" ? (index === 0 ? last : index - 1)
      : event.key === "Home" ? 0
      : event.key === "End" ? last
      : null;
    if (next === null) return;
    event.preventDefault();
    select(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <div>
      {pairs.length > 1 && (
        <div
          role="tablist"
          aria-label="Choose a screen to compare"
          className="mb-5 flex flex-wrap gap-x-6 gap-y-2 border-b border-border/60"
        >
          {pairs.map((item, index) => {
            const selected = index === active;
            return (
              <button
                key={item.label}
                ref={(node) => {
                  tabRefs.current[index] = node;
                }}
                type="button"
                role="tab"
                id={`${baseId}-tab-${index}`}
                aria-selected={selected}
                aria-controls={panelId}
                tabIndex={selected ? 0 : -1}
                onClick={() => select(index)}
                onKeyDown={(event) => onTabKeyDown(event, index)}
                className={`-mb-px border-b-2 pb-3 pt-2 text-base font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
                  selected
                    ? "border-accent text-foreground"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      )}

      <div
        id={panelId}
        role={pairs.length > 1 ? "tabpanel" : undefined}
        aria-labelledby={pairs.length > 1 ? `${baseId}-tab-${active}` : undefined}
      >
        <div
          className="relative select-none overflow-hidden rounded-lg bg-card"
          style={dims ? { aspectRatio: `${dims.w} / ${dims.h}` } : undefined}
        >
          <img
            src={pair.before.src}
            {...responsive(pair.before.src, SIZES)}
            alt={pair.before.alt}
            width={dims?.w}
            height={dims?.h}
            loading="lazy"
            decoding="async"
            draggable={false}
            className="absolute inset-0 h-full w-full object-cover object-top"
          />
          <img
            src={pair.after.src}
            {...responsive(pair.after.src, SIZES)}
            alt={pair.after.alt}
            width={dims?.w}
            height={dims?.h}
            loading="lazy"
            decoding="async"
            draggable={false}
            className="absolute inset-0 h-full w-full object-cover object-top"
            style={{ clipPath: `inset(0 0 0 ${position}%)` }}
          />

          <span className="pointer-events-none absolute bottom-3 left-3 rounded bg-black/75 px-2.5 py-1 text-sm font-medium text-white sm:bottom-4 sm:left-4">
            Before
          </span>
          <span className="pointer-events-none absolute bottom-3 right-3 rounded bg-black/75 px-2.5 py-1 text-sm font-medium text-white sm:bottom-4 sm:right-4">
            After
          </span>

          {/* The input is the real control; everything after it only mirrors its value. */}
          <input
            type="range"
            min={0}
            max={100}
            step={1}
            value={position}
            onChange={(event) => setPosition(Number(event.target.value))}
            aria-label={`Compare the old and new ${pair.label.toLowerCase()}`}
            aria-valuetext={`${position}% old design, ${100 - position}% new design`}
            className="peer absolute inset-0 z-10 h-full w-full cursor-ew-resize appearance-none bg-transparent opacity-0 [touch-action:pan-y]"
          />

          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_12px_rgba(0,0,0,0.45)]"
            style={{ left: `${position}%` }}
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-black/75 text-white shadow-lg transition-transform peer-hover:scale-110 peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background"
            style={{ left: `${position}%` }}
          >
            <ChevronsLeftRight className="h-5 w-5" />
          </span>
        </div>

        <p className="mt-3 text-sm text-muted-foreground">
          Drag the handle, or focus it and use the arrow keys, to compare the old and new {pair.label.toLowerCase()}.
        </p>
      </div>
    </div>
  );
}
