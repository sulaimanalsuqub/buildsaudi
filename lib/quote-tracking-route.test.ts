import assert from "node:assert/strict";
import { createHash, createHmac } from "node:crypto";
import { registerHooks } from "node:module";
import { afterEach, test } from "node:test";

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier.startsWith("@/"))
      return nextResolve(
        new URL(`../${specifier.slice(2)}.ts`, import.meta.url).href,
        context,
      );
    if (specifier === "next/server")
      return nextResolve("next/server.js", context);
    return nextResolve(specifier, context);
  },
});

const originalFetch = globalThis.fetch;
const originalEnv = { ...process.env };
const testSecret = "local-tracking-secret";
const number = "RFQ-2026-0100";

afterEach(() => {
  globalThis.fetch = originalFetch;
  process.env = { ...originalEnv };
});

async function track(value: string) {
  process.env.LEAD_BUILD_URL = "https://orders.example.test";
  process.env.LEAD_BUILD_VENDOR_SECRET = testSecret;
  const { NextRequest } = await import("next/server.js");
  const { GET } = await import("../app/api/quotes/track/route.ts");
  return GET(
    new NextRequest(
      `https://build.example.test/api/quotes/track?token=${encodeURIComponent(value)}`,
    ),
  );
}

test("tracking signs the RFQ lookup and limits the public response to the reference, stage and request date", async () => {
  globalThis.fetch = async (url, init) => {
    assert.equal(
      String(url),
      "https://orders.example.test/webhooks/rfq-status",
    );
    assert.equal(init?.method, "POST");
    const headers = new Headers(init?.headers);
    const body = Buffer.from(init?.body as Uint8Array);
    assert.deepEqual(JSON.parse(body.toString()), { number });
    const digest = createHash("sha256").update(body).digest("hex");
    const timestamp = headers.get("X-Build-Timestamp");
    const signature = createHmac("sha256", testSecret)
      .update(`${timestamp}.rfq-status.${digest}`)
      .digest("hex");
    assert.equal(headers.get("X-Build-Signature"), signature);
    return Response.json({
      ok: true,
      trackingNumber: number,
      customerStatus: "quote_ready",
      requestDate: "2026-12-14",
      projectName: "private",
      phone: "private",
      lines: [{ price: 123 }],
      customer: { name: "private" },
    });
  };
  const res = await track(" " + number + " ");
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), {
    ok: true,
    trackingNumber: number,
    customerStatus: "quote_ready",
    requestDate: "2026-12-14",
    projectName: "",
    declineReason: null,
  });
});

test("missing reference, unknown reference and service outage stay distinct", async () => {
  let calls = 0;
  globalThis.fetch = async () => {
    ++calls;
    return Response.json(
      { error: "private diagnostic" },
      { status: calls === 1 ? 404 : 500 },
    );
  };
  assert.equal((await track("   ")).status, 400);
  assert.equal(calls, 0);
  assert.equal((await track(number)).status, 404);
  const res = await track(number);
  assert.equal(res.status, 503);
  assert.doesNotMatch(await res.text(), /private diagnostic/);
});
