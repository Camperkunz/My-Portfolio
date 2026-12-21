// @vitest-environment jsdom
import { cleanup, fireEvent, render, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { briefSteps, EXCLUSIVE_OPTIONS } from "../src/data/brief";
import BriefPage from "../src/pages/BriefPage";

vi.mock("../src/hooks/useTurnstile", () => ({
  useTurnstile: () => ({ token: "test-token", reset: vi.fn() }),
}));
vi.mock("../src/lib/analytics", () => ({ track: vi.fn() }));

const fetchMock = vi.fn();

beforeEach(() => {
  localStorage.clear();
  fetchMock.mockReset();
  fetchMock.mockResolvedValue(Response.json({ ok: true }));
  vi.stubGlobal("fetch", fetchMock);
  Element.prototype.scrollIntoView = vi.fn();
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

const open = () => render(<BriefPage />, { wrapper: MemoryRouter });
const field = (name: string) => document.querySelector<HTMLInputElement>(`[name="${name}"]`);
const fill = (name: string, value: string) => fireEvent.change(field(name)!, { target: { value } });
const pick = (name: string, option: number) =>
  fireEvent.click(document.querySelectorAll<HTMLInputElement>(`[name="${name}"]`)[option]);
const submit = () => fireEvent.click(document.querySelector('button[type="submit"]')!);
const isSent = () => document.querySelector("form")!.hidden;

const fillRequired = () => {
  fill("name", "Jane Doe");
  fill("email", "jane@example.com");
  fill("offer", "A small bakery for local families.");
};
const goToEnd = () => briefSteps.slice(1).forEach(submit);

describe("BriefPage", () => {
  it("keeps the client on the first step until the required answers are in", () => {
    open();
    submit();

    expect(document.querySelectorAll('[aria-invalid="true"]')).toHaveLength(3);
    expect(field("name")).not.toBeNull();
  });

  it("asks for a phone number only when the client wants to be phoned", async () => {
    open();
    fillRequired();
    goToEnd();
    expect(field("phone")).toBeNull();
    pick("contactBy", 2);
    submit();
    expect(field("phone")!.getAttribute("aria-invalid")).toBe("true");
    expect(fetchMock).not.toHaveBeenCalled();
    pick("contactBy", 0);
    expect(field("phone")).toBeNull();
    submit();
    await waitFor(() => expect(isSent()).toBe(true));
  });

  it("clears the other options when one that rules them out is picked", () => {
    open();
    fillRequired();
    submit();
    const inputs = [...document.querySelectorAll<HTMLInputElement>('[name="process"]')];
    const exclusive = inputs.findIndex(({ value }) => EXCLUSIVE_OPTIONS.includes(value));
    const picked = () => inputs.filter(({ checked }) => checked).map(({ value }) => value);

    pick("process", 0);
    pick("process", exclusive);
    expect(picked()).toEqual([inputs[exclusive].value]);
    pick("process", 0);
    expect(picked()).toEqual([inputs[0].value]);
  });

  it("sends the answers, shows a copy and drops the draft", async () => {
    open();
    fillRequired();
    goToEnd();
    fill("deadline", "May 1");
    submit();
    await waitFor(() => expect(isSent()).toBe(true));

    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(url).toBe("/api/contact");
    expect(JSON.parse(init.body as string)).toMatchObject({
      name: "Jane Doe",
      email: "jane@example.com",
      reason: "freelance",
      questionnaire: { offer: "A small bakery for local families.", deadline: "May 1" },
      turnstileToken: "test-token",
    });
    expect(document.querySelector("dl")!.textContent).toContain("Jane Doe");
    expect(localStorage).toHaveLength(0);
  });

  it("keeps the answers when sending fails", async () => {
    fetchMock.mockResolvedValue(Response.json({ error: "Nope" }, { status: 502 }));
    open();
    fillRequired();
    goToEnd();
    submit();
    await waitFor(() => expect(document.querySelector('[role="alert"]')).not.toBeNull());

    expect(isSent()).toBe(false);
    expect(localStorage).toHaveLength(1);
  });

  it("restores the draft on the next visit", () => {
    open();
    fillRequired();
    submit();
    cleanup();
    open();

    expect(field("process")).not.toBeNull();
    fireEvent.click([...document.querySelectorAll("button")].find((button) => button.type === "button")!);
    expect(field("name")!.value).toBe("Jane Doe");
  });

  it("opens an empty brief when the draft is broken", () => {
    open();
    const key = localStorage.key(0)!;
    cleanup();
    localStorage.setItem(key, JSON.stringify({ step: 99, answers: { approval: "Hack", ready: "Home", name: 5 } }));
    open();

    expect(document.querySelector("form")).not.toBeNull();
    submit();
    // Required answers are missing, so sending returns to the first step.
    expect(field("name")!.value).toBe("");
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
