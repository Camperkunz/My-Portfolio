import { Component, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { personalInfo } from "@/data/personalInfo";
import { track } from "@/lib/analytics";

/**
 * Shown instead of a blank page when a page fails to load or render. It does not
 * use the layout, which may be the part that failed, and its links load the site
 * from scratch.
 */
export default class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: unknown) {
    // React keeps caught errors from the window listener in lib/analytics.ts.
    track("js_error", {
      message: String(error).slice(0, 100),
      error_source: "error_boundary",
      page_path: window.location.pathname,
    });
  }

  render() {
    if (!this.state.failed) return this.props.children;

    return (
      <main className="wrapper flex min-h-screen flex-col items-start justify-center py-16 text-foreground">
        <h1 className="text-balance text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
          This page didn't load
        </h1>
        <p className="mt-6 max-w-[48ch] text-pretty text-lg leading-relaxed">
          Please reload it. If that doesn't help, write to me at{" "}
          <a href={`mailto:${personalInfo.email}`} className="underline underline-offset-4">
            {personalInfo.email}
          </a>
          .
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Button variant="accent" size="lg" onClick={() => window.location.reload()}>
            Reload the page
          </Button>
          <Button variant="quiet" size="lg" asChild>
            <a href="/">Home page</a>
          </Button>
        </div>
      </main>
    );
  }
}
