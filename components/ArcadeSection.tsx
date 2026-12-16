"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { ARCADE_GAMES } from "@/lib/site";

export function ArcadeSection() {
  return (
    <section
      id="arcade"
      className="console-zone bg-console-surface text-console-text py-12 sm:py-16 border-t border-console-line"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-md">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-console-text">
              Also built: the Kubo Arcade
            </h2>
            <p className="text-sm text-console-muted mt-1 leading-relaxed">
              Three offline-ready browser games designed and shipped by Made by
              Kubo.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 flex-1 lg:max-w-2xl">
            {ARCADE_GAMES.map((game) => (
              <a
                key={game.name}
                href={game.href}
                target="_blank"
                rel="noopener noreferrer"
                className="kubo-key rounded-md bg-console-bg border border-console-line hover:border-console-accent p-4 flex flex-col justify-between gap-2 min-h-[88px]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-base text-console-text">
                    {game.name}
                  </span>
                  <ArrowUpRight
                    className="w-4 h-4 text-console-accent shrink-0"
                    aria-hidden="true"
                  />
                </div>
                <span className="font-mono text-xs text-console-muted truncate">
                  {game.domain}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
