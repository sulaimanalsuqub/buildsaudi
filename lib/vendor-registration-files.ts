import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { fileTypeFromBuffer } from "file-type";
import { unzipSync } from "fflate";
import { VendorRegistrationError } from "./vendor-registration.ts";
import { MAX_VENDOR_FILES, validateVendorFileMetadata } from "./vendor-file-policy.ts";

export type VendorFileManifest = { name: string; size: number; type: string; sha256: string };
const secret = () => {
  const key = process.env.UPLOAD_TOKEN_SECRET;
  if (!key) throw new VendorRegistrationError("Upload signing is not configured");
  return key;
};
// Upload authorization bound to the registration reference and the exact file manifest
// (issued by app/api/vendors/register/route.ts). Files go to lead-build plus a backup email.
const TEMP_TOKEN_PREFIX = "temp.";
export function isTempVendorFilesToken(token: string): boolean {
  return token.startsWith(TEMP_TOKEN_PREFIX);
}
export function createTempVendorFilesToken(reference: string, files: VendorFileManifest[]) {
  const body = Buffer.from(JSON.stringify({ reference, files, expires: Date.now() + 60 * 60_000 })).toString("base64url");
  return `${TEMP_TOKEN_PREFIX}${body}.${createHmac("sha256", secret()).update(`vendor-files-temp:${body}`).digest("base64url")}`;
}
export function readTempVendorFilesToken(token: string): { reference: string; files: VendorFileManifest[] } {
  try {
    const [body, signature, extra] = token.slice(TEMP_TOKEN_PREFIX.length).split(".");
    const expected = createHmac("sha256", secret()).update(`vendor-files-temp:${body}`).digest();
    const received = Buffer.from(signature || "", "base64url");
    if (extra || received.length !== expected.length || !timingSafeEqual(received, expected)) throw Error();
    const data = JSON.parse(Buffer.from(body, "base64url").toString());
    if (data.expires < Date.now() || typeof data.reference !== "string" || !data.reference || !Array.isArray(data.files) || data.files.length > MAX_VENDOR_FILES) throw Error();
    return data;
  } catch { throw new VendorRegistrationError("Invalid upload authorization", 403, "انتهت صلاحية رفع الملفات. أعد إرسال النموذج لاستكمال الرفع."); }
}

export async function validateVendorFileContent(file: VendorFileManifest, buffer: Buffer) {
  if (validateVendorFileMetadata(file) || buffer.length !== file.size || createHash("sha256").update(buffer).digest("hex") !== file.sha256) throw new VendorRegistrationError("Invalid file", 400, "الملف غير صالح أو يتجاوز الحد المسموح (3MB).");
  const ext = file.name.split(".").pop()!.toLowerCase();
  const detected = await fileTypeFromBuffer(buffer).catch(() => undefined);
  let valid = detected?.mime === file.type;
  if (ext === "doc" || ext === "xls") {
    const directory = buffer.toString("utf16le");
    valid = buffer.subarray(0, 8).equals(Buffer.from("d0cf11e0a1b11ae1", "hex")) && directory.includes(ext === "doc" ? "WordDocument" : "Workbook") && !/VBA|Macros|ObjectPool/i.test(directory);
  }
  if (ext === "docx" || ext === "xlsx") {
    let unpacked = 0;
    try {
      const entries = unzipSync(buffer, { filter(entry) {
        unpacked += entry.originalSize;
        if (unpacked > 30 * 1024 * 1024 || /vba|embeddings|activex|\.exe$|\.js$|\.bin$/i.test(entry.name)) throw Error();
        return entry.name === "[Content_Types].xml";
      } });
      if (!entries["[Content_Types].xml"] || /macroEnabled/i.test(new TextDecoder().decode(entries["[Content_Types].xml"]))) valid = false;
    } catch { valid = false; }
  }
  if (ext === "pdf" && /\/(JavaScript|JS|Launch|EmbeddedFile|OpenAction)\b/i.test(buffer.toString("latin1"))) valid = false;
  if (!valid) throw new VendorRegistrationError("File content rejected", 400, "نوع الملف أو محتواه غير مسموح. استخدم مستندًا أو صورة بدون أكواد تنفيذية.");
}
