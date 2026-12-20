import React from "react";
import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";
import { ServiceLandingPage } from "@/components/ServiceLandingPage";

const PAGE_PATH = "/whatsapp-automation-nigeria";
const PAGE_TITLE = "WhatsApp Order Automation Nigeria | Made by Kubo";
const PAGE_DESCRIPTION =
  "Automate WhatsApp orders, replies and follow-ups for your small business in Nigeria. Connect Google Sheets or Notion. From $200.";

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

export default function WhatsAppAutomationNigeriaPage() {
  return (
    <ServiceLandingPage
      priceBadge="From $200"
      h1="WhatsApp order and follow-up automation for Nigerian small businesses"
      openingParagraph="A customer sends a reference photo, asks for a price and places an order days later. When they ask for an update, can your team find the right picture and tell them where the order stands? I set up WhatsApp Business so customers get replies and progress updates without your team typing the same answers all day."
      whatYouGet={[
        "A structured way to collect order details and log reference photos in WhatsApp.",
        "Automatic replies, order status updates and customer follow-ups.",
        "A connection to Google Sheets or Notion with control over who can access order information.",
      ]}
      whoItIsForParagraphs={[
        "This setup is for small businesses in Abuja and across Nigeria that take orders in chat. It’s particularly useful if customers send pictures, orders move through several stages or your team spends time checking old conversations before replying.",
        "Think about the last time someone asked when their order would be ready. If you had to find a photo in one place and check progress in another, that’s a useful starting point for our first conversation.",
      ]}
      proofHeading="How a kaftan brand handled orders"
      proofParagraph="A kaftan brand had customer details and reference pictures scattered across chats, and customers couldn’t tell how far the tailor had got with their orders. I built a WhatsApp system that kept the enquiry, order, photos, progress updates, delivery and complaints in one conversation. The brand saved about 10 hours a week."
      priceParagraph="From $200. Start with a free 20-minute workflow and security check to decide what to automate first."
      faqs={[
        {
          question: "Can I keep using Google Sheets?",
          answer:
            "Yes. I can connect WhatsApp orders to Google Sheets. Notion is another option if that’s where your team tracks work.",
        },
        {
          question: "What happens to reference photos?",
          answer:
            "The order process collects and logs the pictures customers send. That gives your team a way to check what the customer requested.",
        },
        {
          question: "Can customers get updates before delivery?",
          answer:
            "Yes. Progress updates can go out at different stages of the order, so customers don’t have to ask each time.",
        },
        {
          question: "Where should I start if I get lots of repeat questions?",
          answer:
            "Bring one example of a question your team answers every day. We can look at whether an automatic reply or a status update would help more.",
        },
      ]}
      finalHeading="Show me how you take orders"
      finalParagraphPrefix="Message me on WhatsApp at "
      finalParagraphMiddle=" or email "
      finalParagraphSuffix=". Describe one typical order without sharing customer details and ask for the free check."
    />
  );
}
