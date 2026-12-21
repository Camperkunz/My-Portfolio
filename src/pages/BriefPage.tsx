import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check, Copy, Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import BriefField from "@/components/portfolio/brief/BriefField";
import ClimbScene from "@/components/portfolio/brief/ClimbScene";
import { useBriefDraft } from "@/components/portfolio/brief/useBriefDraft";
import {
  briefSections,
  briefSteps,
  checkText,
  collectAnswers,
  formatSections,
  isVisible,
  type BriefAnswers,
  type BriefSection,
} from "@/data/brief";
import { personalInfo } from "@/data/personalInfo";
import { useTurnstile } from "@/hooks/useTurnstile";
import { track } from "@/lib/analytics";
import { getErrorMessage, getErrorType, postContact, validateEmail, validateName } from "@/lib/contactForm";

const FORM = "client_brief";
const LAST_STEP = briefSteps.length - 1;
const headingClass = "text-balance text-2xl font-bold tracking-tight text-foreground outline-none sm:text-3xl";

type Errors = Record<string, string>;

function validateStep(index: number, answers: BriefAnswers): Errors {
  const errors: Errors = {};
  for (const question of briefSteps[index].questions) {
    if (question.options || !isVisible(question, answers)) continue;
    const answer = answers[question.id];
    const value = typeof answer === "string" ? answer : "";
    const error =
      question.id === "name"
        ? validateName(value)
        : question.type === "email"
          ? validateEmail(value)
          : checkText(question, value);
    if (error) errors[question.id] = error;
  }
  return errors;
}

/**
 * Unlisted questionnaire that clients get by link after their first message.
 * Sends to /api/contact with the answers under `questionnaire`; the questions
 * and their rules live in `src/data/brief.ts`. It has no navbar or footer, so
 * nothing leads the client away from the form.
 */
