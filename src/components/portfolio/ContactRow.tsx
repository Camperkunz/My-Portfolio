import { ArrowUpRight } from "lucide-react";

/** One "reach me directly" row: shared by the homepage contact section and /services. */

const rowClass =
  "group flex items-center gap-4 border-t border-border py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

interface ContactRowProps {
  icon: React.ElementType;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
}

export default function ContactRow({ icon: Icon, label, value, href, external = false }: ContactRowProps) {
  // A long address may wrap after its last slash, never inside the name.
  const nameStart = value.lastIndexOf("/") + 1;

  const content = (
    <>
      <Icon className="h-5 w-5 shrink-0 text-muted-foreground" aria-hidden="true" />
      <span className="min-w-0">
        <span className="block text-sm text-muted-foreground">
          {label}
        </span>
        <span className="mt-0.5 block [overflow-wrap:anywhere] font-medium text-foreground">
          {value.slice(0, nameStart)}
          {nameStart > 0 && <wbr />}
          <span className={nameStart > 0 ? "whitespace-nowrap" : undefined}>{value.slice(nameStart)}</span>
        </span>
      </span>
      {external && (
        <ArrowUpRight
          className="ml-auto h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground"
          aria-hidden="true"
        />
      )}
    </>
  );

  if (!href) {
    return <div className={rowClass}>{content}</div>;
  }

  return (
    <a href={href} className={rowClass} {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>
      {content}
    </a>
  );
}
