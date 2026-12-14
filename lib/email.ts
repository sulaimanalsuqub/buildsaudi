import { createHash } from "crypto";
import { Resend } from "resend";

function getResend() {
  return new Resend(process.env.RESEND_API_KEY);
}

const FROM = "Build Saudi <noreply@mail.build.com.sa>";
const ADMIN_EMAIL = process.env.ADMIN_EMAIL!;
const BASE_URL = (
  process.env.NEXT_PUBLIC_APP_URL ??
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://www.build.sa"
).replace(/\/$/, "");

const LOGO_URL   = `${BASE_URL}/brand/logo-en.png`;
const LOGO_AR_URL = `${BASE_URL}/brand/logo-ar.png`;

// إرسال الإيميل مع إعادة المحاولة تلقائياً (3 محاولات، backoff تصاعدي)
// تنبيه: Resend SDK لا يرمي استثناءً عند فشل API — يرجع { error } عادي، فلازم فحصه صراحةً
// وإلا يُحسب الفشل (حصة منتهية، دومين موقوف، بريد مرفوض...) نجاحاً بصمت
type EmailParams = Parameters<ReturnType<typeof getResend>["emails"]["send"]>[0];

/**
 * مفتاح idempotency مشتقّ من محتوى الرسالة (المستقبِل + الموضوع + الجسم).
 * يجعل Resend يرفض أي إرسال مكرّر بنفس المحتوى خلال نافذته (~24 ساعة) — يحيّد ازدواجية إعادة المحاولة/الكرون
 * (dual-write: إرسال ثم فشل كتابة الحالة في Odoo → إعادة إرسال) على مستوى المزوّد دون أي حالة إضافية عندنا.
 */
function contentIdempotencyKey(params: EmailParams): string {
  const p = params as { to?: unknown; subject?: unknown; html?: unknown; text?: unknown };
  const to = Array.isArray(p.to) ? p.to.join(",") : String(p.to ?? "");
  const basis = `${to}\n${String(p.subject ?? "")}\n${String(p.html ?? p.text ?? "")}`;
  return `build-${createHash("sha256").update(basis).digest("hex").slice(0, 40)}`;
}

async function sendEmail(params: EmailParams) {
  const MAX_ATTEMPTS = 3;
  const idempotencyKey = contentIdempotencyKey(params);
  let lastError: unknown;
  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    try {
      const result = await getResend().emails.send(params, { idempotencyKey });
      if (result.error) {
        throw new Error(`Resend API error (${result.error.name}): ${result.error.message}`);
      }
      return result;
    } catch (err) {
      lastError = err;
      if (attempt < MAX_ATTEMPTS) {
        await new Promise((r) => setTimeout(r, attempt * 600));
      }
    }
  }
  throw lastError;
}

