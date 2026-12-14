import { createHash, createHmac, timingSafeEqual } from "node:crypto";

/**
 * Sends supplier registrations to lead-build (#vendor-applications), where the team approves or rejects them.
 * Each request is signed: X-Build-Signature = HMAC-SHA256(secret, "<ts>.<scope>.<sha256(body)>").
 * Best effort: the backup email stays the safety net, so a failure here never fails the registration.
 */
const BASE_URL = (process.env.LEAD_BUILD_URL || "https://lead-build.sulaimanalsuqub.workers.dev").replace(/\/$/, "");
const secret = () => process.env.LEAD_BUILD_VENDOR_SECRET || "";

export const isLeadBuildConfigured = () => Boolean(secret());

function signedHeaders(scope: string, body: Buffer): Record<string, string> {
  const ts = String(Date.now());
  const digest = createHash("sha256").update(body).digest("hex");
  return {
    "X-Build-Timestamp": ts,
    "X-Build-Signature": createHmac("sha256", secret()).update(`${ts}.${scope}.${digest}`).digest("hex"),
  };
}

async function post(path: string, body: Buffer, headers: Record<string, string>) {
  const res = await fetch(`${BASE_URL}${path}`, {
    method: "POST",
    headers,
    body: new Uint8Array(body),
    signal: AbortSignal.timeout(15_000),
  });
  if (!res.ok) throw new Error(`lead-build ${path} ${res.status}: ${(await res.text()).slice(0, 200)}`);
}

export type LeadBuildVendorApplication = {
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
  short_description?: string;
  website?: string;
  preferred_language: "ar" | "en";
  files: { name: string; size: number; type: string; sha256: string }[];
};

export async function sendVendorApplicationToLeadBuild(application: LeadBuildVendorApplication) {
  if (!isLeadBuildConfigured()) return;
  const body = Buffer.from(JSON.stringify(application));
  await post("/webhooks/vendor-application", body, { "Content-Type": "application/json", ...signedHeaders("application", body) });
}

export async function sendVendorFileToLeadBuild(reference: string, fileName: string, contentType: string, bytes: Buffer) {
  if (!isLeadBuildConfigured()) return;
  const encodedName = encodeURIComponent(fileName);
  await post("/webhooks/vendor-application/file", bytes, {
    "Content-Type": contentType || "application/octet-stream",
    "X-Build-Reference": reference,
    "X-Build-File-Name": encodedName,
    ...signedHeaders(`file.${reference}.${encodedName}`, bytes),
  });
}

/* ── Stage 2: "complete your profile" links issued by lead-build ── */

const ONBOARDING_PREFIX = "lb.";
export const isLeadBuildOnboardingToken = (token: string) => token.startsWith(ONBOARDING_PREFIX);

/** Verifies `lb.<body>.<hmac("onboarding."+body)>` and returns the application reference, or null. */
export function readLeadBuildOnboardingToken(token: string): string | null {
  if (!isLeadBuildOnboardingToken(token) || !secret()) return null;
  const [body, signature, extra] = token.slice(ONBOARDING_PREFIX.length).split(".");
  if (!body || !signature || extra !== undefined) return null;
  const expected = createHmac("sha256", secret()).update(`onboarding.${body}`).digest("hex");
  if (signature.length !== expected.length || !timingSafeEqual(Buffer.from(signature), Buffer.from(expected))) return null;
  try {
    const data = JSON.parse(Buffer.from(body, "base64url").toString()) as { r?: unknown; e?: unknown };
    if (typeof data.r !== "string" || !/^[a-f0-9]{16,64}$/.test(data.r) || typeof data.e !== "number" || data.e < Date.now()) return null;
    return data.r;
  } catch {
    return null;
  }
}

export class LeadBuildError extends Error {
  status: number;
  publicMessage: string;
  // Plain fields, not parameter properties: Node's strip-only TypeScript (npm test) rejects those.
  constructor(status: number, publicMessage: string) {
    super(publicMessage);
    this.status = status;
    this.publicMessage = publicMessage;
  }
}

/** Calls lead-build's onboarding endpoint; returns its JSON or throws LeadBuildError with lead-build's message. */
export async function leadBuildOnboarding<T = Record<string, unknown>>(payload: Record<string, unknown>): Promise<T> {
  const body = Buffer.from(JSON.stringify(payload));
  const res = await fetch(`${BASE_URL}/webhooks/vendor-application/onboarding`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...signedHeaders("onboarding", body) },
    body: new Uint8Array(body),
    signal: AbortSignal.timeout(15_000),
  });
  const data = (await res.json().catch(() => ({}))) as T & { error?: string };
  if (!res.ok) throw new LeadBuildError(res.status >= 500 ? 503 : res.status, data.error || "تعذر الوصول لبيانات الملف حالياً");
  return data;
}

export async function sendOnboardingDocumentToLeadBuild(reference: string, documentType: string, fileName: string, contentType: string, bytes: Buffer) {
  const encodedName = encodeURIComponent(fileName);
  const res = await fetch(`${BASE_URL}/webhooks/vendor-application/document`, {
    method: "POST",
    headers: {
      "Content-Type": contentType || "application/octet-stream",
      "X-Build-Reference": reference,
      "X-Build-Document-Type": documentType,
      "X-Build-File-Name": encodedName,
      ...signedHeaders(`document.${reference}.${documentType}.${encodedName}`, bytes),
    },
    body: new Uint8Array(bytes),
    signal: AbortSignal.timeout(20_000),
  });
  if (!res.ok) {
    const data = (await res.json().catch(() => ({}))) as { error?: string };
    throw new LeadBuildError(res.status >= 500 ? 503 : res.status, data.error || "تعذر رفع المستند");
  }
}

export type LeadBuildRfqStatus = { trackingNumber: string; customerStatus: string; requestDate: string };

/** Looks up an order's public stage by its lead-build RFQ number; null when lead-build doesn't know it. */
export async function leadBuildRfqStatus(number: string): Promise<LeadBuildRfqStatus | null> {
  const body = Buffer.from(JSON.stringify({ number }));
  const res = await fetch(`${BASE_URL}/webhooks/rfq-status`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...signedHeaders("rfq-status", body) },
    body: new Uint8Array(body),
    signal: AbortSignal.timeout(10_000),
  });
  if (res.status === 404) return null;
  if (!res.ok) throw new LeadBuildError(503, "تعذر الوصول لبيانات الطلب حالياً");
  const data = (await res.json()) as LeadBuildRfqStatus;
  return { trackingNumber: data.trackingNumber, customerStatus: data.customerStatus, requestDate: data.requestDate };
}
