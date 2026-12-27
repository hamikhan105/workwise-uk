import Link from "next/link";
import React from "react";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  // Bright lime-green primary CTA with deep-maroon text for clear contrast
  primary:
    "bg-sand text-charcoal-deep hover:bg-sand-soft shadow-electric-glow border border-sand",
  // Deep-maroon secondary CTA for a strong brand anchor
  secondary:
    "bg-charcoal text-sand-light hover:bg-charcoal-elevated border border-charcoal",
  // Subtle editorial bordered button ("Read the whitepaper" style)
  outline:
    "bg-surface/80 text-ink border border-hairline/25 hover:border-hairline/50 hover:bg-surface-alt",
  ghost:
    "bg-transparent text-ink-muted hover:text-ink hover:bg-surface border border-transparent",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "h-9 px-3.5 text-xs font-medium",
  md: "h-10 px-4 text-sm font-medium",
  lg: "h-12 px-6 text-sm font-medium",
};

const BASE_CLASSES =
  "inline-flex items-center justify-center gap-2 rounded-md transition-all duration-150 disabled:pointer-events-none disabled:opacity-50 whitespace-nowrap";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  ...props
}: ButtonProps) {
  return (
    <button
      className={`${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
      {...props}
    />
  );
}

export interface LinkButtonProps {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: React.ReactNode;
  external?: boolean;
}

export function LinkButton({
  href,
  variant = "primary",
  size = "md",
  className = "",
  children,
  external = false,
}: LinkButtonProps) {
  const classes = `${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`;

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
