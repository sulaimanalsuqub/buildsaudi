/**
 * Number-like runs: 25 · 1,250 · 3.6 · 12.5 · 60×120 · 60x45 · 4mm² · PN20 · C2TE.
 * A run must contain a digit; letters are allowed only when attached to digits (codes, units).
 * One capture group, so String.split puts runs at odd indexes.
 */
export const NUM_RUN = /([A-Za-z]*\d[\dA-Za-z²³]*(?:[.,×x/-]\d[\dA-Za-z²³]*)*)/g;
