import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, MessageSquare } from "lucide-react";
import { WHATSAPP_URL, GAMES_CATALOG } from "@/lib/site";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-bg text-ink flex flex-col justify-between">
      <SiteHeader />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-20 w-full flex-1">
        <div className="rounded-lg bg-surface border border-line p-8 sm:p-12 space-y-6">
          <p className="font-mono text-sm font-semibold text-muted tabular-nums">
            Error 404
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-ink leading-tight">
            That page is missing from the board.
          </h1>
          <p className="text-base sm:text-lg text-muted max-w-[54ch] leading-relaxed">
            The link you opened does not exist on Made by Kubo. Head back to the
            home page or message Shalom directly on WhatsApp.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href="/"
              className="kubo-key inline-flex items-center gap-2 min-h-[48px] px-5 rounded-sm bg-accent hover:bg-accent-hover text-white font-semibold text-sm sm:text-base"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Return to home</span>
            </Link>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="kubo-key inline-flex items-center gap-2 min-h-[48px] px-5 rounded-sm bg-bg border border-line hover:border-line-strong text-ink font-semibold text-sm sm:text-base"
            >
              <MessageSquare
                className="w-4 h-4 text-muted"
                aria-hidden="true"
              />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          <div className="pt-6 border-t border-line flex flex-wrap gap-4 text-sm">
            {GAMES_CATALOG.map((game) => (
              <a
                key={game.id}
                href={game.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-ink font-medium hover:text-accent"
              >
                <span>{game.name}</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
