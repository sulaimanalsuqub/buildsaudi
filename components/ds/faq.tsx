"use client";

import { useId, useState, type ReactNode } from "react";

import { IconChevronDown } from "./icons";

export type FaqItem = { q: ReactNode; a: ReactNode };

/**
 * FAQ accordion. Chevron rotates 180°, panel slides open over 200ms
 * (grid-template-rows 0fr → 1fr). Collapsed panels are inert so they stay out of the tab order.
 */
export function Faq({ items, headingLevel = 3 }: { items: FaqItem[]; headingLevel?: 2 | 3 | 4 }) {
  const [open, setOpen] = useState<number | null>(null);
  const base = useId();
  const H = `h${headingLevel}` as "h2" | "h3" | "h4";
  return (
    <div className="ds-faq">
      {items.map((item, i) => {
        const isOpen = open === i;
        const btnId = `${base}-q${i}`;
        const panelId = `${base}-a${i}`;
        return (
          <div className="ds-faq__item" key={i}>
            <H className="ds-faq__q">
              <button
                id={btnId}
                type="button"
                className="ds-faq__trigger"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                <span>{item.q}</span>
                <IconChevronDown size={20} className="ds-faq__chevron" />
              </button>
            </H>
            <div id={panelId} role="region" aria-labelledby={btnId} className="ds-faq__panel" data-open={isOpen} inert={!isOpen}>
              <div><p>{item.a}</p></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
