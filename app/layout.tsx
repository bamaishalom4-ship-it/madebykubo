import type { Metadata, Viewport } from "next";
import { Chivo, IBM_Plex_Mono } from "next/font/google";
import {
  SITE_URL,
  CONTACT_EMAIL,
  PHONE_E164,
  SOCIAL_PROFILES,
  PACKAGE_PRICES,
} from "@/lib/site";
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
    "Shalom Bamai automates WhatsApp orders and follow-ups, builds Notion systems, runs small business security checks, and creates engagement games in Abuja and Nigeria.",
  keywords: [
    "WhatsApp automation Abuja",
    "WhatsApp Business automation Nigeria",
    "Notion setup Nigeria",
    "Cybersecurity check Abuja",
    "Engagement games for apps and blogs",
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
    icon: [
      { url: "/favicon.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: "/favicon.png",
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: SITE_URL,
    siteName: "Made by Kubo",
    title: "WhatsApp Automation & Notion Systems in Abuja | Made by Kubo",
    description:
      "Shalom Bamai automates WhatsApp orders and follow-ups, builds Notion systems, and runs security checks for small businesses in Abuja and Nigeria.",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "Shalom Bamai, founder of Made by Kubo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "WhatsApp Automation & Notion Systems in Abuja | Made by Kubo",
    description:
      "WhatsApp order automation, Notion workspaces, security checks, and engagement games from Made by Kubo in Abuja.",
    images: [`${SITE_URL}/opengraph-image`],
  },
  robots: {
    index: true,
    follow: true,
  },
  ...(process.env.NEXT_PUBLIC_GSC_VERIFICATION
    ? {
        verification: {
          google: process.env.NEXT_PUBLIC_GSC_VERIFICATION,
        },
      }
    : {}),
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Shalom Bamai",
  jobTitle: "Founder, Made by Kubo",
  url: SITE_URL,
  image: `${SITE_URL}/shalom-bamai.png`,
  email: `mailto:${CONTACT_EMAIL}`,
  telephone: PHONE_E164,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Abuja",
    addressRegion: "FCT",
    addressCountry: "NG",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Federal University of Technology Minna",
  },
  sameAs: SOCIAL_PROFILES.map((p) => p.href),
};

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Made by Kubo",
  url: SITE_URL,
  image: `${SITE_URL}/opengraph-image`,
  email: CONTACT_EMAIL,
  telephone: PHONE_E164,
  priceRange: "$50 - $200+",
  founder: {
    "@type": "Person",
    name: "Shalom Bamai",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Abuja",
    addressRegion: "FCT",
    addressCountry: "NG",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: PHONE_E164,
    email: CONTACT_EMAIL,
    contactType: "customer service",
    areaServed: "NG",
    availableLanguage: ["English"],
  },
  areaServed: [
    { "@type": "City", name: "Abuja" },
    { "@type": "Country", name: "Nigeria" },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Made by Kubo Services",
    itemListElement: [
      {
        "@type": "Offer",
        name: "WhatsApp Automation",
        priceCurrency: "USD",
        price: PACKAGE_PRICES.whatsapp,
        url: `${SITE_URL}/whatsapp-automation-nigeria`,
      },
      {
        "@type": "Offer",
        name: "Notion Setup",
        priceCurrency: "USD",
        price: PACKAGE_PRICES.notion,
        url: `${SITE_URL}/notion-setup`,
      },
      {
        "@type": "Offer",
        name: "Security Check",
        priceCurrency: "USD",
        price: PACKAGE_PRICES.security,
        url: `${SITE_URL}/cybersecurity-check-abuja`,
      },
    ],
  },
  description:
    "WhatsApp and workflow automation, Notion systems, cybersecurity checks for small businesses in Abuja and Nigeria, plus engagement games for apps and blogs.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${chivo.variable} ${ibmPlexMono.variable}`}>
      <body className="font-sans bg-bg text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
