import type { Metadata, Viewport } from "next";
import { Chivo, IBM_Plex_Mono } from "next/font/google";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const chivo = Chivo({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
  preload: true,
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#f4f6f9",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "WhatsApp Automation & Notion Systems in Abuja | Made by Kubo",
  description:
    "Shalom Bamai automates WhatsApp orders and follow-ups, builds Notion systems and runs security checks for small businesses in Abuja and remotely. Free 20-minute check.",
  keywords: [
    "WhatsApp automation Abuja",
    "WhatsApp Business automation Nigeria",
    "Notion setup small business",
    "Cybersecurity check Abuja",
    "Shalom Bamai",
    "Made by Kubo",
  ],
  authors: [
    {
      name: "Shalom Bamai",
      url: "https://www.linkedin.com/in/bamai-shalom-b13604132",
    },
  ],
  creator: "Shalom Bamai",
  icons: {
    icon: "/made-by-kubo-logo.jpg",
    apple: "/made-by-kubo-logo.jpg",
  },
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: SITE_URL,
    siteName: "Made by Kubo",
    title: "WhatsApp Automation & Notion Systems in Abuja | Made by Kubo",
    description:
      "Shalom Bamai automates WhatsApp orders and follow-ups, builds Notion systems and runs security checks for small businesses in Abuja and remotely. Free 20-minute check.",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "Shalom Bamai, founder of Made by Kubo — WhatsApp automation, Notion systems, and security checks",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "WhatsApp Automation & Notion Systems in Abuja | Made by Kubo",
    description:
      "WhatsApp order automation, Notion workspaces, and security checks for small businesses in Abuja and remotely.",
    images: [`${SITE_URL}/opengraph-image`],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${chivo.variable} ${ibmPlexMono.variable}`}>
      <body className="font-sans bg-bg text-ink">{children}</body>
    </html>
  );
}
