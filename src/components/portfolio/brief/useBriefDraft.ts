import { useEffect, useState } from "react";
import { briefSteps, restoreAnswers, type BriefAnswers } from "@/data/brief";

const STORAGE_KEY = "client_brief_draft";

interface Draft {
  answers: BriefAnswers;
  step: number;
  /** When the client first opened the brief, for the minimum fill time. */
  startedAt: number;
}

function readDraft(): Draft {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null") as Partial<Draft> | null;
    if (saved) {
      const step = Math.trunc(Number(saved.step)) || 0;
      return {
        answers: restoreAnswers(saved.answers),
        step: Math.min(Math.max(step, 0), briefSteps.length - 1),
        startedAt: Math.min(Number(saved.startedAt) || Date.now(), Date.now()),
      };
    }
  } catch {
    // Storage is blocked or the draft is broken: start with an empty brief.
  }
  return { answers: {}, step: 0, startedAt: Date.now() };
}

/**
 * The brief's answers and current step, kept in this browser so the client can
 * finish later. Read in an effect: the prerendered HTML knows no draft.
 */
export function useBriefDraft() {
  const [draft, setDraft] = useState<Draft | null>(null);
  const [isSaved, setIsSaved] = useState(true);

  useEffect(() => setDraft(readDraft()), []);

  useEffect(() => {
    if (!draft) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
    } catch {
      setIsSaved(false);
    }
  }, [draft]);

  const update = (change: (current: Draft) => Partial<Draft>) =>
    setDraft((current) => {
      const base = current ?? readDraft();
      return { ...base, ...change(base) };
    });

  return {
    answers: draft?.answers ?? {},
    step: draft?.step ?? 0,
    startedAt: draft?.startedAt ?? Date.now(),
    /** False when the browser refuses to store the draft. */
    isSaved,
    setAnswer: (id: string, value: string | string[]) =>
      update(({ answers }) => ({ answers: { ...answers, [id]: value } })),
    setStep: (step: number) => update(() => ({ step })),
    clear: () => {
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Nothing was stored.
      }
    },
  };
}
