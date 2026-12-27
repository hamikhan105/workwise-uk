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
        // Gulf Opportunities: deep blue section palette with maroon button palette
        charcoal: {
          DEFAULT: "#173B63",
          deep: "#102C4C",
          surface: "#204A73",
          elevated: "#2B5A85",
          border: "#52779B",
        },
        sand: {
          DEFAULT: "#EDF2F8",
          light: "#F5F7FA",
          soft: "#E2EAF2",
          muted: "#B8C9D9",
          ink: "#17324F",
        },
        electric: {
          DEFAULT: "#7F1D3D",
          hover: "#68172F",
          soft: "#F5E9ED",
          lightLink: "#7F1D3D",
        },
        maroon: {
          DEFAULT: "#7F1D3D",
          hover: "#68172F",
          soft: "#F5E9ED",
        },
        semantic: {
          success: "#15803D",
          warning: "#B45309",
          error: "#B91C1C",
        },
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
      maxWidth: { aegis: "1200px" },
      borderRadius: { aegis: "8px" },
      boxShadow: {
        "aegis-card": "0 4px 20px rgba(23, 59, 99, 0.06)",
        "aegis-card-hover": "0 10px 28px rgba(23, 59, 99, 0.11)",
        "aegis-popover": "0 16px 40px rgba(23, 59, 99, 0.16)",
        "electric-glow": "0 0 0 1px rgba(127, 29, 61, 0.22), 0 10px 30px -12px rgba(127, 29, 61, 0.18)",
      },
    },
  },
  plugins: [],
};

export default config;
