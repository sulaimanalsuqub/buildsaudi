import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: "rgb(var(--brand-dark-rgb) / <alpha-value>)",
          primary: "rgb(var(--brand-dark-rgb) / <alpha-value>)",
          accent: "rgb(var(--brand-accent-rgb) / <alpha-value>)",
          light: "rgb(var(--brand-light-rgb) / <alpha-value>)"
        },
        // Design system v2 (see app/globals.css --ds-* and /styleguide)
        ds: {
          "green-900": "var(--ds-green-900)",
          "green-800": "var(--ds-green-800)",
          "green-600": "var(--ds-green-600)",
          "green-300": "var(--ds-green-300)",
          cream: "var(--ds-cream)",
          white: "var(--ds-white)",
          "warm-200": "var(--ds-warm-200)",
          "warm-500": "var(--ds-warm-500)",
          "warm-700": "var(--ds-warm-700)",
          ink: "var(--ds-ink)",
          muted: "var(--ds-ink-muted)",
          "on-dark": "var(--ds-on-dark)",
          "on-dark-muted": "var(--ds-on-dark-muted)",
          accent: "var(--ds-accent)",
          "accent-ink": "var(--ds-accent-ink)"
        }
      },
      fontFamily: {
        display: ["var(--ds-font-display)"],
        body: ["var(--ds-font-body)"],
        mono: ["var(--ds-font-mono)"]
      },
      fontSize: {
        // Letter-spacing is applied to Latin only in CSS (.ds-*): tracking breaks Arabic joining.
        "ds-display": ["var(--ds-text-display)", { lineHeight: "1.15", fontWeight: "700" }],
        "ds-h1": ["var(--ds-text-h1)", { lineHeight: "1.2", fontWeight: "700" }],
        "ds-h2": ["var(--ds-text-h2)", { lineHeight: "1.25", fontWeight: "700" }],
        "ds-h3": ["var(--ds-text-h3)", { lineHeight: "1.35", fontWeight: "600" }],
        "ds-body-lg": ["var(--ds-text-body-lg)", { lineHeight: "1.7" }],
        "ds-body": ["var(--ds-text-body)", { lineHeight: "1.75" }],
        "ds-label": ["var(--ds-text-label)", { lineHeight: "1.4", fontWeight: "600" }]
      },
      spacing: {
        "ds-section": "var(--ds-section-pad)",
        "ds-gutter": "var(--ds-gutter)"
      },
      maxWidth: {
        "ds-measure": "var(--ds-measure)",
        "ds-container": "var(--ds-container)"
      },
      borderRadius: {
        premium: "1rem",
        "ds-control": "var(--ds-radius-control)",
        "ds-card": "var(--ds-radius-card)"
      },
      boxShadow: {
        "ds-lift": "var(--ds-shadow-lift)"
      },
      keyframes: {
        "send-fly": {
          "0%": { transform: "translate(0,0) scale(1) rotate(0deg)", opacity: "1" },
          "40%": { transform: "translate(6px,-3px) scale(1.25) rotate(12deg)", opacity: "0.85" },
          "100%": { transform: "translate(18px,-10px) scale(0.7) rotate(35deg)", opacity: "0" }
        },
        "send-fly-rtl": {
          "0%": { transform: "translate(0,0) scale(1) rotate(0deg)", opacity: "1" },
          "40%": { transform: "translate(-6px,-3px) scale(1.25) rotate(-12deg)", opacity: "0.85" },
          "100%": { transform: "translate(-18px,-10px) scale(0.7) rotate(-35deg)", opacity: "0" }
        },
        "success-pop": {
          "0%": { transform: "scale(0.3) rotate(-20deg)", opacity: "0" },
          "60%": { transform: "scale(1.15) rotate(5deg)", opacity: "1" },
          "100%": { transform: "scale(1) rotate(0deg)", opacity: "1" }
        },
        "success-ring": {
          "0%": { transform: "scale(0.5)", opacity: "0.8" },
          "100%": { transform: "scale(1.8)", opacity: "0" }
        }
      },
      animation: {
        "send-fly": "send-fly 550ms cubic-bezier(0.4, 0, 0.2, 1) forwards",
        "send-fly-rtl": "send-fly-rtl 550ms cubic-bezier(0.4, 0, 0.2, 1) forwards",
        "success-pop": "success-pop 700ms cubic-bezier(0.34, 1.56, 0.64, 1) forwards",
        "success-ring": "success-ring 1.4s cubic-bezier(0.4, 0, 0.2, 1) forwards"
      }
    }
  },
  plugins: []
};

export default config;
