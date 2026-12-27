import React from "react";

interface TopicHeaderProps {
  eyebrow: string;
  titlePrefix: string;
  highlightedTopic: string;
  titleSuffix?: string;
  description?: React.ReactNode;
  headingId?: string;
  as?: "h1" | "h2";
  dark?: boolean;
  action?: React.ReactNode;
}

export function TopicHeader({
  eyebrow,
  titlePrefix,
  highlightedTopic,
  titleSuffix = "",
  description,
  headingId,
  as = "h2",
  dark = false,
  action,
}: TopicHeaderProps) {
  const HeadingTag = as;
  const headingSize =
    as === "h1"
      ? "text-3xl sm:text-5xl font-bold leading-[1.08]"
      : "text-2xl sm:text-4xl font-bold leading-[1.12]";

  return (
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div className="max-w-3xl">
        <div className={dark ? "topic-badge-dark" : "topic-badge"}>
          <span
            className={`h-2 w-2 rounded-full ${
              dark ? "bg-[#F6C85F]" : "bg-maroon"
            }`}
            aria-hidden="true"
          />
          <span>{eyebrow}</span>
        </div>

        <HeadingTag
          id={headingId}
          className={`mt-3 tracking-tight ${headingSize} ${
            dark ? "text-white" : "text-gulfblue-deep dark:text-blue-50"
          }`}
        >
          {titlePrefix}{" "}
          <span className={dark ? "topic-highlight-dark" : "topic-highlight"}>
            <em className="font-serif font-normal italic not-italic sm:italic">
              {highlightedTopic}
            </em>
          </span>
          {titleSuffix ? ` ${titleSuffix}` : ""}
        </HeadingTag>

        {description ? (
          <p
            className={`mt-3 max-w-2xl text-sm leading-relaxed sm:text-base ${
              dark ? "text-blue-100/90" : "text-ink-muted"
            }`}
          >
            {description}
          </p>
        ) : null}
      </div>

      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
