import { describe, expect, it } from "vitest";

import {
  AREA_MAX,
  TEXT_MAX,
  briefSections,
  briefSteps,
  collectAnswers,
  countLinks,
  restoreAnswers,
  validateAnswers,
  type BriefAnswers,
} from "../src/data/brief";

const questions = briefSteps.flatMap((step) => step.questions);
const optionsOf = (id: string) => questions.find((question) => question.id === id)!.options!;
const offer = "A new website for my bakery.";

describe("brief questions", () => {
  it("have unique ids, and options where a choice is asked", () => {
    expect(new Set(questions.map(({ id }) => id)).size).toBe(questions.length);
    for (const { id, type, options } of questions) {
      expect(Boolean(options?.length), id).toBe(type === "one" || type === "many");
    }
  });

  it("fit the endpoint's 16 KB limit even when every answer is as long as allowed", () => {
    const answers: BriefAnswers = {};
    for (const { id, type, options } of questions) {
      if (options) answers[id] = type === "many" ? options : options[0];
      else answers[id] = "x".repeat(type === "area" ? AREA_MAX : TEXT_MAX);
    }
    // 2,500 leaves room for the spam check token and the other fields.
    expect(JSON.stringify(answers).length).toBeLessThan(16_384 - 2_500);
  });
});

describe("validateAnswers", () => {
  it("accepts a brief with only the required answer", () => {
    expect(validateAnswers({ offer })).toEqual({ answers: { offer } });
  });

  it.each([
    ["not an object", "text"],
    ["a list", [offer]],
    ["no required answer", {}],
    ["a too short required answer", { offer: "Hi" }],
    ["an unknown question", { offer, price: "1" }],
    ["an inherited property name", { offer, constructor: "x" }],
    ["an option outside the list", { offer, approval: "Free money" }],
    ["a list where one option is expected", { offer, approval: optionsOf("approval").slice(0, 1) }],
    ["text where a list is expected", { offer, ready: optionsOf("ready")[0] }],
    ["an unknown option in a list", { offer, ready: ["Casino"] }],
    ["a repeated option", { offer, ready: [optionsOf("ready")[0], optionsOf("ready")[0]] }],
    ["a non-text answer", { offer, change: { html: "x" } }],
    ["a too long answer", { offer, change: "x".repeat(AREA_MAX + 1) }],
    ["a phone call without a number", { offer, contactBy: "Phone call" }],
    ["a phone number that is not one", { offer, contactBy: "Phone call", phone: "call me maybe" }],
    ["an answer stuffed with links", { offer, change: "https://a.example https://b.example www.c.example" }],
  ])("rejects %s", (_name, value) => {
    const { answers, error } = validateAnswers(value);
    expect(answers).toBeUndefined();
    expect(error).toBeTruthy();
  });

  it("takes the phone number only when it was asked for", () => {
    const phone = "+1 (613) 555-0100";
    expect(validateAnswers({ offer, contactBy: "Phone call", phone }).answers).toEqual({ offer, contactBy: "Phone call", phone });
    expect(validateAnswers({ offer, contactBy: "Email", phone }).answers).toEqual({ offer, contactBy: "Email" });
  });

  it("strips control characters and keeps line breaks", () => {
    expect(validateAnswers({ offer: `${offer}\u0000\nSecond line` }).answers).toEqual({
      offer: `${offer}\nSecond line`,
    });
  });
});

describe("answers", () => {
  it("are collected without contact fields and blanks", () => {
    expect(
      collectAnswers({ name: "Jane", email: "j@example.com", offer: ` ${offer} `, change: "  ", ready: [] }),
    ).toEqual({ offer });
  });

  it("are restored from a draft only where they still fit", () => {
    expect(restoreAnswers({ name: "Jane", approval: "Gone", ready: [optionsOf("ready")[0], "Gone"], other: "x" })).toEqual({ name: "Jane" });
    expect(restoreAnswers(null)).toEqual({});
  });

  it("are grouped by step without empty sections", () => {
    const sections = briefSections({ offer });
    expect(sections).toHaveLength(1);
    expect(sections[0].rows).toEqual([{ label: questions.find(({ id }) => id === "offer")!.label, value: offer }]);
  });
});

describe("countLinks", () => {
  it("counts one address once", () => {
    expect(countLinks("https://www.example.com")).toBe(1);
    expect(countLinks("www.a.example and http://b.example")).toBe(2);
  });
});
