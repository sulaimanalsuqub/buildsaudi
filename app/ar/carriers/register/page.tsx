import { CarrierRegisterPausedContent } from "@/components/sections/carrier-register-paused-content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  lang: "ar",
  path: "/ar/carriers/register",
  title: "سجّل كناقل لدى بيلد",
  description: "تواصل مع فريق النقل في بيلد للاستفسار عن الانضمام كشريك نقل مواد بناء في السعودية. يتولى الفريق تسجيل الناقلين مباشرة.",
  keywords: ["تسجيل ناقل مواد بناء", "شريك نقل مواد بناء", "شركة شحن مواد بناء السعودية"],
});

export default function ArabicCarrierRegisterPage() {
  return <CarrierRegisterPausedContent isRtl />;
}
