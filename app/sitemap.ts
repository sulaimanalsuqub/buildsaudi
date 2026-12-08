import { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

const BASE = siteConfig.url;

type SitemapEntry = MetadataRoute.Sitemap[number];

function pair(
  enPath: string,
  arPath: string,
  priority: number,
  changeFrequency: SitemapEntry["changeFrequency"],
): SitemapEntry[] {
  const enUrl = enPath === "/" ? BASE : `${BASE}${enPath}`;
  const arUrl = `${BASE}${arPath}`;
  const languages = {
    en: enUrl,
    ar: arUrl,
    "x-default": arUrl,
  };

  return [
    {
      url: enUrl,
      changeFrequency,
      priority,
      alternates: { languages },
    },
    {
      url: arUrl,
      changeFrequency,
      priority,
      alternates: { languages },
    },
  ];
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pair("/", "/ar", 1.0, "weekly"),
    ...pair("/about", "/ar/about", 0.7, "monthly"),
    ...pair("/warranty", "/ar/warranty", 0.6, "monthly"),
    { url: `${BASE}/get-quote`, priority: 0.9, changeFrequency: "weekly" },
    ...pair("/register", "/ar/register", 0.7, "monthly"),
    ...pair("/carriers/register", "/ar/carriers/register", 0.7, "monthly"),
    ...pair("/privacy-policy", "/ar/privacy-policy", 0.3, "yearly"),
    ...pair("/terms-conditions", "/ar/terms-conditions", 0.3, "yearly"),
    ...pair("/cookies-policy", "/ar/cookies-policy", 0.3, "yearly"),
  ];
}
