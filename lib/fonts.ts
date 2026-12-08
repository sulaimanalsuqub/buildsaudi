import localFont from "next/font/local";

/** Body text, paragraphs and tables. Exposed as --font-body. */
export const siteFont = localFont({
  src: "../app/fonts/Vazirmatn.ttf",
  weight: "100 900",
  display: "swap",
  variable: "--font-body",
});

/** Headings only (600 / 700). Covers Arabic and Latin. Exposed as --font-display. */
export const displayFont = localFont({
  src: [
    { path: "../app/fonts/IBMPlexSansArabic-SemiBold.woff2", weight: "600", style: "normal" },
    { path: "../app/fonts/IBMPlexSansArabic-Bold.woff2", weight: "700", style: "normal" },
  ],
  display: "swap",
  // Phase 1: off, so pages that do not use it yet (all but /styleguide) skip ~150KB.
  // Phase 2: turn on once the hero heading uses it (it becomes the LCP text).
  preload: false,
  variable: "--font-display",
  fallback: ["system-ui", "Segoe UI", "Tahoma", "sans-serif"],
});

/**
 * Figures and measurements (mm, cm, pcs, SAR). Latin-1 subset only: digits and units.
 * Arabic unit words fall back to the body font. Exposed as --font-mono.
 */
export const monoFont = localFont({
  src: [
    { path: "../app/fonts/IBMPlexMono-Regular-Latin1.woff2", weight: "400", style: "normal" },
    { path: "../app/fonts/IBMPlexMono-Medium-Latin1.woff2", weight: "500", style: "normal" },
  ],
  display: "swap",
  preload: false,
  variable: "--font-mono",
  fallback: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
});

/** Apply to a wrapper to expose all three font variables. */
export const fontVariables = `${siteFont.variable} ${displayFont.variable} ${monoFont.variable}`;
