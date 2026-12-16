import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt =
  "Shalom Bamai, founder of Made by Kubo — WhatsApp automation, Notion systems, and security checks";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#F4F6F9",
          padding: "64px 72px",
          color: "#0E1520",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
            }}
          >
            <div
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "999px",
                backgroundColor: "#121923",
                color: "#F2F5F9",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 800,
                fontSize: "20px",
              }}
            >
              MK
            </div>
            <span style={{ fontSize: "24px", fontWeight: 700 }}>
              Made by Kubo
            </span>
          </div>
          <span
            style={{
              color: "#465466",
              fontSize: "20px",
              fontWeight: 500,
            }}
          >
            Shalom Bamai, Abuja, Nigeria
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "52px",
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              color: "#0E1520",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>I automate WhatsApp orders and</span>
            <span
              style={{
                backgroundColor: "#DCE8FB",
                padding: "4px 14px 8px",
                alignSelf: "flex-start",
                marginTop: "6px",
                borderRadius: "6px",
              }}
            >
              follow-ups for Abuja businesses,
            </span>
            <span style={{ marginTop: "6px" }}>
              and keep your customer data secure.
            </span>
          </div>
          <p
            style={{
              fontSize: "24px",
              color: "#465466",
              maxWidth: "920px",
              lineHeight: 1.4,
              margin: 0,
            }}
          >
            WhatsApp automation, Notion systems and security checks for small
            businesses.
          </p>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "2px solid #D4DCE6",
            paddingTop: "24px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              backgroundColor: "#0B52CC",
              color: "#FFFFFF",
              padding: "14px 24px",
              borderRadius: "10px",
              fontWeight: 700,
              fontSize: "20px",
            }}
          >
            About 10 hrs saved / wk for a kaftan brand’s WhatsApp orders
          </div>
          <div
            style={{
              color: "#0E1520",
              fontSize: "22px",
              fontWeight: 600,
            }}
          >
            www.madebykubo.com
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
