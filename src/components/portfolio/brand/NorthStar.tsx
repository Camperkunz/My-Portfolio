import { useId } from "react";
import { cn } from "@/lib/utils";

interface NorthStarProps {
  className?: string;
}

/**
 * The north star over the hero: four thin rays, a near-white core and a wide
 * soft glow, like a bright star in a long exposure. Decorative only, so it is
 * hidden from assistive technology.
 */
export default function NorthStar({ className }: NorthStarProps) {
  // Gradient ids are global, and a page can hold more than one star.
  const id = useId();
  return (
    <svg
      viewBox="-100 -100 200 200"
      aria-hidden="true"
      focusable="false"
      className={cn("text-starlight", className)}
    >
      <defs>
        <radialGradient id={`${id}-glow`}>
          <stop offset="0" stopColor="currentColor" stopOpacity="0.55" />
          <stop offset="0.25" stopColor="currentColor" stopOpacity="0.2" />
          <stop offset="0.6" stopColor="currentColor" stopOpacity="0.05" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-rays`} gradientUnits="userSpaceOnUse" cx="0" cy="0" r="60">
          <stop offset="0" stopColor="#fffdf6" />
          <stop offset="0.3" stopColor="#fff1cf" />
          <stop offset="1" stopColor="currentColor" />
        </radialGradient>
      </defs>
      <circle r="100" fill={`url(#${id}-glow)`} />
      <path
        d="M0,-60 Q2.5,-9 8,-8 Q9,-2.5 54,0 Q9,2.5 8,8 Q2.5,9 0,60 Q-2.5,9 -8,8 Q-9,2.5 -54,0 Q-9,-2.5 -8,-8 Q-2.5,-9 0,-60Z"
        fill={`url(#${id}-rays)`}
      />
    </svg>
  );
}
