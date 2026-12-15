import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, MessageSquare } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-bg text-ink flex flex-col justify-between">
      <header className="bg-surface border-b border-line">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link
            href="/"
            className="kubo-key inline-flex items-center gap-2.5 min-h-[44px]"
          >
            <img
              src="/made-by-kubo-logo.jpg"
              alt="Made by Kubo logo"
              width={36}
              height={36}
              className="w-9 h-9 rounded-full object-cover border border-line"
            />
            <span className="font-bold text-base text-ink">Made by Kubo</span>
          </Link>
          <Link
            href="/#free-check"
            className="kubo-key inline-flex items-center min-h-[44px] px-4 rounded-sm bg-accent hover:bg-accent-hover text-white font-semibold text-sm"
          >
            Book a Check
          </Link>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-20 w-full">
        <div className="rounded-lg bg-surface border border-line p-8 sm:p-12 space-y-6">
          <p className="font-mono text-sm font-semibold text-muted tabular-nums">
            Error 404
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-ink leading-tight">
            That tile is missing from the board.
          </h1>
          <p className="text-base sm:text-lg text-muted max-w-[54ch] leading-relaxed">
            The page you tried to open does not exist on Made by Kubo. You can
            head back to the main portfolio, try one of the browser games, or
            message Shalom directly on WhatsApp.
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
              href="https://wa.me/2348133710146"
              target="_blank"
              rel="noopener noreferrer"
              className="kubo-key inline-flex items-center gap-2 min-h-[48px] px-5 rounded-sm bg-bg border border-line hover:border-line-strong text-ink font-semibold text-sm sm:text-base"
            >
              <MessageSquare className="w-4 h-4 text-muted" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          <div className="pt-6 border-t border-line flex flex-wrap gap-4 text-sm">
            <a
              href="https://brainsweep.madebykubo.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-ink font-medium hover:text-accent"
            >
              <span>BrainSweep</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <a
              href="https://tilecraft.madebykubo.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-ink font-medium hover:text-accent"
            >
              <span>TileCraft</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <a
              href="https://stackfour.madebykubo.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-ink font-medium hover:text-accent"
            >
              <span>Stack Four</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <a
              href="https://azeezalawal.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-ink font-medium hover:text-accent"
            >
              <span>Azeeza Lawal Portfolio</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </main>

      <footer className="py-6 text-center text-xs text-muted">
        Made by Kubo, Abuja, Nigeria
      </footer>
    </div>
  );
}
