import type { ReactNode } from "react";

/** Status chip. "stock" is the only place the amber accent appears as a fill. */
export function Chip({ tone, children }: { tone: "stock" | "order"; children: ReactNode }) {
  return <span className={`ds-chip ds-chip--${tone}`}>{children}</span>;
}
