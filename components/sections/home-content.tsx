import Link from 'next/link';
import { ArrowUpRight, PackageCheck, ShieldCheck } from 'lucide-react';
import { getMarketing } from '@/lib/dictionaries/marketing';
import { quoteWhatsAppUrl } from '@/lib/quote-whatsapp';
import { BrandDirectory } from './brand-directory';
import { Faq, CtaBand } from '@/components/marketing/sections';
import { SupplyJourney } from '@/components/marketing/supply-journey';

export function HomeContent({ isRtl = false }: { isRtl?: boolean }) {
  const t = getMarketing(isRtl);
  const base = isRtl ? '/ar' : '';
  return (
    <main id="main-content" className="marketing-home project-home materials-home" dir={isRtl ? 'rtl' : 'ltr'}>
      <section className="materials-hero" id="for-projects">
        <div className="marketing-container">
          <div className="procurement-hero">
            <div className="procurement-intro">
              <h1>{isRtl ? 'مواد التأسيس والتشطيب' : 'Building materials and finishes'}<br />{isRtl ? 'لموقع مشروعك' : 'for your project site'}</h1>
              <p>{isRtl ? 'أرسل جدول كميات مشروعك إلى بيلد. نراجع المواصفات والتوفّر مع المورّدين، ونقدّم لك عرضًا للمراجعة، ثم ننسّق التسليم إلى موقعك في السعودية بعد الاعتماد.' : 'Send Build your project’s bill of quantities. We check specifications and availability with suppliers, prepare a quote for your review and coordinate delivery to your Saudi project site once you approve.'}</p>
              <div className="procurement-actions">
                <Link href={isRtl ? quoteWhatsAppUrl(true) : '/get-quote'}>{isRtl ? 'اطلب عرض سعر على واتساب' : t.quote}<ArrowUpRight size={19} className="direction-icon" aria-hidden="true" /></Link>
                <a href="#catalog">{isRtl ? "تصفّح المواد" : "Browse materials"}</a>
              </div>
            </div>
            <aside className="quantity-sheet">
              <h2>{isRtl ? "مثال لجدول الكميات" : "Sample bill of quantities"}</h2>
              <table>
                <thead><tr><th scope="col">{isRtl ? "الصنف والمواصفة" : "Item and specification"}</th><th scope="col">{isRtl ? "الكمية" : "Quantity"}</th></tr></thead>
                <tbody>
                  <tr><td>{isRtl ? "أنابيب مياه ٢٥ مم" : "25 mm water pipes"}</td><td>{isRtl ? "١٢٠ م" : "120 m"}</td></tr>
                  <tr><td>{isRtl ? "بورسلان ٦٠ × ٦٠ سم" : "60 × 60 cm porcelain tiles"}</td><td>{isRtl ? "٨٠ م²" : "80 m²"}</td></tr>
                  <tr><td>{isRtl ? "خلاط مغسلة كروم" : "Chrome basin mixer"}</td><td>{isRtl ? "١٢ قطعة" : "12 units"}</td></tr>
                </tbody>
              </table>
              <p>{isRtl ? "أرسل جدولك مع موقع التسليم والموعد المطلوب." : "Include the delivery location and required date with your schedule."}</p>
            </aside>
          </div>
          <div id="catalog" className="materials-catalog" aria-labelledby="materials-title">
            <div className="materials-catalog-heading"><h2 id="materials-title">{t.catalogTitle}</h2>{isRtl && <p>اختر فئة لطلب تسعيرها على واتساب.</p>}{!isRtl && <a href="#how-it-works">{t.how}<ArrowUpRight size={16} className="direction-icon" aria-hidden="true" /></a>}</div>
            <div className="materials-grid">
              {t.categories.map(category => (
                <Link key={category.id} id={`category-${category.id}`} href={isRtl ? quoteWhatsAppUrl(true, category.id) : `/get-quote?category=${category.id}`} aria-label={isRtl ? `اطلب تسعير ${category.name} على واتساب` : undefined} prefetch={false} className="trade-entry">
                  <div><h3>{category.name}</h3><p>{category.products}</p></div>
                  <ArrowUpRight size={18} className="direction-icon" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
      <BrandDirectory isRtl={isRtl} />
      <SupplyJourney t={t} base={base} />
      {!isRtl && <section className="materials-service marketing-container" aria-label="Build services">
        <Link href={`${base}/warranty`} className="materials-service-link"><ShieldCheck size={34} strokeWidth={1.4} aria-hidden="true" /><div><h2>What does the warranty cover?</h2><p>{t.warrantyNote}</p><span>{t.trustLink}<ArrowUpRight size={18} className="direction-icon" aria-hidden="true" /></span></div></Link>
        <Link href={`${base}/register`} className="materials-service-link"><PackageCheck size={34} strokeWidth={1.4} aria-hidden="true" /><div><h2>{t.features[3].title}</h2><p>{t.features[3].body}</p><span>{t.features[3].link}<ArrowUpRight size={18} className="direction-icon" aria-hidden="true" /></span></div></Link>
      </section>}
      <Faq t={t} base={base} />
      {!isRtl && <CtaBand t={t} />}
    </main>
  );
}
