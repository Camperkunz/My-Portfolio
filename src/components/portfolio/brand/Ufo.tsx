import { cn } from "@/lib/utils";

interface UfoProps {
  className?: string;
  /** Extra classes for the light beam, which is hidden by default. */
  beamClassName?: string;
}

/** The rim lights: x and y on the hull. They blink in turn, so the saucer seems to spin. */
const LIGHTS = [
  [-21, 3.5],
  [-11, 6.4],
  [0, 7.4],
  [11, 6.4],
  [21, 3.5],
] as const;

/** A small flying saucer with its pilot. Decorative only. */
export default function Ufo({ className, beamClassName }: UfoProps) {
  return (
    <svg
      viewBox="-32 -22 64 44"
      aria-hidden="true"
      focusable="false"
      className={cn("overflow-visible", className)}
    >
      <path d="M-9,9 L9,9 L19,36 L-19,36Z" className={cn("fill-starlight opacity-0", beamClassName)} />

      {/* The pilot, then the glass over it. */}
      <path d="M-6.5,-9.5 C-6.5,-18 6.5,-18 6.5,-9.5 C6.5,-5.5 3,-2 0,-2 C-3,-2 -6.5,-5.5 -6.5,-9.5Z" fill="#a5d3a0" />
      <ellipse cx="-2.9" cy="-8.6" rx="1.5" ry="2.3" transform="rotate(-20 -2.9 -8.6)" fill="#0d1226" />
      <ellipse cx="2.9" cy="-8.6" rx="1.5" ry="2.3" transform="rotate(20 2.9 -8.6)" fill="#0d1226" />
      <path d="M-13,-1 C-13,-25 13,-25 13,-1Z" fill="#a9c4ea" fillOpacity="0.3" stroke="#d5e2f7" strokeWidth="1" />

      <ellipse cy="5" rx="17" ry="7.5" fill="#56617f" />
      <ellipse cy="2" rx="30" ry="8" fill="#8f9cbd" />
      <ellipse cy="0" rx="28.5" ry="5.8" fill="#dde4f2" />
      <path d="M-13,-1 C-13,2.4 13,2.4 13,-1 C13,-3.6 -13,-3.6 -13,-1Z" fill="#8f9cbd" />

      {LIGHTS.map(([x, y], i) => (
        <circle
          key={x}
          cx={x}
          cy={y}
          r="1.9"
          className="animate-ufo-light fill-starlight motion-reduce:animate-none"
          style={{ animationDelay: `${i * 0.12 - 0.6}s` }}
        />
      ))}
    </svg>
  );
}
