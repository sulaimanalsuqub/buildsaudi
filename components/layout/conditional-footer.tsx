"use client";

import { usePathname } from "next/navigation";

import { SiteFooter } from "@/components/layout/site-footer";

const footerlessPages = new Set(["/ar/register", "/ar/track-request"]);

export function ConditionalFooter({ isRtl }: { isRtl?: boolean }) {
  const pathname = usePathname();
  if (pathname && footerlessPages.has(pathname.replace(/\/$/, ""))) return null;

  return <SiteFooter isRtl={isRtl} />;
}
