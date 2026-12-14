import { describe, expect, it } from "vitest";
import {
  addonsForPackage,
  carePlans,
  estimateBrief,
  findAddon,
  findPackage,
  findTimeline,
  formatAddonPrice,
  formatEstimate,
  formatRange,
  packageFeatures,
  serviceAddons,
  serviceImpressions,
  servicePackages,
  serviceTimelines,
} from "../src/data/services";

// Expected amounts are read from the price list, so prices, add-ons and copy
// can change without touching these tests. Only the rules are fixed.
const standard = { timeline: "standard" };

describe("service price list", () => {
  it("uses unique ids within each list", () => {
    for (const list of [servicePackages, serviceAddons, serviceTimelines, serviceImpressions, carePlans]) {
      const ids = list.map((entry) => entry.id);
      expect(new Set(ids).size).toBe(ids.length);
    }
  });

  it("keeps package prices positive and ordered", () => {
    for (const { price } of servicePackages) {
      expect(price.from).toBeGreaterThan(0);
      if (price.to !== null) expect(price.from).toBeLessThanOrEqual(price.to);
    }
  });

  it("only refers to packages and add-ons that exist", () => {
    for (const addon of serviceAddons) {
      for (const id of Object.keys(addon.prices)) expect(findPackage(id), id).toBeDefined();
    }
    for (const pkg of servicePackages) {
      if (pkg.nextPackageId) expect(findPackage(pkg.nextPackageId)).toBeDefined();
      for (const id of pkg.includedOneOf ?? []) expect(findAddon(id)?.prices[pkg.id], id).toBeDefined();
    }
  });

  it("leaves no empty cells in the comparison table", () => {
    const websiteIds = servicePackages.filter((pkg) => pkg.group === "website").map((pkg) => pkg.id);
    for (const feature of packageFeatures) {
      for (const id of websiteIds) expect(feature.values[id], `${feature.label}: ${id}`).toBeDefined();
    }
  });
});

describe("estimateBrief", () => {
  it.each(servicePackages)("returns the $id price range when nothing is added", ({ id, price }) => {
    expect(estimateBrief({ packageId: id, addonIds: [], ...standard })).toEqual({
      min: price.from,
      max: price.to,
      exceedsPackage: false,
    });
  });

  it("adds an add-on to the bottom of the range", () => {
    const pkg = findPackage("small-business")!;
    const addon = addonsForPackage(pkg.id)[0];
    const estimate = estimateBrief({ packageId: pkg.id, addonIds: [addon.id], ...standard })!;

    expect(estimate.min).toBe(pkg.price.from + addon.prices[pkg.id]);
  });

  it("charges nothing for the priciest of the included add-ons", () => {
    const pkg = servicePackages.find((entry) => entry.includedOneOf?.length)!;
    const addonIds = pkg.includedOneOf!;
    const prices = addonIds.map((id) => findAddon(id)!.prices[pkg.id]);
    const charged = prices.reduce((sum, price) => sum + price, 0) - Math.max(...prices);

    expect(estimateBrief({ packageId: pkg.id, addonIds, ...standard })!.min).toBe(pkg.price.from + charged);
  });

  it("charges more for rush work, rounded to $25", () => {
    const { price, id } = findPackage("small-business")!;
    const rush = estimateBrief({ packageId: id, addonIds: [], timeline: "rush" })!;

    expect(rush.min % 25).toBe(0);
    expect(Math.abs(rush.min - price.from * findTimeline("rush")!.multiplier)).toBeLessThanOrEqual(12.5);
    expect(rush.min).toBeGreaterThan(price.from);
  });

  it("rejects unknown ids, duplicates and add-ons that don't fit the package", () => {
    const packageId = "small-business";
    const base = { packageId, addonIds: [] as string[], ...standard };
    const fitting = addonsForPackage(packageId)[0].id;

    expect(estimateBrief({ ...base, packageId: "nope" })).toBeNull();
    expect(estimateBrief({ ...base, timeline: "yesterday" })).toBeNull();
    expect(estimateBrief({ ...base, addonIds: ["nope"] })).toBeNull();
    expect(estimateBrief({ ...base, addonIds: [fitting, fitting] })).toBeNull();
    expect(estimateBrief({ ...base, packageId: "audit", addonIds: [fitting] })).toBeNull();
  });
});

describe("price formatting", () => {
  it("formats ranges, fixed and open-ended prices", () => {
    expect(formatRange({ from: 800, to: 1200 })).toBe("$800 – $1,200");
    expect(formatRange({ from: 150, to: 150 })).toBe("$150");
    expect(formatRange({ from: 3500, to: null })).toBe("from $3,500");
    expect(formatEstimate({ min: 1200, max: 2500 })).toBe("$1,200 – $2,500 CAD");
  });

  it("formats add-on prices for one package or across packages", () => {
    const addon = { id: "x", label: "X", description: "", prices: { a: 100, b: 500 } };
    expect(formatAddonPrice(addon, "a")).toBe("+$100");
    expect(formatAddonPrice(addon)).toBe("+$100 – $500");
  });
});
