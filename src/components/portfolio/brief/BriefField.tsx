import { cn } from "@/lib/utils";
import { EXCLUSIVE_OPTIONS, maxLengthOf, type BriefQuestion } from "@/data/brief";
import { EMAIL_MAX, NAME_MAX } from "@/lib/contactForm";
import { fieldClass, fieldErrorClass, requiredClass } from "../formStyles";

const labelClass = "text-base font-semibold text-foreground";
const hintClass = "text-sm leading-relaxed text-muted-foreground";

// The native input stays visible: it tells "pick one" from "pick any".
const chipClass =
  "flex min-h-11 cursor-pointer items-center gap-2.5 rounded-lg border border-input bg-card px-4 py-2 text-base text-foreground transition-colors [color-scheme:dark] hover:border-muted-foreground/60 has-[:checked]:border-star has-[:checked]:bg-star/10 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring";

const maxLengthFor = (question: BriefQuestion) =>
  question.id === "name" ? NAME_MAX : question.type === "email" ? EMAIL_MAX : maxLengthOf(question);

/** Ticks or unticks one option; "None of these" and the like stand alone. */
function toggle(selected: string[], option: string): string[] {
  if (selected.includes(option)) return selected.filter((entry) => entry !== option);
  if (EXCLUSIVE_OPTIONS.includes(option)) return [option];
  return [...selected.filter((entry) => !EXCLUSIVE_OPTIONS.includes(entry)), option];
}

interface BriefFieldProps {
  question: BriefQuestion;
  value: string | string[] | undefined;
  error?: string;
  disabled: boolean;
  onChange: (value: string | string[]) => void;
}

/** One question of the client brief, drawn by its type. */
export default function BriefField({ question, value, error, disabled, onChange }: BriefFieldProps) {
  const id = `brief-${question.id}`;
  const hintId = question.hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;
  const hint = question.hint && (
    <p id={hintId} className={hintClass}>
      {question.hint}
    </p>
  );

  if (question.options) {
    const selected = Array.isArray(value) ? value : value ? [value] : [];
    const many = question.type === "many";
    return (
      <fieldset disabled={disabled} aria-describedby={hintId} className="min-w-0">
        <legend className={labelClass}>
          {question.label}
          {many && !hint && <span className="font-normal text-muted-foreground"> (choose any)</span>}
        </legend>
        {hint}
        <div className="mt-3 flex flex-wrap gap-2.5">
          {question.options.map((option) => (
            <label key={option} className={chipClass}>
              <input
                type={many ? "checkbox" : "radio"}
                name={question.id}
                value={option}
                checked={selected.includes(option)}
                onChange={() => onChange(many ? toggle(selected, option) : option)}
                className="h-4 w-4 shrink-0 accent-star"
              />
              {option}
            </label>
          ))}
        </div>
      </fieldset>
    );
  }

  const shared = {
    id,
    name: question.id,
    value: typeof value === "string" ? value : "",
    required: question.required,
    maxLength: maxLengthFor(question),
    disabled,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy,
  };
  const className = cn(fieldClass, "mt-1", error && fieldErrorClass);

  return (
    <div className="grid gap-1">
      <label htmlFor={id} className={cn(labelClass, question.required && requiredClass)}>
        {question.label}
      </label>
      {hint}
      {question.type === "area" ? (
        <textarea
          {...shared}
          rows={3}
          onChange={(event) => onChange(event.target.value)}
          className={cn(className, "min-h-[104px] resize-y")}
        />
      ) : (
        <input
          {...shared}
          type={question.type}
          autoComplete={question.autoComplete}
          onChange={(event) => onChange(event.target.value)}
          className={className}
        />
      )}
      {error && (
        <p id={errorId} role="alert" className="mt-1 text-sm text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}
