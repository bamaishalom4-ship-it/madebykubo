"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, RotateCcw, ArrowUpRight, ArrowRight } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/site";

export interface LeakItem {
  id: string;
  label: string;
  pain: string;
  fix: string;
}

export const WHATSAPP_BOTTLENECKS: LeakItem[] = [
  {
    id: "manual-replies",
    label: "Repetitive WhatsApp replies",
    pain: "Staff typing the same price lists, sizing questions, and delivery answers all day.",
    fix: "WhatsApp Business auto-replies answer routine questions the moment a buyer writes.",
  },
  {
    id: "lost-photos",
    label: "Buried order reference photos",
    pain: "Customer sample pictures and measurements lost in long chat histories.",
    fix: "One guided WhatsApp order flow saves every photo and note straight to a sheet or Notion.",
  },
  {
    id: "order-updates",
    label: "Constant status enquiries",
    pain: "Buyers calling or messaging repeatedly because they do not know their order stage.",
    fix: "Automated WhatsApp progress updates notify customers as their order moves forward.",
  },
  {
    id: "missed-followups",
    label: "Forgotten lead follow-ups",
    pain: "Interested buyers ask for a price, go quiet, and nobody remembers to check back.",
    fix: "Scheduled WhatsApp follow-ups check back politely so warm leads do not slip away.",
  },
  {
    id: "copy-paste",
    label: "Copy-pasting into spreadsheets",
    pain: "Manually moving WhatsApp orders into notebooks, sheets, or staff group chats.",
    fix: "WhatsApp Business connected directly to Google Sheets or a custom Notion workspace.",
  },
  {
    id: "open-data",
    label: "Unprotected customer contacts",
    pain: "Customer phone numbers, addresses, and payment receipts sitting in shared open files.",
    fix: "Locked-down permissions and a small business security check with findings in 48 hours.",
  },
];

export function WorkflowDiagnosticBoard() {
  const [clearedIds, setClearedIds] = useState<string[]>([]);

  const handleToggle = (id: string) => {
    setClearedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const flaggedLabels = WHATSAPP_BOTTLENECKS.filter((item) =>
    clearedIds.includes(item.id)
  ).map((item) => item.label);

  const whatsappHref = buildWhatsAppUrl(flaggedLabels);
  const progressPct = Math.round(
    (clearedIds.length / WHATSAPP_BOTTLENECKS.length) * 100
  );

  return (
    <div
      id="bottlenecks"
      className="bg-workbench-dots rounded-lg border border-line p-4 sm:p-6"
      aria-label="WhatsApp order bottleneck calculator"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-ink leading-snug">
            Tap the WhatsApp bottlenecks slowing your orders down
          </h2>
          <p className="text-sm text-muted mt-1">
            Tap each bottleneck your team deals with to see the WhatsApp
            automation fix and prefill your check note.
          </p>
        </div>

        {clearedIds.length > 0 && (
          <button
            type="button"
            onClick={() => setClearedIds([])}
            className="kubo-key inline-flex items-center gap-1.5 min-h-[44px] px-3 rounded-sm bg-surface border border-line text-sm font-medium text-ink hover:border-line-strong"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Reset</span>
          </button>
        )}
      </div>

      <div className="rounded-md bg-surface border border-line p-3.5 mb-4">
        <div className="flex items-baseline justify-between gap-4">
          <span className="text-sm font-medium text-muted">
            WhatsApp bottlenecks flagged
          </span>
          <div className="font-mono text-base sm:text-lg font-semibold text-ink tabular-nums">
            {clearedIds.length} of {WHATSAPP_BOTTLENECKS.length}
          </div>
        </div>
        <div
          className="mt-2.5 h-2 w-full rounded-full bg-recessed overflow-hidden"
          role="progressbar"
          aria-valuenow={progressPct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="WhatsApp bottlenecks flagged"
        >
          <div
            className="h-full bg-accent transition-transform duration-200 origin-left"
            style={{
              transform: `scaleX(${clearedIds.length / WHATSAPP_BOTTLENECKS.length})`,
            }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {WHATSAPP_BOTTLENECKS.map((item) => {
          const isFixed = clearedIds.includes(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleToggle(item.id)}
              aria-pressed={isFixed}
              className={`kubo-key text-left min-h-[116px] p-3.5 rounded-md border flex flex-col justify-between ${
                isFixed
                  ? "bg-success-bg border-success text-ink"
                  : "bg-surface border-line hover:border-line-strong text-ink"
              }`}
            >
              <div className="flex items-start justify-between gap-2 w-full">
                <span className="font-semibold text-sm leading-snug text-ink">
                  {item.label}
                </span>
                <span
                  className={`font-mono text-xs font-medium px-2 py-0.5 rounded-sm shrink-0 ${
                    isFixed
                      ? "bg-surface text-success border border-success"
                      : "bg-danger-bg text-danger"
                  }`}
                >
                  {isFixed ? (
                    <span className="inline-flex items-center gap-1">
                      <Check className="w-3 h-3" aria-hidden="true" />
                      Fix
                    </span>
                  ) : (
                    "Leak"
                  )}
                </span>
              </div>

              <p
                className={`text-xs leading-relaxed mt-2 ${
                  isFixed ? "text-success font-medium" : "text-muted"
                }`}
              >
                {isFixed ? item.fix : item.pain}
              </p>
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-line">
        <p className="text-xs text-muted">
          {clearedIds.length === 0
            ? "Tap any card above to preview how WhatsApp automation removes it."
            : "Your selected bottlenecks are ready to send on WhatsApp or review in a free check."}
        </p>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {clearedIds.length >= 1 && (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="kubo-key inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-sm bg-accent hover:bg-accent-hover text-white text-sm font-semibold"
            >
              <span>Send list on WhatsApp</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          )}
          <Link
            href="/contact"
            className="kubo-key inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-sm bg-surface hover:bg-recessed border border-line text-ink text-sm font-semibold"
          >
            <span>Book free check</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
