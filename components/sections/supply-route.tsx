"use client";

import Image from "next/image";
import { ArrowDown, ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";

const stages = [
  {
    id: "boq",
    ar: [
      "جدول الكميات",
      "نراجع قائمة المواد والكميات ووحدات القياس، ونحدّد معك البنود المطلوب تسعيرها.",
    ],
    en: [
      "Bill of quantities",
      "We review your list, quantities and units, then confirm which items you need priced.",
    ],
  },
  {
    id: "specification",
    ar: [
      "المواصفات",
      "نطابق المقاسات والموديلات والعلامات التجارية مع المواصفات المعتمدة لمشروعك.",
    ],
    en: [
      "Specifications",
      "We check sizes, models and approved brands against the project specifications.",
    ],
  },
  {
    id: "sourcing",
    ar: [
      "مصادر التوريد",
      "نتحقق من التوفّر ومدة التوريد مع المورّدين، ونوضّح الفروقات إذا اقترحنا بديلًا.",
    ],
    en: [
      "Sourcing",
      "We check availability and lead times with suppliers and explain how any proposed alternatives differ.",
    ],
  },
  {
    id: "quotation",
    ar: [
      "عرض السعر",
      "نبيّن سعر كل بند وكميته وشروط التسليم، لتراجع العرض قبل الاعتماد.",
    ],
    en: [
      "Quotation",
      "Review line prices, quantities and delivery terms before approving your quotation.",
    ],
  },
  {
    id: "delivery",
    ar: [
      "التسليم",
      "بعد اعتماد العرض، نتفق مع مسؤول الموقع على كميات كل دفعة وموعد وصولها حسب مراحل التنفيذ.",
    ],
    en: [
      "Delivery",
      "Once you approve the quote, we agree on quantities and delivery dates for each construction phase with your site contact.",
    ],
  },
] as const;

export function SupplyRoute({ ar }: { ar: boolean }) {
  const [step, setStep] = useState(0);
  const Forward = ar ? ArrowLeft : ArrowRight;
  return (
    <section
      id="how-it-works"
      className="bf-dark bf-pad bf-process"
      aria-labelledby="order-title"
    >
      <div className="bf-wrap bf-journey">
        <div>
          <h2 id="order-title">
            {ar ? "كيف نجهّز عرضك؟" : "How we prepare your quote"}
          </h2>
          <ol className="bf-stages">
            {stages.map((stage, index) => {
              const active = step === index;
              const [title, copy] = ar ? stage.ar : stage.en;
              const Icon = active ? ArrowDown : Forward;
              return (
                <li key={stage.id}>
                  <h3>
                    <button
                      type="button"
                      aria-expanded={active}
                      aria-disabled={active}
                      aria-controls={`step-${stage.id}`}
                      onClick={() => setStep(index)}
                    >
                      <bdi aria-hidden>0{index + 1}</bdi>
                      {title}
                      <Icon aria-hidden />
                    </button>
                  </h3>
                  <p id={`step-${stage.id}`} hidden={!active}>
                    {copy}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>
        <div className="bf-illustration" aria-hidden>
          {stages.map(({ id }, index) => (
            <Image
              key={id}
              src={`/flow/${id}.svg`}
              alt=""
              unoptimized
              width={580}
              height={390}
              data-active={step === index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
