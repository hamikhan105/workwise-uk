import React from "react";

interface GulfLogoProps {
  showTagline?: boolean;
  compact?: boolean;
  variant?: "auto" | "dark" | "light";
  className?: string;
}

/**
 * Gulf Opportunities — Flat 2D Vector Geometric Emblem
 * Deep Navy Blue (#173B63) & Luxury Gold (#B8DD3A) with crisp white accents.
 * Fuses a professional briefcase, Dubai Burj Khalifa & Riyadh Kingdom Centre
 * career-growth skyline bars, a confident upward arrow, and a magnifying glass.
 */
export function GulfLogoMark({
  className = "h-10 w-10",
  badge = true,
}: {
  className?: string;
  badge?: boolean;
}) {
  const svg = (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={badge ? "h-full w-full" : className}
      aria-hidden="true"
    >
      {/* Briefcase Top Handle */}
      <path
        d="M22 18V14.5C22 12.57 23.57 11 25.5 11H34.5C36.43 11 38 12.57 38 14.5V18"
        stroke="#173B63"
        strokeWidth="3.6"
        strokeLinecap="round"
      />

      {/* Briefcase Outer Contour */}
      <path
        d="M37 18H13C9.69 18 7 20.69 7 24V48C7 51.31 9.69 54 13 54H46C49.31 54 52 51.31 52 48V30.5"
        stroke="#173B63"
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Briefcase Seam */}
      <path
        d="M8.5 29.5L16.5 32"
        stroke="#173B63"
        strokeWidth="2.8"
        strokeLinecap="round"
      />

      {/* Burj Khalifa Tapering Spire */}
      <path
        d="M42.5 5V11.5M40.7 11.5H44.3L45.4 23.5H39.6L40.7 11.5Z"
        fill="#173B63"
        stroke="#173B63"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />

      {/* Riyadh Kingdom Centre Arch Tower */}
      <path
        d="M47.8 24.5V11.8C47.8 10.8 48.6 10 49.6 10H53.4C54.4 10 55.2 10.8 55.2 11.8V21.5M49.5 12.4C49.5 15.2 53.5 15.2 53.5 12.4"
        stroke="#173B63"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Circular Magnifying Glass Lens */}
      <circle
        cx="28.5"
        cy="36.5"
        r="12.2"
        fill="#FFFFFF"
        stroke="#173B63"
        strokeWidth="3.6"
      />

      {/* Rising Career Growth Columns */}
      <rect x="20.6" y="37.2" width="3.8" height="7.4" rx="1" fill="#173B63" />
      <rect x="26.4" y="32.8" width="3.8" height="11.8" rx="1" fill="#173B63" />
      <rect x="32.2" y="27.8" width="3.8" height="16.8" rx="1" fill="#B8DD3A" />

      {/* Magnifying Glass Handle */}
      <path
        d="M37.6 45.4L45.2 53"
        stroke="#173B63"
        strokeWidth="4.8"
        strokeLinecap="round"
      />

      {/* Luxury Gold Upward Growth Arrow */}
      <path
        d="M14.5 47.5C26.5 45 41.5 36 55.5 18.5"
        stroke="#B8DD3A"
        strokeWidth="3.6"
        strokeLinecap="round"
      />
      <path
        d="M48.5 18.5H56V26"
        stroke="#B8DD3A"
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );

  if (!badge) return svg;

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-[8px] border border-[#B8DD3A]/40 bg-white p-1 ${className}`}
    >
      {svg}
    </span>
  );
}

export function GulfLogo({
  showTagline = true,
  compact = false,
  variant = "auto",
  className = "",
}: GulfLogoProps) {
  const titleColor =
    variant === "dark"
      ? "text-white"
      : variant === "light"
        ? "text-[#173B63]"
        : "text-[#173B63] dark:text-white";

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <GulfLogoMark
        className={compact ? "h-9 w-9" : "h-11 w-11"}
        badge={variant !== "light"}
      />
      <span className="flex flex-col items-start leading-none">
        <span
          className={`font-sans font-extrabold uppercase tracking-[0.06em] ${titleColor} ${
            compact ? "text-[0.8125rem] sm:text-[0.9375rem]" : "text-[0.9375rem] sm:text-[1.0625rem]"
          }`}
        >
          GULF OPPORTUNITIES
        </span>
        {showTagline && (
          <span
            className={`mt-1 w-full text-center font-sans font-bold uppercase text-[#B8DD3A] ${
              compact
                ? "text-[8.5px] tracking-[0.22em]"
                : "text-[9.5px] tracking-[0.26em]"
            }`}
          >
            FIND • APPLY • GROW
          </span>
        )}
      </span>
    </span>
  );
}
