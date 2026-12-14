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
    default: siteConfig.seoTitle,
    template: "%s | Build Saudi",
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  alternates: localeAlternates,
  openGraph: {
    title: siteConfig.seoTitle,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: "Build Saudi",
    type: "website",
    locale: "en_US",
    alternateLocale: "ar_SA",
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.seoTitle,
    description: siteConfig.description,
    site: "@buildsaudi",
  },
};

export default function EnglishRootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" dir="ltr" className={fontVariables} suppressHydrationWarning>
      <head>
        <GoogleTag />
        <OrganizationSchema />
        <WebsiteSchema />
      </head>
      <body>
        <GtmNoscript />
        <Suspense fallback={<div className="fixed inset-x-0 top-0 h-[72px] bg-[var(--pine)]" aria-hidden="true" />}>
          <SiteHeader />
        </Suspense>
        <div id="page-content" tabIndex={-1} className="pt-[72px]">{children}</div>
        <ConditionalFooter />
        <RouteNotifications dir="ltr" />
        <GtmScript />
      </body>
    </html>
  );
}
