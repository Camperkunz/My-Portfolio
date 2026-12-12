import { useEffect, useRef, type RefObject } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { scrollToSection } from "@/components/navigation";
import { personalInfo } from "@/data/personalInfo";
import HeroStar from "../brand/HeroStar";

/**
 * Where the cursor is over the hero, from -1 to 1 on each axis, eased so the
 * layers glide. Shared by the hero and the sky behind it, which are siblings.
 * Back to 0 when the cursor leaves the hero, so nothing moves anywhere else.
 */
const pointer = {
  x: 0,
  y: 0,
  targetX: 0,
  targetY: 0,
  frame: 0,
  listeners: new Set<() => void>(),
};

function setPointerTarget(x: number, y: number) {
  pointer.targetX = x;
  pointer.targetY = y;
  if (pointer.frame) return;
  const step = () => {
    pointer.x += (pointer.targetX - pointer.x) * 0.08;
    pointer.y += (pointer.targetY - pointer.y) * 0.08;
    const settled =
      Math.abs(pointer.targetX - pointer.x) < 0.001 && Math.abs(pointer.targetY - pointer.y) < 0.001;
    if (settled) {
      pointer.x = pointer.targetX;
      pointer.y = pointer.targetY;
    }
    pointer.listeners.forEach((listener) => listener());
    pointer.frame = settled ? 0 : requestAnimationFrame(step);
  };
  pointer.frame = requestAnimationFrame(step);
}

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const hasMouse = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/**
 * Parallax in layers, on scroll and on the cursor. The element drifts down at
 * `rate` of the scroll, so it lags behind the text and seems farther away, and
 * shifts up to `shift` px away from the cursor. The farther the layer, the higher
 * both numbers; the text stays put. Uses the CSS `translate` property, which
 * leaves the element's own `transform` classes (such as a mirror) alone. Set from
 * an effect, so the prerendered HTML and the first client render stay the same.
 * Off with reduced motion.
 */
function useParallax(ref: RefObject<HTMLElement>, rate: number, shift: number) {
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const y = Math.min(window.scrollY, window.innerHeight * 1.5);
      const dx = -pointer.x * shift;
      const dy = y * rate - pointer.y * shift;
      el.style.translate = `${dx.toFixed(1)}px ${dy.toFixed(1)}px`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    pointer.listeners.add(update);
    return () => {
      window.removeEventListener("scroll", onScroll);
      pointer.listeners.delete(update);
      cancelAnimationFrame(frame);
    };
  }, [ref, rate, shift]);
}

/** Feeds the cursor position over `ref` to the layers. Only with a mouse. */
function usePointerSource(ref: RefObject<HTMLElement>) {
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || !hasMouse()) return;

    const onMove = (event: PointerEvent) => {
      const box = el.getBoundingClientRect();
      setPointerTarget(
        ((event.clientX - box.left) / box.width) * 2 - 1,
        ((event.clientY - box.top) / box.height) * 2 - 1
      );
    };
    const onLeave = () => setPointerTarget(0, 0);

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      setPointerTarget(0, 0);
    };
  }, [ref]);
}

/**
 * Stars belong to the sky only: the sky fades out where the front ridge begins,
 * so none show below the mountains or around the text under them. The fade is
 * measured from the ridge, which moves with the headline at every screen width.
 * Set from an effect; the CSS fallback in `HeroSky` covers the first render.
 */
function useStarsAboveRidge(boxRef: RefObject<HTMLElement>, maskRef: RefObject<HTMLElement>) {
  useEffect(() => {
    const box = boxRef.current;
    const mask = maskRef.current;
    const ridge = document.querySelector<HTMLElement>("[data-hero-ridge]");
    if (!box || !mask || !ridge) return;

    const update = () => {
      const boxRect = box.getBoundingClientRect();
      const ridgeRect = ridge.getBoundingClientRect();
      // Leave out the parallax shift, so the fade sits where the ridge rests.
      const shiftY = parseFloat((ridge.style.translate || "").split(" ")[1] ?? "0") || 0;
      const top = ridgeRect.top - shiftY - boxRect.top;
      mask.style.setProperty("--stars-fade-start", `${(top + ridgeRect.height * 0.15).toFixed(0)}px`);
      mask.style.setProperty("--stars-fade-end", `${(top + ridgeRect.height * 0.4).toFixed(0)}px`);
    };

    update();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(update);
    observer.observe(box);
    observer.observe(ridge);
    return () => observer.disconnect();
  }, [boxRef, maskRef]);
}

/**
 * The night sky behind the hero and the client logos under it. One image for
 * both, so there is no seam between them. The parent needs `relative isolate`.
 */
