import { cn } from "@/lib/utils";

/** A four-point sparkle, centred on 0,0 and `r` long. */
const sparkle = (r: number) =>
  `M0,${-r} Q${r * 0.1},${-r * 0.1} ${r},0 Q${r * 0.1},${r * 0.1} 0,${r} Q${-r * 0.1},${r * 0.1} ${-r},0 Q${-r * 0.1},${-r * 0.1} 0,${-r}Z`;

/**
 * A light hand-drawn arrow with a few sparkles: it leaves from the left, arcs over
 * and points down at what to try. Purely decorative.
 */
export default function PickArrow({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 60" fill="none" aria-hidden="true" className={cn("overflow-visible text-starlight", className)}>
      <path
        d="M4 20 C 20 6, 44 4, 50 46"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeDasharray="1 5"
        opacity="0.75"
      />
      <path
        d="M43 39 L50.5 48 L56.5 38.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.85"
      />
      {/* The group places the sparkle, so the twinkle's CSS transform cannot move it. */}
      <g transform="translate(57 9)">
        <path
          d={sparkle(6)}
          fill="currentColor"
          className="animate-twinkle [transform-box:fill-box] [transform-origin:center] motion-reduce:animate-none"
        />
      </g>
      <path d={sparkle(3.5)} transform="translate(24 24)" fill="currentColor" opacity="0.7" />
      <path d={sparkle(2.5)} transform="translate(8 7)" fill="currentColor" opacity="0.55" />
    </svg>
  );
}
