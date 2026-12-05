import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { site } from "@/content/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = site.name;

export default async function OgImage() {
  const [bold, regular] = await Promise.all([
    readFile(join(process.cwd(), "assets/fonts/Tajawal-Bold.ttf")),
    readFile(join(process.cwd(), "assets/fonts/Tajawal-Regular.ttf")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          direction: "rtl",
          background: "linear-gradient(135deg, #eaf2ff 0%, #ffffff 60%)",
          fontFamily: "Tajawal",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <div
            style={{
              display: "flex",
              width: "72px",
              height: "26px",
              borderRadius: "13px",
              background: "#2e7cf6",
            }}
          />
          <div
            style={{
              display: "flex",
              fontSize: "28px",
              color: "#1e4fb0",
              fontWeight: 700,
            }}
          >
            مكة المكرمة • جدة
          </div>
        </div>

        <div
          style={{
            display: "flex",
            marginTop: "28px",
            fontSize: "76px",
            fontWeight: 700,
            color: "#0e1a2b",
            lineHeight: 1.15,
          }}
        >
          مؤسسة السيد للخدمات الفنية
        </div>

        <div
          style={{
            display: "flex",
            marginTop: "20px",
            fontSize: "40px",
            color: "#4a5567",
          }}
        >
          {site.tagline}
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            marginTop: "48px",
          }}
        >
          <div
            style={{
              display: "flex",
              background: "#1e4fb0",
              color: "#fff",
              fontSize: "30px",
              fontWeight: 700,
              padding: "14px 34px",
              borderRadius: "999px",
            }}
          >
            معاينة مجانية • أسعار واضحة
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Tajawal", data: bold, weight: 700, style: "normal" },
        { name: "Tajawal", data: regular, weight: 400, style: "normal" },
      ],
    }
  );
}
