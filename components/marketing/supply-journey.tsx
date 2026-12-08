import Link from 'next/link';
import type { MarketingCopy } from '@/lib/dictionaries/marketing';


export function SupplyJourney({ t, base }: { t: MarketingCopy; base: string }) {
  return (
    <section className="marketing-section order-guide" id="how-it-works" aria-labelledby="order-title">
      <div className="marketing-container order-guide-layout">
        <h2 id="order-title">{t.journeyTitle}</h2>
        <ol>
          {t.steps.map((step, index) => {
            return (
              <li key={step.title}>
                <span className="order-step-index" aria-hidden="true">{new Intl.NumberFormat(base ? "ar-SA-u-nu-arab" : "en").format(index + 1)}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>

                </div>
              </li>
            );
          })}
        </ol>
        <Link className="build-button" href={`${base}/get-quote`}>{t.quote}</Link>
      </div>
    </section>
  );
}
