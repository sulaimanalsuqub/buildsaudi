import { getSupplyRange, unavailable } from "@/lib/supply-range";
import { interfaceCopy } from "@/lib/dictionaries/interface";
import { getMarketing } from "@/lib/dictionaries/marketing";
import Link from "next/link";
import { ArrowLeft, ArrowRight, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/lib/site";
import { quoteWhatsAppUrl } from "@/lib/quote-whatsapp";

export function QuotePageContent({
  isRtl = false,
  category,
}: {
  isRtl?: boolean;
  category?: string;
}) {
  const BackArrow = isRtl ? ArrowRight : ArrowLeft;
  const t = getMarketing(isRtl);
  const { items, enquiries } = getSupplyRange(isRtl);
  const trade = items.find((item) => item.id === category);
  const inactive = trade && unavailable.has(trade.id);
  const askAvailability = enquiries.some((item) => item.id === category);
  const subject = askAvailability
    ? isRtl
      ? "استفسار عن التوفّر"
      : "Material availability enquiry"
    : isRtl
      ? "طلب عرض سعر لتوريد مواد"
      : "Project materials quotation request";
  const emailHref = `mailto:${siteConfig.salesEmail}?subject=${encodeURIComponent(trade ? `${subject} — ${trade.name}` : subject)}`;
  return (
    <main
      id="main-content"
      dir={isRtl ? "rtl" : "ltr"}
      className="quote-page min-h-screen pb-16 pt-6 md:pb-24 md:pt-10"
    >
      <Container>
        <div className="quote-page-shell mx-auto">
          <Link
            href={isRtl ? "/ar" : "/"}
            className="quote-back-link inline-flex min-h-11 items-center gap-2 text-sm hover:underline"
          >
            <BackArrow className="h-4 w-4" aria-hidden="true" />
            {interfaceCopy(isRtl, "quote_page_content_001")}
          </Link>
          <div className="quote-desk">
            <div className="quote-page-intro">
              <h1>{interfaceCopy(isRtl, "quote_page_content_002")}</h1>
              <p>
                {isRtl
                  ? "أرفق جدول الكميات في المحادثة أو البريد بعد فتحه. يمكنك أيضًا كتابة الأصناف وكمياتها. إذا كانت للمشروع مواصفة معتمدة أو مرجع طلب شراء، فأدرجه مع الطلب."
                  : "Attach your bill of quantities in the chat or email after it opens. You can also list the items and quantities. Include any approved specification or procurement reference."}
              </p>
            </div>
            <div
              id="quote-contact"
              tabIndex={-1}
              className="quote-form-surface"
            >
              <h2>
                {trade?.name ??
                  (isRtl ? "تفاصيل طلب التسعير" : "Your quote brief")}
              </h2>
              {inactive ? (
                <>
                  <p>
                    {isRtl
                      ? "هذا القسم غير متوفر حاليًا. تواصل معنا لطلبات المواد الأخرى."
                      : "This range is currently unavailable. Contact us for other materials."}
                  </p>
                  <Link
                    className="service-link"
                    href={(isRtl ? "/ar" : "/") + "#catalog"}
                  >
                    {t.catalogTitle}
                  </Link>
                </>
              ) : (
                <>
                  {askAvailability && (
                    <p>
                      {isRtl
                        ? "تواصل معنا للتأكد من توفّر الصنف قبل طلب التسعير."
                        : "Check availability with us before requesting a quote."}
                    </p>
                  )}
                  <ul>
                    {t.requestNeeds.map((need) => (
                      <li key={need}>{need}</li>
                    ))}
                  </ul>
                  <a
                    className="build-button"
                    href={quoteWhatsAppUrl(isRtl)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle size={19} aria-hidden="true" />
                    {askAvailability
                      ? t.whatsapp
                      : isRtl
                        ? "ابدأ طلبك على واتساب"
                        : "Start quote on WhatsApp"}
                  </a>
                  <a className="service-link quote-email" href={emailHref}>
                    {askAvailability
                      ? isRtl
                        ? "استفسر بالبريد"
                        : "Enquire by email"
                      : isRtl
                        ? "أرسل طلب التسعير بالبريد"
                        : "Email your quote request"}
                  </a>
                </>
              )}
            </div>
          </div>
        </div>
      </Container>
    </main>
  );
}
