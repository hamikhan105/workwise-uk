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
        // Premium Gulf Opportunities navy, white and gold palette
        charcoal: {
          DEFAULT: "#0A1D34",
          deep: "#061426",
          surface: "#102944",
          elevated: "#173553",
          border: "#294763",
        },
        sand: {
          DEFAULT: "#D8B35A",
          light: "#F4E7C4",
          soft: "#E9D7A6",
          muted: "#BBA36B",
          ink: "#80601D",
        },
        electric: {
          DEFAULT: "#1E4A73",
          hover: "#153858",
          soft: "#E2C477",
          lightLink: "#1B4B78",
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
        "aegis-card": "0 4px 20px rgba(10, 29, 52, 0.06)",
        "aegis-card-hover": "0 10px 28px rgba(10, 29, 52, 0.11)",
        "aegis-popover": "0 16px 40px rgba(10, 29, 52, 0.16)",
        "electric-glow":
          "0 0 0 1px rgba(216, 179, 90, 0.35), 0 10px 30px -12px rgba(216, 179, 90, 0.28)",
      },
    },
  },
  plugins: [],
};

export default config;
