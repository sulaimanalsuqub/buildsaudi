import { Fragment, type ReactNode } from "react";

import { NUM_RUN } from "@/lib/ds/num-run";

/**
 * Figures and measurements in mono with tabular digits. Keep digits Western (0-9).
 * Rendered LTR and bidi-isolated, so "60×120" never reorders to "120×60" inside Arabic text.
 */
export function Num({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <bdi dir="ltr" className={["ds-num", className ?? ""].filter(Boolean).join(" ")}>
      {children}
    </bdi>
  );
}

/**
 * Wraps every number-like run in a plain string with <Num>. Use for copy loaded from JSON
 * (phase 3) so specifications stay correctly ordered and set in the figures font.
 */
export function withNums(text: string): ReactNode {
  const parts = text.split(NUM_RUN);
  if (parts.length === 1) return text;
  return parts.map((part, i) =>
    i % 2 === 1 ? <Num key={i}>{part}</Num> : <Fragment key={i}>{part}</Fragment>,
  );
}
