import localFont from "next/font/local";

export const siteFont = localFont({
  src: [{ path: "../app/fonts/SUSE.ttf", weight: "100 800" }],
  variable: "--font-body",
  display: "swap",
});
export const displayFont = localFont({
  src: [
    { path: "../app/fonts/GTAmericaArabic-Regular.ttf", weight: "400" },
    { path: "../app/fonts/GTAmericaArabic-Medium.ttf", weight: "500" },
  ],
  variable: "--font-display",
  display: "swap",
  preload: false,
});
/**
 * Figures and measurements (mm, cm, pcs, SAR). Latin-1 subset only: digits and units.
 * Arabic unit words fall back to the body font. Exposed as --font-mono.
 */
export const monoFont = localFont({
  src: [
    {
      path: "../app/fonts/IBMPlexMono-Regular-Latin1.woff2",
      weight: "400",
      style: "normal",
    },
  ],
  display: "swap",
  preload: false,
  variable: "--font-mono",
  fallback: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
});

/** Apply to a wrapper to expose all three font variables. */
export const fontVariables = `${siteFont.variable} ${displayFont.variable} ${monoFont.variable}`;
