import { existsSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { imageDimensions } from "../src/data/imageDimensions";
import { projects } from "../src/data/projects";
import { imageVariants } from "../src/lib/responsiveImage";

// Only things that would break the site are checked here: links, images and
// empty content. Copy length, wording and counts are free to change.
describe("project data", () => {
  it("uses unique, URL-safe ids", () => {
    const ids = projects.map((project) => project.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(/^[a-z0-9-]+$/);
  });

  it.each(projects)("$id has the content its page needs", (project) => {
    expect(project.title.trim()).not.toBe("");
    expect(project.shortDescription.trim()).not.toBe("");
    expect(project.goal.trim()).not.toBe("");
    expect(project.approach.length).toBeGreaterThan(0);
    expect(project.metrics.length).toBeGreaterThan(0);
    expect(project.deepDive.length).toBeGreaterThan(0);
    for (const item of [...project.approach, ...project.deepDive]) {
      expect(item.title.trim()).not.toBe("");
      expect(item.body.trim()).not.toBe("");
    }
  });

  it.each(projects)("$id points at images that exist, with sizes and alt text", (project) => {
    const media = [
      ...(project.gallery ?? []),
      ...(project.comparison ?? []).flatMap((pair) => [pair.before, pair.after]),
    ];
    for (const item of media) expect(item.alt.trim(), `${item.src} has no alt text`).not.toBe("");

    const cover = project.imageUrl || project.thumbnailImageUrl;
    expect(cover).toBeTruthy();

    for (const src of [cover!, ...media.map((item) => item.src)]) {
      expect(existsSync(path.join(process.cwd(), "public", src)), `${src} is missing in public/`).toBe(true);
      expect(imageDimensions[src], `${src} is missing in imageDimensions.ts`).toBeDefined();
      for (const variant of imageVariants(src)) {
        expect(
          existsSync(path.join(process.cwd(), "public", variant.src)),
          `${variant.src} is missing: run "npm run images"`,
        ).toBe(true);
      }
    }
  });
});
