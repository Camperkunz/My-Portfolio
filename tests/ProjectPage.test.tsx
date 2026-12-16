// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { MemoryRouter, Route, Routes } from "react-router-dom";

import { personalInfo } from "../src/data/personalInfo";
import { projects } from "../src/data/projects";
import ProjectPage from "../src/pages/ProjectPage";

// jsdom implements neither IntersectionObserver (used by the contact FAB that
// Layout renders) nor matchMedia, so both get minimal stubs.
class MockIntersectionObserver {
  readonly root = null;
  readonly rootMargin = "";
  readonly thresholds: number[] = [];

  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords(): IntersectionObserverEntry[] {
    return [];
  }
}

const renderProject = (id: string) =>
  render(
    <MemoryRouter initialEntries={[`/project/${id}`]}>
      <Routes>
        <Route path="/project/:id" element={<ProjectPage />} />
      </Routes>
    </MemoryRouter>,
  );

beforeEach(() => {
  vi.stubGlobal("IntersectionObserver", MockIntersectionObserver);
  vi.stubGlobal(
    "matchMedia",
    vi.fn().mockImplementation((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  );
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("ProjectPage", () => {
  it("shows the project title and its metrics", () => {
    const portfolio = projects.find((project) => project.id === "portfolio")!;
    renderProject("portfolio");

    const heading = screen.getByRole("heading", { level: 1 }).textContent!;
    expect(heading).not.toBe("");
    expect(portfolio.title).toContain(heading);
    for (const metric of portfolio.metrics) expect(screen.getByText(metric.label)).toBeTruthy();
  });

  it("opens gallery images in a modal that closes on Escape", () => {
    renderProject("portfolio");

    const thumbnails = screen.getAllByRole("button", { name: /open image/i });
    fireEvent.click(thumbnails[0]);

    const dialog = screen.getByRole("dialog");
    expect(dialog.getAttribute("aria-modal")).toBe("true");
    expect(document.body.style.overflow).toBe("hidden");

    fireEvent.keyDown(document, { key: "Escape" });

    expect(screen.queryByRole("dialog")).toBeNull();
    expect(document.body.style.overflow).toBe("");
  });

  it("links to the public repo, or to the GitHub profile when there is none", () => {
    const withRepo = projects.find((project) => project.githubUrl);
    const withoutRepo = projects.find((project) => !project.githubUrl);

    for (const project of [withRepo, withoutRepo]) {
      if (!project) continue;
      renderProject(project.id);
      const hrefs = screen.getAllByRole("link").map((link) => link.getAttribute("href"));
      expect(hrefs).toContain(project.githubUrl ?? personalInfo.github);
      cleanup();
    }
  });

  it("suggests other projects, never the current one", () => {
    renderProject("portfolio");

    const section = screen.getByRole("region", { name: /more projects/i });
    const hrefs = within(section)
      .getAllByRole("link")
      .map((link) => link.getAttribute("href"));

    expect(hrefs.some((href) => href?.startsWith("/project/"))).toBe(true);
    expect(hrefs).not.toContain("/project/portfolio");
  });

  it("renders a not-found state for unknown ids", () => {
    renderProject("does-not-exist");

    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Project not found");
  });
});
