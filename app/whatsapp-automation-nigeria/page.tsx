import type { Metadata } from "next";
import { ServicePageLayout } from "@/components/ServicePageLayout";
import { SITE_URL, PACKAGES, CASE_STUDIES } from "@/lib/site";

export const metadata: Metadata = {
  title: "WhatsApp Automation for Nigerian Businesses | Made by Kubo",
  description:
    "Automate WhatsApp Business orders, auto-replies, and customer follow-ups connected to a sheet or Notion. Built by Shalom Bamai in Abuja, Nigeria. Starting at $200.",
  alternates: {
    canonical: "/whatsapp-automation-nigeria",
  },
  openGraph: {
    url: `${SITE_URL}/whatsapp-automation-nigeria`,
    title: "WhatsApp Automation for Nigerian Businesses | Made by Kubo",
    description:
      "WhatsApp Business order capture, auto-replies, and customer progress updates connected to a sheet or Notion. Starting at $200.",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "WhatsApp order and follow-up automation by Made by Kubo",
      },
    ],
  },
};

export default function WhatsAppAutomationPage() {
  const pkg = PACKAGES.find((p) => p.id === "whatsapp")!;
  const kaftanCase = CASE_STUDIES[0];

  return (
    <ServicePageLayout
      currentPath="/whatsapp-automation-nigeria"
      h1="WhatsApp order and follow-up automation for Nigerian businesses"
      intro="If your team runs sales and customer support out of WhatsApp Business, manual replies and lost order photos eat up your day. I build clean WhatsApp automations that capture orders, reply instantly, send status updates, and log everything safely into your spreadsheet or Notion workspace."
      highlights={[
        "Structured order capture and reference photo logging in one chat",
        "Automated customer progress updates and follow-ups",
        "Connected straight to Google Sheets or Notion with locked permissions",
      ]}
      caseStudy={{
        heading: "Kaftan fashion brand WhatsApp system",
        clientType: kaftanCase.clientType,
        problem: kaftanCase.problem,
        whatIBuilt: kaftanCase.whatIBuilt,
        primaryResult: kaftanCase.primaryResult,
        secondaryResult: kaftanCase.secondaryResult,
        note: kaftanCase.note,
      }}
      pkg={pkg}
    />
  );
}
