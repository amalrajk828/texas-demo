import React from "react";
import CardGrid from "@/components/v3/CardGrid";
import type { ServiceProcessStep } from "./types";

interface ServiceProcessStepsProps {
  steps: ServiceProcessStep[];
  variant?: "default" | "blue-glass";
  showTopBar?: boolean;
}

export default function ServiceProcessSteps({
  steps,
  variant = "default",
  showTopBar = false,
}: ServiceProcessStepsProps) {
  const isBlueGlass = variant === "blue-glass";
  const cardSurfaceClass = isBlueGlass
    ? "card-glass-interactive service-process-card rounded-[24px] p-6 sm:p-7"
    : "glass-card service-process-card p-6 sm:p-7";
  const bodyColorClass = isBlueGlass ? "text-[#1a1a1a]/85" : "text-[#595956]";

  const content = steps.map((step, idx) => {
    const num = step.stepNumber !== undefined ? step.stepNumber : idx + 1;
    const formattedNum = String(num).padStart(2, "0");

    const widthClass = isBlueGlass && steps.length < 4
      ? steps.length === 1
        ? "w-full max-w-[340px]"
        : steps.length === 2
        ? "w-full sm:w-[calc((100%-24px)/2)] max-w-[360px]"
        : "w-full sm:w-[calc((100%-24px)/2)] lg:w-[calc((100%-48px)/3)] max-w-[360px]"
      : "";

    return (
      <div
        key={step.title || idx}
        className={`${cardSurfaceClass} ${widthClass} group relative flex flex-col h-full flex-1 text-center items-center overflow-hidden`}
      >
        {/* ── 4. Thin 3px #8a302f top accent bar, clipped by card border radius ── */}
        {showTopBar && <div className="process-card-top-bar" aria-hidden="true" />}

        <div className="glass-layer flex flex-col h-full flex-1 w-full text-center items-center">
          {/* Top row: STEP {num} & Watermark Number */}
          <div className="w-full flex items-center justify-between mb-4">
            {/* ── 1. STEP label in #8a302f, mono font & letter-spacing ── */}
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#8a302f] font-mono leading-none">
              STEP {num}
            </span>

            {/* ── 2. Watermark Number: #8a302f at 45% opacity, 100% on card hover ── */}
            <span className="process-card-num text-[13px] font-bold font-mono leading-none">
              {formattedNum}
            </span>
          </div>

          {/* Title & Description */}
          <div className="w-full flex-1 flex flex-col items-center text-center">
            <h3 className="font-heading text-[16px] sm:text-[17px] font-bold text-[#1a1a1a] mb-2.5 leading-[1.3] line-clamp-2 min-h-0 sm:min-h-[calc(2*1.3em)] text-balance">
              {step.title}
            </h3>
            <p className={`text-[13.5px] sm:text-[14px] ${bodyColorClass} leading-[1.65] flex-1 mb-6 line-clamp-4 sm:min-h-[calc(4*1.65em)]`}>
              {step.description}
            </p>
          </div>

          {/* ── 3. Small divider line: #8a302f, width animates 38px -> 64px on hover ── */}
          <div className="process-card-divider" aria-hidden="true" />
        </div>
      </div>
    );
  });

  if (isBlueGlass && steps.length < 4) {
    return (
      <div className="flex flex-wrap justify-center items-stretch gap-6 w-full">
        {content}
      </div>
    );
  }

  return <CardGrid max={4}>{content}</CardGrid>;
}