export default function BriefPage() {
  const { answers, step, startedAt, isSaved, setAnswer, setStep, clear } = useBriefDraft();
  const [errors, setErrors] = useState<Errors>({});
  const [isSending, setIsSending] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  /** The client's own copy of the answers; set once the brief is sent. */
  const [sent, setSent] = useState<BriefSection[] | null>(null);
  const [isCopied, setIsCopied] = useState(false);

  const formRef = useRef<HTMLFormElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const honeypotRef = useRef<HTMLInputElement>(null);
  const turnstileRef = useRef<HTMLDivElement>(null);
  const moved = useRef(false);
  const { token: turnstileToken, reset: resetTurnstile } = useTurnstile(formRef, turnstileRef);

  const current = briefSteps[step];
  const progress = sent ? briefSteps.length : step;

  // After a move, show the new step from its top (with the climb, on phones)
  // and put focus on its heading. Not on page load, nor when a draft opens.
  useEffect(() => {
    if (!moved.current) return;
    moved.current = false;
    headingRef.current?.focus({ preventScroll: true });
    contentRef.current?.scrollIntoView();
  }, [progress]);

  const goTo = (index: number) => {
    moved.current = true;
    setErrors({});
    setFeedback(null);
    setStep(index);
    track("brief_step", { step: index + 1, form: FORM });
  };

  const showErrors = (stepErrors: Errors) => {
    setErrors(stepErrors);
    window.requestAnimationFrame(() => {
      formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
    });
  };

  const change = (id: string, value: string | string[]) => {
    setAnswer(id, value);
    setErrors(({ [id]: _fixed, ...rest }) => rest);
    setFeedback(null);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSending) return;

    // A draft can open on a later step, so sending checks every step.
    const toCheck = step === LAST_STEP ? briefSteps.map((_, index) => index) : [step];
    for (const index of toCheck) {
      const stepErrors = validateStep(index, answers);
      if (Object.keys(stepErrors).length === 0) continue;
      track("form_validation_error", { fields: Object.keys(stepErrors).join(","), form: FORM });
      if (index !== step) goTo(index);
      showErrors(stepErrors);
      return;
    }

    if (step < LAST_STEP) {
      goTo(step + 1);
      return;
    }

    if (!turnstileToken) {
      setFeedback("The spam check is still loading. Please try again in a few seconds.");
      return;
    }

    setIsSending(true);
    setFeedback(null);
    try {
      await postContact({
        name: String(answers.name).trim(),
        email: String(answers.email).trim(),
        reason: "freelance",
        questionnaire: collectAnswers(answers),
        website_url_hp: honeypotRef.current?.value ?? "",
        elapsedMs: Date.now() - startedAt,
        turnstileToken,
      });
      track("client_brief_sent");
      moved.current = true;
      setSent(briefSections(answers));
      clear();
    } catch (error) {
      track("form_submit_error", { error_type: getErrorType(error), form: FORM });
      setFeedback(`${getErrorMessage(error)} Your answers are still here.`);
    } finally {
      resetTurnstile();
      setIsSending(false);
    }
  };

  const copyAnswers = async () => {
    try {
      await navigator.clipboard.writeText(formatSections(sent ?? []));
      setIsCopied(true);
    } catch {
      setFeedback("Your browser blocked copying. Please select the text below and copy it.");
    }
  };

  // The see-through background dims the site-wide glow at the top of the page.
  return (
    <div className="min-h-svh bg-background/75 text-foreground lg:grid lg:grid-cols-[minmax(22rem,38%)_1fr]">
      <header className="relative isolate overflow-hidden lg:sticky lg:top-0 lg:h-svh">
        {/* Always as wide as the panel, so the summit stays in view; the sky fades out behind the text. */}
        <ClimbScene
          progress={progress}
          viewBox="390 305 470 763"
          unit={1.1}
          className="absolute inset-x-0 bottom-0 -z-10 hidden aspect-[470/763] max-h-full w-full [mask-image:linear-gradient(180deg,transparent_10%,#000_45%)] lg:block"
        />
        <div className="px-6 pb-2 pt-4 lg:px-10 lg:pt-10">
          <Link
            to="/"
            className="inline-flex min-h-11 items-center gap-3 rounded-md font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <img src={personalInfo.logo} alt="" width={100} height={100} className="h-10 w-10" />
            {personalInfo.name}
          </Link>
          <h1 className="mt-3 text-balance text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl lg:mt-8 lg:text-4xl">
            Tell me about your website
          </h1>
          <p className="mt-2 max-w-sm text-pretty text-sm leading-relaxed lg:mt-4 lg:text-base text-foreground/90">
            About 6 minutes. Skip anything you've already told me or aren't sure about.
          </p>
        </div>
      </header>

      <div ref={contentRef}>
        <ClimbScene progress={progress} viewBox="0 540 1600 500" unit={3.2} className="relative aspect-[1600/500] w-full [mask-image:linear-gradient(180deg,transparent,#000_12%,#000_94%,transparent)] lg:hidden" />

        <main id="main-content" className="mx-auto w-full max-w-2xl px-6 pb-20 pt-4 lg:px-10 lg:pt-16">
          {sent && (
            <section>
              <h2 ref={headingRef} tabIndex={-1} className={headingClass}>
                Thank you, I've got your brief
              </h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                I'll read it carefully and get back to you within 1–2 business days. Here is a copy of your answers.
              </p>
              <Button type="button" variant="quiet" className="mt-6" onClick={copyAnswers}>
                {isCopied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
                <span aria-live="polite">{isCopied ? "Copied" : "Copy my answers"}</span>
              </Button>
              {feedback && (
                <p role="alert" className="mt-4 text-sm text-red-400">
                  {feedback}
                </p>
              )}
              {sent.map((section) => (
                <div key={section.title} className="mt-8 border-t border-border pt-6">
                  <h3 className="text-lg font-semibold">{section.title}</h3>
                  <dl className="mt-4 grid gap-4">
                    {section.rows.map((row) => (
                      <div key={row.label}>
                        <dt className="text-sm text-muted-foreground">{row.label}</dt>
                        <dd className="mt-1 whitespace-pre-wrap leading-relaxed [overflow-wrap:anywhere]">{row.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </section>
          )}

          {/* Stays mounted after sending, so the spam check is not torn down. */}
          <form ref={formRef} onSubmit={handleSubmit} noValidate aria-label="Website brief" hidden={sent !== null}>
            <p className="text-sm text-muted-foreground">
              Step {step + 1} of {briefSteps.length}
            </p>
            <h2 ref={sent ? undefined : headingRef} tabIndex={-1} className={`mt-1 ${headingClass}`}>
              {current.title}
            </h2>
            <p className="mt-2 leading-relaxed text-muted-foreground">{current.intro}</p>

            <div className="mt-8 grid gap-8">
              {current.questions
                .filter((question) => isVisible(question, answers))
                .map((question) => (
                  <BriefField
                    key={question.id}
                    question={question}
                    value={answers[question.id]}
                    error={errors[question.id]}
                    disabled={isSending}
                    onChange={(value) => change(question.id, value)}
                  />
                ))}
            </div>

            <div className="absolute -left-[9999px] top-0 h-0 w-0 overflow-hidden" aria-hidden="true">
              <label htmlFor="client-brief-website-url-hp">Leave this field empty</label>
              <input
                ref={honeypotRef}
                id="client-brief-website-url-hp"
                name="website_url_hp"
                type="text"
                tabIndex={-1}
                autoComplete="off"
              />
            </div>

            <div className="mt-10 flex items-center justify-between gap-3">
              {step > 0 ? (
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => goTo(step - 1)}
                  disabled={isSending}
                  className="text-muted-foreground"
                >
                  <ArrowLeft aria-hidden="true" />
                  Back
                </Button>
              ) : (
                <span />
              )}
              <Button type="submit" variant="accent" size="lg" disabled={isSending}>
                {step < LAST_STEP ? (
                  <>
                    Next
                    <ArrowRight aria-hidden="true" />
                  </>
                ) : isSending ? (
                  <>
                    <Loader2 className="animate-spin" aria-hidden="true" />
                    Sending…
                  </>
                ) : (
                  <>
                    <Send aria-hidden="true" />
                    Send brief
                  </>
                )}
              </Button>
            </div>

            {feedback && (
              <p role="alert" className="mt-4 text-sm leading-relaxed text-red-400">
                {feedback}
              </p>
            )}

            <div ref={turnstileRef} className="mt-6 empty:hidden" />

            {isSaved && (
              <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
                Your answers are saved in this browser, so you can close the page and finish later.
              </p>
            )}
          </form>
        </main>
      </div>
    </div>
  );
}
