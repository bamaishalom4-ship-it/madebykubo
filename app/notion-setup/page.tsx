import React from "react";
import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";
import { ServiceLandingPage } from "@/components/ServiceLandingPage";

const PAGE_PATH = "/notion-setup";
const PAGE_TITLE = "Notion Workspace Setup & Consultant | Made by Kubo";
const PAGE_DESCRIPTION =
  "Get a custom Notion workspace for orders, client records, projects or hiring. Includes role permissions and a walkthrough video. From $100.";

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

export default function NotionSetupPage() {
  return (
    <ServiceLandingPage
      priceBadge="From $100"
      h1="Custom Notion workspace setup for small teams and solo founders"
      openingParagraph="Which orders need attention today? If answering that question means opening three spreadsheets and asking someone to check a chat, your team needs a clearer way to track work. I build Notion workspaces around the decisions you make each day, from which client to follow up with to which idea to pursue."
      whatYouGet={[
        "Custom Notion databases for the work you do every day, such as tracking orders, clients, projects or hiring.",
        "Permissions based on team roles, so you can limit access to sensitive client information.",
        "A short walkthrough video showing your team how to use the workspace.",
      ]}
      whoItIsForParagraphs={[
        "You might run a small team that keeps a separate list for every project. One person updates the order sheet while another keeps customer details in a chat. A shared workspace gives both people a place to check the latest record.",
        "You can also use Notion on your own. If you’re a founder deciding what to build next, a structured way to compare ideas can be more useful than another page of notes.",
      ]}
      proofHeading="A system for deciding which ideas to build"
      proofParagraph="Solo builders had plenty of ideas but no quick way to decide which ones deserved more time. I built The Idea Incubator & Validation Lab in Notion to score and filter ideas in one place. That gives a builder a shortlist to consider before committing to a project."
      priceParagraph="From $100 for a custom Notion setup. You can request it on its own or alongside WhatsApp order automation."
      faqs={[
        {
          question: "Do I need a team to use this?",
          answer:
            "No. A solo founder can use a workspace to compare ideas, organise projects or keep track of clients.",
        },
        {
          question: "Does everyone need to see every client record?",
          answer:
            "No. We can decide which roles need access to sensitive information and set permissions around those responsibilities.",
        },
        {
          question: "Can I use Notion to track WhatsApp orders?",
          answer:
            "Yes. A WhatsApp connection can bring order information into Notion. Tell me if you need that connection as well as the workspace so we can scope both.",
        },
        {
          question: "How will my team learn the setup?",
          answer:
            "You’ll get a short walkthrough video covering your workspace. Your team can refer back to it when working through the same tasks.",
        },
      ]}
      finalHeading="Tell me what you need to find"
      finalParagraphPrefix="Message me on WhatsApp at "
      finalParagraphMiddle=" or email "
      finalParagraphSuffix=". Bring one question your current records make hard to answer to the free 20-minute check."
    />
  );
}
