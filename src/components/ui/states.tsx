import React from "react";
import { AlertTriangle, FlaskConical, Inbox, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

export function LoadingState({
  label = "Loading content...",
  rows = 3,
}: {
  label?: string;
  rows?: number;
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={label}
      className="space-y-3 rounded-lg border border-hairline/15 bg-surface p-6"
    >
      <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-ink-subtle">
        <span className="h-2 w-2 animate-pulse rounded-full bg-electric" />
        <span>{label}</span>
      </div>
      <div className="space-y-2.5 pt-1">
        {Array.from({ length: rows }).map((_, index) => (
          <div
            key={index}
            className="h-12 w-full animate-pulse rounded-md bg-surface-alt/80"
          />
        ))}
      </div>
    </div>
  );
}

export function EmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-hairline/25 bg-surface/60 px-6 py-12 text-center">
      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full border border-hairline/20 bg-surface-alt text-ink-muted">
        <Inbox className="h-5 w-5" aria-hidden="true" />
      </div>
      <h3 className="font-serif text-2xl text-ink">{title}</h3>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-subtle">
        {description}
      </p>
      {action ? <div className="mt-5">{action}</div> : null}
    </div>
  );
}

export function ErrorState({
  title = "Something went wrong",
  message,
  onRetry,
}: {
  title?: string;
  message: string;
  onRetry?: () => void;
}) {
  return (
    <div
      role="alert"
      className="rounded-lg border border-red-500/35 bg-red-500/10 p-6 text-left"
    >
      <div className="flex items-start gap-3">
        <AlertTriangle
          className="mt-0.5 h-5 w-5 shrink-0 text-red-400"
          aria-hidden="true"
        />
        <div className="space-y-2">
          <h3 className="text-sm font-semibold text-ink">{title}</h3>
          <p className="text-sm text-ink-muted">{message}</p>
          {onRetry ? (
            <div className="pt-1">
              <Button variant="outline" size="sm" onClick={onRetry}>
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                Try again
              </Button>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export function DevSampleBanner({
  context,
}: {
  context: string;
}) {
  return (
    <div className="mb-5 flex flex-wrap items-center gap-2.5 rounded-md border border-electric/35 bg-electric/10 px-3.5 py-2.5 text-xs text-ink-muted">
      <span className="inline-flex items-center gap-1.5 rounded bg-electric px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-white">
        <FlaskConical className="h-3 w-3" aria-hidden="true" />
        Dev Sample
      </span>
      <span>
        Development preview only: placeholder {context} shown for layout review. Disabled in production; replaced by live Supabase records in upcoming phases.
      </span>
    </div>
  );
}
