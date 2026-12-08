import Image from "next/image";
import Link from "next/link";

import { Faq, type FaqItem } from "@/components/ds/faq";
import {
  categoryIcons,
  IconArrow,
  IconChat,
  IconCheck,
  IconDocument,
  IconShield,
  IconTruck,
  type CategoryIconKey,
} from "@/components/ds/icons";
import { Num } from "@/components/ds/num";
import { getMarketing } from "@/lib/dictionaries/marketing";
import { fontVariables } from "@/lib/fonts";
import { quoteWhatsAppUrl } from "@/lib/quote-whatsapp";

import "@/app/styles/ds.css";
import "@/app/styles/home.css";

/** Catalogue ids (lib/dictionaries/marketing.ts) → drawn category icons. */
const categoryIcon: Record<string, CategoryIconKey> = {
  sanitaryware: "sanitary",
  electrical: "electrical",
  plumbing: "plumbing",
  hvac: "hvac",
  flooring: "tiles",
  walls: "wall-finish",
  paints: "paint",
  adhesives: "adhesive",
};

const brands = [
  { name: "GROHE", file: "grohe" },
  { name: "NEPROPLAST", file: "neproplast" },
  { name: "DueGi Rubinetterie", file: "duegi" },
  { name: "American Standard", file: "american-standard" },
  { name: "Grundfos", file: "grundfos" },
  { name: "Hansgrohe", file: "hansgrohe" },
  { name: "Roca", file: "roca" },
  { name: "RAKtherm", file: "raktherm" },
];

/* Surfaces top to bottom: cream · white · cream · white · cream · white · cream (footer is dark). */

