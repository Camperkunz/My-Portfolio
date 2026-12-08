import { describe, expect, it } from "vitest";
import { projects } from "@/data/projects";

const wordCount = (text: string) => text.trim().split(/\s+/).length;

describe("Under the hood section", () => {
  const withDeepDive = projects.filter((project) => project.deepDive?.length);

  it("is filled in for TUTA", () => {
    expect(withDeepDive.map((project) => project.id)).toContain("tuta-georgian-kitchen");
  });

  it.each(withDeepDive)("$id keeps the deep dive short and unique", (project) => {
    const items = project.deepDive ?? [];
    expect(items.length).toBeGreaterThanOrEqual(3);
    expect(items.length).toBeLessThanOrEqual(6);
    expect(new Set(items.map((item) => item.title)).size).toBe(items.length);
    for (const item of items) {
      expect(wordCount(item.title)).toBeLessThanOrEqual(8);
      expect(wordCount(item.body)).toBeLessThanOrEqual(60);
    }
  });
});
