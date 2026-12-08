import { Mail } from "lucide-react";
import { Container } from "@/components/ui/container";

type Props = { isRtl?: boolean };

// Carrier onboarding is done by the Build team directly from the Build-OPT dashboard, not through
// public self-registration (owner decision, 2026-09-07) - this replaces the self-service form
// rather than leaving it live and unused/misleading.
export function CarrierRegisterPausedContent({ isRtl = false }: Props) {
  const t = {
    badge: isRtl ? "تسجيل الناقلين" : "Carrier registration",
    title: isRtl ? "التعاون مع شركات النقل" : "Work with Build as a carrier",
    body: isRtl
      ? "يتولى فريق الخدمات اللوجستية مراجعة طلبات التعاون مباشرة. أرسل اسم المنشأة ومناطق الخدمة وأنواع المركبات إلى البريد أدناه."
      : "Our logistics team reviews carrier enquiries directly. Email your company name, service areas and vehicle types to the address below.",
    contact: isRtl ? "للاستفسارات والتواصل معنا" : "For questions, contact us",
  };

  return (
    <main dir={isRtl ? "rtl" : "ltr"}>
      <section className="flex min-h-[calc(100svh-72px)] items-center bg-[#f7f9f6] py-16 md:py-24">
        <Container>
          <div className="status-notice max-w-2xl">
            <p className="mt-3 text-sm font-semibold text-secondary">{t.badge}</p>
            <h1 className="type-hero mt-5 text-brand-dark">{t.title}</h1>
            <p className="type-subheading mt-6 max-w-xl text-secondary">{t.body}</p>
            <div
              className="mx-auto mt-10 inline-flex max-w-full items-center gap-3 rounded-sm border border-brand-dark/10 bg-white px-5 py-3 text-sm font-semibold text-brand-dark shadow-soft"
              dir="ltr"
            >
              <Mail className="h-4 w-4 shrink-0 text-brand-primary" aria-hidden="true" />
              <span className="sr-only">{t.contact}: </span>
              <a
                href="mailto:logistics@build.sa"
                className="hover:text-brand-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary/30"
              >
                logistics@build.sa
              </a>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
