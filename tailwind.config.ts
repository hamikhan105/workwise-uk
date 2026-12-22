import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // AegisHSE Editorial Palette
        charcoal: {
          DEFAULT: "#1E1E1C",
          deep: "#151513",
          surface: "#292926",
          elevated: "#292926",
          border: "#3D3C37",
        },
        sand: {
          DEFAULT: "#D8CBB3",
          light: "#F5F1E8",
          soft: "#EAE2D3",
          muted: "#A8A49A",
          ink: "#5C584F",
        },
        electric: {
          DEFAULT: "#2F6BFF",
          hover: "#2457D6",
          soft: "#7AA0FF",
          lightLink: "#1A43B8",
        },
        semantic: {
          success: "#15803D",
          warning: "#B45309",
          error: "#B91C1C",
        },
        // Semantic theme tokens mapped via CSS custom properties (preserved for legacy routes)
        canvas: "rgb(var(--color-canvas) / <alpha-value>)",
        surface: "rgb(var(--color-surface) / <alpha-value>)",
        "surface-alt": "rgb(var(--color-surface-alt) / <alpha-value>)",
        ink: "rgb(var(--color-ink) / <alpha-value>)",
        "ink-muted": "rgb(var(--color-ink-muted) / <alpha-value>)",
        "ink-subtle": "rgb(var(--color-ink-subtle) / <alpha-value>)",
        hairline: "rgb(var(--color-hairline) / <alpha-value>)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        serif: ["var(--font-instrument-serif)", "Georgia", "serif"],
        mono: ["var(--font-jetbrains-mono)", "ui-monospace", "monospace"],
      },
      maxWidth: {
        aegis: "1200px",
      },
      borderRadius: {
        aegis: "8px",
      },
      boxShadow: {
        "aegis-card": "0 4px 20px rgba(30, 30, 28, 0.06)",
        "aegis-card-hover": "0 10px 28px rgba(30, 30, 28, 0.11)",
        "aegis-popover": "0 16px 40px rgba(30, 30, 28, 0.16)",
        "electric-glow":
          "0 0 0 1px rgba(47, 107, 255, 0.35), 0 10px 30px -12px rgba(47, 107, 255, 0.45)",
      },
    },
  },
  plugins: [],
};

export default config;
