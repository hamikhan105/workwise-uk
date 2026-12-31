import Link from "next/link";
import React from "react";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  // Gulf Blue 3D primary CTA
  primary:
    "bg-gradient-to-b from-gulfblue-mid to-gulfblue text-white hover:from-gulfblue hover:to-gulfblue-deep shadow-[0_3px_0_#071d40,0_10px_20px_-8px_rgba(9,38,84,0.45)] border border-gulfblue-deep/80",
  // Royal Gulf Blue 3D secondary CTA
  secondary:
    "bg-gradient-to-b from-gulfblue-bright to-gulfblue-mid text-white hover:from-gulfblue-mid hover:to-gulfblue-deep shadow-[0_3px_0_#092654,0_10px_20px_-8px_rgba(9,38,84,0.38)] border border-gulfblue-deep",
  // Crisp off-white / blue-framed outline button
  outline:
    "bg-surface text-gulfblue-deep border border-gulfblue-border hover:border-gulfblue-mid hover:bg-gulfblue-soft shadow-sm dark:bg-surface/80 dark:text-ink dark:border-hairline/25 dark:hover:bg-surface-alt",
  ghost:
    "bg-transparent text-ink-muted hover:text-ink hover:bg-gulfblue-soft/70 border border-transparent dark:hover:bg-surface",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "h-9 px-3.5 text-xs font-semibold",
  md: "h-10 px-4 text-sm font-semibold",
  lg: "h-12 px-6 text-sm font-semibold",
};

const BASE_CLASSES =
  "btn-3d inline-flex items-center justify-center gap-2 rounded-lg disabled:pointer-events-none disabled:opacity-50 whitespace-nowrap";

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
