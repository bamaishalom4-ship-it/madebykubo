import type { Metadata } from "next";
import { ServicePageLayout } from "@/components/ServicePageLayout";
import { SITE_URL, PACKAGES, CASE_STUDIES } from "@/lib/site";

export const metadata: Metadata = {
  title: "Notion Setup for Small Businesses & Teams | Made by Kubo",
  description:
    "Custom Notion workspaces for orders, clients, projects, and tasks — plus a short walkthrough video for your team. Built by Shalom Bamai in Abuja and remotely. Starting at $100.",
  alternates: {
    canonical: "/notion-setup",
  },
  openGraph: {
    url: `${SITE_URL}/notion-setup`,
    title: "Notion Setup for Small Businesses & Teams | Made by Kubo",
    description:
      "Custom Notion workspace for orders, clients or tasks, plus a short walkthrough video. Starting at $100.",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "Notion setup for small businesses by Made by Kubo",
      },
    ],
  },
};

export default function NotionSetupPage() {
  const pkg = PACKAGES.find((p) => p.id === "notion")!;
  const notionCase = CASE_STUDIES[1];

  return (
    <ServicePageLayout
      currentPath="/notion-setup"
      h1="Notion setup for small businesses and teams"
      intro="Spreadsheets, sticky notes, and scattered chat threads make simple operations feel chaotic. I design custom Notion workspaces tailored to how your team handles orders, clients, hiring, or tasks — delivered with a short walkthrough video so everyone can use it immediately."
      highlights={[
        "Custom databases for client orders, projects, or team tasks",
        "Role-based permissions so sensitive client data stays private",
        "Short walkthrough video included for effortless team handover",
      ]}
      caseStudy={{
        heading: "The Idea Incubator & Validation Lab",
        clientType: notionCase.clientType,
        problem: notionCase.problem,
        whatIBuilt: notionCase.whatIBuilt,
        primaryResult: notionCase.primaryResult,
        secondaryResult: notionCase.secondaryResult,
        note: notionCase.note,
      }}
      pkg={pkg}
    />
  );
}
