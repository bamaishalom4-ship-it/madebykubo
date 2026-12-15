import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Shalom Bamai — Made by Kubo, Abuja, Nigeria";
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

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "66px",
              fontWeight: 800,
              lineHeight: 1.04,
              letterSpacing: "-0.03em",
              color: "#0E1520",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>I help businesses</span>
            <span
              style={{
                backgroundColor: "#DCE8FB",
                padding: "4px 16px 8px",
                alignSelf: "flex-start",
                marginTop: "6px",
                borderRadius: "6px",
              }}
            >
              streamline their operations.
            </span>
          </div>
          <p
            style={{
              fontSize: "26px",
              color: "#465466",
              maxWidth: "880px",
              lineHeight: 1.4,
              margin: 0,
            }}
          >
            AI automation, custom Notion systems, client data security, web
            portfolios, and browser games.
          </p>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "2px solid #D4DCE6",
            paddingTop: "26px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              backgroundColor: "#0B52CC",
              color: "#FFFFFF",
              padding: "14px 26px",
              borderRadius: "10px",
              fontWeight: 700,
              fontSize: "22px",
            }}
          >
            10–15 hrs saved per employee, per week
          </div>
          <div
            style={{
              color: "#0E1520",
              fontSize: "22px",
              fontWeight: 600,
            }}
          >
            madebykubo.vercel.app
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
