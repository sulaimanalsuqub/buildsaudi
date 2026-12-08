import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary";

type Common = {
  variant?: Variant;
  block?: boolean;
  /** Trailing icon, e.g. <IconArrow size={20} /> */
  icon?: ReactNode;
  className?: string;
  children: ReactNode;
};

function classes(variant: Variant, block?: boolean, className?: string) {
  return ["ds-btn", `ds-btn--${variant}`, block ? "ds-btn--block" : "", className ?? ""].filter(Boolean).join(" ");
}

/** Link styled as a button: navigation and external actions (WhatsApp). */
export function ButtonLink({
  variant = "primary",
  block,
  icon,
  className,
  children,
  ...rest
}: Common & Omit<ComponentProps<typeof Link>, "className" | "children">) {
  return (
    <Link prefetch={false} className={classes(variant, block, className)} {...rest}>
      <span>{children}</span>
      {icon}
    </Link>
  );
}

/** Native button: submits a form or changes state. */
export function Button({
  variant = "primary",
  block,
  icon,
  className,
  children,
  type = "button",
  ...rest
}: Common & Omit<ComponentProps<"button">, "className" | "children">) {
  return (
    <button type={type} className={classes(variant, block, className)} {...rest}>
      <span>{children}</span>
      {icon}
    </button>
  );
}
