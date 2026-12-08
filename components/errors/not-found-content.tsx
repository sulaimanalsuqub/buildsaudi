import Link from "next/link";
import { Button } from "@/components/ui/button";

export function NotFoundContent({ isRtl = true }: { isRtl?: boolean }) {
  const base = isRtl ? "/ar" : "";
  return (
    <main dir={isRtl ? "rtl" : "ltr"} className="mx-auto max-w-3xl px-6 py-24">
      <p className="border-b border-brand-dark/25 pb-4 text-xl" dir="ltr">404</p>
      <h1 className="type-hero mt-8">{isRtl ? "الصفحة غير موجودة" : "Page not found"}</h1>
      <p className="type-body mt-4">{isRtl ? "ارجع لدليل المواد أو ابدأ طلب تسعير لمشروعك." : "Browse the materials directory or start a quote for your project."}</p>
      <div className="mt-8 flex flex-wrap gap-4">
        <Button asChild><Link href={base || "/"}>{isRtl ? "الرئيسية" : "Home"}</Link></Button>
        <Button asChild variant="outline"><Link href={base + "/get-quote"}>{isRtl ? "اطلب عرض سعر" : "Request a quote"}</Link></Button>
      </div>
    </main>
  );
}
