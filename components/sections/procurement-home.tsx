import Image from "next/image";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpLeft,
  ArrowUpRight,
  MessageCircle,
} from "lucide-react";
import { getMarketing } from "@/lib/dictionaries/marketing";
import { quoteWhatsAppUrl } from "@/lib/quote-whatsapp";
import { getSupplyRange } from "@/lib/supply-range";
import { SupplyRoute } from "./supply-route";
import "@/app/styles/procurement.css";

const brands = {
  grohe: "GROHE",
  neproplast: "NEPROPLAST",
  duegi: "DueGi Rubinetterie",
  "american-standard": "American Standard",
  grundfos: "Grundfos",
  hansgrohe: "Hansgrohe",
  roca: "Roca",
  raktherm: "RAKtherm",
};

const external = { target: "_blank", rel: "noopener noreferrer" };

export function HomeContent({ isRtl = false }: { isRtl?: boolean }) {
  const say = (ar: string, en: string) => (isRtl ? ar : en);
  const t = getMarketing(isRtl);
  const base = isRtl ? "/ar" : "";
  const quote = base + "/get-quote";
  const whatsapp = quoteWhatsAppUrl(isRtl);
  const { trades, enquiries, legacy } = getSupplyRange(isRtl);
  const Forward = isRtl ? ArrowLeft : ArrowRight;
  const ExternalArrow = isRtl ? ArrowUpLeft : ArrowUpRight;
  const action = (href: string, label: string, primary = false) => {
    const Icon =
      href === "#catalog"
        ? ArrowDown
        : href === whatsapp
          ? MessageCircle
          : Forward;
    return (
      <a
        className={primary ? "bf-button" : "bf-link"}
        href={href}
        {...(href === whatsapp ? external : {})}
      >
        {label}
        <Icon aria-hidden />
      </a>
    );
  };
  return (
    <main id="main-content" className="bf" dir={isRtl ? "rtl" : "ltr"}>
      <section
        id="for-projects"
        className="bf-hero bf-dark"
        aria-labelledby="home-title"
      >
        <div className="bf-wrap">
          <div className="bf-intro">
            <h1 id="home-title">
              {say("من قائمة المواد", "From your BOQ")}
              <br />
              <span>{say("إلى موقع مشروعك.", "to your site.")}</span>
            </h1>
            <p>
              {say(
                "نورّد مواد التأسيس والتشطيب لمشاريعك في السعودية، من مراجعة المواصفات إلى تنسيق التسليم.",
                "We source building materials for projects across Saudi Arabia, from specification review to site delivery.",
              )}
            </p>
            <div className="bf-actions">
              {action(quote, t.quote, true)}
              {action("#catalog", say("تصفّح المواد", "Explore materials"))}
            </div>
          </div>
          <Image
            className="bf-site"
            src="/flow/construction.svg"
            alt=""
            width={768}
            height={640}
            unoptimized
            priority
          />
        </div>
      </section>

      <section
        id="catalog"
        className="bf-wrap bf-catalog"
        aria-labelledby="materials-title"
      >
        <div className="bf-heading">
          <h2 id="materials-title">{t.catalogTitle}</h2>
          {action(whatsapp, t.whatsapp)}
        </div>
        <div className="bf-products">
          {trades.map((c) => {
            const whatsappQuote = isRtl && c.id !== "fire";
            const Arrow = whatsappQuote ? ExternalArrow : Forward;
            return (
              <a
                className="bf-product"
                key={c.id}
                id={"category-" + c.id}
                href={whatsappQuote ? whatsapp : quote + "?category=" + c.id}
                {...(whatsappQuote ? external : {})}
              >
                <Image
                  src={"/flow/" + c.id + ".svg"}
                  alt=""
                  width={96}
                  height={96}
                  unoptimized
                />
                <h3>{c.name}</h3>
                <Arrow aria-hidden />
                <p>{c.products}</p>
                <span className="sr-only">
                  {whatsappQuote ? t.whatsapp : t.categoryQuote}
                </span>
              </a>
            );
          })}
        </div>
        <div className="bf-availability">
          {enquiries.map((c) => (
            <div key={c.id} id={"category-" + c.id}>
              <h3>{c.name}</h3>
              {action(
                isRtl ? whatsapp : quote + "?category=" + c.id,
                say("استفسر عن التوفر", "Check availability"),
              )}
            </div>
          ))}
          {legacy.map((c) => (
            <div key={c.id} id={"category-" + c.id}>
              <h3>{c.name}</h3>
              <p>
                {say(
                  "هذا القسم غير متوفر حاليًا.",
                  "This range is currently unavailable.",
                )}
              </p>
            </div>
          ))}
        </div>
      </section>
      <SupplyRoute ar={isRtl} />
      <section
        className="bf-wrap bf-pad bf-guidance"
        aria-labelledby="spec-title"
      >
        <div className="bf-overview">
          <h2 id="spec-title">
            {say("المواصفة أولًا.", "Specifications first.")}
          </h2>
          <p>
            {say(
              "أرسل جدول الكميات مع الموديلات والمقاسات المعتمدة وموقع المشروع. نوضّح لك مواصفات كل صنف وأي فرق في البدائل قبل الشراء.",
              "Send your quantities, approved models and sizes, and the site location. We explain the specifications and any differences in alternatives before you buy.",
            )}
          </p>
          {action(base + "/about", say("عن بيلد", "About BUILD"))}
        </div>
        <div className="bf-questions">
          <details>
            <summary>
              {say(
                "مصدر المنتج ووثائق المصنّع",
                "Product source and documentation",
              )}
            </summary>
            <p>
              {say(
                "حدّد النشرات الفنية ووثائق المطابقة التي يطلبها الاستشاري. نراجع مع المورّد مصدر الصنف وما يتوفر من وثائق للموديل المقترح.",
                "Tell us which datasheets and conformity documents your consultant requires. We check the product source and available documentation with the supplier.",
              )}
            </p>
          </details>
          <details>
            <summary>
              {say("الضمان قبل الشراء", "Warranty before purchase")}
            </summary>
            <p>
              {say(
                "تختلف الجهة الضامنة ومدة التغطية حسب الصنف. أرسل اسم المنتج أو رقم الموديل للاستفسار عن شروط الضمان قبل الشراء.",
                "Coverage varies by item. Share the product or model number to check the warranty provider and terms before purchase.",
              )}
            </p>
            {action(base + "/warranty", say("سياسة الضمان", "Warranty policy"))}
          </details>
          <details>
            <summary>
              {say(
                "التوريد حسب مراحل التنفيذ",
                "Scheduling deliveries in batches",
              )}
            </summary>
            <p>
              {say(
                "حدّد مسؤول الاستلام وتعليمات الدخول والوقت المناسب لكل دفعة. ننسّق مع المورّدين وفريق الموقع وفق جاهزية المبنى وشروط العرض.",
                "Tell us the site contact, access instructions and preferred dates. We coordinate deliveries with suppliers and your team according to the agreed terms.",
              )}
            </p>
            {action(base + "/track-request", t.track)}
          </details>
          <details>
            <summary>
              {say(
                "بعد الاستلام ومتابعة الضمان",
                "After delivery and warranty support",
              )}
            </summary>
            <p>
              {say(
                "إذا لاحظت نقصًا أو تلفًا، أرسل رقم الطلب وصور الأصناف المتأثرة. نساعدك في متابعة طلب الضمان مع المصنّع أو الوكيل أو المورّد وفق شروط التغطية.",
                "For shortages or damage, send your reference and photos of the affected items. We help you follow up with the warranty provider under the terms of your cover.",
              )}
            </p>
            {action(whatsapp, t.whatsapp)}
          </details>
        </div>
      </section>
      <section className="bf-brands bf-pad" aria-labelledby="brands-title">
        <div className="bf-wrap">
          <div className="bf-heading">
            <h2 id="brands-title">
              {say("العلامات التجارية", "Brands we source")}
            </h2>
            <p>
              {say(
                "نحدّد العلامات والموديلات المتاحة في العرض حسب مواصفات المشروع.",
                "We confirm available brands and models in your quotation against your project specifications.",
              )}
            </p>
          </div>
          <ul>
            {Object.entries(brands).map(([file, name]) => (
              <li key={file}>
                <Image
                  src={`/images/brands/${file}.webp`}
                  alt={name}
                  width={150}
                  height={68}
                />
              </li>
            ))}
          </ul>
        </div>
      </section>
      <aside className="bf-suppliers" aria-labelledby="supplier-title">
        <div className="bf-wrap bf-heading">
          <h2 id="supplier-title">
            {say("تورّد مواد للمشاريع؟", "Supply project materials?")}
          </h2>
          {action(base + "/register", t.features[3].link)}
        </div>
      </aside>
      <section
        className="bf-dark bf-pad bf-close"
        aria-labelledby="close-title"
      >
        <div className="bf-wrap">
          <h2 id="close-title">
            {say("عندك قائمة مواد؟", "Have a materials list?")}
            <br />
            <span>{say("أرسلها لفريق بيلد.", "Send it to BUILD.")}</span>
          </h2>
          <div className="bf-actions">
            {action(quote, t.quote, true)}
            {action(whatsapp, t.whatsapp)}
          </div>
        </div>
      </section>
    </main>
  );
}
