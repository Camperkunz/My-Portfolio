// @vitest-environment jsdom
import { useState } from "react";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import ProjectBrief from "../src/components/portfolio/services/ProjectBrief";
import { addonsForPackage, estimateBrief, formatEstimate, serviceImpressions } from "../src/data/services";

// The real widget needs Cloudflare; the brief only needs a token to send.
vi.mock("../src/hooks/useTurnstile", () => ({
  useTurnstile: () => ({ token: "test-token", reset: vi.fn() }),
}));
vi.mock("../src/lib/analytics", () => ({ track: vi.fn() }));
vi.mock("../src/components/ui/sonner", () => ({ toast: { success: vi.fn(), error: vi.fn() } }));

function Harness() {
  const [packageId, setPackageId] = useState("");
  return <ProjectBrief packageId={packageId} onPackageChange={setPackageId} />;
}

const fetchMock = vi.fn();

beforeEach(() => {
  fetchMock.mockReset();
  fetchMock.mockResolvedValue(Response.json({ ok: true }));
  vi.stubGlobal("fetch", fetchMock);
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

// Fields are found by name and value, not by visible text, so labels, copy and
// field order can change freely.
const field = (name: string) => document.querySelector<HTMLInputElement>(`[name="${name}"]`);
const pick = (name: string, value: string) =>
  fireEvent.click(document.querySelector(`[name="${name}"][value="${value}"]`)!);
const fill = (name: string, value: string) => fireEvent.change(field(name)!, { target: { value } });
/** Next, Skip or Send: each step has one submit button. */
const submit = () => fireEvent.click(document.querySelector('button[type="submit"]')!);

const fillContact = () => {
  fill("message", "A new site for my bakery with online orders.");
  fill("name", "Jane Doe");
  fill("email", "jane@example.com");
};

describe("ProjectBrief", () => {
  const packageId = "small-business";
  const addonId = addonsForPackage(packageId)[0].id;
  const impression = serviceImpressions[0].id;

  const expectEstimate = (addonIds: string[], timeline: string) => {
    const text = formatEstimate(estimateBrief({ packageId, addonIds, timeline })!);
    expect(screen.getAllByText(text).length).toBeGreaterThan(0);
  };

  it("asks for a package before moving on", () => {
    render(<Harness />);
    submit();

    expect(screen.getByRole("alert")).toBeTruthy();
    expect(field("packageId")).not.toBeNull();
  });

  it("walks through every step, updates the estimate and sends the brief", async () => {
    render(<Harness />);

    pick("packageId", packageId);
    expectEstimate([], "standard");
    submit();

    pick("addonIds", addonId);
    expectEstimate([addonId], "standard");
    submit();

    pick("impression", impression);
    fill("audience", "Local families");
    fill("reference", "https://example.com");
    submit();

    pick("timeline", "rush");
    expectEstimate([addonId], "rush");

    // Empty contact details are not sent.
    submit();
    expect(screen.getAllByRole("alert").length).toBeGreaterThan(0);
    expect(fetchMock).not.toHaveBeenCalled();

    fillContact();
    fill("currentSite", "@sweetbakery");
    submit();

    // The form is replaced by the thank-you message.
    await waitFor(() => expect(field("message")).toBeNull());

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    const body = JSON.parse(init.body as string);
    expect(url).toBe("/api/contact");
    expect(body).toMatchObject({
      name: "Jane Doe",
      email: "jane@example.com",
      reason: "freelance",
      message: "A new site for my bakery with online orders.",
      brief: {
        packageId,
        addonIds: [addonId],
        timeline: "rush",
        currentSite: "@sweetbakery",
        impression,
        audience: "Local families",
        reference: "https://example.com",
      },
      turnstileToken: "test-token",
      website_url_hp: "",
    });
  });

  it("sends a brief for an existing site without extras or design answers", async () => {
    render(<Harness />);
    pick("packageId", "audit");
    submit();

    fillContact();
    submit();

    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));
    const { brief } = JSON.parse(fetchMock.mock.calls[0][1].body);
    expect(brief).toMatchObject({ packageId: "audit", addonIds: [] });
    expect(brief).not.toHaveProperty("impression");
  });

  it("shows the server's error and keeps the answers", async () => {
    fetchMock.mockResolvedValue(Response.json({ error: "Server says no." }, { status: 400 }));
    render(<Harness />);

    pick("packageId", packageId);
    submit();
    submit();
    submit();
    fillContact();
    submit();

    await waitFor(() => expect(screen.getByRole("alert").textContent).toContain("Server says no."));
    expect(field("name")!.value).toBe("Jane Doe");
  });
});
