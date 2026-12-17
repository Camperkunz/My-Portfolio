// @vitest-environment jsdom
import { Suspense } from "react";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import ErrorBoundary from "../src/components/portfolio/ErrorBoundary";
import { personalInfo } from "../src/data/personalInfo";
import { lazyPage } from "../src/lib/lazyPage";

const reload = vi.fn();

const renderMissingPage = () => {
  const Page = lazyPage(() => Promise.reject(new Error("Failed to fetch dynamically imported module")));
  return render(
    <ErrorBoundary>
      <Suspense fallback={<p>loading</p>}>
        <Page />
      </Suspense>
    </ErrorBoundary>,
  );
};

describe("a page that fails to load", () => {
  beforeEach(() => {
    sessionStorage.clear();
    reload.mockClear();
    // jsdom does not implement navigation.
    vi.stubGlobal("location", { ...window.location, hostname: "localhost", pathname: "/", search: "", reload });
    vi.spyOn(console, "error").mockImplementation(() => undefined);
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("reloads once, then shows a message with a way to write", async () => {
    const first = renderMissingPage();
    await vi.waitFor(() => expect(reload).toHaveBeenCalledTimes(1));
    first.unmount();

    renderMissingPage();
    const email = await screen.findByRole("link", { name: personalInfo.email });
    expect(email.getAttribute("href")).toBe(`mailto:${personalInfo.email}`);
    expect(reload).toHaveBeenCalledTimes(1);
  });
});
