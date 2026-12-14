import type { ReactNode } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

/** Grey bars standing in for text and images in the small page sketches. */
const Bar = ({ className }: { className?: string }) => (
  <span className={cn("block rounded-sm bg-foreground/20", className)} />
);

const CheckBadge = ({ className }: { className?: string }) => (
  <span className={cn("flex h-5 w-5 items-center justify-center rounded-full bg-star text-background", className)}>
    <Check className="h-3 w-3" strokeWidth={3.5} />
  </span>
);

const Chat = () => (
  <div className="flex w-full max-w-[13rem] flex-col gap-2 text-xs font-medium leading-snug">
    <span className="self-start rounded-lg rounded-bl-none bg-foreground/15 px-3 py-2 text-foreground">
      I need a website
    </span>
    <span className="self-end rounded-lg rounded-br-none bg-star px-3 py-2 text-background">Let's talk</span>
  </div>
);

const Proposal = () => (
  <div className="w-full max-w-[9.5rem] rounded-md border border-input bg-background px-3 py-1 text-xs font-medium text-foreground">
    {["Fixed price", "Timeline", "Contract"].map((item) => (
      <span key={item} className="flex items-center justify-between gap-2 border-b border-border py-1.5 last:border-0">
        {item}
        <Check className="h-3.5 w-3.5 shrink-0 text-star" strokeWidth={3} />
      </span>
    ))}
  </div>
);

/** Three layouts of the same page; the client has picked the middle one. */
const Concepts = () => (
  <div className="flex w-full max-w-[13rem] items-center justify-center gap-2">
    <span className="flex h-16 flex-1 flex-col gap-1.5 rounded border border-input bg-background p-1.5">
      <Bar className="h-5" />
      <Bar className="h-1 w-3/4" />
      <Bar className="h-1 w-1/2" />
    </span>
    <span className="relative flex h-20 flex-1 flex-col gap-1.5 rounded border-2 border-star bg-background p-1.5">
      <Bar className="h-1.5 w-2/3" />
      <Bar className="h-7 bg-star/60" />
      <span className="flex gap-1">
        <Bar className="h-3 flex-1" />
        <Bar className="h-3 flex-1" />
      </span>
      <CheckBadge className="absolute -right-2 -top-2" />
    </span>
    <span className="flex h-16 flex-1 gap-1.5 rounded border border-input bg-background p-1.5">
      <Bar className="w-1/2" />
      <span className="flex flex-1 flex-col gap-1.5">
        <Bar className="h-1" />
        <Bar className="h-1" />
        <Bar className="h-1 w-1/2" />
      </span>
    </span>
  </div>
);

const LiveSite = () => (
  <div className="w-full max-w-[12rem] overflow-hidden rounded-md border border-input bg-background">
    <span className="flex items-center justify-between gap-2 border-b border-border px-2.5 py-1.5 text-xs font-medium text-foreground">
      <span className="truncate">mysite.ca</span>
      <span className="shrink-0 rounded-sm bg-star px-1.5 text-background">Live</span>
    </span>
    <span className="flex gap-2.5 p-2.5">
      <span className="flex flex-1 flex-col justify-center gap-1.5">
        <Bar className="h-1.5" />
        <Bar className="h-1.5 w-2/3" />
        <Bar className="mt-0.5 h-2.5 w-1/2 bg-accent" />
      </span>
      <Bar className="h-11 flex-1" />
    </span>
  </div>
);

const steps: { title: string; description: string; picture: ReactNode }[] = [
  { title: "Brief & call", description: "You fill in the brief or write to me. Then we have a short call about what the site has to do.", picture: <Chat /> },
  { title: "Proposal", description: "Within 2 business days you get a fixed price and a timeline, then a contract.", picture: <Proposal /> },
  { title: "Design", description: "I show you 2–3 concepts. You pick one and tell me what to change.", picture: <Concepts /> },
  { title: "Build & launch", description: "You see the progress every week. When you're happy with it, the site goes live.", picture: <LiveSite /> },
];

/**
 * The four steps of a project, each with a small sketch of what the client gets
 * at that point. The sketches only repeat the text, so they are decorative.
 */
export default function ProcessSteps() {
  return (
    <ol className="grid gap-px overflow-hidden rounded-lg bg-border shadow-[0_28px_60px_-28px_rgb(0_0_0/0.8)] sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((step, index) => (
        <li key={step.title} className="grid grid-cols-[9.5rem_1fr] items-center bg-card sm:block">
          <div
            aria-hidden="true"
            className="flex h-full min-h-32 items-center justify-center bg-foreground/[0.04] p-3 sm:h-36 sm:p-5"
          >
            {step.picture}
          </div>
          <div className="p-4 sm:p-6">
            <h3 className="flex items-baseline gap-2.5 text-lg font-bold leading-snug tracking-tight text-foreground">
              <span className="text-star" aria-hidden="true">{index + 1}</span>
              {step.title}
            </h3>
            <p className="mt-1.5 text-pretty leading-relaxed text-muted-foreground">{step.description}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
