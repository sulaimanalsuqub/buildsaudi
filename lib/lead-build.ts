import { createHash, createHmac } from "node:crypto";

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
