"use client";

import React, { useState } from "react";
import { PROCESS_STEPS } from "@/lib/site";

export function ProcessSection() {
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const currentStep = PROCESS_STEPS[activeStepIdx];

  return (
    <section id="process" className="py-16 sm:py-24 bg-surface">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
        <div className="max-w-2xl">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink leading-tight">
            How a project runs from free check to handover
          </h2>
          <p className="mt-3 text-base sm:text-lg text-muted max-w-[58ch] leading-relaxed">
            Four clear steps. Select any step to see what happens and what you
            receive.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div
            role="tablist"
            aria-label="Four project steps"
            className="lg:col-span-5 flex flex-col gap-2"
          >
            {PROCESS_STEPS.map((item, idx) => {
              const active = activeStepIdx === idx;
              return (
                <button
                  key={item.step}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setActiveStepIdx(idx)}
                  className={`kubo-key text-left min-h-[56px] px-4 py-3.5 rounded-md border flex items-center justify-between gap-3 ${
                    active
                      ? "bg-console-bg border-console-bg text-white"
                      : "bg-bg border-line text-ink hover:border-line-strong"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span
                      className={`font-mono text-sm font-semibold w-6 tabular-nums ${
                        active ? "text-console-accent" : "text-muted"
                      }`}
                    >
                      {item.step}.
                    </span>
                    <span className="font-semibold text-base">{item.title}</span>
                  </span>
                  <span
                    className={`font-mono text-xs shrink-0 ${
                      active ? "text-console-muted" : "text-muted"
                    }`}
                  >
                    {item.timeframe}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 rounded-lg bg-bg border border-line p-6 sm:p-8 min-h-[240px] flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-sm font-semibold text-muted tabular-nums">
                  Step {currentStep.step} of 4
                </span>
                <span className="font-mono text-xs font-medium px-2.5 py-1 rounded-sm bg-surface border border-line text-ink">
                  {currentStep.timeframe}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-ink">
                {currentStep.title}
              </h3>

              <p className="text-base sm:text-lg text-muted leading-relaxed max-w-[58ch]">
                {currentStep.detail}
              </p>

              <div className="pt-4 border-t border-line flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span className="font-mono text-xs text-muted">
                  What you receive
                </span>
                <span className="text-sm font-semibold text-ink">
                  {currentStep.deliverable}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
