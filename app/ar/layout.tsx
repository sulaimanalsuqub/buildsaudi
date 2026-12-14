import type { Metadata } from "next";
import { Suspense } from "react";
import { RouteNotifications } from "@/components/layout/route-notifications";

import { siteConfig } from "@/lib/site";
import { commonMetadata, localeAlternates } from "@/lib/metadata";
import { fontVariables } from "@/lib/fonts";
import { OrganizationSchema, WebsiteSchema } from "@/components/seo/schema-org";
import { GoogleTag } from "@/components/analytics/google-tag";
import { GtmNoscript, GtmScript } from "@/components/analytics/gtm";
import { ConditionalFooter } from "@/components/layout/conditional-footer";
import { SiteHeader } from "@/components/layout/site-header";

import "../globals.css";
import "../styles/flow.css";

export const metadata: Metadata = {
  ...commonMetadata,
  title: {
    default: siteConfig.seoTitleAr,
    template: "%s | بيلد السعودية",
  },
  description: siteConfig.descriptionAr,
  keywords: siteConfig.keywordsAr,
  alternates: localeAlternates,
  openGraph: {
    title: siteConfig.seoTitleAr,
    description: siteConfig.descriptionAr,
    url: `${siteConfig.url}/ar`,
    siteName: "بيلد السعودية",
    type: "website",
    locale: "ar_SA",
    alternateLocale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.seoTitleAr,
    description: siteConfig.descriptionAr,
    site: "@buildsaudi",
  },
};

export default function ArabicRootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl" className={fontVariables} suppressHydrationWarning>
      <head>
        <GoogleTag />
        <OrganizationSchema />
        <WebsiteSchema />
      </head>
      <body>
        <GtmNoscript />
        <Suspense fallback={<div className="fixed inset-x-0 top-0 h-[72px] bg-[var(--pine)]" aria-hidden="true" />}>
          <SiteHeader isRtl />
        </Suspense>
        <div id="page-content" tabIndex={-1} className="pt-[72px]">{children}</div>
        <ConditionalFooter isRtl />
        <RouteNotifications dir="rtl" />
        <GtmScript />
      </body>
    </html>
  );
}
