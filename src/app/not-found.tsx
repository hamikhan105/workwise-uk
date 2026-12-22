import { LinkButton } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6 lg:px-8">
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-sand-ink dark:text-sand">
        Error 404
      </p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
        Page not{" "}
        <em className="font-serif font-normal italic text-sand-ink dark:text-sand">
          found.
        </em>
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-ink-muted">
        The job listing may have expired or the page may have moved. Browse active Gulf HSE opportunities or open our free safety calculators.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <LinkButton href="/jobs" variant="primary" size="md">
          Find Jobs
        </LinkButton>
        <LinkButton href="/tools" variant="outline" size="md">
          Free Tools
        </LinkButton>
      </div>
    </div>
  );
}
