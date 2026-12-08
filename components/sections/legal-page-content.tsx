import Link from "next/link";
import { Container } from "@/components/ui/container";

type LegalPageContentProps = {
  title: string;
  current: string;
  isRtl?: boolean;
  children: React.ReactNode;
};

export function LegalPageContent({ title, current, isRtl = false, children }: LegalPageContentProps) {
  const base = isRtl ? "/ar" : "";
  const pages = [
    ["about", "عن بيلد", "About Build"],
    ["warranty", "الضمان", "Warranty"],
    ["privacy-policy", "الخصوصية", "Privacy"],
    ["terms-conditions", "الشروط والأحكام", "Terms and conditions"],
    ["cookies-policy", "ملفات الارتباط", "Cookies"],
  ];
  return (
    <main id="main-content" dir={isRtl ? "rtl" : "ltr"} className={`reference-page reference-${current}`}>
      <Container>
        <header><h1 className="type-hero">{title}</h1></header>
        <div className="reference-layout">
          <nav aria-label={isRtl ? "دليل بيلد" : "Build information"}>
            {pages.map(([slug, ar, en]) => <Link key={slug} href={`${base}/${slug}`} aria-current={slug === current ? "page" : undefined}>{isRtl ? ar : en}</Link>)}
          </nav>
          <article className="space-y-6">{children}</article>
        </div>
      </Container>
    </main>
  );
}

export function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="type-section-title !mt-10 text-brand-dark first:!mt-0">{children}</h2>;
}

export function P({ children }: { children: React.ReactNode }) {
  return <p className="type-body text-brand-dark/80">{children}</p>;
}

export function Ul({ children }: { children: React.ReactNode }) {
  return <ul className="list-disc space-y-2 ps-5 type-body text-brand-dark/80">{children}</ul>;
}

export function Ol({ children }: { children: React.ReactNode }) {
  return <ol className="list-decimal space-y-2 ps-5 type-body text-brand-dark/80">{children}</ol>;
}
