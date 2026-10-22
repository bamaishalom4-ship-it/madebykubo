import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#07080C",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://madebykubo.vercel.app"),
  title: "Shalom Bamai | Made by Kubo — Workflow Automation, Notion Systems & Security",
  description:
    "I help businesses streamline their operations. Automate boring, repetitive daily tasks using AI and custom Notion systems while keeping your client data secure. Save 10–15 hrs per employee weekly.",
  keywords: [
    "Shalom Bamai",
    "Made by Kubo",
    "Workflow Automation Abuja",
    "AI Automation Nigeria",
    "Custom Notion Systems",
    "Cybersecurity Consultation Abuja",
    "Business Operations Consultant",
    "Creative Technologist Abuja",
  ],
  authors: [{ name: "Shalom Bamai", url: "https://www.linkedin.com/in/bamai-shalom-b13604132" }],
  creator: "Shalom Bamai (Made by Kubo)",
  icons: {
    icon: "/made-by-kubo-logo.jpg",
    apple: "/made-by-kubo-logo.jpg",
  },
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: "https://madebykubo.vercel.app",
    siteName: "Made by Kubo — Shalom Bamai",
    title: "I help businesses streamline their operations | Shalom Bamai (Made by Kubo)",
    description:
      "Automate repetitive daily tasks using AI and custom Notion systems, while keeping your client data secure. 10–15 hrs saved per employee, per week.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Shalom Bamai — Made by Kubo | Streamline Operations & Secure Client Data",
      },
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "Made by Kubo — Workflow & Security Check",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shalom Bamai | Made by Kubo — Streamline Operations & Secure Data",
    description:
      "Save 10–15 hrs per employee weekly with AI automation, custom Notion systems, and practical cybersecurity.",
    images: ["/opengraph-image"],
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
    <html lang="en" className={`${inter.variable} ${jakarta.variable} dark`}>
      <body className="font-sans bg-obsidian-950 text-slate-100 antialiased selection:bg-accent selection:text-obsidian-950">
        {children}
      </body>
    </html>
  );
}
