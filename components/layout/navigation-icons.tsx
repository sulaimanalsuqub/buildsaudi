import type { SVGProps } from "react";

type Props = SVGProps<SVGSVGElement> & { size?: number };

function icon(path: string) {
  return function NavigationIcon({ size = 24, ...props }: Props) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        {...props}
      >
        <path d={path} />
      </svg>
    );
  };
}

export const Menu = icon("M3 6h18M3 12h18M3 18h18");
export const X = icon("M5 5l14 14M19 5L5 19");
export const ArrowUpRight = icon("M5 19 18 6M6 6h12v12");
export const ChevronDown = icon("m5 9 7 7 7-7");
export const Mail = icon("M3 5h18v14H3z M3 6l9 7 9-7");
export const MessageCircle = icon(
  "M21 11.5a9 9 0 0 1-13 8L3 21l1.5-5A9 9 0 1 1 21 11.5Z",
);
export const Instagram = icon(
  "M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5Zm8 9a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm1.5-5v.1",
);
export const Linkedin = icon(
  "M4 10v10M4 5v.5M10 20V10m0 4a4.5 4.5 0 0 1 9 0v6",
);
