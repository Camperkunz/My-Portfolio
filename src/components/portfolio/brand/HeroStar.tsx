import { useState, type CSSProperties } from "react";
import { cn } from "@/lib/utils";
import NorthStar from "./NorthStar";
import Ufo from "./Ufo";

/** Where the sparks fly, in px from the centre of the star. */
const SPARKS = [
  [0, -120, 14],
  [70, -88, 9],
  [118, -22, 12],
  [92, 62, 8],
  [26, 112, 12],
  [-48, 98, 9],
  [-112, 44, 13],
  [-100, -46, 8],
  [-54, -104, 11],
] as const;

/**
 * The hero's north star, which hides a visitor: hover, focus or press it and the
 * star whirls, sparks fly and a small saucer drops out, circles for a moment and
 * darts off into the sky. One saucer at a time.
 * With reduced motion it only fades in under the star and out again.
 */
export default function HeroStar({ className }: { className?: string }) {
  // Counts the launches. It remounts the animated parts, so each one starts over.
  const [burst, setBurst] = useState(0);
  const [flying, setFlying] = useState(false);

  const launch = () => {
    if (flying) return;
    setFlying(true);
    setBurst((count) => count + 1);
  };

  return (
    <div className={cn("pointer-events-none", className)}>
      <div key={burst} className={cn("h-full w-full motion-reduce:animate-none", burst > 0 && "animate-star-whirl")}>
        <NorthStar className="h-full w-full animate-twinkle motion-reduce:animate-none" />
      </div>

      {/* Plays to its end, even if the pointer has already left. */}
      {burst > 0 && (
        <div key={`sparks-${burst}`} aria-hidden="true" className="motion-reduce:hidden">
          {SPARKS.map(([x, y, size]) => (
            <svg
              key={`${x},${y}`}
              viewBox="-10 -10 20 20"
              width={size}
              height={size}
              className="absolute left-1/2 top-1/2 animate-spark text-starlight"
              style={{ "--spark-x": `${x}px`, "--spark-y": `${y}px` } as CSSProperties}
            >
              <path d="M0,-10 Q1,-1 10,0 Q1,1 0,10 Q-1,1 -10,0 Q-1,-1 0,-10Z" fill="currentColor" />
            </svg>
          ))}
        </div>
      )}

      {/* Three layers, one movement each: the route, the circles, the tilt. All
          are as big as the star, so the percentages in the keyframes scale with it. */}
      {flying && (
        <div
          aria-hidden="true"
          className="absolute inset-0 animate-ufo-route motion-reduce:animate-ufo-fade"
          onAnimationEnd={(event) => {
            if (event.target === event.currentTarget) setFlying(false);
          }}
        >
          <div className="h-full w-full animate-ufo-circle motion-reduce:animate-none">
            <div className="flex h-full w-full animate-ufo-tilt items-center justify-center motion-reduce:animate-none">
              <Ufo className="h-auto w-[38%]" />
            </div>
          </div>
        </div>
      )}

      {/* Only the star itself reacts, not its wide glow. A tap counts as a click, not a hover. */}
      <button
        type="button"
        aria-label="Wake the north star"
        data-track="hero_star_click"
        onPointerEnter={(event) => {
          if (event.pointerType !== "touch") launch();
        }}
        onFocus={(event) => {
          if (event.currentTarget.matches(":focus-visible")) launch();
        }}
        onClick={launch}
        className="pointer-events-auto absolute inset-[20%] cursor-pointer rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      />
    </div>
  );
}
