import test, { beforeEach, afterEach } from "node:test";
import assert from "node:assert/strict";
import { registerHooks } from "node:module";

// Resolve the app's existing TS aliases for Node's native test runner.
registerHooks({ resolve(specifier, context, nextResolve) {
  if (specifier.startsWith("@/")) return nextResolve(new URL(`../${specifier.slice(2)}.ts`, import.meta.url).href, context);
  if (specifier === "next/server") return nextResolve("next/server.js", context);
  return nextResolve(specifier, context);
} });
const originalFetch = globalThis.fetch;
const originalEnv = { ...process.env };
let writes = 0;
let backup = "";
let captchaValid = true;
let mailFails = false;
const payload = {
  establishment_name: "Route Test Supplier", country: "السعودية", supplier_type: "local",
  business_type: "distributor", contact_name: "Route Contact", email: "route@example.test",
  phone: "+966500000002", category_names: ["السباكة وأنظمة الأنابيب"], brands: ["Example"],
  preferred_language: "ar", privacy_accepted: true, terms_accepted: true, turnstile_token: "test-token",
};
beforeEach(() => {
  writes = 0; backup = ""; captchaValid = true; mailFails = false;
  delete process.env.LEAD_BUILD_VENDOR_SECRET;
  process.env.LEAD_BUILD_URL = "https://orders.example.test";
  process.env.RESEND_API_KEY = "re_test";
  process.env.ADMIN_EMAIL = "intake@example.test";
  process.env.UPLOAD_TOKEN_SECRET = "test-signing-key";
  delete process.env.WAFEQ_API_KEY;
  process.env.TURNSTILE_SECRET_KEY = "test-captcha-secret";
  globalThis.fetch = async (url, init) => {
    const target = new URL(String(url));
    if (target.hostname === "challenges.cloudflare.com") return Response.json({ success: captchaValid });
    assert.equal(target.hostname, "api.resend.com");
    assert.equal(target.pathname, "/emails");
    if (mailFails) return Response.json({ name: "application_error", message: "private diagnostic" }, { status: 503 });
    const mail = JSON.parse(String(init?.body));
    if ([mail.to].flat().includes("intake@example.test")) {
      assert.ok(mail.html.includes(payload.establishment_name));
      backup = mail.html;
      writes++;
    }
    return Response.json({ id: "test-email" });

  };
});
afterEach(() => { globalThis.fetch = originalFetch; process.env = { ...originalEnv }; });

async function submit(body: unknown) {
  const { POST } = await import("../app/api/vendors/register/route.ts");
  const { NextRequest } = await import("next/server.js");
  return POST(new NextRequest("https://build.example.test/api/vendors/register", { method: "POST", body: JSON.stringify(body) }));
}
test("public route records the supplier in the intake inbox without an ERP", async () => {
  const response = await submit(payload);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { ok: true, status: "registered" });
  assert.equal(writes, 1);
});
test("public route rejects failed CAPTCHA before recording the application", async () => {
  captchaValid = false;
  assert.equal((await submit(payload)).status, 400); assert.equal(writes, 0);
});
test("registration issues file authorization for the emailed registration", async () => {
  const { readTempVendorFilesToken } = await import("./vendor-registration-files.ts");
  const files = [{ name: "catalog.pdf", type: "application/pdf", size: 100, sha256: "a".repeat(64) }];
  const response = await submit({ ...payload, files });
  assert.equal(response.status, 200);
  const body = await response.json();
  const authorization = readTempVendorFilesToken(body.uploadToken);
  assert.match(authorization.reference, /^[a-f0-9]{16}$/);
  assert.deepEqual(authorization.files, files);
});
test("rejects oversize and excessive files before creating the vendor", async () => {
  const file = { name: "catalog.pdf", type: "application/pdf", size: 100, sha256: "a".repeat(64) };
  assert.equal((await submit({ ...payload, files: Array(6).fill(file) })).status, 400);
  assert.equal((await submit({ ...payload, files: [{ ...file, size: 4 * 1024 * 1024 }] })).status, 400);
  assert.equal(writes, 0);
});
test("public route refuses missing consent without creating a supplier", async () => {
  assert.equal((await submit({ ...payload, privacy_accepted: false })).status, 400); assert.equal(writes, 0);
});
test("public route reports intake email failure without claiming success or exposing diagnostics", async () => {
  mailFails = true;
  const response = await submit(payload);
  assert.equal(response.status, 503);
  const body = await response.json(); assert.equal(body.ok, undefined);
  assert.ok(!JSON.stringify(body).includes("private diagnostic")); assert.equal(writes, 0);
});
test("public categories endpoint serves the 8 static trade categories ", async () => {
  const { GET } = await import("../app/api/reference/material-categories/route.ts");
  const response = await GET(); assert.equal(response.status, 200);
  const body = await response.json();
  assert.equal(body.ok, true);
  assert.equal(body.categories.length, 8);
  assert.ok(body.categories.some((c: { id: string; nameEn: string }) => c.id === "السباكة وأنظمة الأنابيب" && c.nameEn === "Plumbing & Piping Systems"));
});

test("supplier backup and the signed dashboard application share one reference", async () => {
  process.env.LEAD_BUILD_VENDOR_SECRET = "local-intake-secret";
  const mailAndCaptcha = globalThis.fetch;
  const applications: { reference: string; email: string; category_names: string[] }[] = [];
  globalThis.fetch = async (url, init) => {
    if (String(url) === "https://orders.example.test/webhooks/vendor-application") {
      assert.ok(new Headers(init?.headers).get("X-Build-Signature"));
      applications.push(JSON.parse(Buffer.from(init?.body as Uint8Array).toString()));
      return Response.json({ ok: true });
    }
    return mailAndCaptcha(url, init);
  };
  const response = await submit({ ...payload, short_description: "Catalogue <test>" });
  assert.equal(response.status, 200);
  assert.equal(applications.length, 1);
  assert.equal(applications[0].email, payload.email);
  assert.deepEqual(applications[0].category_names, payload.category_names);
  assert.ok(backup.includes(applications[0].reference));
  assert.ok(backup.includes("Catalogue &lt;test&gt;"));
  assert.match(backup, /لوحة بيلد/);
  assert.doesNotMatch(backup, /ERPNext|Odoo|معطّل/);
});
