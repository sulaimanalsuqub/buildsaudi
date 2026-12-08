import { fontVariables } from "@/lib/fonts";
import site from "@/public/images/placeholders/site.webp";
import warehouse from "@/public/images/placeholders/warehouse.webp";
import delivery from "@/public/images/placeholders/delivery.webp";

import { Button, ButtonLink } from "./button";
import { CategoryCard } from "./category-card";
import { Chip } from "./chip";
import { Faq } from "./faq";
import { categoryIcons, IconArrow, IconCheck, IconChevronDown, type CategoryIconKey } from "./icons";
import { Num, withNums } from "./num";
import { PhotoSlot } from "./photo-slot";
import { QuantityTable } from "./quantity-table";
import { Section, SectionHead } from "./section";

type Lang = "ar" | "en";

/* ── Reference data ── */

const typeScale = [
  { cls: "ds-display", name: "display", spec: "clamp(40px, 6vw, 72px) · 700 · 1.15", ar: "جدول واحد. عرض واحد.", en: "One schedule. One quote." },
  { cls: "ds-h1", name: "h1", spec: "clamp(34px, 4.6vw, 56px) · 700 · 1.2", ar: "مواد مشروعك في عرض سعر واحد", en: "Your project materials in one quote" },
  { cls: "ds-h2", name: "h2", spec: "clamp(26px, 3.2vw, 40px) · 700 · 1.25", ar: "أرسل جدول الكميات", en: "Send your bill of quantities" },
  { cls: "ds-h3", name: "h3", spec: "22px · 600 · 1.35", ar: "أدوات صحية", en: "Sanitary ware" },
  { cls: "ds-body-lg", name: "body-lg", spec: "18px · 1.7", ar: "نسعّر كل بند في الجدول ونرسل لك عرضًا واحدًا يشمل التوريد إلى الموقع.", en: "We price every line in your schedule and send one quote that includes delivery to site." },
  { cls: "ds-body", name: "body", spec: "16px · 1.75 · max 65ch", ar: "تُعرض المواصفة والكمية والوحدة لكل بند، مع حالة التوفر في المستودع.", en: "Each line shows specification, quantity and unit, with warehouse availability." },
  { cls: "ds-eyebrow", name: "label", spec: "13px · 600 · 0.08em (Latin)", ar: "آلية التوريد", en: "How supply works" },
];

const colours: { group: { ar: string; en: string }; items: { token: string; hex: string; ar: string; en: string; contrast: string; dark?: boolean }[] }[] = [
  {
    group: { ar: "الأخضر", en: "Greens" },
    items: [
      { token: "--ds-green-900", hex: "#00251F", ar: "سطح أغمق، مرور الزر الأساسي", en: "Deep surface, primary hover", contrast: "cream 13.9:1", dark: true },
      { token: "--ds-green-800", hex: "#003932", ar: "لون الهوية: عناوين، زر أساسي، سطح غامق", en: "Brand ink: headings, primary, dark surface", contrast: "cream 11.7:1", dark: true },
      { token: "--ds-green-600", hex: "#0F6F5C", ar: "تسميات وروابط على الفاتح", en: "Labels and links on light", contrast: "cream 5.5:1", dark: true },
      { token: "--ds-green-300", hex: "#7CC7B1", ar: "تسميات وروابط على الغامق", en: "Labels and links on dark", contrast: "on green-800 6.5:1" },
    ],
  },
  {
    group: { ar: "الأسطح والمحايدات الدافئة", en: "Surfaces and warm neutrals" },
    items: [
      { token: "--ds-cream", hex: "#F6F4EB", ar: "سطح كريمي", en: "Cream surface", contrast: "surface" },
      { token: "--ds-white", hex: "#FFFFFF", ar: "سطح أبيض", en: "White surface", contrast: "surface" },
      { token: "--ds-warm-200", hex: "#E4E0D3", ar: "حدود وفواصل", en: "Borders and rules", contrast: "non-text" },
      { token: "--ds-warm-500", hex: "#A39D8C", ar: "زخرفي فقط، لا يُستخدم للنص", en: "Decorative only, never text", contrast: "2.5:1 ✕ text", dark: true },
      { token: "--ds-warm-700", hex: "#6B6556", ar: "نص ثانوي وتعليقات", en: "Secondary text, captions", contrast: "cream 5.3:1", dark: true },
      { token: "--ds-ink-muted", hex: "#536760", ar: "نص الفقرات الثانوي", en: "Muted body text", contrast: "cream 5.5:1", dark: true },
    ],
  },
  {
    group: { ar: "لون التمييز: أصفر السلامة (نادر)", en: "Accent: safety amber (rare)" },
    items: [
      { token: "--ds-accent", hex: "#E3A72F", ar: "تعبئة شارة «متوفر»، رقم مهم على الغامق", en: "“In stock” fill, key figure on dark", contrast: "green-800 on it 6.0:1" },
      { token: "--ds-accent-ink", hex: "#8F5A0F", ar: "نفس اللون كنص على الفاتح", en: "Same hue as text on light", contrast: "cream 5.2:1", dark: true },
    ],
  },
];