export function HomeContent({ isRtl = false }: { isRtl?: boolean }) {
  const t = getMarketing(isRtl);
  const base = isRtl ? "/ar" : "";
  const ar = isRtl;
  const quoteHref = isRtl ? quoteWhatsAppUrl(true) : "/get-quote";
  const quoteExternal = isRtl;
  const ext = quoteExternal ? { target: "_blank", rel: "noopener noreferrer" } : {};

  const sampleRows = [
    { item: ar ? "أنابيب مياه" : "Water pipes", size: "25", sizeUnit: ar ? "مم" : "mm", qty: "120", unit: ar ? "م" : "m" },
    { item: ar ? "بورسلان" : "Porcelain tiles", size: "60×60", sizeUnit: ar ? "سم" : "cm", qty: "80", unit: ar ? "م²" : "m²" },
    { item: ar ? "خلاط مغسلة كروم" : "Chrome basin mixer", size: "", sizeUnit: "", qty: "12", unit: ar ? "قطعة" : "pcs" },
  ];

  const faqItems: FaqItem[] = t.faqs.map((f) => ({
    q: f.q,
    a: (
      <>
        {f.a}
        {f.path ? (
          <>
            {" "}
            <Link prefetch={false} className="ds-link" href={base + f.path}>{f.label}</Link>
          </>
        ) : null}
      </>
    ),
  }));

  return (
    <main id="main-content" className={`ds home ${fontVariables}`} dir={ar ? "rtl" : "ltr"}>
      {/* ── 1 · Hero (cream + blueprint) ── */}
      <section className="ds-section ds-blueprint home-hero" data-surface="cream" id="for-projects" aria-labelledby="home-title">
        <div className="ds-container">
          <div className="home-hero__copy">
            <span className="ds-eyebrow">{t.audience}</span>
            <h1 id="home-title" className="ds-display">
              {ar ? "مواد التأسيس والتشطيب" : "Building materials and finishes"}
              <br />
              <span className="home-hero__accent">{ar ? "لموقع مشروعك" : "for your project site"}</span>
            </h1>
            <p className="ds-body-lg ds-muted home-hero__lead">
              {ar
                ? "أرسل جدول كميات مشروعك إلى بيلد. نراجع المواصفات والتوفّر مع المورّدين، ونقدّم لك عرضًا للمراجعة، ثم ننسّق التسليم إلى موقعك في السعودية بعد الاعتماد."
                : "Send Build your project’s bill of quantities. We check specifications and availability with suppliers, prepare a quote for your review and coordinate delivery to your Saudi project site once you approve."}
            </p>
            <div className="ds-actions home-hero__actions">
              <a className="ds-btn ds-btn--primary" href={quoteHref} {...ext}>
                <span>{ar ? "اطلب عرض سعر على واتساب" : t.quote}</span>
                {ar ? <IconChat size={20} /> : <IconArrow size={20} />}
              </a>
              <a className="ds-btn ds-btn--secondary" href="#catalog">
                <span>{ar ? "تصفّح المواد" : "Browse materials"}</span>
              </a>
            </div>
          </div>

          {/* Journey stage: BOQ → quote → delivery. Illustrative, no prices or dates. */}
          <div className="home-stage" role="img" aria-label={ar ? "مثال توضيحي: جدول كميات، ثم عرض سعر جاهز للمراجعة، ثم تنسيق التوريد إلى الموقع" : "Illustration: a bill of quantities, then a quote ready for review, then delivery coordination to site"}>
            <ul className="home-stage__chips" aria-hidden="true">
              {t.benefits.map((b) => (
                <li key={b}><IconCheck size={16} />{b}</li>
              ))}
            </ul>
            <div className="home-stage__track" aria-hidden="true">
              <div className="stage-card stage-card--boq">
                <div className="stage-card__head">
                  <span className="stage-card__icon"><IconDocument size={20} /></span>
                  <div>
                    <strong>{ar ? "جدول كميات المشروع" : "Project BOQ"}</strong>
                    <small>{t.example}</small>
                  </div>
                </div>
                <ol className="stage-boq">
                  {sampleRows.map((r, i) => (
                    <li key={i}>
                      <span className="stage-boq__item">{r.item}{r.size ? <> <Num>{r.size}</Num> {r.sizeUnit}</> : null}</span>
                      <span className="stage-boq__qty"><Num>{r.qty}</Num> {r.unit}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <span className="stage-link"><IconArrow size={20} /></span>

              <div className="stage-card stage-card--quote">
                <div className="stage-card__head">
                  <span className="stage-card__icon stage-card__icon--accent"><IconCheck size={20} /></span>
                  <div>
                    <strong>{t.quoteReady}</strong>
                    <small>{t.quoteDoc}</small>
                  </div>
                </div>
                <ul className="stage-checks">
                  {t.requestNeeds.map((n) => (
                    <li key={n}><IconCheck size={16} />{n}</li>
                  ))}
                </ul>
              </div>

              <span className="stage-link"><IconArrow size={20} /></span>

              <div className="stage-card stage-card--delivery">
                <div className="stage-card__head">
                  <span className="stage-card__icon"><IconTruck size={20} /></span>
                  <div>
                    <strong>{t.delivery}</strong>
                    <small>{ar ? "إلى موقع المشروع" : "To the project site"}</small>
                  </div>
                </div>
                <ol className="stage-status">
                  {t.statuses.map((s, i) => (
                    <li key={s} data-state={i < 2 ? "done" : "current"}>{s}</li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2 · Catalogue (white) ── */}
      <section className="ds-section home-catalog" data-surface="white" id="catalog" aria-labelledby="materials-title">
        <div className="ds-container">
          <div className="home-head home-head--split">
            <div>
              <span className="ds-eyebrow">{t.materials}</span>
              <h2 id="materials-title" className="ds-h2">{t.catalogTitle}</h2>
            </div>
            <p className="ds-body ds-muted">{ar ? "اختر فئة لطلب تسعيرها على واتساب." : "Choose a category to request pricing."}</p>
          </div>
          <ul className="home-cats">
            {t.categories.map((c) => {
              const Glyph = categoryIcons[categoryIcon[c.id] ?? "tiles"];
              return (
                <li key={c.id}>
                  <a
                    id={`category-${c.id}`}
                    className="home-cat"
                    href={ar ? quoteWhatsAppUrl(true, c.id) : `/get-quote?category=${c.id}`}
                    {...(ar ? { target: "_blank", rel: "noopener noreferrer", "aria-label": `اطلب تسعير ${c.name} على واتساب` } : {})}
                  >
                    <span className="home-cat__icon"><Glyph size={28} /></span>
                    <span className="home-cat__name">{c.name}</span>
                    <span className="home-cat__products">{c.products}</span>
                    <span className="home-cat__go"><IconArrow size={18} /></span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ── 3 · Why Build: zig-zag feature tiles (cream) ── */}
      <section className="ds-section home-features" data-surface="cream" aria-label={ar ? "لماذا بيلد" : "Why Build"}>
        <div className="ds-container home-features__list">
          <article className="home-feature">
            <div className="home-feature__copy">
              <h2 className="ds-h2">{t.features[0].title}</h2>
              <p className="ds-body-lg ds-muted">{t.features[0].body}</p>
              <div className="ds-actions">
                <a className="ds-btn ds-btn--primary" href={quoteHref} {...ext}><span>{t.features[0].link}</span><IconArrow size={20} /></a>
              </div>
            </div>
            <div className="home-tile home-tile--amber" aria-hidden="true">
              <div className="tile-file">
                <span className="tile-file__icon"><IconDocument size={24} /></span>
                <div><strong>{t.file}</strong><small>{t.fileNote}</small></div>
              </div>
              <div className="tile-arrow"><IconArrow size={22} /></div>
              <div className="tile-file tile-file--quote">
                <span className="tile-file__icon"><IconCheck size={24} /></span>
                <div><strong>{t.quoteDoc}</strong><small>{t.lineItems.join(" · ")}</small></div>
              </div>
            </div>
          </article>

          <article className="home-feature home-feature--flip">
            <div className="home-feature__copy">
              <h2 className="ds-h2">{t.features[1].title}</h2>
              <p className="ds-body-lg ds-muted">{t.features[1].body}</p>
              <div className="ds-actions">
                <Link prefetch={false} className="ds-btn ds-btn--secondary" href={`${base}/warranty`}><span>{t.features[1].link}</span><IconArrow size={20} /></Link>
              </div>
            </div>
            <div className="home-tile home-tile--green" aria-hidden="true">
              <div className="tile-spec">
                <div className="tile-spec__brand"><Image src="/images/brands/grohe.webp" alt="" width={140} height={54} sizes="120px" /></div>
                <ul>
                  <li><IconShield size={20} />{t.warrantyDoc}</li>
                  <li><IconCheck size={20} />{t.verified}</li>
                </ul>
                <small>{t.warrantyNote}</small>
              </div>
            </div>
          </article>

          <article className="home-feature">
            <div className="home-feature__copy">
              <h2 className="ds-h2">{t.features[2].title}</h2>
              <p className="ds-body-lg ds-muted">{t.features[2].body}</p>
              <div className="ds-actions">
                <Link prefetch={false} className="ds-btn ds-btn--secondary" href={`${base}/track-request`}><span>{t.features[2].link}</span><IconArrow size={20} /></Link>
              </div>
            </div>
            <div className="home-tile home-tile--mint" aria-hidden="true">
              <div className="tile-track">
                <strong>{t.delivery}</strong>
                <ol>
                  {t.statuses.map((s, i) => (
                    <li key={s} data-state={i < 2 ? "done" : "current"}><span />{s}</li>
                  ))}
                </ol>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* ── 4 · How it works (white + blueprint) ── */}
      <section className="ds-section ds-blueprint home-steps" data-surface="white" id="how-it-works" aria-labelledby="order-title">
        <div className="ds-container">
          <div className="home-head home-head--center">
            <span className="ds-eyebrow">{t.how}</span>
            <h2 id="order-title" className="ds-h2">{t.stepsTitle}</h2>
            <p className="ds-body-lg ds-muted">{t.stepsBody}</p>
          </div>
          <ol className="home-steps__list">
            {t.steps.map((s, i) => (
              <li key={s.title} className="home-step">
                <Num className="home-step__num">{String(i + 1).padStart(2, "0")}</Num>
                <h3 className="ds-h3">{s.title}</h3>
                <p className="ds-body ds-muted">{s.body}</p>
              </li>
            ))}
          </ol>
          <div className="ds-actions home-steps__cta">
            <a className="ds-btn ds-btn--primary" href={quoteHref} {...ext}><span>{t.quote}</span><IconArrow size={20} /></a>
          </div>
        </div>
      </section>

      {/* ── 5 · Brands (cream) ── */}
      <section className="ds-section home-brands" data-surface="cream" aria-labelledby="brands-title">
        <div className="ds-container">
          <div className="home-head home-head--center">
            <h2 id="brands-title" className="ds-h2">{t.brandsTitle}</h2>
            <p className="ds-body ds-muted">{t.brandsBody}</p>
          </div>
        </div>
        <div className="home-marquee">
          <ul className="home-marquee__track">
            {[...brands, ...brands].map((b, i) => (
              <li key={i} aria-hidden={i >= brands.length ? true : undefined}>
                <Image src={`/images/brands/${b.file}.webp`} alt={i >= brands.length ? "" : b.name} width={140} height={54} sizes="140px" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── 6 · FAQ (white) ── */}
      <section className="ds-section home-faq" data-surface="white" id="faq" aria-labelledby="faq-title">
        <div className="ds-container home-faq__grid">
          <div className="home-faq__intro">
            <h2 id="faq-title" className="ds-h2">{t.faqTitle}</h2>
            <p className="ds-body-lg ds-muted">{t.faqBody}</p>
            <div className="home-faq__support">
              <p className="ds-body">{t.faqSupport}</p>
              <a className="ds-btn ds-btn--secondary" href={quoteWhatsAppUrl(isRtl)} target="_blank" rel="noopener noreferrer">
                <span>{t.whatsapp}</span><IconChat size={20} />
              </a>
            </div>
          </div>
          <Faq items={faqItems} />
        </div>
      </section>

      {/* ── 7 · Closing CTA (cream section, dark panel) ── */}
      <section className="ds-section home-close" data-surface="cream" aria-labelledby="close-title">
        <div className="ds-container">
          <div className="ds-section ds-blueprint home-close__panel" data-surface="dark">
            <h2 id="close-title" className="ds-h1">{t.ctaTitle}</h2>
            <p className="ds-body-lg ds-muted">{t.ctaBody}</p>
            <div className="ds-actions">
              <a className="ds-btn ds-btn--primary" href={`https://wa.me/966553771777?text=${encodeURIComponent(t.ctaMessage)}`} target="_blank" rel="noopener noreferrer">
                <span>{t.ctaAction}</span><IconChat size={20} />
              </a>
              <a className="ds-btn ds-btn--secondary" href={quoteHref} {...ext}><span>{t.quote}</span></a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
