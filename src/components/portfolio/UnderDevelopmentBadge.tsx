import { cn } from "@/lib/utils";

interface UnderDevelopmentBadgeProps {
  /** Matches the height of the button it stands in for. */
  size?: "sm" | "default";
  className?: string;
}

/**
 * Stands in for the live-site button while a project's site is offline
 * (`underDevelopment` in the project data). Plain text, not a control.
 */
export default function UnderDevelopmentBadge({ size = "default", className }: UnderDevelopmentBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-md border border-accent/30 bg-accent/10 font-medium text-accent",
        size === "sm" ? "h-9 px-3 text-xs" : "h-10 px-4 text-sm",
        className,
      )}
    >
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent motion-safe:animate-pulse" />
      Under development
    </span>
  );
}
