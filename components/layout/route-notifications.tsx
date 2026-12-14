"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";

const Toaster = dynamic(
  () => import("sonner").then((module) => module.Toaster),
  { ssr: false },
);

export function RouteNotifications({ dir }: { dir: "rtl" | "ltr" }) {
  const pathname = usePathname();
  if (pathname === "/" || pathname === "/ar" || pathname === "/ar/")
    return null;
  return <Toaster position="top-center" richColors dir={dir} />;
}
