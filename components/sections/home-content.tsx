import Link from 'next/link';
import { ArrowUpRight, FileUp, PackageCheck, ShieldCheck, MessageCircle, ArrowRight, Layers, ClipboardList, Truck } from 'lucide-react';
import { getMarketing } from '@/lib/dictionaries/marketing';
import { BrandMarquee } from './brand-marquee';
import { categoryIcons, Faq, CtaBand } from '@/components/marketing/sections';
import { SupplyJourney } from '@/components/marketing/supply-journey';

export function HomeContent({ isRtl = false }: { isRtl?: boolean }) {
  const t = getMarketing(isRtl);
  const base = isRtl ? '/ar' : '';
  return (
    <main id="main-content" className="marketing-home project-home materials-home" dir={isRtl ? 'rtl' : 'ltr'}>
      <section className="materials-hero" id="for-projects">
        <div className="marketing-container">
          <div className="materials-intro">
            <p className="!mb-4 !text-sm font-semibold tracking-wide">{isRtl ? 'توريد مواد البناء للمشاريع' : 'Construction procurement for projects'}</p>
            <h1>{isRtl ? 'كل ما يحتاجه مشروعك.' : 'Everything your project needs.'}<br /><span>{isRtl ? 'من مصدر واحد.' : 'From one source.'}</span></h1>
            <p>{isRtl ? 'أرسل جدول الكميات، واحصل على عرض توريد يجمع احتياجات مشروعك من الموردين إلى موقع العمل.' : 'Send your bill of quantities and get a consolidated supply quotation, from suppliers to your project site.'}</p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link href={`${base}/get-quote`} prefetch={false} className="inline-flex min-h-12 items-center gap-3 rounded-full bg-neutral-900 px-7 py-3 font-semibold !text-white transition hover:bg-neutral-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
                {t.quote}<ArrowUpRight size={20} className="direction-icon" aria-hidden="true" />
              </Link>
              <a href="#how-it-works" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-current px-6 py-3 font-semibold">{t.how}<ArrowRight size={18} className="direction-icon" aria-hidden="true" /></a>
            </div>
          </div>
          <div className="mx-auto mb-10 grid max-w-5xl grid-cols-1 gap-3 sm:grid-cols-3" aria-label={isRtl ? 'مزايا التوريد' : 'Procurement benefits'}>
            {[
              { Icon: Layers, title: isRtl ? 'مصدر واحد للمواد' : 'One sourcing partner', body: isRtl ? 'احتياجات متعددة عبر جهة توريد واحدة.' : 'Multiple material needs through one sourcing partner.' },
              { Icon: ClipboardList, title: isRtl ? 'عرض توريد واضح' : 'Clear supply quotation', body: isRtl ? 'راجع تفاصيل المواد والأسعار قبل الاعتماد.' : 'Review material details and pricing before approval.' },
              { Icon: Truck, title: isRtl ? 'إلى موقع المشروع' : 'To your project site', body: isRtl ? 'تنسيق التوريد والتوصيل حسب متطلبات المشروع.' : 'Supply and delivery coordinated around project requirements.' },
            ].map(({ Icon, title, body }) => (
              <div key={title} className="rounded-2xl border border-current/10 bg-white/5 p-5">
                <Icon size={26} strokeWidth={1.5} aria-hidden="true" />
                <h2 className="mt-4 text-lg font-semibold">{title}</h2>
                <p className="mt-2 text-sm leading-relaxed opacity-75">{body}</p>
              </div>
            ))}
          </div>
          <div id="catalog" className="materials-catalog" aria-labelledby="materials-title">
            <div className="materials-catalog-heading"><h2 id="materials-title">{t.catalogTitle}</h2><a href="#how-it-works">{t.how}<ArrowUpRight size={16} className="direction-icon" aria-hidden="true" /></a></div>
            <div className="materials-grid">
              <Link href={`${base}/get-quote`} className="materials-start" prefetch={false}>
                <FileUp size={40} strokeWidth={1.3} aria-hidden="true" />
                <h2>{t.boqTitle}</h2><p>{t.boqBody}</p>
                <span className="materials-start-action">{t.quote}<ArrowUpRight size={20} className="direction-icon" aria-hidden="true" /></span>
                <small>{t.boqFormats}</small>
              </Link>
              {t.categories.map((category, index) => {
                const Icon = categoryIcons[index];
                return <Link key={category.id} id={`category-${category.id}`} href={`${base}/get-quote#materials-heading`} prefetch={false} className={`material-tile material-tile-${index}`}>
                  <div className="material-tile-heading"><h3>{category.name}</h3><ArrowUpRight size={20} className="direction-icon" aria-hidden="true" /></div>
                  <p>{category.products}</p>
                  <Icon className="material-tile-icon" size={64} strokeWidth={1.2} aria-hidden="true" />
                  <span className="material-tile-action">{t.categoryQuote}</span>
                </Link>;
              })}
            </div>
          </div>
          <div className="materials-help"><span>{t.existing} <Link href={`${base}/track-request`}>{t.track}</Link></span><a href={`https://wa.me/966553771777?text=${encodeURIComponent(t.waMessage)}`} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} aria-hidden="true" />{t.whatsapp}</a></div>
        </div>
      </section>
      <BrandMarquee isRtl={isRtl} />
      <SupplyJourney t={t} />
      <section className="materials-service marketing-container" aria-label={isRtl ? 'خدمات بيلد' : 'Build services'}>
        <Link href={`${base}/warranty`} className="materials-service-link"><ShieldCheck size={34} strokeWidth={1.4} aria-hidden="true" /><div><h2>{isRtl ? 'وضوح قبل الاعتماد' : 'Clarity before approval'}</h2><p>{t.warrantyNote}</p><span>{t.trustLink}<ArrowUpRight size={18} className="direction-icon" aria-hidden="true" /></span></div></Link>
        <Link href={`${base}/register`} className="materials-service-link"><PackageCheck size={34} strokeWidth={1.4} aria-hidden="true" /><div><h2>{t.features[3].title}</h2><p>{t.features[3].body}</p><span>{t.features[3].link}<ArrowUpRight size={18} className="direction-icon" aria-hidden="true" /></span></div></Link>
      </section>
      <Faq t={t} />
      <CtaBand t={t} base={base} />
    </main>
  );
}
