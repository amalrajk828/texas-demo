"use client";

import Image from "next/image";
import { isSolidColoredPartnerLogo } from "./partnerLogoUtils";
import "./PartnersMarquee.css";

export type PartnerMarqueeItem = {
  name: string;
  logo: string;
};

function Track({
  partners = [],
  duplicate = false,
}: {
  partners?: PartnerMarqueeItem[];
  duplicate?: boolean;
}) {
  if (!partners || partners.length === 0) return null;
  return (
    <div
      className={`flex shrink-0 items-center ${duplicate ? "motion-reduce:hidden" : ""}`}
      aria-hidden={duplicate || undefined}
    >
      {partners.map((p, idx) => {
        const preserveSolidBg = isSolidColoredPartnerLogo(p.logo);
        return (
          <div
            key={`${p.name}-${idx}`}
            className="shrink-0 flex items-center justify-center mx-4 sm:mx-5"
          >
            <div className="partner-glass-surface partner-glass-interactive rounded-xl px-6 py-3 w-44 h-16 flex items-center justify-center">
              <Image
                src={p.logo}
                alt={p.name}
                width={120}
                height={40}
                quality={100}
                className={`object-contain max-h-full w-auto ${
                  preserveSolidBg ? "partner-logo-solid" : "partner-logo-multiply"
                }`}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function PartnersMarquee({ partners = [] }: { partners?: PartnerMarqueeItem[] }) {
  return (
    <div className="mb-4">
      <div className="flex items-center gap-3 mb-6">
        <span
          className="w-8 h-px opacity-40"
          style={{ backgroundColor: "var(--eyebrow-color, #8a302f)" }}
        />
        <span
          className="text-xs font-semibold tracking-[2px] uppercase"
          style={{ color: "var(--eyebrow-color, #8a302f)" }}
        >
          Featured OEM Alliances
        </span>
        <span
          className="w-8 h-px flex-1 opacity-40"
          style={{ backgroundColor: "var(--eyebrow-color, #8a302f)" }}
        />
      </div>

      <div className="relative partner-marquee-container">
        <div className="partner-marquee-wrapper flex w-full">
          <Track partners={partners} />
          <Track partners={partners} duplicate />
        </div>
      </div>
    </div>
  );
}
