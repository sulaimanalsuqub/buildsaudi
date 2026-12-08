import { QuotePageContent } from "@/components/sections/quote-page-content";

export const metadata = { title: "اطلب عرض سعر لمواد مشروعك" };

export default async function ArabicGetQuotePage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string | string[] }>;
}) {
  const { category } = await searchParams;
  return <QuotePageContent isRtl category={typeof category === "string" ? category : undefined} />;
}
