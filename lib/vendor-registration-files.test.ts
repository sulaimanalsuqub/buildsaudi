import test, { afterEach } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { createTempVendorFilesToken, isTempVendorFilesToken, readTempVendorFilesToken, validateVendorFileContent } from "./vendor-registration-files.ts";
import { MAX_VENDOR_FILE_BYTES, validateVendorFileMetadata } from "./vendor-file-policy.ts";
const fetchBefore = globalThis.fetch;
const envBefore = { ...process.env };
afterEach(() => { globalThis.fetch = fetchBefore; process.env = { ...envBefore }; });
const bytes = Buffer.from("%PDF-1.4\n1 0 obj\n<< /Type /Catalog >>\nendobj\n%%EOF");
const metadata = { name: "كتالوج المورد.pdf", size: bytes.length, type: "application/pdf", sha256: createHash("sha256").update(bytes).digest("hex") };
test("validates size, names, MIME and actual executable content", async () => {
  assert.equal(validateVendorFileMetadata(metadata), null);
  for (const update of [{ name: "../test.pdf" }, { name: "test.exe.pdf" }, { size: 0 }, { size: MAX_VENDOR_FILE_BYTES + 1 }, { type: "text/html" }]) assert.ok(validateVendorFileMetadata({ ...metadata, ...update }));
  await validateVendorFileContent(metadata, bytes);
  const executable = Buffer.from("MZ executable pretending to be PDF");
  await assert.rejects(validateVendorFileContent({ ...metadata, size: executable.length, sha256: createHash("sha256").update(executable).digest("hex") }, executable));
  const activePdf = Buffer.from("%PDF-1.4 /JavaScript (evil)");
  await assert.rejects(validateVendorFileContent({ ...metadata, size: activePdf.length, sha256: createHash("sha256").update(activePdf).digest("hex") }, activePdf));
});
test("signed authorization binds the registration reference and exact files without exposing credentials", () => {
  process.env.UPLOAD_TOKEN_SECRET = "test-upload-secret";
  const token = createTempVendorFilesToken("ref-143", [metadata]);
  assert.ok(isTempVendorFilesToken(token));
  assert.equal(readTempVendorFilesToken(token).reference, "ref-143");
  assert.deepEqual(readTempVendorFilesToken(token).files, [metadata]);
  assert.throws(() => readTempVendorFilesToken(token + "tampered"));
  assert.ok(!token.includes("test-upload-secret"));
  const now = Date.now;
  try { Date.now = () => now() + 3_600_001; assert.throws(() => readTempVendorFilesToken(token)); } finally { Date.now = now; }
});
