/** Field styles shared by the contact form, the project brief and the client brief. */

export const labelClass = "text-sm font-medium text-foreground";

/** The star is drawn by CSS, so the accessible name stays clean; `required` tells screen readers. */
export const requiredClass = "after:ml-1 after:text-accent after:content-['*']";

export const fieldClass =
  "w-full rounded-lg border border-input bg-card px-4 py-3 text-base text-foreground placeholder:text-muted-foreground outline-none transition-colors hover:border-muted-foreground/50 focus:border-foreground/60 focus-visible:ring-2 focus-visible:ring-ring/30 disabled:cursor-not-allowed disabled:opacity-60";

export const fieldErrorClass =
  "border-red-500/60 focus:border-red-500/60 focus-visible:ring-red-500/30";
