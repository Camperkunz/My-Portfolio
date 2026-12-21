import { cn } from "@/lib/utils";
import NorthStar from "../brand/NorthStar";

/**
 * The way up, traced on the photo in the pixels of `peaks.webp`: out of the forest and
 * along the skyline to the top. One leg per step of the brief; the last one is
 * walked when the brief is sent.
 */
const LEGS: [number, number][][] = [
  [[465, 985], [495, 945], [520, 900]],
  [[540, 842], [552, 834], [565, 834], [587, 800]],
  [[625, 762], [641, 744], [667, 727], [680, 720], [709, 724]],
  [[714, 702], [735, 683], [748, 690], [761, 676], [780, 665], [797, 646]],
];
const START: [number, number] = [444, 1015];
const SUMMIT = LEGS[LEGS.length - 1].slice(-1)[0];

const POINTS = [START, ...LEGS.flat()];
const TRAIL = `M${POINTS.map((point) => point.join(" ")).join("L")}`;

const lengthOf = (points: [number, number][]) =>
  points.slice(1).reduce((sum, [x, y], i) => sum + Math.hypot(x - points[i][0], y - points[i][1]), 0);

/** How far along the trail each stop is, in percent: [0, …, 100]. */
const STOPS = [0, ...LEGS.map((_, i) => (lengthOf([START, ...LEGS.slice(0, i + 1).flat()]) / lengthOf(POINTS)) * 100)];

interface ClimbSceneProps {
  /** Legs walked so far; all of them once the brief is sent. */
  progress: number;
  /** The part of the photo that must stay in view, in its pixels. */
  viewBox: string;
  /** Size of one drawn unit in photo pixels: the smaller the scene, the bigger. */
  unit: number;
  className?: string;
}

/**
 * The climb beside the client brief. The trail lies in its own layer with the
 * photo's coordinates: it stays on the ridge at every size, and moving along it
 * does not redraw the photo. Decorative: the form itself says which step it is.
 *
 * `climb.webp` is a part of `peaks.webp`, darker and in the site's navy.
 */
export default function ClimbScene({ progress, viewBox, unit, className }: ClimbSceneProps) {
  const walked = STOPS[Math.min(progress, STOPS.length - 1)];
  const atTop = progress >= LEGS.length;
  const starSize = 28 * unit + 14;
  const motion = "duration-1000 ease-in-out motion-reduce:transition-none";
  const layer = {
    viewBox,
    preserveAspectRatio: "xMidYMax slice",
    focusable: false,
    className: "absolute inset-0 h-full w-full",
  };

  return (
    <div aria-hidden="true" className={cn("pointer-events-none select-none overflow-hidden", className)}>
      <svg {...layer}>
        <image href="/hero/climb.webp" x={0} y={250} width={1600} height={818} />
      </svg>

      <svg {...layer} className={cn(layer.className, "will-change-transform")}>
        <path
          d={TRAIL}
          fill="none"
          strokeWidth={2 * unit}
          strokeLinejoin="round"
          strokeLinecap="round"
          strokeDasharray={`${0.1 * unit} ${6 * unit}`}
          className="stroke-foreground/70"
        />
        <path
          d={TRAIL}
          pathLength={100}
          fill="none"
          strokeWidth={3 * unit}
          strokeLinejoin="round"
          strokeDasharray="100 100"
          style={{ strokeDashoffset: 100 - walked }}
          className={cn("stroke-star transition-[stroke-dashoffset]", motion)}
        />

        <svg
          x={SUMMIT[0] - starSize}
          y={SUMMIT[1] - starSize * 1.7}
          width={starSize * 2}
          height={starSize * 2}
          className={cn("transition-opacity delay-700", motion, atTop ? "opacity-100" : "opacity-0")}
        >
          <NorthStar />
        </svg>

        <circle
          r={6 * unit}
          strokeWidth={2 * unit}
          style={{ offsetPath: `path("${TRAIL}")`, offsetDistance: `${walked}%`, offsetRotate: "0deg" }}
          className={cn("fill-star stroke-background transition-[offset-distance]", motion)}
        />
      </svg>
    </div>
  );
}
