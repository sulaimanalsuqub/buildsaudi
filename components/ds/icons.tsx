import type { SVGProps } from "react";

/**
 * Build line icons: drawn for this site, 24×24 grid, 1.5px stroke,
 * round caps and joins, colour from `currentColor`.
 * Decorative by default (aria-hidden). Pass `title` to expose a name.
 */
type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  size?: number;
  title?: string;
  /** Mirror in RTL (directional icons such as arrows). */
  flip?: boolean;
};

function Icon({ size = 24, title, flip, className, children, ...rest }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={["ds-icon", flip ? "ds-icon-flip" : "", className ?? ""].filter(Boolean).join(" ")}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
      {...rest}
    >
      {title ? <title>{title}</title> : null}
      {children}
    </svg>
  );
}

/* ── Material categories ── */

/** أدوات صحية: washbasin with mixer */
export function IconSanitary(p: IconProps) {
  return (
    <Icon {...p}>
      <path d="M3.5 11.5h17" />
      <path d="M4.5 11.5c0 3.9 3.3 6.5 7.5 6.5s7.5-2.6 7.5-6.5" />
      <path d="M10.25 18v2.75h3.5V18" />
      <path d="M12 11.5V7.25a2 2 0 0 1 2-2h2.5" />
      <path d="M16.5 7.25v.5" />
    </Icon>
  );
}

/** كهرباء: wall socket */
export function IconElectrical(p: IconProps) {
  return (
    <Icon {...p}>
      <rect x="4" y="4" width="16" height="16" rx="3" />
      <path d="M9.5 8.75v2.5" />
      <path d="M14.5 8.75v2.5" />
      <path d="M10 16a2 2 0 0 1 4 0" />
    </Icon>
  );
}

/** سباكة: pipe elbow with flanges */
export function IconPlumbing(p: IconProps) {
  return (
    <Icon {...p}>
      <path d="M4 6h7a7 7 0 0 1 7 7v7" />
      <path d="M4 10h7a3 3 0 0 1 3 3v7" />
      <path d="M4 4.5v7" />
      <path d="M12.5 20h7" />
    </Icon>
  );
}

/** تكييف: split unit with airflow */
export function IconHvac(p: IconProps) {
  return (
    <Icon {...p}>
      <rect x="3" y="4.5" width="18" height="8.5" rx="2" />
      <path d="M6.5 10h11" />
      <path d="M8 16c.6.7.6 1.6 0 2.3s-.6 1.6 0 2.2" />
      <path d="M12 16c.6.7.6 1.6 0 2.3s-.6 1.6 0 2.2" />
      <path d="M16 16c.6.7.6 1.6 0 2.3s-.6 1.6 0 2.2" />
    </Icon>
  );
}

/** بلاط: running-bond tile field */
export function IconTiles(p: IconProps) {
  return (
    <Icon {...p}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="2" />
      <path d="M3.5 12h17" />
      <path d="M12 3.5V12" />
      <path d="M7.75 12v8.5" />
      <path d="M16.25 12v8.5" />
    </Icon>
  );
}

/** تشطيب جدران: plastering trowel */
export function IconWallFinish(p: IconProps) {
  return (
    <Icon {...p}>
      <path d="M4.5 13.5h12a1 1 0 0 1 1 1v1.5a1 1 0 0 1-1 1h-12a1 1 0 0 1-1-1v-1.5a1 1 0 0 1 1-1Z" />
      <path d="M10.5 13.5V9.25h5" />
      <path d="M15.5 7.75h4a1 1 0 0 1 1 1v1a1 1 0 0 1-1 1h-4Z" />
      <path d="M4.5 20.5h8" />
    </Icon>
  );
}

/** دهانات: paint roller */
export function IconPaint(p: IconProps) {
  return (
    <Icon {...p}>
      <rect x="3" y="3.5" width="14" height="6" rx="1.5" />
      <path d="M17 6.5h2.5a1 1 0 0 1 1 1V11a1 1 0 0 1-1 1H11a1 1 0 0 0-1 1v2" />
      <rect x="8.5" y="15" width="3" height="6" rx="1" />
    </Icon>
  );
}

/** لواصق: adhesive tube */
export function IconAdhesive(p: IconProps) {
  return (
    <Icon {...p}>
      <path d="M7.5 9.5h9l-1 11h-7Z" />
      <path d="M9.5 9.5V7h5v2.5" />
      <path d="M11 7V3.5h2V7" />
      <path d="M9 14h6" />
    </Icon>
  );
}

/* ── Interface ── */

/** Arrow pointing to the inline end. Mirrors in RTL. */
export function IconArrow(p: IconProps) {
  return (
    <Icon flip {...p}>
      <path d="M5 12h14" />
      <path d="M13 6l6 6-6 6" />
    </Icon>
  );
}

export function IconChevronDown(p: IconProps) {
  return (
    <Icon {...p}>
      <path d="M6 9l6 6 6-6" />
    </Icon>
  );
}

export function IconCheck(p: IconProps) {
  return (
    <Icon {...p}>
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </Icon>
  );
}

/** Chat bubble, used for WhatsApp actions (brand mark is not redrawn). */
export function IconChat(p: IconProps) {
  return (
    <Icon {...p}>
      <path d="M4.5 19.5l1.1-3.6A7.5 7.5 0 1 1 8.3 18.6Z" />
      <path d="M9 10.5h6" />
      <path d="M9 13.5h3.5" />
    </Icon>
  );
}

export function IconDocument(p: IconProps) {
  return (
    <Icon {...p}>
      <path d="M14 3.5H7a1.5 1.5 0 0 0-1.5 1.5v14A1.5 1.5 0 0 0 7 20.5h10a1.5 1.5 0 0 0 1.5-1.5V8Z" />
      <path d="M14 3.5V8h4.5" />
      <path d="M9 12.5h6" />
      <path d="M9 16h4" />
    </Icon>
  );
}

export function IconShield(p: IconProps) {
  return (
    <Icon {...p}>
      <path d="M12 3.5l7 2.5v5.5c0 4.3-2.9 7.6-7 9-4.1-1.4-7-4.7-7-9V6Z" />
      <path d="M9 12l2.2 2.2L15.5 10" />
    </Icon>
  );
}

export function IconTruck(p: IconProps) {
  return (
    <Icon {...p}>
      <path d="M2.5 6.5h11v10h-11Z" />
      <path d="M13.5 9.5h4l3 3.5v3.5h-7" />
      <circle cx="6.5" cy="17.5" r="1.75" />
      <circle cx="17" cy="17.5" r="1.75" />
    </Icon>
  );
}

export const categoryIcons = {
  sanitary: IconSanitary,
  electrical: IconElectrical,
  plumbing: IconPlumbing,
  hvac: IconHvac,
  tiles: IconTiles,
  "wall-finish": IconWallFinish,
  paint: IconPaint,
  adhesive: IconAdhesive,
} as const;

export type CategoryIconKey = keyof typeof categoryIcons;
