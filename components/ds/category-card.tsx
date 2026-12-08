import Link from "next/link";
import type { ReactNode } from "react";

import { categoryIcons, IconArrow, type CategoryIconKey } from "./icons";

/**
 * Material category card. Place on a white surface: hover turns the card cream.
 * `spec` should be a real specification example (size, material), not a generic description.
 */
export function CategoryCard({
  icon,
  title,
  spec,
  href,
  action,
  status,
}: {
  icon: CategoryIconKey;
  title: ReactNode;
  spec: ReactNode;
  href: string;
  action: ReactNode;
  status?: ReactNode;
}) {
  const Glyph = categoryIcons[icon];
  return (
    <Link prefetch={false} href={href} className="ds-card">
      <span className="ds-card__icon"><Glyph /></span>
      <h3 className="ds-card__title">{title}</h3>
      <p className="ds-card__spec">{spec}</p>
      {status}
      <span className="ds-card__foot">
        <span>{action}</span>
        <IconArrow size={20} className="ds-card__arrow" />
      </span>
    </Link>
  );
}