// تحصين HTML لمنع XSS
function esc(str: string | null | undefined): string {
  if (!str) return "";
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;")
    .replace(/\//g, "&#x2F;");
}

// ─────────────────────────────────────────────
//  هيكل الإيميل الموحّد
// ─────────────────────────────────────────────
type EmailShellOptions = {
  previewText?: string;
  accentColor?: string;
  badgeIcon?: string;
  badgeLabel?: string;
  logoVariant?: "en" | "ar";
  lang?: "ar" | "en";
  content: string;
};

function emailShell({
  previewText = "",
  accentColor = "#003932",
  badgeIcon = "",
  badgeLabel = "",
  logoVariant,
  lang = "ar",
  content,
}: EmailShellOptions): string {
  const isEn = lang === "en";
  const logoSrc = (logoVariant ?? (isEn ? "en" : "ar")) === "ar" ? LOGO_AR_URL : LOGO_URL;
  const htmlLang = isEn ? "en" : "ar";
  const htmlDir = isEn ? "ltr" : "rtl";
  const textAlign = isEn ? "left" : "right";
  const badge = badgeIcon || badgeLabel
    ? `<div style="display:inline-flex;align-items:center;gap:8px;background:${accentColor}1a;border:1px solid ${accentColor}33;border-radius:999px;padding:6px 16px;font-size:13px;font-weight:600;color:${accentColor};margin-bottom:20px;">
        ${badgeIcon ? `<span style="font-size:15px;">${badgeIcon}</span>` : ""}
        ${badgeLabel ? `<span>${esc(badgeLabel)}</span>` : ""}
       </div>`
    : "";

  return `<!DOCTYPE html>
<html lang="${htmlLang}" dir="${htmlDir}">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1"/>
<meta name="color-scheme" content="light"/>
<title>Build Saudi</title>
</head>
<body style="margin:0;padding:0;background:#f0f2ef;font-family:Tahoma,Arial,'Segoe UI',-apple-system,BlinkMacSystemFont,Helvetica,sans-serif;">
${previewText ? `<div style="display:none;max-height:0;overflow:hidden;font-size:1px;color:#f0f2ef;">${esc(previewText)}</div>` : ""}

<table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="background:#f0f2ef;padding:40px 16px 48px;">
  <tr><td align="center">

    <!-- Card -->
    <table role="presentation" cellpadding="0" cellspacing="0" width="600" style="max-width:600px;width:100%;">

      <!-- Logo Header -->
      <tr>
        <td style="background:#ffffff;border-radius:16px 16px 0 0;padding:28px 40px 24px;border-bottom:1px solid #e8ede8;text-align:${textAlign};">
          <img src="${logoSrc}" alt="Build Saudi" height="38" style="display:inline-block;height:38px;width:auto;vertical-align:middle;" />
        </td>
      </tr>

      <!-- Accent Bar -->
      <tr>
        <td style="background:${accentColor};height:4px;font-size:0;line-height:0;">&nbsp;</td>
      </tr>

      <!-- Content -->
      <tr>
        <td style="background:#ffffff;padding:36px 40px 40px;border-radius:0 0 16px 16px;">
          ${badge}
          ${content}
        </td>
      </tr>

      <!-- Footer -->
      <tr>
        <td style="padding:28px 16px 0;text-align:center;">
          <table role="presentation" cellpadding="0" cellspacing="0" width="100%">
            <tr>
              <td style="background:#003932;border-radius:12px;padding:24px 32px;">
                <img src="${LOGO_URL}" alt="Build Saudi" height="26" style="display:block;margin:0 auto 14px;height:26px;width:auto;opacity:.9;" />
                <p style="margin:0 0 6px;font-size:12px;color:rgba(255,255,255,.5);text-align:center;direction:${htmlDir};">
                  ${isEn ? "Build — construction &amp; finishing materials supplier for projects in Saudi Arabia" : "بيلد — مورد مواد بناء وتشطيب للمشاريع الإنشائية في السعودية"}
                </p>
                <p style="margin:0;font-size:11px;color:rgba(255,255,255,.3);text-align:center;">
                  © ${new Date().getFullYear()} Build Saudi · ${isEn ? "All rights reserved" : "جميع الحقوق محفوظة"}
                </p>
              </td>
            </tr>
          </table>
        </td>
      </tr>

    </table>
  </td></tr>
</table>

</body>
</html>`;
}

// ─────────────────────────────────────────────
//  مكوّنات مشتركة
// ─────────────────────────────────────────────
function infoRow(label: string, value: string, dir = "rtl") {
  return `<tr>
    <td style="padding:10px 0;border-bottom:1px solid #f0f2ef;color:#6b7280;font-size:13px;width:130px;vertical-align:top;">${esc(label)}</td>
    <td style="padding:10px 0;border-bottom:1px solid #f0f2ef;font-weight:600;color:#003932;font-size:14px;" dir="${dir}">${value}</td>
  </tr>`;
}

function infoTable(rows: string) {
  return `<table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;margin-bottom:28px;">${rows}</table>`;
}

function greeting(name: string, subtitle?: string) {
  return `<h2 style="margin:0 0 ${subtitle ? "6px" : "20px"};font-size:22px;font-weight:700;color:#003932;line-height:1.3;">مرحباً، ${esc(name)}</h2>
${subtitle ? `<p style="margin:0 0 24px;font-size:14px;color:#6b7280;">${esc(subtitle)}</p>` : ""}`;
}

function highlightBox(content: string, color = "#09B14B") {
  return `<div style="background:${color}0d;border-right:4px solid ${color};border-radius:0 10px 10px 0;padding:16px 20px;margin:24px 0;font-size:14px;color:#003932;line-height:1.7;">${content}</div>`;
}

// ─────────────────────────────────────────────
//  10. تأكيد تسجيل المورد
// ─────────────────────────────────────────────
export async function sendVendorRegistrationConfirmation(vendor: {
  establishment_name: string;
  manager_name: string;
  email: string;
  lang?: "ar" | "en";
}) {
  const lang = vendor.lang ?? "ar";
  const isEn = lang === "en";
  const fullName = `${vendor.manager_name} / ${vendor.establishment_name}`;

  return sendEmail({
    from: FROM,
    to: vendor.email,
    subject: isEn ? "Your application has been received — Build Saudi" : "تم استلام طلب انضمامكم — Build Saudi",
    html: emailShell({
      lang,
      previewText: isEn
        ? `${vendor.establishment_name}'s application to join the Build Saudi supplier network has been received`
        : `تم استلام طلب انضمام ${vendor.establishment_name} إلى شبكة موردي Build Saudi`,
      accentColor: "#09B14B",
      badgeIcon: "📬",
      badgeLabel: isEn ? "Application received" : "تم استلام طلب الانضمام",
      content: isEn
        ? `
        ${greeting(fullName)}
        <p style="margin:0 0 24px;font-size:15px;color:#374151;line-height:1.8;">
          Thank you for your interest in joining the Build Saudi supplier network. We've received your basic information and our team will review it.
        </p>
        ${highlightBox("After preliminary approval, you'll receive a link to complete your supplier profile (categories, banking, and documents). Final approval follows a review of the complete profile.")}
        <p style="margin:24px 0 0;font-size:14px;color:#6b7280;">Best regards,<br/><strong style="color:#003932;">Build Saudi Team</strong></p>
      `
        : `
        ${greeting(fullName)}
        <p style="margin:0 0 24px;font-size:15px;color:#374151;line-height:1.8;">
          شكرًا لاهتمامكم بالانضمام إلى شبكة موردي Build Saudi. تم استلام بياناتكم الأساسية وسيراجعها فريقنا.
        </p>
        ${highlightBox("بعد الموافقة الأولية، يصلكم رابط لإكمال ملف التوريد (الفئات، البنك، والمستندات). الاعتماد النهائي بعد مراجعة الملف الكامل.")}
        <p style="margin:24px 0 0;font-size:14px;color:#6b7280;">مع تحياتنا،<br/><strong style="color:#003932;">فريق Build Saudi</strong></p>
      `,
    }),
  });
}

// ─────────────────────────────────────────────
//  10b. نسخة احتياطية كاملة لتسجيل مورد — بينما ERPNext/Odoo معطّلان (مؤقت)
//  مصدر الحقيقة الوحيد لبيانات التسجيل الكاملة طالما لا ERP حي يستقبلها.
// ─────────────────────────────────────────────
export async function sendVendorRegistrationBackupEmail(vendor: {
  reference: string;
  establishment_name: string;
  country: string;
  supplier_type: string;
  business_type: string;
  contact_name: string;
  job_title?: string;
  email: string;
  phone: string;
  category_names: string[];
  other_category_suggestion?: string;
  brands: string[];
  website?: string;
  fileNames: string[];
}) {
  const rows =
    infoRow("المرجع", esc(vendor.reference), "ltr") +
    infoRow("المنشأة", esc(vendor.establishment_name)) +
    infoRow("الدولة", esc(vendor.country)) +
    infoRow("نوع المورد", esc(vendor.supplier_type)) +
    infoRow("النوع التجاري", esc(vendor.business_type)) +
    infoRow("اسم المسؤول", esc(vendor.contact_name)) +
    (vendor.job_title ? infoRow("المسمى الوظيفي", esc(vendor.job_title)) : "") +
    infoRow("البريد", esc(vendor.email), "ltr") +
    infoRow("الجوال", esc(vendor.phone), "ltr") +
    infoRow("الفئات", esc(vendor.category_names.join("، "))) +
    (vendor.other_category_suggestion ? infoRow("فئة أخرى مقترحة", esc(vendor.other_category_suggestion)) : "") +
    (vendor.brands.length ? infoRow("العلامات التجارية", esc(vendor.brands.join(", ")), "ltr") : "") +
    (vendor.website ? infoRow("الموقع الإلكتروني", esc(vendor.website), "ltr") : "") +
    infoRow("الملفات المرفقة", vendor.fileNames.length ? esc(vendor.fileNames.join("، ")) : "بلا ملفات");

  return sendEmail({
    from: FROM,
    to: ADMIN_EMAIL,
    subject: `[نسخة احتياطية — ERP معطّل] تسجيل مورد جديد — ${vendor.establishment_name}`,
    html: emailShell({
      previewText: `نظام العمليات معطّل حالياً — هذا السجل الوحيد لطلب ${vendor.establishment_name}. راجعوه وأدخلوه يدوياً عند رجوع ERPNext/Odoo.`,
      accentColor: "#ef4444",
      badgeIcon: "⚠️",
      badgeLabel: "نسخة احتياطية — يحتاج إدخال يدوي",
      content: `
        ${greeting("فريق Build", "ERPNext وOdoo معطّلان حالياً — هذا الطلب لم يُحفظ في أي نظام عمليات")}
        <p style="margin:0 0 20px;font-size:15px;color:#374151;line-height:1.8;">
          تم إنشاء جهة اتصال مبدئية في وافق فقط (اسم/بريد/جوال). كل البيانات أدناه موجودة هنا فقط —
          احفظوها يدوياً في ERPNext أو Odoo فور رجوع أحدهما، ولو أرفق المورد ملفات اطلبوها منه مباشرة
          (لم تُرفع، النظام معطّل).
        </p>
        ${infoTable(rows)}
      `,
    }),
  });
}

/** مرفق منفرد لطلب تسجيل مورد — بديل مؤقت لرفعه بنظام العمليات (معطّل) */
export async function sendVendorRegistrationFileBackupEmail(params: {
  reference: string;
  fileName: string;
  fileBuffer: Buffer;
  contentType: string;
}) {
  return sendEmail({
    from: FROM,
    to: ADMIN_EMAIL,
    subject: `[مرفق مورد — نسخة احتياطية] ${params.reference} — ${params.fileName}`,
    html: emailShell({
      previewText: `مرفق من طلب تسجيل مورد (مرجع ${params.reference}) — ERP معطّل، أرفقناه هنا مباشرة`,
      accentColor: "#ef4444",
      badgeIcon: "📎",
      badgeLabel: "مرفق — نسخة احتياطية",
      content: `
        ${greeting("فريق Build", "مرفق من نموذج تسجيل مورد (نظام العمليات معطّل)")}
        <p style="margin:0 0 20px;font-size:15px;color:#374151;line-height:1.8;">
          هذا المرفق يخص طلب تسجيل مورد بالمرجع <strong dir="ltr">${esc(params.reference)}</strong> —
          راجع البريد الاحتياطي الآخر بنفس المرجع لبيانات الطلب الكاملة.
        </p>
      `,
    }),
    attachments: [{ filename: params.fileName, content: params.fileBuffer, contentType: params.contentType }],
  });
}

