import type { Metadata } from "next";
import { HomeClient } from "@/components/HomeClient";
import {
  SITE_URL,
  CONTACT_EMAIL,
  PHONE_E164,
  SOCIAL_PROFILES,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "WhatsApp Automation & Notion Systems in Abuja | Made by Kubo",
  description:
    "Shalom Bamai automates WhatsApp orders and follow-ups, builds Notion systems and runs security checks for small businesses in Abuja and remotely. Free 20-minute check.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    url: SITE_URL,
    title: "WhatsApp Automation & Notion Systems in Abuja | Made by Kubo",
    description:
      "Shalom Bamai automates WhatsApp orders and follow-ups, builds Notion systems and runs security checks for small businesses in Abuja and remotely. Free 20-minute check.",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "Shalom Bamai, founder of Made by Kubo",
      },
    ],
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Shalom Bamai",
  jobTitle: "Founder & Automation Consultant",
  url: SITE_URL,
  image: `${SITE_URL}/shalom-bamai.png`,
  email: `mailto:${CONTACT_EMAIL}`,
  telephone: PHONE_E164,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Abuja",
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
  founder: {
    "@type": "Person",
    name: "Shalom Bamai",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Abuja",
    addressCountry: "NG",
  },
  areaServed: [
    { "@type": "City", name: "Abuja" },
    { "@type": "Country", name: "Nigeria" },
    { "@type": "Place", name: "Remote" },
  ],
  priceRange: "$50 - $200+",
  description:
    "WhatsApp order and follow-up automation, custom Notion systems, and small-business security checks by Shalom Bamai in Abuja and remotely.",
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <HomeClient />
    </>
  );
}