const spacing = [8, 16, 24, 32, 40, 48, 64, 72, 80, 96, 120];

const categories: { key: CategoryIconKey; ar: string; en: string; specAr: string; specEn: string; stock: boolean }[] = [
  { key: "sanitary", ar: "أدوات صحية", en: "Sanitary ware", specAr: "مثال: مغسلة بورسلين معلّقة 60×45 سم", specEn: "e.g. Wall-hung porcelain basin, 60×45 cm", stock: true },
  { key: "electrical", ar: "كهرباء", en: "Electrical", specAr: "مثال: كيبل نحاس 4 مم² معزول PVC", specEn: "e.g. 4 mm² copper cable, PVC insulated", stock: true },
  { key: "plumbing", ar: "سباكة", en: "Plumbing", specAr: "مثال: أنبوب PPR قطر 25 مم، PN20", specEn: "e.g. PPR pipe, 25 mm, PN20", stock: true },
  { key: "hvac", ar: "تكييف", en: "HVAC", specAr: "مثال: مكيف سبليت 24,000 وحدة حرارية", specEn: "e.g. Split unit, 24,000 BTU", stock: false },
  { key: "tiles", ar: "بلاط", en: "Tiles", specAr: "مثال: بورسلين مطفي 60×120 سم، سماكة 9 مم", specEn: "e.g. Matt porcelain, 60×120 cm, 9 mm", stock: false },
  { key: "wall-finish", ar: "تشطيب جدران", en: "Wall finishing", specAr: "مثال: لوح جبس مقاوم للرطوبة 12.5 مم", specEn: "e.g. Moisture-resistant gypsum board, 12.5 mm", stock: true },
  { key: "paint", ar: "دهانات", en: "Paints", specAr: "مثال: دهان أكريليك داخلي، جالون 3.6 لتر", specEn: "e.g. Interior acrylic, 3.6 L gallon", stock: true },
  { key: "adhesive", ar: "لواصق", en: "Adhesives", specAr: "مثال: لاصق بلاط C2TE، كيس 20 كغ", specEn: "e.g. C2TE tile adhesive, 20 kg bag", stock: false },
];

