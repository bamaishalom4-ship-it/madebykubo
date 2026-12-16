import type { Metadata } from "next";
import { ServicePageLayout } from "@/components/ServicePageLayout";
import { SITE_URL, PACKAGES, CREDENTIALS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Cybersecurity Check for Small Businesses in Abuja | Made by Kubo",
  description:
    "Practical review of logins, devices, shared files, and customer-data handling for small businesses in Abuja and remotely. One-page findings within 48 hours. Starting at $50.",
  alternates: {
    canonical: "/cybersecurity-check-abuja",
  },
  openGraph: {
    url: `${SITE_URL}/cybersecurity-check-abuja`,
    title: "Cybersecurity Check for Small Businesses in Abuja | Made by Kubo",
    description:
      "Review of logins, devices, shared files and customer-data handling. One-page findings within 48 hours. Starting at $50.",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "Cybersecurity check for small businesses in Abuja by Made by Kubo",
      },
    ],
  },
};

export default function CybersecurityCheckPage() {
  const pkg = PACKAGES.find((p) => p.id === "security")!;

  return (
    <ServicePageLayout
      currentPath="/cybersecurity-check-abuja"
      h1="Cybersecurity check for small businesses in Abuja"
      intro="Most small-business data leaks do not come from movie-style hackers — they come from shared passwords, open Google Drive or Notion links, and former staff still logged into company tools. I review your logins, devices, shared files, and customer-data handling and send a plain-language one-page findings sheet within 48 hours."
      highlights={[
        "Review of business accounts, logins, and two-factor authentication",
        "Audit of shared files, spreadsheets, and customer-data links",
        "Plain-language one-page findings report delivered within 48 hours",
      ]}
      caseStudy={{
        heading: "Security-first customer data handling",
        clientType: "Small businesses & startups",
        problem:
          "Growing teams often store customer phone numbers, orders, and waitlist leads across shared spreadsheets, WhatsApp accounts, and third-party tools without clear access controls.",
        whatIBuilt:
          "On operational builds like the Kaftan WhatsApp order system and Carpilot waitlist launch (44 sign-ups), I pair automation with practical access controls and customer-data hygiene from day one.",
        primaryResult: "One-page findings within 48 hours",
        secondaryResult:
          "Clear priorities written in plain English so your team can fix risks quickly",
        note: "Standard turnaround",
      }}
      pkg={pkg}
      extraNotes={{
        title: "Security background and credentials",
        items: CREDENTIALS,
      }}
    />
  );
}
