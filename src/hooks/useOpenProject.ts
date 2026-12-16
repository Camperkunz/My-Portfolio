import { useCallback, type MouseEvent } from "react";
import { useNavigate } from "react-router-dom";

const COVER = "case-cover";
/** If the page chunk is slower than this, navigate normally instead of waiting. */
const PRELOAD_LIMIT_MS = 400;
const COVER_LIMIT_MS = 1000;

type TransitionDocument = Document & {
  startViewTransition?: (update: () => Promise<void>) => { finished: Promise<void> };
};

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

export const preloadProjectPage = () => import("@/pages/ProjectPage");

/** Timers, not requestAnimationFrame: rendering is paused during the update. */
const coverReady = async (id: string) => {
  const started = Date.now();
  while (Date.now() - started < COVER_LIMIT_MS) {
    const cover = document.querySelector<HTMLImageElement>(`img[data-case-cover="${id}"]`);
    if (cover) {
      await Promise.race([cover.decode().catch(() => undefined), wait(300)]);
      return;
    }
    await wait(16);
  }
};

/**
 * Opens a project by growing the clicked image into the cover of its page.
 * Falls back to the plain router link when view transitions are missing, motion
 * is reduced, or the click should open a new tab.
 */
export function useOpenProject(id: string) {
  const navigate = useNavigate();

  return useCallback(
    async (event: MouseEvent<HTMLAnchorElement>) => {
      const doc = document as TransitionDocument;
      const image = event.currentTarget.querySelector("img");
      if (
        !doc.startViewTransition ||
        !image ||
        event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        return;
      }

      event.preventDefault();
      const path = `/project/${id}`;
      const loaded = await Promise.race([
        preloadProjectPage().then(() => true, () => false),
        wait(PRELOAD_LIMIT_MS).then(() => false),
      ]);
      if (!loaded) {
        navigate(path);
        return;
      }

      // A name must be unique: on a project page the current cover holds it.
      document.querySelectorAll<HTMLElement>("img[data-case-cover]").forEach((cover) => {
        cover.style.viewTransitionName = "none";
      });
      image.style.viewTransitionName = COVER;

      const transition = doc.startViewTransition(async () => {
        navigate(path);
        image.style.viewTransitionName = "none";
        await coverReady(id);
      });
      transition.finished.catch(() => undefined);
    },
    [id, navigate]
  );
}
