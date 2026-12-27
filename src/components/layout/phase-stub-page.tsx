import { ArrowLeft, Layers } from "lucide-react";
import { LinkButton } from "@/components/ui/button";

interface PhaseStubPageProps {
  phase: string;
  eyebrow: string;
  title: string;
  description: string;
  plannedItems: string[];
  externalAction?: {
    label: string;
    href: string;
  };
}

export function PhaseStubPage({
  phase,
  eyebrow,
  title,
  description,
  plannedItems,
  externalAction,
}: PhaseStubPageProps) {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="rounded-xl border border-hairline/20 bg-surface p-8 sm:p-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-subtle">
            — {eyebrow}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-sm border border-electric/35 bg-electric/10 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-electric dark:text-electric-soft">
            <Layers className="h-3 w-3" aria-hidden="true" />
            Coming Soon · {phase}
          </span>
        </div>

        <h1 className="mt-4 font-serif text-4xl text-ink sm:text-5xl">{title}</h1>
        <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
          {description}
        </p>

        <div className="mt-8 border-t border-hairline/15 pt-6">
          <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
            Planned for {phase}
          </h2>
          <ul className="mt-3 grid grid-cols-1 gap-2.5 text-sm text-ink-subtle sm:grid-cols-2">
            {plannedItems.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 rounded-md border border-hairline/15 bg-canvas/70 px-3 py-2"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-electric" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <LinkButton href="/" variant="outline" size="md">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Home
          </LinkButton>
          {externalAction ? (
            <LinkButton
              href={externalAction.href}
              variant="primary"
              size="md"
              external
            >
              {externalAction.label}
            </LinkButton>
          ) : null}
        </div>
      </div>
    </div>
  );
}
