import { ImageResponse } from "next/og";

import { siteConfig } from "@/config/site.config";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          padding: "90px",
          backgroundColor: "#0f1115",
          backgroundImage:
            "radial-gradient(circle at 85% 20%, rgba(214,179,106,0.25), transparent 55%), radial-gradient(circle at 5% 95%, rgba(91,16,39,0.55), transparent 55%)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            marginBottom: 40,
          }}
        >
          <div
            style={{
              display: "flex",
              width: 56,
              height: 56,
              border: "2px solid #D6B36A",
              alignItems: "center",
              justifyContent: "center",
              color: "#D6B36A",
              fontSize: 28,
            }}
          >
            §
          </div>
          <span
            style={{
              color: "#A8A8A8",
              fontSize: 22,
              letterSpacing: 6,
              textTransform: "uppercase",
            }}
          >
            Advocacia
          </span>
        </div>
        <div
          style={{
            display: "flex",
            color: "#F8F8F8",
            fontSize: 76,
            fontFamily: "serif",
            lineHeight: 1.1,
          }}
        >
          Baffi &amp; Monteiro
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 28,
            color: "#D6B36A",
            fontSize: 30,
            maxWidth: 820,
          }}
        >
          {siteConfig.tagline}
        </div>
      </div>
    ),
    { ...size }
  );
}
