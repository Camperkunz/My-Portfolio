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
        "inline-flex items-center rounded-md border border-foreground/30 bg-background/60 font-medium text-foreground",
        size === "sm" ? "h-9 px-3 text-sm" : "h-11 px-4 text-base",
        className,
      )}
    >
      Under development
    </span>
  );
}
