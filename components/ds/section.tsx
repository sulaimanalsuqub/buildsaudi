import type { ComponentProps, ReactNode } from "react";

import type { Surface } from "@/lib/ds/surface-rhythm";

type SectionProps = Omit<ComponentProps<"section">, "className"> & {
  /** One of three surfaces. Consecutive sections must follow lib/ds/surface-rhythm rules. */
  surface: Surface;
  /** Faint blueprint grid. Hero and supply-process sections only. */
  blueprint?: boolean;
  className?: string;
  /** Wrap children in the 1200px container (default true). */
  contained?: boolean;
  children: ReactNode;
};

export function Section({ surface, blueprint, className, contained = true, children, ...rest }: SectionProps) {
  const cls = ["ds-section", blueprint ? "ds-blueprint" : "", className ?? ""].filter(Boolean).join(" ");
  return (
    <section data-surface={surface} className={cls} {...rest}>
      {contained ? <div className="ds-container">{children}</div> : children}
    </section>
  );
}

export function Container({ className, children, ...rest }: ComponentProps<"div">) {
  return (
    <div className={["ds-container", className ?? ""].filter(Boolean).join(" ")} {...rest}>
      {children}
    </div>
  );
}

type HeadingLevel = "h1" | "h2" | "h3";

/**
 * Section head: the four-part structure.
 * eyebrow → title → one explanatory line → (actions go in <div className="ds-actions">).
 */
export function SectionHead({
  eyebrow,
  title,
  lead,
  as: Tag = "h2",
  size,
  id,
  children,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  as?: HeadingLevel;
  size?: "display" | HeadingLevel;
  id?: string;
  children?: ReactNode;
}) {
  const titleClass = `ds-${size ?? Tag}`;
  return (
    <div className="ds-head">
      {eyebrow ? <span className="ds-eyebrow">{eyebrow}</span> : null}
      <Tag id={id} className={titleClass}>{title}</Tag>
      {lead ? <p className="ds-body-lg ds-muted">{lead}</p> : null}
      {children ? <div className="ds-actions">{children}</div> : null}
    </div>
  );
}
