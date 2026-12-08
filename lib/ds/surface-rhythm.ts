/** The three section surfaces of the Build design system. */
export type Surface = "cream" | "white" | "dark";

export type RhythmIssue = { index: number; surface: Surface; message: string };

/**
 * Checks a page's top-to-bottom section surfaces.
 * Rule: never three consecutive sections on the same surface.
 * Two in a row is allowed but reported as a warning so it stays deliberate.
 */
export function checkSurfaceRhythm(surfaces: readonly Surface[]): { errors: RhythmIssue[]; warnings: RhythmIssue[] } {
  const errors: RhythmIssue[] = [];
  const warnings: RhythmIssue[] = [];
  for (let i = 1; i < surfaces.length; i++) {
    if (surfaces[i] !== surfaces[i - 1]) continue;
    if (i >= 2 && surfaces[i - 2] === surfaces[i]) {
      errors.push({ index: i, surface: surfaces[i], message: `Sections ${i - 1}-${i + 1} share the "${surfaces[i]}" surface (max 2 in a row).` });
    } else {
      warnings.push({ index: i, surface: surfaces[i], message: `Sections ${i}-${i + 1} share the "${surfaces[i]}" surface.` });
    }
  }
  return { errors, warnings };
}
