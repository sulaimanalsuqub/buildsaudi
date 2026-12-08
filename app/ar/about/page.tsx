import Link from "next/link";
import { LegalPageContent, H2, P } from "@/components/sections/legal-page-content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  lang: "ar",
  path: "/ar/about",
  title: "عن بيلد | مورد مواد التأسيس والتشطيب",
  description: "تعرّف على المواد التي يورّدها بيلد للمشاريع في السعودية وكيف ننسّق عرض السعر والتسليم وخدمة ما بعد الشراء.",
});

export default function ArabicAboutPage() {
  return (
    <LegalPageContent current="about" title="عن بيلد" isRtl>
      <div className="border-s-4 border-brand-accent ps-5">
        <h2 className="type-section-title">مورد مواد التأسيس والتشطيب</h2>
        <P>نخدم المقاولين والمطورين وأصحاب المشاريع في السعودية. يتولى فريق بيلد مراجعة بنود جدول الكميات مع المورّدين وتنسيق التسليم بعد اعتمادك للعرض. يبقى لديك مرجع واحد لمتابعة الطلب.</P>
      </div>

      <H2>ما المواد التي تورّدها بيلد؟</H2>
      <P>في مرحلة التأسيس، نوفّر مواد السباكة والكهرباء والتكييف والعزل. وفي مرحلة التشطيب، نساعدك في اختيار الأدوات الصحية والإنارة والبلاط والدهانات حسب مواصفات مشروعك وتوفّر الأصناف.</P>
      <Link className="underline underline-offset-4" href="/ar#catalog">تصفّح فئات المواد</Link>

      <H2>ما الذي تراجعه قبل اعتماد العرض؟</H2>
      <P>طابق اسم كل صنف ومواصفاته وكميته مع جدول مشروعك. راجع السعر والتوفّر وشروط التوريد، ووضّح لنا أي اشتراط يخص العلامة التجارية أو موقع التسليم قبل الاعتماد.</P>

      <H2>كيف تصل المواد إلى الموقع؟</H2>
      <P>ننسّق الشحن من المورّد مباشرة أو عبر شريك نقل، بحسب نوع المواد وموقع المشروع. وإذا احتاج طلبك توريدًا من خارج المملكة، نراجع معك شروط الشحن والتسليم الخاصة بالعرض.</P>
      <Link className="underline underline-offset-4" href="/ar/track-request">تابع حالة طلبك</Link>

      <H2>من يتابع الطلب بعد الشراء؟</H2>
      <P>تواصل مع فريق بيلد برقم الطلب أو الفاتورة. وإذا كان سؤالك عن الضمان، نساعدك في تحديد الجهة المسؤولة عن الصنف والخطوة التالية.</P>
      <div className="flex flex-wrap items-center gap-5">
        <Link className="build-button" href="/ar/warranty">اطّلع على سياسة الضمان</Link>
        <a className="underline underline-offset-4" href="mailto:cs@build.sa"><bdi>cs@build.sa</bdi></a>
      </div>
    </LegalPageContent>
  );
}
