"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const DOORS = [
  {
    key: "hr",
    label: "People & HR",
    route: "/engineer",
    summary:
      "Full-lifecycle talent management, HRIS analytics (Freshdesk, Zoho People, SeamlessHR), and equity operations for 500+ field staff across 19 Nigerian states.",
    highlight: "20% lift in employee satisfaction via streamlined HRIS workflows",
  },
  {
    key: "hire",
    label: "Hire me",
    route: "/hire",
    summary:
      "Structured career impact timeline paired with an interactive Master CV drawer so recruiters can scan roles, metrics, and contact details without friction.",
    highlight: "Interactive Master CV drawer and direct hiring brief",
  },
  {
    key: "media",
    label: "Impact & Media",
    route: "/creative",
    summary:
      "Global donor SDG partnerships (Gates & Bayer Foundations), communications strategy, and award-winning investigative journalism in Abuja.",
    highlight: "Three distinct editorial rooms inside one coherent personal site",
  },
];

export function AzeezaShowcase({
  onExplore,
}: {
  onExplore?: () => void;
}) {
  const [activeDoor, setActiveDoor] = useState(0);
  const current = DOORS[activeDoor];

  const handleSelect = (idx: number) => {
    setActiveDoor(idx);
    onExplore?.();
  };

  return (
    <article className="rounded-lg bg-surface border border-line p-6 sm:p-8 lg:p-10 mb-10">
      <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left editorial story */}
        <div className="lg:col-span-6 space-y-4">
          <div className="font-mono text-xs font-medium text-muted">
            Portfolio Design &amp; Frontend Build, Client Site
          </div>
          <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink leading-tight">
            Azeeza Muhammad Lawal — “my little corner of the internet”
          </h3>
          <p className="text-base text-muted leading-relaxed max-w-[58ch]">
            A personal portfolio designed and built for an Abuja-based HR
            Generalist, Talent Management Analyst, SDG Advocate, and
            Award-Winning Multimedia Journalist. Instead of cramming three
            careers onto one long scroll, visitors choose one of three doors
            that match why they came.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <a
              href="https://azeezalawal.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="kubo-key inline-flex items-center gap-2 min-h-[44px] px-5 rounded-sm bg-accent hover:bg-accent-hover text-white font-semibold text-sm"
            >
              <span>Visit azeezalawal.vercel.app</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <span className="font-mono text-xs text-muted">
              Custom multi-room UX, interactive Master CV
            </span>
          </div>
        </div>

        {/* Right interactive 3-Door architectural preview */}
        <div className="lg:col-span-6 rounded-md bg-recessed border border-line p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="font-mono text-xs text-muted">
              Interactive architecture preview
            </span>
            <span className="font-mono text-xs text-ink tabular-nums">
              Door {activeDoor + 1} of 3
            </span>
          </div>

          <div
            role="tablist"
            aria-label="Preview the three rooms of Azeeza Lawal's portfolio"
            className="grid grid-cols-3 gap-1.5 p-1 rounded-sm bg-surface border border-line mb-4"
          >
            {DOORS.map((door, idx) => {
              const selected = activeDoor === idx;
              return (
                <button
                  key={door.key}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => handleSelect(idx)}
                  className={`kubo-key relative min-h-[44px] px-2 rounded-sm text-xs sm:text-sm font-semibold ${
                    selected ? "text-white" : "text-ink hover:bg-recessed"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="azeeza-door-indicator"
                      transition={{ duration: 0.2, ease: [0.2, 0.8, 0.2, 1] }}
                      className="absolute inset-0 rounded-sm bg-console-bg"
                    />
                  )}
                  <span className="relative z-10">{door.label}</span>
                </button>
              );
            })}
          </div>

          <div className="rounded-sm bg-surface border border-line p-4 min-h-[144px] flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.key}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18, ease: [0.2, 0.8, 0.2, 1] }}
                className="space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-base text-ink">
                    {current.label}
                  </span>
                  <span className="font-mono text-xs text-muted">
                    azeezalawal.vercel.app{current.route}
                  </span>
                </div>
                <p className="text-sm text-muted leading-relaxed">
                  {current.summary}
                </p>
                <div className="pt-2 border-t border-line font-mono text-xs font-medium text-ink">
                  {current.highlight}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </article>
  );
}
