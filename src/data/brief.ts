/**
 * The client brief behind the unlisted `/brief` page: its questions, and the
 * rules that both the page and `api/contact.ts` check the answers with.
 *
 * Keep this file free of React and `@/` aliases: the serverless function
 * imports it directly.
 */

export type BriefAnswers = Record<string, string | string[]>;

export interface BriefQuestion {
  id: string;
  /** `one` = pick one option, `many` = pick any number of them. */
  type: "text" | "email" | "tel" | "area" | "one" | "many";
  label: string;
  hint?: string;
  required?: boolean;
  options?: string[];
  autoComplete?: string;
  /** Links allowed in a text answer; `DEFAULT_MAX_LINKS` when missing. */
  maxLinks?: number;
  /** The question is asked only when this is true. */
  when?: (answers: BriefAnswers) => boolean;
}

export interface BriefStep {
  title: string;
  intro: string;
  questions: BriefQuestion[];
}

export const TEXT_MAX = 200;
export const AREA_MAX = 1000;
const REQUIRED_MIN = 10;
const DEFAULT_MAX_LINKS = 2;
const PHONE_MIN_DIGITS = 7;

/** Options that rule out every other one in the same question. */
export const EXCLUSIVE_OPTIONS = ["Nothing yet", "Not open yet"];

const needsPhone = (a: BriefAnswers) => ["Phone call", "Text message", "WhatsApp"].includes(a.contactBy as string);

/**
 * After reading a brief, Anna should be able to sketch the site's structure,
 * check the price and see the risks. So the questions ask for facts and examples
 * rather than opinions, and most open ones show a sample answer. The estimate on
 * /services already gives the package, price, pace, style and current site.
 */
export const briefSteps: BriefStep[] = [
  {
    title: "Your business",
    intro: "What you do and who you do it for.",
    questions: [
      { id: "name", type: "text", label: "Your name", required: true, autoComplete: "name" },
      { id: "email", type: "email", label: "Email", required: true, autoComplete: "email" },
      { id: "offer", type: "area", label: "What do you do, in a sentence or two?", required: true },
      { id: "client", type: "area", label: "Who is your typical client?", hint: "For example: young families, small restaurants, brides." },
      { id: "remember", type: "area", label: "What do you want to be remembered for?", hint: "For example: quick replies, calm taste, honest prices." },
    ],
  },
  {
    title: "How clients come to you",
    intro: "What happens now, and what should change.",
    questions: [
      { id: "process", type: "many", label: "How do people book or buy from you now?", options: ["Phone", "Social media", "Direct messages", "Email", "Booking app", "Online store", "In person", "Not open yet"] },
      { id: "know", type: "area", label: "What should people know before they first message you?", hint: "For example: you only work weekends, or there's a minimum order." },
      { id: "losing", type: "area", label: "Where are you losing clients now?", hint: "For example: slow replies, unclear prices, no website." },
      { id: "change", type: "area", label: "Six months after launch, what should be different?", hint: "For example: more bookings from Google, and no more sending prices by hand." },
    ],
  },
  {
    title: "The website",
    intro: "What goes on it. Rough ideas are fine.",
    questions: [
      { id: "contents", type: "many", label: "What should be on the site?", options: ["Services and prices", "Gallery or portfolio", "Reviews", "About", "FAQ", "Booking", "Shop", "Blog or news", "Map and hours", "Not sure yet"] },
      { id: "languages", type: "many", label: "Which languages?", options: ["English", "French", "Another language"] },
      { id: "tools", type: "text", label: "Should it work with any tools you already use?", hint: "For example: Square, Calendly, Mailchimp." },
      { id: "likes", type: "area", label: "One site you like, one you don't, and why", hint: "They don't have to be from your field. For example: I like how calm this one is. That one has too much text.", maxLinks: 6 },
    ],
  },
  {
    title: "Getting it done",
    intro: "Last step, almost all quick taps.",
    questions: [
      { id: "ready", type: "many", label: "What's ready to use?", hint: "Leave out anything you need help with.", options: ["Logo", "Brand colours", "Photos", "Text for the site", "Nothing yet"] },
      { id: "domain", type: "one", label: "Do you have a domain and hosting?", hint: "A domain is your web address. Hosting is where the site is kept.", options: ["Both", "Only a domain", "Only hosting", "Neither yet", "Not sure"] },
      { id: "deadline", type: "text", label: "Is there a date you need it by, and why that date?", hint: "For example: May 1, before the busy season." },
      { id: "approval", type: "one", label: "Who has the final say on the website?", options: ["Just me", "Me and a partner", "A team"] },
      { id: "contactBy", type: "one", label: "How would you like me to contact you?", options: ["Email", "Zoom meeting", "Phone call", "Text message", "WhatsApp"] },
      { id: "phone", type: "tel", label: "Phone number", required: true, autoComplete: "tel", when: needsPhone },
    ],
  },
];

