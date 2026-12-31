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
        // Porcelain canvas, burnt-red section palette and black navigation tabs
        offwhite: {
          DEFAULT: "#F7F4EF",
          warm: "#F0EBE4",
          pure: "#FFFEFC",
        },
        // Burnt-red brand accent used across the platform.
        maroon: {
          DEFAULT: "#8F241F",
          hover: "#76201D",
          deep: "#4D1515",
          light: "#F8EAE5",
          soft: "#D98A75",
          border: "#D8A69A",
        },
        gulfblue: {
          deep: "#4D1515",
          DEFAULT: "#8F241F",
          mid: "#A83A2F",
          bright: "#C4513F",
          soft: "#F8EAE5",
          mist: "#FBF3EF",
          ice: "#F1D8D0",
          border: "#D8A69A",
        },
        charcoal: {
          DEFAULT: "#121C2D",
          deep: "#0B1629",
          surface: "#152238",
          elevated: "#1C2E4A",
          border: "#2A4063",
        },
        sand: {
          DEFAULT: "#C88A75",
          light: "#F7F4EF",
          soft: "#F1D8D0",
          muted: "#94A3B8",
          ink: "#4D1515",
        },
        electric: {
          DEFAULT: "#1D56A3",
          hover: "#134280",
          soft: "#93C5FD",
          lightLink: "#0B2D5C",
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
