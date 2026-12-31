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
        // Off-White Canvas with a consistent Royal Gulf Blue accent system
        offwhite: {
          DEFAULT: "#FAF8F4",
          warm: "#F5F2EB",
          pure: "#FDFCFA",
        },
        // Backward-compatible token: former maroon utilities now render Gulf Blue.
        maroon: {
          DEFAULT: "#123F85",
          hover: "#092654",
          deep: "#08214A",
          light: "#EAF2FF",
          soft: "#60A5FA",
          border: "#93B4E1",
        },
        gulfblue: {
          deep: "#092654",
          DEFAULT: "#123F85",
          mid: "#1E59B5",
          bright: "#2E70D8",
          soft: "#E6EFFC",
          mist: "#EFF5FE",
          ice: "#D7E6FC",
          border: "#B7D0F5",
        },
        charcoal: {
          DEFAULT: "#121C2D",
          deep: "#0B1629",
          surface: "#152238",
          elevated: "#1C2E4A",
          border: "#2A4063",
        },
        sand: {
          DEFAULT: "#93C5FD",
          light: "#F8F7F4",
          soft: "#E8F0FC",
          muted: "#94A3B8",
          ink: "#0B2D5C",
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
