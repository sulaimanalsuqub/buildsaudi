import { QuotePageContent } from "@/components/sections/quote-page-content";

import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata({
  lang: "ar",
  path: "/ar/get-quote",
  title: "اطلب عرض سعر لمواد مشروعك",
  description:
    "أرسل جدول الكميات ومواصفات المواد وموقع التسليم إلى بيلد لمراجعة احتياج المشروع وتسعير البنود.",
});

export default async function ArabicGetQuotePage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string | string[] }>;
}) {
  const { category } = await searchParams;
  return (
    <QuotePageContent
      isRtl
      category={typeof category === "string" ? category : undefined}
    />
  );
}
