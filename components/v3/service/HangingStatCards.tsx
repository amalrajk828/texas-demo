import React from "react";
import type { ServiceHeroStat } from "./types";
import "./hanging-glass-card.css";

/** Decorative top wire, clip, and crimson hanging rail shared by slate-glass plaques. */
export function HangingCardChrome() {
  return (
    <>
      <div
        className="service-hanging-card-hanger absolute -top-[18px] left-1/2 -translate-x-1/2 flex flex-col items-center pointer-events-none z-20"
        aria-hidden="true"
      >
        <span className="w-[1px] h-[14px] bg-[#b9b3ad]" />
        <span className="w-2.5 h-2 rounded-[2px] bg-[#dcd7d2] border border-[#b9b3ad] shadow-2xs -mt-[1px]" />
      </div>
      <div
        className="pointer-events-none absolute -inset-[1px] rounded-[20px] overflow-hidden z-10"
        aria-hidden="true"
      >
        <span className="block w-full h-[3px] bg-[#8a302f] transition-[height] duration-300 group-hover:h-[4px]" />
      </div>
    </>
  );
}

interface HangingStatCardsProps {
  stats: ServiceHeroStat[];
  className?: string;
}

/** Hanging frosted slate-glass KPI plaques matching /about-us/ and redesigned service pages. */
export default function HangingStatCards({ stats, className = "" }: HangingStatCardsProps) {
  if (!stats || stats.length === 0) return null;

  return (
    <div
      className={`grid grid-cols-2 ${
        stats.length === 3 ? "lg:grid-cols-3 max-w-[820px]" : "lg:grid-cols-4 max-w-[1060px]"
      } gap-x-3.5 gap-y-7 sm:gap-x-5 sm:gap-y-7 mx-auto pt-5 mb-10 sm:mb-12 ${className}`}
    >
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="service-hanging-card group rounded-[20px] px-4 py-5 sm:p-6 text-center flex flex-col justify-center"
        >
          <HangingCardChrome />
          <div className="font-heading text-[18px] sm:text-[23px] font-black text-[#8a302f] leading-snug mb-1.5 tracking-tight text-balance">
            {stat.value}
          </div>
          <div className="text-[11px] sm:text-[12px] font-semibold text-[#374151] uppercase tracking-[0.12em]">
            {stat.label}
          </div>
          {stat.note && (
            <div className="text-[11.5px] text-[#4b5563] mt-1.5 leading-snug">
              {stat.note}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
