import localFont from "next/font/local";

/** Body text, paragraphs and tables. Exposed as --font-body. */
export const siteFont = localFont({
  src: "../app/fonts/Vazirmatn.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-body",
});

/**
 * Headings, buttons and labels. One face (Bold 700, ~74KB) so the preload stays small;
 * 600 requests resolve to it. Covers Arabic and Latin. Exposed as --font-display.
 * Preloaded: the home hero heading is the LCP element.
 */
export const displayFont = localFont({
  src: [{ path: "../app/fonts/IBMPlexSansArabic-Bold.woff2", weight: "700", style: "normal" }],
  display: "swap",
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
  ],
  display: "swap",
  preload: false,
  variable: "--font-mono",
  fallback: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
});

/** Apply to a wrapper to expose all three font variables. */
export const fontVariables = `${siteFont.variable} ${displayFont.variable} ${monoFont.variable}`;
