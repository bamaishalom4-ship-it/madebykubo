"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, RotateCcw, ArrowUpRight } from "lucide-react";

export interface LeakItem {
  id: string;
  label: string;
  pain: string;
  fix: string;
}

export const WORKFLOW_LEAKS: LeakItem[] = [
  {
    id: "whatsapp-replies",
    label: "Manual WhatsApp replies",
    pain: "Typing the same price lists, order confirmations, and follow-ups by hand all day.",
    fix: "Automated WhatsApp Business replies and follow-ups sent the moment a customer writes.",
  },
  {
    id: "spreadsheets",
    label: "Scattered spreadsheets",
    pain: "Orders, client details, and staff tasks split across multiple chats and tabs.",
    fix: "One custom Notion workspace for orders, clients, or tasks as a single source of truth.",
  },
  {
    id: "client-data",
    label: "Unsecured client data",
    pain: "Shared passwords, unmanaged devices, and open links exposing customer records.",
    fix: "A security check of logins, devices, and shared files with one-page findings in 48 hours.",
  },
  {
    id: "order-photos",
    label: "Lost reference photos",
    pain: "Customer photos and briefs buried in chats while buyers keep asking for order updates.",
    fix: "One WhatsApp flow that captures orders, logs reference photos, and sends progress updates.",
  },
  {
    id: "handoffs",
    label: "Manual tool handoffs",
    pain: "Staff copying details from messages into sheets, then chasing someone else by phone.",
    fix: "WhatsApp Business connected directly to your spreadsheet or Notion workspace.",
  },
  {
    id: "idea-noise",
    label: "Unfiltered project ideas",
    pain: "Time spent building offers or products before testing whether people want them.",
    fix: "A Notion validation workspace or waitlist launch to test demand before a full build.",
  },
];

interface Props {
  clearedIds: string[];
  onToggleLeak: (id: string) => void;
  onReset: () => void;
  whatsappHref: string;
}

export function WorkflowDiagnosticBoard({
  clearedIds,
  onToggleLeak,
  onReset,
  whatsappHref,
}: Props) {
  const progressPct = Math.round(
    (clearedIds.length / WORKFLOW_LEAKS.length) * 100
  );

  return (
    <div
      className="bg-workbench-dots rounded-lg border border-line p-4 sm:p-6"
      aria-label="Interactive workflow bottleneck checker"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h2 className="text-base font-bold text-ink leading-snug">
            Bottleneck checker: tap what slows your team down
          </h2>
          <p className="text-sm text-muted mt-0.5">
            Each tap shows the Made by Kubo fix and adds it to your WhatsApp
            booking note.
          </p>
        </div>

        {clearedIds.length > 0 && (
          <button
            type="button"
            onClick={onReset}
            className="kubo-key inline-flex items-center gap-1.5 min-h-[44px] px-3 rounded-sm bg-surface border border-line text-sm font-medium text-ink hover:border-line-strong"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Reset</span>
          </button>
        )}
      </div>

      {/* Live readout bar */}
      <div className="rounded-md bg-surface border border-line p-3.5 mb-4">
        <div className="flex items-baseline justify-between gap-4">
          <span className="text-sm font-medium text-muted">
            Bottlenecks flagged for your check
          </span>
          <div className="font-mono text-base sm:text-lg font-semibold text-ink tabular-nums">
            {clearedIds.length} of {WORKFLOW_LEAKS.length}
          </div>
        </div>
        <div
          className="mt-2.5 h-2 w-full rounded-full bg-recessed overflow-hidden"
          role="progressbar"
          aria-valuenow={progressPct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Workflow bottlenecks flagged"
        >
          <motion.div
            className="h-full bg-accent origin-left"
            initial={false}
            animate={{ scaleX: clearedIds.length / WORKFLOW_LEAKS.length }}
            transition={{ duration: 0.24, ease: [0.2, 0.8, 0.2, 1] }}
          />
        </div>
      </div>

      {/* Tactile tile board */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {WORKFLOW_LEAKS.map((item) => {
          const isFixed = clearedIds.includes(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onToggleLeak(item.id)}
              aria-pressed={isFixed}
              className={`kubo-key text-left min-h-[112px] p-3.5 rounded-md border flex flex-col justify-between ${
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

              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={isFixed ? "fix" : "pain"}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18, ease: [0.2, 0.8, 0.2, 1] }}
                  className={`text-xs leading-relaxed mt-2 ${
                    isFixed ? "text-success font-medium" : "text-muted"
                  }`}
                >
                  {isFixed ? item.fix : item.pain}
                </motion.p>
              </AnimatePresence>
            </button>
          );
        })}
      </div>

      {/* Unlockable direct WhatsApp action once bottlenecks are flagged */}
      <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-line">
        <p className="text-xs text-muted">
          {clearedIds.length === 0
            ? "Tap any tile above to preview the fix and prepare your check note."
            : "Your selected bottlenecks are ready to send on WhatsApp or email."}
        </p>
        {clearedIds.length >= 1 && (
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="kubo-key inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-sm bg-accent hover:bg-accent-hover text-white text-sm font-semibold shrink-0"
          >
            <span>Send this list on WhatsApp</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        )}
      </div>
    </div>
  );
}
