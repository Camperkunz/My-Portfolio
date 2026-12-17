import { lazy, type ComponentType } from "react";

const RELOADED_AT = "page_reloaded_at";
const RETRY_AFTER_MS = 10_000;

/** True once per failure: a second one right after the reload is a real error. */
function mayReload(): boolean {
  try {
    const last = Number(sessionStorage.getItem(RELOADED_AT) ?? 0);
    if (!navigator.onLine || Date.now() - last < RETRY_AFTER_MS) return false;
    sessionStorage.setItem(RELOADED_AT, String(Date.now()));
    return true;
  } catch {
    // Without storage there is no way to tell a first try from a loop.
    return false;
  }
}

/**
 * `React.lazy` for pages. A tab opened before a deploy asks for a file that no
 * longer exists: reload once to get the new version. If that does not help, the
 * error goes to `ErrorBoundary`. Only opening a page reloads; preloading on
 * hover (`useOpenProject`) does not.
 */
export const lazyPage = (load: () => Promise<{ default: ComponentType }>) =>
  lazy(() =>
    load().catch((error: unknown) => {
      if (!mayReload()) throw error;
      window.location.reload();
      return new Promise<never>(() => undefined);
    }),
  );
