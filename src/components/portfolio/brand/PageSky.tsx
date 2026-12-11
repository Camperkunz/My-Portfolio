/**
 * The hero's sky over the top of an inner page, fading into the page colour.
 * The mountains and stars stay at the start and the end of a page only.
 * The parent needs `relative isolate`. Photo: Haseeb Jamil (Unsplash License).
 */
export function PageSky() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 -z-20 select-none h-[48rem] max-h-full overflow-hidden bg-background [mask-image:linear-gradient(180deg,#000_55%,transparent)]"
    >
      <img
        src="/hero/sky.webp"
        alt=""
        width={2060}
        height={860}
        decoding="async"
        className="h-full w-full object-cover object-bottom opacity-70 saturate-[.7]"
      />
      {/* Dims the stars behind the text, as in the hero. */}
      <div className="absolute inset-0 bg-[linear-gradient(90deg,hsl(var(--background)/0.75)_10%,transparent_65%)]" />
    </div>
  );
}

/** The hero's ridge, rising behind the top edge of the block it is placed in. Its peak is on the right, clear of the text. */
export function Ridge() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute left-1/2 top-0 -z-10 select-none h-[34vw] w-screen -translate-x-1/2 -translate-y-[13vw] overflow-hidden [mask-image:linear-gradient(180deg,#000_45%,transparent)]"
    >
      <img
        src="/hero/ridge.webp"
        alt=""
        width={1660}
        height={500}
        decoding="async"
        className="h-auto w-full opacity-90"
      />
    </div>
  );
}
