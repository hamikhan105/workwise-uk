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
        // Gulf Opportunities palette: premium deep-blue surfaces with lime-green accents
        charcoal: {
          DEFAULT: "#173B63",
          deep: "#102C4C",
          surface: "#204A73",
          elevated: "#2B5A85",
          border: "#52779B",
        },
        sand: {
          DEFAULT: "#B8DD3A",
          light: "#E9F4BE",
          soft: "#DCEBA8",
          muted: "#91B52A",
          ink: "#425614",
        },
        electric: {
          DEFAULT: "#687F17",
          hover: "#566B12",
          soft: "#E7F1C2",
          lightLink: "#536916",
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
        "aegis-card": "0 4px 20px rgba(23, 59, 99, 0.06)",
        "aegis-card-hover": "0 10px 28px rgba(23, 59, 99, 0.11)",
        "aegis-popover": "0 16px 40px rgba(23, 59, 99, 0.16)",
        "electric-glow":
          "0 0 0 1px rgba(184, 221, 58, 0.35), 0 10px 30px -12px rgba(184, 221, 58, 0.28)",
      },
    },
  },
  plugins: [],
};

export default config;
