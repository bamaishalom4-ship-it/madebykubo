import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Shalom Bamai | Made by Kubo — Streamline Operations & Secure Client Data";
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
          backgroundColor: "#07080C",
          backgroundImage:
            "radial-gradient(circle at 85% 15%, rgba(16, 185, 129, 0.25), transparent 55%)",
          padding: "64px 72px",
          color: "#F8FAFC",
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
              gap: "12px",
              padding: "10px 20px",
              borderRadius: "999px",
              backgroundColor: "rgba(16, 185, 129, 0.12)",
              border: "1px solid rgba(16, 185, 129, 0.4)",
            }}
          >
            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "999px",
                backgroundColor: "#10B981",
              }}
            />
            <span
              style={{
                color: "#34D399",
                fontSize: "18px",
                fontWeight: 700,
                letterSpacing: "0.08em",
              }}
            >
              MADE BY KUBO • ABUJA, NIGERIA
            </span>
          </div>
          <span
            style={{
              color: "#94A3B8",
              fontSize: "20px",
              fontWeight: 500,
            }}
          >
            Shalom Bamai • Creative Technologist
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "64px",
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              color: "#F8FAFC",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>I help businesses streamline</span>
            <span style={{ color: "#10B981" }}>their operations.</span>
          </div>
          <p
            style={{
              fontSize: "26px",
              color: "#94A3B8",
              maxWidth: "900px",
              lineHeight: 1.45,
              margin: 0,
            }}
          >
            Automating repetitive daily tasks with AI and custom Notion systems
            — while keeping your client data secure.
          </p>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.1)",
            paddingTop: "28px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
              backgroundColor: "#10B981",
              color: "#04130E",
              padding: "14px 26px",
              borderRadius: "14px",
              fontWeight: 800,
              fontSize: "22px",
            }}
          >
            10–15 hrs saved per employee, per week
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              color: "#E2E8F0",
              fontSize: "22px",
              fontWeight: 600,
            }}
          >
            Book a Free 20-min Workflow & Security Check →
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
