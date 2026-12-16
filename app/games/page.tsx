import React from "react";
import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { GamesPageClient } from "@/components/GamesPageClient";

export const metadata: Metadata = {
  title: "Engagement games for apps and blogs | Made by Kubo",
  description:
    "Playable browser games built by Made by Kubo for apps, blogs, newsletters, and communities: BrainSweep, TileCraft, and Stack Four. Request a demo or free pilot.",
  alternates: {
    canonical: "/games",
  },
  openGraph: {
    url: `${SITE_URL}/games`,
    title: "Engagement games for apps and blogs | Made by Kubo",
    description:
      "BrainSweep, TileCraft, and Stack Four: live, offline-ready browser games for apps, blogs, and communities.",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "Engagement games for apps and blogs by Made by Kubo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Engagement games for apps and blogs | Made by Kubo",
    description:
      "BrainSweep, TileCraft, and Stack Four: built, live, and playable today.",
    images: [`${SITE_URL}/opengraph-image`],
  },
};

export default function GamesPage() {
  return (
    <div className="min-h-screen bg-bg text-ink flex flex-col">
      <SiteHeader />

      <main className="flex-1">
        <section className="py-12 sm:py-20 bg-bg">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-4">
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-ink leading-[1.07] max-w-[26ch]">
              Games that keep visitors coming back to your app or blog.
            </h1>
            <p className="text-base sm:text-lg text-muted leading-relaxed max-w-[56ch]">
              Built, live and playable today.
            </p>
          </div>
        </section>

        <GamesPageClient />
      </main>

      <SiteFooter />
    </div>
  );
}
