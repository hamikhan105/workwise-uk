"use client";

import React from "react";

interface Tilt3DCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  glare?: boolean;
}

/**
 * Lightweight CSS-only card interaction.
 * Avoids pointer-move React state updates, which caused repeated renders
 * while the pointer moved across the hero card.
 */
export function Tilt3DCard({
  children,
  className = "",
  glare = true,
}: Tilt3DCardProps) {
  return (
    <div className={`tilt-card relative ${className}`}>
      {glare ? (
        <div
          aria-hidden="true"
          className="tilt-card-glare pointer-events-none absolute inset-0 z-10 rounded-[inherit]"
        />
      ) : null}
      {children}
    </div>
  );
}
