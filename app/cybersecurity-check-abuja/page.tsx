import React from "react";
import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";
import { ServiceLandingPage } from "@/components/ServiceLandingPage";

const PAGE_PATH = "/cybersecurity-check-abuja";
const PAGE_TITLE = "Small Business Cybersecurity Check Abuja | Made by Kubo";
const PAGE_DESCRIPTION =
  "Check business logins, shared files and customer data in Abuja. Get a one-page list of priorities within 48 hours. From $50.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: PAGE_PATH,
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}${PAGE_PATH}`,
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: PAGE_TITLE,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [`${SITE_URL}/opengraph-image`],
  },
};

export default function CybersecurityCheckAbujaPage() {
  return (
    <ServiceLandingPage
      priceBadge="From $50"
      h1="Small-business cybersecurity and customer-data check in Abuja"
      openingParagraph="Who can open the spreadsheet where you keep customer details? If you’re unsure, I can review how your team uses business accounts, devices and shared files. You’ll get one page explaining what needs attention and what to tackle first."
      whatYouGet={[
        "A review of business logins, accounts and two-factor authentication settings.",
        "A check of shared files, spreadsheets and links to client information that may be open more widely than intended.",
        "A plain-language summary of findings on one page within 48 hours.",
      ]}
      whoItIsForParagraphs={[
        "I work with small businesses in Abuja that handle customer records as part of everyday work. You might collect order details on WhatsApp, keep client information in a shared folder or use the same business account across a team.",
        "If you’ve changed who handles orders, it’s worth asking whether the right people still have access. If you share files with clients, you might want to know who else can open a link. These are practical questions we can start with.",
      ]}
      proofHeading="My background in cybersecurity"
      proofParagraph="I’m Shalom Bamai. I earned a B.Tech in Cyber Security from the Federal University of Technology Minna in 2021. I worked as a Junior Cybersecurity Analyst at TechTribe NG in 2019 and as an IT Security Intern at Savana Smart Homes in 2022."
      priceParagraph="From $50 for the security check. You can request it separately from a WhatsApp or Notion setup."
      faqs={[
        {
          question: "How does the free check differ from the paid review?",
          answer:
            "The free 20-minute conversation looks at your workflow and flags a customer data risk. The paid review goes into your business accounts, settings and shared files in more detail.",
        },
        {
          question: "Can the review include our website and devices?",
          answer:
            "Yes. Tell me which website and devices your team uses for business so we can agree on what to include.",
        },
        {
          question: "Do you need passwords in my first message?",
          answer:
            "No. Describe the accounts and files your team uses. Keep passwords, customer names and private links out of your message.",
        },
        {
          question: "Will the report tell me where to start?",
          answer:
            "Yes. You’ll get a short priority list in everyday language. A review can highlight risks, but it can’t guarantee that nothing will ever go wrong.",
        },
      ]}
      finalHeading="Ask for a security check"
      finalParagraphPrefix="WhatsApp me on "
      finalParagraphMiddle=" or email "
      finalParagraphSuffix=". Tell me which part of handling customer information concerns you most and ask for a free 20-minute check."
    />
  );
}
