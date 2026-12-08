import type { ReactNode } from "react";

import { Num } from "./num";

export type QuantityRow = {
  item: ReactNode;
  spec: ReactNode;
  qty: number;
  unit: ReactNode;
  status?: ReactNode;
};

/**
 * Bill of quantities. Dark green header row, mono tabular figures, faint alternate rows.
 * Scrolls horizontally on narrow screens instead of squashing columns.
 */
export function QuantityTable({
  rows,
  headers,
  caption,
  locale,
}: {
  rows: QuantityRow[];
  headers: { index: ReactNode; item: ReactNode; spec: ReactNode; qty: ReactNode; status?: ReactNode };
  caption?: ReactNode;
  locale: "ar" | "en";
}) {
  // Western digits in both languages; grouping per locale convention.
  const fmt = new Intl.NumberFormat(locale === "ar" ? "ar-SA-u-nu-latn" : "en-US");
  const hasStatus = rows.some((r) => r.status);
  return (
    <div className="ds-table-wrap" role="region" aria-label={typeof caption === "string" ? caption : undefined} tabIndex={0}>
      <table className="ds-table">
        {caption ? <caption>{caption}</caption> : null}
        <thead>
          <tr>
            <th scope="col" className="ds-col-index">{headers.index}</th>
            <th scope="col">{headers.item}</th>
            <th scope="col">{headers.spec}</th>
            <th scope="col" className="ds-col-num">{headers.qty}</th>
            {hasStatus ? <th scope="col">{headers.status}</th> : null}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              <td className="ds-col-index"><Num>{String(i + 1).padStart(2, "0")}</Num></td>
              <td>{r.item}</td>
              <td className="ds-muted">{r.spec}</td>
              <td className="ds-col-num"><Num>{fmt.format(r.qty)}</Num> {r.unit}</td>
              {hasStatus ? <td>{r.status}</td> : null}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
