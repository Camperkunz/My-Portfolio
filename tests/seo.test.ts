import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { SITE_URL, getRouteMeta, getSeoRoutes, isIndexable, normalizePath, notFoundRoute } from "../src/lib/seo";
import { personalInfo } from "../src/data/personalInfo";
import { projects } from "../src/data/projects";

const graphTypes = (jsonLd: Record<string, unknown>) =>
  ((jsonLd["@graph"] as { "@type": string }[]) ?? []).map((node) => node["@type"]);

describe("normalizePath", () => {
  it("keeps the root path", () => {
    expect(normalizePath("/")).toBe("/");
    expect(normalizePath("")).toBe("/");
  });

  it("strips trailing slashes, query strings and hashes", () => {
    expect(normalizePath("/projects/")).toBe("/projects");
    expect(normalizePath("/project/portfolio/?ref=x")).toBe("/project/portfolio");
    expect(normalizePath("/project/portfolio#gallery")).toBe("/project/portfolio");
  });
});

describe("getRouteMeta", () => {
  it("gives the homepage a self-referencing canonical and indexable robots", () => {
    const meta = getRouteMeta("/");

    expect(meta.canonical).toBe(`${SITE_URL}/`);
    expect(meta.robots).toMatch(/^index, follow/);
    expect(meta.title).toContain("Anna Nikiforova");
    expect(graphTypes(meta.jsonLd)).toEqual(
      expect.arrayContaining(["Person", "WebSite", "ProfilePage"]),
    );
  });

  it("gives /projects its own canonical instead of the homepage URL", () => {
    const meta = getRouteMeta("/projects/");

    expect(meta.canonical).toBe(`${SITE_URL}/projects`);
    expect(meta.ogType).toBe("website");
    expect(graphTypes(meta.jsonLd)).toContain("CollectionPage");
  });

  it("gives /services its own canonical and Service structured data", () => {
    const meta = getRouteMeta("/services");

    expect(meta.canonical).toBe(`${SITE_URL}/services`);
    expect(meta.robots).toMatch(/^index, follow/);
    expect(graphTypes(meta.jsonLd)).toContain("Service");
  });

  it("gives every project page a unique canonical, title and absolute OG image", () => {
    const canonicals = new Set<string>();
    const titles = new Set<string>();

    for (const project of projects) {
      const meta = getRouteMeta(`/project/${project.id}`);

      expect(meta.canonical).toBe(`${SITE_URL}/project/${project.id}`);
      expect(meta.ogType).toBe("article");
      expect(meta.image.startsWith("https://")).toBe(true);
      expect(graphTypes(meta.jsonLd)).toEqual(expect.arrayContaining(["CreativeWork", "BreadcrumbList"]));

      canonicals.add(meta.canonical);
      titles.add(meta.title);
    }

    expect(canonicals.size).toBe(projects.length);
    expect(titles.size).toBe(projects.length);
  });

  it("marks unknown routes as noindex and emits no canonical", () => {
    const meta = getRouteMeta("/project/does-not-exist");

    expect(meta.canonical).toBe("");
    expect(meta.robots).toBe("noindex, follow");
    expect(meta.title).toContain("Not Found");
  });
});

describe("getSeoRoutes", () => {
  it("covers the homepage, the project index, services and every project detail page", () => {
    const paths = getSeoRoutes().map((route) => route.path);

    expect(paths).toEqual(
      expect.arrayContaining([
        "/",
        "/projects",
        "/services",
        ...projects.map((project) => `/project/${project.id}`),
      ]),
    );
    expect(new Set(paths).size).toBe(paths.length);
  });

  it("has a link preview image in public/ for every route", () => {
    for (const { path: route, meta } of [...getSeoRoutes(), notFoundRoute]) {
      const file = path.join(process.cwd(), "public", new URL(meta.image).pathname);
      expect(existsSync(file), `${route}: ${meta.image} is missing in public/`).toBe(true);
    }
  });

  it("exposes a noindex 404 route for the static 404.html shell", () => {
    expect(notFoundRoute.meta.robots).toBe("noindex, follow");
    expect(notFoundRoute.meta.canonical).toBe("");
  });
});

describe("/brief", () => {
  const read = (file: string) => readFileSync(path.join(process.cwd(), file), "utf-8");

  it("gets its own shell but stays out of search and the sitemap", () => {
    const route = getSeoRoutes().find((entry) => entry.path === "/brief")!;

    expect(route.meta.robots).toMatch(/^noindex/);
    expect(isIndexable(route)).toBe(false);
    expect(read("vercel.json")).toContain("X-Robots-Tag");
  });

  // A robots.txt rule would stop crawlers from seeing the noindex, and tell everyone the address.
  it("is not mentioned in public files", () => {
    for (const file of ["robots.txt", "llms.txt"]) {
      expect(read(`public/${file}`), file).not.toContain("/brief");
    }
  });
});

describe("résumé", () => {
  it("is linked by a file that exists", () => {
    expect(existsSync(path.join(process.cwd(), "public", personalInfo.resume))).toBe(true);
  });
});