export function Styleguide({ lang }: { lang: Lang }) {
  const ar = lang === "ar";
  const t = (a: string, e: string) => (ar ? a : e);
  const stock = <Chip tone="stock">{t("متوفر في المستودع", "In stock")}</Chip>;
  const onOrder = <Chip tone="order">{t("حسب الطلب", "Made to order")}</Chip>;

  return (
    <main id="main-content" className={`ds ${fontVariables}`} dir={ar ? "rtl" : "ltr"} lang={lang}>
      {/* 1 · cream + blueprint */}
      <Section surface="cream" blueprint aria-labelledby="sg-title">
        <SectionHead
          as="h1"
          size="display"
          id="sg-title"
          eyebrow={t("نظام التصميم · الإصدار 2", "Design system · v2")}
          title={t("نظام تصميم بيلد", "Build design system")}
          lead={t(
            "الخطوط والألوان والمسافات والمكوّنات في صفحة واحدة. هذه الصفحة مرجع داخلي ولا تظهر في محركات البحث.",
            "Type, colour, spacing and components on one page. Internal reference, hidden from search engines.",
          )}
        >
          <ButtonLink href="#components" icon={<IconArrow size={20} />}>{t("انتقل إلى المكوّنات", "Jump to components")}</ButtonLink>
          <ButtonLink href="#colour" variant="secondary">{t("الألوان", "Colour")}</ButtonLink>
        </SectionHead>
      </Section>

      {/* 2 · white: typography */}
      <Section surface="white" aria-labelledby="sg-type">
        <SectionHead eyebrow={t("الطباعة", "Typography")} id="sg-type" title={t("ثلاثة خطوط، لكل خط دور", "Three typefaces, one job each")} lead={t("العناوين بخط IBM Plex Sans Arabic، والنصوص بخط Vazirmatn، والأرقام والمقاييس بخط IBM Plex Mono.", "Headings in IBM Plex Sans Arabic, text in Vazirmatn, figures and measurements in IBM Plex Mono.")} />
        <div className="sg-fonts">
          <div><span className="sg-meta"><bdi dir="ltr">--font-display · 600/700</bdi></span><p className="ds-h2">بيلد Build</p></div>
          <div><span className="sg-meta"><bdi dir="ltr">--font-body · 400</bdi></span><p className="ds-body-lg">بيلد Build</p></div>
          <div><span className="sg-meta"><bdi dir="ltr">--font-mono · tabular-nums</bdi></span><p className="ds-h2"><Num>1,250.00</Num></p></div>
        </div>
        <div className="sg-scale">
          {typeScale.map((s) => (
            <div key={s.name} className="sg-scale-row">
              <div className="sg-meta"><strong>{s.name}</strong><br /><bdi dir="ltr">{s.spec}</bdi></div>
              <div lang="ar" dir="rtl"><p className={s.cls}>{s.ar}</p></div>
              <div lang="en" dir="ltr"><p className={s.cls}>{s.en}</p></div>
            </div>
          ))}
        </div>
        <div className="sg-note">
          <p className="ds-body ds-muted">
            {t(
              "تباعد الأحرف يُطبّق على النص اللاتيني فقط، لأنه يكسر اتصال الحروف العربية. الأرقام إنجليزية (0-9) في اللغتين.",
              "Letter-spacing applies to Latin only; it breaks Arabic letter joining. Digits are Western (0-9) in both languages.",
            )}
          </p>
          <p className="ds-body-lg">
            {t("مثال: ", "Example: ")}<Num>120</Num> {t("مم", "mm")} · <Num>60×120</Num> {t("سم", "cm")} · <Num>48</Num> {t("قطعة", "pcs")} · <Num>12,480.00</Num> {t("ر.س", "SAR")}
          </p>
        </div>
      </Section>

      {/* 3 · cream: colour */}
      <Section surface="cream" id="colour" aria-labelledby="sg-colour">
        <SectionHead eyebrow={t("اللون", "Colour")} id="sg-colour" title={t("الهوية الحالية، موسّعة", "The existing identity, extended")} lead={t("الأخضر والكريمي هما الأساس. أصفر السلامة لون تمييز نادر: شارة التوفر ورقم مهم فقط.", "Green and cream lead. Safety amber is a rare accent: availability chip and one key figure only.")} />
        {colours.map((g) => (
          <div key={g.group.en} className="sg-swatch-group">
            <h3 className="ds-h3">{ar ? g.group.ar : g.group.en}</h3>
            <div className="sg-swatches">
              {g.items.map((c) => (
                <div key={c.token} className="sg-swatch">
                  <div className="sg-swatch-chip" style={{ background: c.hex }} />
                  <div className="sg-swatch-body">
                    <strong>{ar ? c.ar : c.en}</strong>
                    <Num>{c.hex}</Num>
                    <span className="sg-meta"><bdi dir="ltr">{c.token}</bdi></span>
                    <span className="sg-meta"><bdi dir="ltr">{c.contrast}</bdi></span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </Section>

      {/* 4 · dark: surfaces rule */}
      <Section surface="dark" aria-labelledby="sg-surface">
        <SectionHead eyebrow={t("الأسطح", "Surfaces")} id="sg-surface" title={t("ثلاثة أسطح تتناوب نزولًا", "Three surfaces, alternating down the page")} lead={t("كل قسم يأخذ سطحًا واحدًا: كريمي أو أبيض أو أخضر غامق. يُمنع ثلاثة أقسام متتالية بنفس السطح.", "Each section takes one surface: cream, white or dark green. Never three in a row on the same surface.")}>
          <ButtonLink href="#components">{t("زر أساسي على الغامق", "Primary on dark")}</ButtonLink>
          <ButtonLink href="#components" variant="secondary">{t("زر ثانوي", "Secondary")}</ButtonLink>
        </SectionHead>
        <div className="sg-surface-strip" aria-hidden="true">
          <span data-s="cream">cream</span><span data-s="white">white</span><span data-s="cream">cream</span><span data-s="dark">dark</span><span data-s="white">white</span>
        </div>
        <p className="ds-body ds-muted sg-gap">
          {t("الفحص الآلي في lib/ds/surface-rhythm.ts. الشبكة الهندسية تظهر في الهيرو وقسم آلية التوريد فقط.", "Automated check: lib/ds/surface-rhythm.ts. The blueprint grid appears in the hero and supply-process sections only.")}
          {" "}<Chip tone="stock">{t("متوفر", "In stock")}</Chip> <Chip tone="order">{t("حسب الطلب", "Made to order")}</Chip>
        </p>
      </Section>

      {/* 5 · white: spacing */}
      <Section surface="white" aria-labelledby="sg-space">
        <SectionHead eyebrow={t("المسافات", "Spacing")} id="sg-space" title={t("شبكة 8 بكسل لكل شيء", "An 8px grid for everything")} lead={t("حشوة القسم 120 بكسل على الشاشات الكبيرة و72 على الجوال. 16 بين العنوان والنص، و32 بين النص والزر.", "Section padding is 120px on desktop and 72px on mobile. 16px from heading to text, 32px from text to action.")} />
        <div className="sg-space">
          {spacing.map((s) => (
            <div key={s} className="sg-space-row">
              <span className="sg-meta"><Num>{s}px</Num></span>
              <span className="sg-space-bar" style={{ inlineSize: s * 3 }} />
            </div>
          ))}
        </div>
        <div className="sg-measure">
          <span className="sg-meta"><bdi dir="ltr">--ds-measure · 65ch</bdi></span>
          <p className="ds-body">
            {t(
              "هذه الفقرة محدودة بعرض 65 حرفًا تقريبًا. السطر الطويل يتعب العين ويضيّع القارئ عند الانتقال للسطر التالي، لذلك لا تمتد أي فقرة بعرض الشاشة. الحاوية بعرض 1200 بكسل بهوامش 24 بكسل على الجوال.",
              "This paragraph is capped at roughly 65 characters. Long lines tire the eye and lose the reader on the return sweep, so no paragraph spans the full screen. The container is 1200px with 24px gutters on mobile.",
            )}
          </p>
        </div>
      </Section>

      {/* 6 · cream: buttons, chips */}
      <Section surface="cream" id="components" aria-labelledby="sg-buttons">
        <SectionHead eyebrow={t("المكوّنات", "Components")} id="sg-buttons" title={t("أزرار تُقرأ كإجراء", "Buttons that read as actions")} lead={t("ارتفاع 56، حشوة أفقية 28، زوايا 12، وزن 600. عند المرور يغمق اللون ويرتفع الزر 1 بكسل.", "56px tall, 28px inline padding, 12px corners, weight 600. Hover darkens and lifts 1px.")} />
        <div className="ds-actions">
          <Button icon={<IconArrow size={20} />}>{t("اطلب عرض سعر", "Request a quote")}</Button>
          <Button variant="secondary">{t("تتبّع طلبك", "Track a request")}</Button>
          <Button disabled>{t("غير متاح", "Disabled")}</Button>
        </div>
        <div className="ds-actions">
          {stock}
          {onOrder}
        </div>
      </Section>

      {/* 7 · white: category cards */}
      <Section surface="white" aria-labelledby="sg-cards">
        <SectionHead eyebrow={t("بطاقة فئة", "Category card")} id="sg-cards" title={t("فئة واحدة، مواصفة حقيقية", "One category, a real specification")} lead={t("أيقونة خطية فوق العنوان، ومثال مواصفة بدل الوصف العام. عند المرور تصبح الخلفية كريمية ويتحرك السهم.", "Line icon above the title and a real spec instead of a generic blurb. Hover turns the card cream and moves the arrow.")} />
        <div className="sg-cards">
          {categories.map((c) => (
            <CategoryCard
              key={c.key}
              icon={c.key}
              title={ar ? c.ar : c.en}
              spec={withNums(ar ? c.specAr : c.specEn)}
              href="#components"
              action={t("اطلب تسعير الفئة", "Request pricing")}
              status={c.stock ? stock : onOrder}
            />
          ))}
        </div>
      </Section>

      {/* 8 · cream: BOQ table */}
      <Section surface="cream" aria-labelledby="sg-table">
        <SectionHead eyebrow={t("جدول الكميات", "Bill of quantities")} id="sg-table" title={t("أرقام مصطفّة تُقرأ بنظرة", "Aligned figures, read at a glance")} lead={t("رأس أخضر غامق، وأرقام بخط mono وعرض ثابت، وتظليل خفيف جدًا للصفوف المتناوبة.", "Dark green header, mono tabular figures, very faint alternate rows.")} />
        <div className="sg-gap">
          <QuantityTable
            locale={lang}
            caption={t("مثال توضيحي لجدول كميات، وليس عرض سعر.", "Illustrative schedule, not a quote.")}
            headers={{ index: "#", item: t("البند", "Item"), spec: t("المواصفة", "Specification"), qty: t("الكمية", "Qty"), status: t("الحالة", "Status") }}
            rows={[
              { item: t("بلاط بورسلين", "Porcelain tile"), spec: withNums(t("مطفي 60×120 سم، 9 مم", "Matt, 60×120 cm, 9 mm")), qty: 1250, unit: t("م²", "m²"), status: onOrder },
              { item: t("لاصق بلاط", "Tile adhesive"), spec: withNums(t("C2TE، كيس 20 كغ", "C2TE, 20 kg bag")), qty: 310, unit: t("كيس", "bags"), status: stock },
              { item: t("أنبوب PPR", "PPR pipe"), spec: withNums(t("قطر 25 مم، PN20", "25 mm, PN20")), qty: 480, unit: t("م.ط", "lm"), status: stock },
              { item: t("مغسلة معلّقة", "Wall-hung basin"), spec: withNums(t("بورسلين 60×45 سم", "Porcelain, 60×45 cm")), qty: 48, unit: t("قطعة", "pcs"), status: stock },
              { item: t("دهان أكريليك", "Acrylic paint"), spec: withNums(t("داخلي، 3.6 لتر", "Interior, 3.6 L")), qty: 96, unit: t("جالون", "gal"), status: stock },
            ]}
          />
        </div>
      </Section>

      {/* 9 · white: FAQ + icons */}
      <Section surface="white" aria-labelledby="sg-faq">
        <div className="sg-two">
          <div>
            <SectionHead eyebrow={t("الأسئلة الشائعة", "FAQ")} id="sg-faq" title={t("سهم يدور، لا علامة +", "A rotating chevron, not a plus")} />
            <div className="sg-gap">
              <Faq
                items={[
                  { q: t("كم يستغرق عرض السعر؟", "How long does a quote take?"), a: t("نص تجريبي. الإجابة الفعلية تُكتب في المرحلة 3.", "Placeholder. Real answer is written in phase 3.") },
                  { q: t("هل التوريد يشمل الموقع؟", "Does supply include delivery to site?"), a: t("نص تجريبي يوضّح الانزلاق خلال 200 مللي ثانية.", "Placeholder showing the 200ms slide.") },
                  { q: t("ما الضمان على المواد؟", "What warranty covers the materials?"), a: t("نص تجريبي.", "Placeholder.") },
                ]}
              />
            </div>
          </div>
          <div>
            <SectionHead eyebrow={t("الأيقونات", "Icons")} title={t("مرسومة لبيلد", "Drawn for Build")} as="h2" size="h3" lead={t("مقاس 24، سمك 1.5، بلون النص المحيط.", "24px grid, 1.5px stroke, current colour.")} />
            <div className="sg-icons">
              {(Object.keys(categoryIcons) as CategoryIconKey[]).map((k) => {
                const G = categoryIcons[k];
                return (
                  <div key={k} className="sg-icon"><G size={32} /><span className="sg-meta">{k}</span></div>
                );
              })}
              <div className="sg-icon"><IconArrow size={32} /><span className="sg-meta">arrow</span></div>
              <div className="sg-icon"><IconChevronDown size={32} /><span className="sg-meta">chevron</span></div>
              <div className="sg-icon"><IconCheck size={32} /><span className="sg-meta">check</span></div>
            </div>
          </div>
        </div>
      </Section>

      {/* 10 · cream: photos */}
      <Section surface="cream" aria-labelledby="sg-photo">
        <SectionHead eyebrow={t("الصور", "Photography")} id="sg-photo" title={t("صور حقيقية بنسبة 4:3", "Real photographs at 4:3")} lead={t("أماكن محجوزة حتى تصل صور مواقع العمل والمستودع والتوصيل. القائمة في docs/design-system/PHOTO-SHOTLIST.md.", "Reserved slots until site, warehouse and delivery photos arrive. Shot list: docs/design-system/PHOTO-SHOTLIST.md.")} />
        <div className="sg-photos">
          <PhotoSlot src={site} alt={t("صورة مؤقتة: توريد في موقع عمل", "Placeholder: delivery on site")} caption={t("موقع عمل", "Job site")} sizes="(min-width: 1024px) 380px, 100vw" />
          <PhotoSlot src={warehouse} alt={t("صورة مؤقتة: مخزون المستودع", "Placeholder: warehouse stock")} caption={t("المستودع", "Warehouse")} sizes="(min-width: 1024px) 380px, 100vw" />
          <PhotoSlot src={delivery} alt={t("صورة مؤقتة: تنزيل شاحنة", "Placeholder: truck unloading")} caption={t("التوصيل", "Delivery")} sizes="(min-width: 1024px) 380px, 100vw" />
        </div>
      </Section>

      {/* 11 · dark: closing CTA sample */}
      <Section surface="dark" blueprint aria-labelledby="sg-cta">
        <SectionHead eyebrow={t("دعوة ختامية", "Closing call to action")} id="sg-cta" title={t("أرسل جدولك اليوم", "Send your schedule today")} lead={t("نموذج للقسم الختامي قبل الفوتر. النص النهائي في المرحلة 3.", "Sample of the closing section before the footer. Final copy in phase 3.")}>
          <ButtonLink href="#components" icon={<IconArrow size={20} />}>{t("اطلب عرض سعر", "Request a quote")}</ButtonLink>
        </SectionHead>
        <p className="ds-h1 sg-gap"><Num><span style={{ color: "var(--ds-accent)" }}>24</span></Num> <span className="ds-body-lg ds-muted">{t("مثال: رقم مهم بلون التمييز على السطح الغامق", "Sample: key figure in the accent on the dark surface")}</span></p>
      </Section>
    </main>
  );
}
