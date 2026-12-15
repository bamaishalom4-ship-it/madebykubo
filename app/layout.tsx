import type { Metadata, Viewport } from "next";
import { Chivo, IBM_Plex_Mono } from "next/font/google";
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
  metadataBase: new URL("https://madebykubo.vercel.app"),
  title: "Shalom Bamai — Made by Kubo | Operations Systems, Security & Games",
  description:
    "Shalom Bamai (Made by Kubo, Abuja). AI and Notion workflow automation, client data security, web design, and browser games including BrainSweep, TileCraft, and Stack Four.",
  keywords: [
    "Shalom Bamai",
    "Made by Kubo",
    "Workflow Automation Abuja",
    "Custom Notion Systems Nigeria",
    "Cybersecurity Consultation Abuja",
    "BrainSweep",
    "TileCraft",
    "Stack Four",
    "Azeeza Lawal Portfolio",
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
    url: "https://madebykubo.vercel.app",
    siteName: "Made by Kubo",
    title: "Shalom Bamai — Made by Kubo",
    description:
      "I help businesses streamline their operations with AI, custom Notion systems, and client data security — plus shipped browser games and web portfolios.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Shalom Bamai — Made by Kubo, Abuja, Nigeria",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shalom Bamai — Made by Kubo",
    description:
      "Workflow automation, Notion systems, cybersecurity checks, and shipped games from Abuja, Nigeria.",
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
    <html lang="en" className={`${chivo.variable} ${ibmPlexMono.variable}`}>
      <body className="font-sans bg-bg text-ink">
        {children}
      </body>
    </html>
  );
}
