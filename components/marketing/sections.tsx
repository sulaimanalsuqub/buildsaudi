import Link from 'next/link';
import { MessageCircle, Plus } from 'lucide-react';
import type { MarketingCopy } from '@/lib/dictionaries/marketing';
import { quoteWhatsAppUrl } from '@/lib/quote-whatsapp';

export function SectionHeading({ title, body }: { title: string; body?: string }) {
  return <div className="marketing-heading"><h2>{title}</h2>{body && <p>{body}</p>}</div>;
}
export function Faq({ t, base }: { t: MarketingCopy; base: string }) {
  const isRtl = base === '/ar';
  return (
    <section className="marketing-section" id="faq">
      <div className="marketing-container faq-layout">
        <div className="faq-intro">
          <SectionHeading title={t.faqTitle} body={isRtl ? undefined : t.faqBody} />
          {!isRtl && (
            <div className="faq-support">
              <p>{t.faqSupport}</p>
              <a className="build-button build-button-outline" href={quoteWhatsAppUrl(false)} target="_blank" rel="noopener noreferrer">
                <MessageCircle size={17} aria-hidden="true" />{t.whatsapp}
              </a>
            </div>
          )}
        </div>
        <div className="faq-list">
          {t.faqs.map((item, index) => (
            <details key={item.q} open={!isRtl && index === 0}>
              <summary>{item.q}<span><Plus size={16} aria-hidden="true" /></span></summary>
              <p>
                <span>
                  {item.a}
                  {item.path && (
                    <Link className="faq-answer-link" href={base + item.path}>
                      {item.label}
                    </Link>
                  )}
                </span>
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
export function CtaBand({ t }: { t: MarketingCopy }) {
  return (
    <section className="cta-band" aria-labelledby="item-enquiry-title">
      <div className="marketing-container">
        <div>
          <h2 id="item-enquiry-title">{t.ctaTitle}</h2>
          <p>{t.ctaBody}</p>
        </div>
        <div className="cta-contact-actions">
          <a className="build-button" href={`https://wa.me/966553771777?text=${encodeURIComponent(t.ctaMessage)}`} target="_blank" rel="noopener noreferrer">
            <MessageCircle size={19} aria-hidden="true" />{t.ctaAction}
          </a>
        </div>
      </div>
    </section>
  );
}
