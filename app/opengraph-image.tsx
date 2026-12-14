import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "بيلد | Build Saudi";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

async function artwork(file: string, logo = false) {
  const svg = await readFile(join(process.cwd(), "public", file), "utf8");
  const source = logo
    ? svg.replace(/#1d3f1f/gi, "#fff").replace(/#05b04c/gi, "#90ebcd")
    : svg;
  return (
    "url(data:image/svg+xml;base64," +
    Buffer.from(source).toString("base64") +
    ")"
  );
}

export default async function OgImage() {
  const [site, ar, en] = await Promise.all([
    artwork("flow/construction.svg"),
    artwork("brand/logo-ar.svg", true),
    artwork("brand/logo-en.svg", true),
  ]);
  return new ImageResponse(
    (
      <div
        style={{
          background: "#0c322c",
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 84px 0 32px",
        }}
      >
        <div
          style={{
            width: 692,
            height: 577,
            backgroundImage: site,
            backgroundSize: "100% 100%",
          }}
        />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <div
            style={{
              width: 310,
              height: 108,
              backgroundImage: ar,
              backgroundSize: "100% 100%",
            }}
          />
          <div
            style={{
              width: 310,
              height: 1,
              background: "#39665c",
              margin: "28px 0",
            }}
          />
          <div
            style={{
              width: 310,
              height: 108,
              backgroundImage: en,
              backgroundSize: "100% 100%",
            }}
          />
          <div
            style={{
              marginTop: 46,
              fontSize: 36,
              letterSpacing: "1px",
              color: "#90ebcd",
            }}
          >
            build.sa
          </div>
        </div>
      </div>
    ),
    size,
  );
}
