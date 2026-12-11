import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import Ufo from "./Ufo";

/** What the saucer says, next to the same line in its own language. */
const LINES = [
  { alien: "Zø, þ qvöryxz ñæk.", english: "Oh, a curious one." },
  { alien: "Vß'ðx glþakk zûð.", english: "We're taking you." },
];
const ENGLISH = LINES.map((line) => line.english).join(" ");
const LONGEST = Math.max(...LINES.map((line) => line.english.length));

/** Letters that flicker at the edge of the translation. */
const NOISE = [..."xøzþqækñvðjûw"];
const NOISE_WIDTH = 3;

/** The message runs on one clock: alien text, translation, a pause to read, fade. */
const TICK_MS = 60;
const ALIEN_TICKS = 20;
const READ_TICKS = 60;
const FADE_TICKS = 6;
const FADE_AT = ALIEN_TICKS + LONGEST + READ_TICKS;

function translate({ alien, english }: (typeof LINES)[number], tick: number) {
  const done = tick - ALIEN_TICKS;
  return [...english]
    .map((letter, i) => {
      if (i < done || !/[a-z]/i.test(letter)) return letter;
      if (done > 0 && i < done + NOISE_WIDTH) return NOISE[(i * 7 + tick * 5) % NOISE.length];
      return alien[i];
    })
    .join("");
}

/**
 * An easter egg before the social links: press the saucer and it answers in its
 * own language, then the line translates itself into English. It looks like a
 * plain picture on purpose (no circle, no pointer), so nobody takes it for a link.
 */
export default function FooterUfo() {
  /** Ticks since the press; null while the saucer is silent. */
  const [tick, setTick] = useState<number | null>(null);
  const talking = tick !== null;

  useEffect(() => {
    if (!talking) return;
    const timer = window.setInterval(() => {
      setTick((now) => (now === null || now >= FADE_AT + FADE_TICKS ? null : now + 1));
    }, TICK_MS);
    return () => window.clearInterval(timer);
  }, [talking]);

  return (
    <div className="relative select-none">
      <button
        type="button"
        aria-label="Talk to the UFO"
        data-track="footer_ufo_click"
        onClick={() => setTick(0)}
        className="group -ml-1 flex h-11 w-11 lg:ml-0 cursor-default items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
      >
        <Ufo
          className={cn(
            "h-auto w-9 transition-transform duration-500 ease-out group-hover:-translate-y-0.5 group-hover:-rotate-12 motion-reduce:transition-none",
            talking && "-translate-y-1.5 group-hover:-translate-y-1.5 group-hover:rotate-0"
          )}
          beamClassName={cn("transition-opacity duration-500", talking && "opacity-30")}
        />
      </button>

      {/* Past the two social links on small screens (the margin is their width); above them once they sit at the right edge. */}
      <p
        role="status"
        className="pointer-events-none absolute left-full top-1/2 ml-[7.5rem] -translate-y-1/2 whitespace-nowrap text-sm font-medium leading-snug text-star lg:bottom-full lg:left-0 lg:top-auto lg:mb-3 lg:ml-0 lg:translate-y-0"
      >
        {talking && (
          <>
            <span className="sr-only">{ENGLISH}</span>
            <span
              aria-hidden="true"
              className={cn(
                "block animate-pop-in transition-opacity duration-300 motion-reduce:animate-none",
                tick >= FADE_AT && "opacity-0"
              )}
            >
              {LINES.map((line) => (
                // The hidden English line sets the width, so the text stays put while it changes.
                <span key={line.english} className="relative block">
                  <span className="invisible">{line.english}</span>
                  <span className="absolute left-0 top-0">{translate(line, tick)}</span>
                </span>
              ))}
            </span>
          </>
        )}
      </p>
    </div>
  );
}