const allQuestions = briefSteps.flatMap((step) => step.questions);

/** Checked by the contact rules, on the page and on the server alike. */
const isContactField = (id: string) => id === "name" || id === "email";

export const maxLengthOf = (question: BriefQuestion) => (question.type === "area" ? AREA_MAX : TEXT_MAX);

export const isVisible = (question: BriefQuestion, answers: BriefAnswers) =>
  !question.when || question.when(answers);

/** Counts links; "https://www.example.com" is one. */
export const countLinks = (value: string): number =>
  value.match(/https?:\/\/(?:www\.)?|www\./gi)?.length ?? 0;

/** What is wrong with a text answer, or undefined. Name and email have their own rules. */
export function checkText(question: BriefQuestion, value: string): string | undefined {
  const text = value.trim();
  if (question.type === "tel" && text.replace(/\D/g, "").length < PHONE_MIN_DIGITS) {
    return "Please enter your phone number.";
  }
  if (question.required && text.length < REQUIRED_MIN) return "Please write a sentence or two.";
  if (text.length > maxLengthOf(question)) {
    return `Please keep this under ${maxLengthOf(question)} characters.`;
  }
  const maxLinks = question.maxLinks ?? DEFAULT_MAX_LINKS;
  if (countLinks(text) > maxLinks) return `Please include no more than ${maxLinks} links here.`;
}

/** True when the value has the right shape and only options from the list. */
function fitsQuestion(question: BriefQuestion, value: unknown): value is string | string[] {
  const options = question.options ?? [];
  if (question.type === "many") {
    return (
      Array.isArray(value) &&
      value.every((entry) => options.includes(entry as string)) &&
      new Set(value).size === value.length
    );
  }
  if (typeof value !== "string") return false;
  return question.type !== "one" || options.includes(value);
}

/**
 * Keeps the usable part of a draft from localStorage: the questions may have
 * changed since it was saved, and the visitor can edit the storage.
 */
export function restoreAnswers(value: unknown): BriefAnswers {
  if (typeof value !== "object" || value === null) return {};
  const saved = value as Record<string, unknown>;
  const answers: BriefAnswers = {};
  for (const question of allQuestions) {
    const answer = Object.prototype.hasOwnProperty.call(saved, question.id) ? saved[question.id] : undefined;
    if (fitsQuestion(question, answer)) answers[question.id] = answer;
  }
  return answers;
}

/** The answers to send: trimmed, without contact fields, empty ones and questions no longer asked. */
export function collectAnswers(answers: BriefAnswers): BriefAnswers {
  const result: BriefAnswers = {};
  for (const question of allQuestions) {
    if (isContactField(question.id) || !isVisible(question, answers)) continue;
    const answer = answers[question.id];
    const value = typeof answer === "string" ? answer.trim() : answer;
    if (value?.length) result[question.id] = value;
  }
  return result;
}

/**
 * Server-side check of the submitted answers. Unknown questions, wrong types
 * and options outside the list are rejected, not skipped: the page never
 * sends them. Name and email are validated by the caller.
 */
export function validateAnswers(value: unknown): { answers?: BriefAnswers; error?: string } {
  const invalid = { error: "Please check your answers and try again." };
  if (typeof value !== "object" || value === null || Array.isArray(value)) return invalid;

  const answers: BriefAnswers = {};
  for (const [id, answer] of Object.entries(value)) {
    const question = allQuestions.find((entry) => entry.id === id);
    if (!question || isContactField(id) || !fitsQuestion(question, answer)) return invalid;
    answers[id] =
      typeof answer === "string"
        ? // Keep line breaks, drop other control characters.
        // eslint-disable-next-line no-control-regex -- stripping control characters is the intent
        answer.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
        : answer;
  }

  for (const question of allQuestions) {
    if (isContactField(question.id) || question.options || !isVisible(question, answers)) continue;
    const error = checkText(question, (answers[question.id] as string | undefined) ?? "");
    if (error) return { error: `${question.label}: ${error}` };
  }

  return { answers: collectAnswers(answers) };
}

export interface BriefSection {
  title: string;
  rows: { label: string; value: string }[];
}

/** The answered questions by step: the email to Anna and the client's own copy. */
export function briefSections(answers: BriefAnswers): BriefSection[] {
  return briefSteps
    .map((step) => ({
      title: step.title,
      rows: step.questions
        .filter((question) => isVisible(question, answers))
        .map((question) => {
          const answer = answers[question.id] ?? "";
          return { label: question.label, value: Array.isArray(answer) ? answer.join(", ") : answer.trim() };
        })
        .filter((row) => row.value),
    }))
    .filter((section) => section.rows.length > 0);
}

export const formatSections = (sections: BriefSection[]): string =>
  sections
    .map(({ title, rows }) =>
      [title.toUpperCase(), ...rows.map(({ label, value }) => `${label}\n${value}`)].join("\n\n"),
    )
    .join("\n\n\n");
