import Image from "next/image";

import { Container } from "@/components/ui/container";
import { siteConfig } from "@/lib/site";

export default function MaintenancePage() {
  return (
    <main className="flex min-h-screen flex-col bg-white text-brand-dark" dir="rtl">
      <header className="border-b border-brand-dark/8 bg-white">
        <Container className="flex h-[72px] items-center justify-between gap-4">
          <Image src="/brand/logo-ar.png" alt="شعار بيلد" width={2883} height={1231} className="h-11 w-auto" priority />

        </Container>
      </header>

      <section className="relative flex flex-1 items-center overflow-hidden">

        <Container className="relative py-16 md:py-24">
          <div className="max-w-2xl">

            <h1 className="type-hero mt-4 text-brand-dark">
              الموقع تحت الصيانة
            </h1>
            <p className="type-body mt-5 max-w-xl text-secondary">
              تحتاج عرض سعر أو عندك استفسار عن طلب قائم؟ تواصل مع فريق بيلد عبر البريد.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${siteConfig.salesEmail}`}
                className="inline-flex h-12 items-center justify-center rounded-sm bg-brand-dark px-6 text-sm font-bold text-white transition hover:bg-brand-primary"
              >
                تواصل معنا
              </a>
              <span dir="ltr" className="type-small text-secondary">
                {siteConfig.salesEmail}
              </span>
            </div>
          </div>
        </Container>
      </section>

      <footer className="border-t border-brand-dark/8 bg-white">
        <Container className="flex items-center justify-between py-5 type-small text-secondary">
          <span>© {new Date().getFullYear()} بيلد</span>
          <span dir="ltr">build.sa</span>
        </Container>
      </footer>
    </main>
  );
}