export function HeroSky() {
  const boxRef = useRef<HTMLDivElement>(null);
  const maskRef = useRef<HTMLDivElement>(null);
  const skyRef = useRef<HTMLImageElement>(null);
  // The farthest layer: the stars nearly stay put while the page moves.
  useParallax(skyRef, 0.5, 14);
  useStarsAboveRidge(boxRef, maskRef);

  return (
    <div ref={boxRef} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 select-none overflow-hidden bg-background">
      <div
        ref={maskRef}
        className="absolute inset-0 [mask-image:linear-gradient(180deg,#000_var(--stars-fade-start,40%),transparent_var(--stars-fade-end,55%))]"
      >
        <img
          ref={skyRef}
          src="/hero/sky.webp"
          alt=""
          width={2060}
          height={860}
          decoding="async"
          {...{ fetchpriority: "high" }}
          className="h-full w-full object-cover object-bottom opacity-80 saturate-[.7] scale-[1.03] [will-change:translate]"
        />
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_35%,hsl(var(--background))_96%),linear-gradient(90deg,hsl(var(--background)/0.75)_10%,transparent_65%)]" />
    </div>
  );
}

/**
 * Hero under a night sky, lit by one north star: the landmark people find you
 * by. The mountains stay in the background; their ridge is a transparent cutout
 * placed over the big line, so the words stand just behind the mountain: only their feet are covered. The same
 * cutout, mirrored and dimmer, carries the range on to the right edge.
 *
 * Everything in the headline block is sized in `em` of the big line, which keeps
 * the ridge in the same place against the letters at every screen width.
 *
 * Photo (Unsplash License): Haseeb Jamil. `sky.webp` and `ridge.webp` are both
 * cut from `mountains.webp`.
 */
export default function HeroSection() {
  // Layers from far to near: sky (in HeroSky), north star, mountain ridge, text.
  const starRef = useRef<HTMLDivElement>(null);
  const ridgeBackRef = useRef<HTMLImageElement>(null);
  const ridgeFrontRef = useRef<HTMLImageElement>(null);
  useParallax(starRef, 0.3, 10);
  useParallax(ridgeBackRef, 0.1, 6);
  useParallax(ridgeFrontRef, 0.06, 4);
  const sectionRef = useRef<HTMLElement>(null);
  usePointerSource(sectionRef);

  return (
    <section ref={sectionRef} className="relative flex min-h-svh items-end pb-20 pt-48 sm:items-center sm:pb-24 sm:pt-32">
      <div
        ref={starRef}
        className="pointer-events-none select-none absolute z-20 right-4 top-20 h-32 w-32 sm:right-[6%] sm:top-[14%] sm:h-44 sm:w-44 lg:right-[3%] lg:h-56 lg:w-56 xl:right-[11%]"
      >
        <HeroStar className="h-full w-full" />
      </div>

      <div className="wrapper relative">
        <p className="text-base leading-snug text-foreground/80 sm:text-lg">
          <span className="block text-2xl font-semibold text-foreground">{personalInfo.name}</span>{" "}
          <span className="block">Full-stack developer in Ottawa</span>
        </p>

        <h1 className="mt-6 whitespace-nowrap text-[length:calc((100vw_-_3.5rem)/7.7)] font-bold text-foreground sm:text-[length:min(9vw,6.9rem)]">
          <span className="relative z-10 block mb-[0.12em] whitespace-normal text-[0.6em] leading-[1.05] tracking-tight sm:text-[0.555em]">
            Your vision online,
          </span>
          <span className="relative block leading-[0.9]">
            <img
              src="/hero/ridge.webp"
              alt=""
              width={1660}
              height={500}
              decoding="async"
              ref={ridgeBackRef}
              className="pointer-events-none select-none absolute left-[5.05em] top-[0.72em] h-auto w-[11.3em] max-w-none -scale-x-100 opacity-70"
            />
            <span className="relative -ml-[0.02em] block font-extrabold tracking-[-0.01em]">ready to grow.</span>
            <img
              src="/hero/ridge.webp"
              alt=""
              width={1660}
              height={500}
              decoding="async"
              ref={ridgeFrontRef}
              data-hero-ridge
              className="pointer-events-none select-none absolute left-[-3.5em] top-[0.42em] h-auto w-[11.3em] max-w-none"
            />
          </span>
          <span className="sr-only">. {personalInfo.name}, full-stack developer in Ottawa.</span>
        </h1>

        <p className="relative mt-10 max-w-2xl text-base leading-relaxed text-foreground sm:text-lg">
          Websites that look good, work smoothly and make running your business easier.
          I design and build websites with custom admin panels, so you can manage your content and make changes yourself.
        </p>

        <div data-hides-fab className="relative mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
          <Button variant="accent" size="lg" className="gap-2" asChild>
            <a
              href="/#projects"
              onClick={(event) => {
                event.preventDefault();
                scrollToSection("#projects");
              }}
              data-track="hero_projects_click"
            >
              See my projects <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </Button>
          <Button
            variant="quiet"
            size="lg"
            asChild
          >
            <Link to="/services" data-track="hero_services_link">
              Packages and prices
            </Link>
          </Button>
        </div>

        <p className="relative mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 text-base text-foreground/90 sm:text-base">
          <span className="whitespace-nowrap">Hiring? I'm open to full-time roles.</span>
          <a
            href={personalInfo.resume}
            target="_blank"
            rel="noopener"
            data-track="resume_click"
            data-track-label="hero"
            className="tap-area inline-flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring font-medium text-foreground underline decoration-foreground/30 underline-offset-4 transition-colors hover:decoration-foreground"
          >
            <Download className="h-4 w-4" aria-hidden="true" /> Résumé
          </a>
        </p>
      </div>
    </section>
  );
}
