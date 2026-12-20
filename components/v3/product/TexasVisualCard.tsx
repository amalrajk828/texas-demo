"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Layers } from "lucide-react";
import type { ProductIconKey } from "@/lib/product-hierarchy";
import { ProductHierarchyIcon } from "../productIcons";
import { renderHighlightedDescription } from "./ProductCard";

export const CATALOG_HIGHLIGHT_TERMS = [
  "custody transfer",
  "fiscal metering",
  "metering skids",
  "flow computers",
  "meter proving",
  "auto sampling",
  "water-in-oil",
  "BS&W",
  "flare stack",
  "flare gas",
  "emissions reporting",
  "stack emissions",
  "continuous emissions",
  "ISO 11064",
  "ISO 3171",
  "API MPMS",
  "API / OIML",
  "process control",
  "predictive maintenance",
  "predictive analytics",
  "natural gas",
  "crude oil",
  "aviation fuel",
  "LNG",
  "ultrasonic",
  "Coriolis",
  "helical turbine",
  "clamp-on",
  "rotameters",
  "CEMS",
  "TDLAS",
  "PLCs",
  "PLC",
  "SCADA",
  "HMIs",
  "HMI",
  "VFDs",
  "AC servo",
  "OPC UA",
  "anti-static",
  "ergonomics",
  "radar",
  "RTDs",
  "thermocouples",
  "diaphragm",
  "leak detection",
  "chemical dosing",
  "hazardous",
  "safety",
  "ATEX",
];

/**
 * Subtle geometric motif inspired by public/logo.svg (symmetrical faceted T-wings + central pillar).
 */
export function TexasLogoFacetMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 80 86"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path d="M1 15v23L39 26V0L1 15z" fill="currentColor" fillOpacity="0.9" />
      <path d="M41 26l38 12V15L41 0v26z" fill="currentColor" fillOpacity="0.6" />
      <path d="M21 31v41l18 7V26l-18 5z" fill="currentColor" fillOpacity="0.85" />
      <path d="M41 79l18-7V31l-18-5v53z" fill="currentColor" fillOpacity="0.5" />
    </svg>
  );
}

export function toConciseHighlightSentence(text?: string | null, maxChars = 96): string {
  if (!text) return "";
  const cleaned = text.replace(/^["']/, "").trim();
  const firstClause = cleaned.split(/(?<=[.!?])\s+/)[0] || cleaned;
  const trimmed =
    firstClause.length > maxChars
      ? firstClause.slice(0, maxChars - 3).trimEnd() + "..."
      : firstClause;
  return /[.!?]$/.test(trimmed) ? trimmed : `${trimmed}.`;
}

export interface TexasVisualCardSubLink {
  label: string;
  href: string;
}

export interface TexasVisualCardProps {
  href: string;
  title: string;
  imageSrc?: string | null;
  imageAlt?: string;
  eyebrow?: string;
  badgeText?: string;
  badgeIconKey?: ProductIconKey;
  countBadge?: string;
  description?: string | null;
  highlightHtml?: string | null;
  highlightTerms?: string[];
  subLinks?: TexasVisualCardSubLink[];
  footerLabel?: string;
  imageHeightClass?: string;
  fit?: "contain" | "cover";
  topLeftSlot?: React.ReactNode;
  className?: string;
}

/**
 * Shared visual-first card combining the homepage frosted slate-glass surface
 * with a crimson gradient crest and faceted T-prism watermark inspired by public/logo.svg.
 */
export default function TexasVisualCard({
  href,
  title,
  imageSrc,
  imageAlt,
  eyebrow,
  badgeText,
  badgeIconKey,
  countBadge,
  description,
  highlightHtml,
  highlightTerms = CATALOG_HIGHLIGHT_TERMS,
  subLinks,
  footerLabel,
  imageHeightClass = "h-[220px]",
  fit = "contain",
  topLeftSlot,
  className = "",
}: TexasVisualCardProps) {
  const isCover = fit === "cover";
  const resolvedSrc = imageSrc?.trim() || "";

  return (
    <article
      className={`group relative flex flex-col h-full rounded-[20px] overflow-hidden border border-[#d7dfe6] border-b-[2.5px] border-b-[#b8c4cf] hover:border-b-[#aa0b1b] hover:-translate-y-1 transition-all duration-300 shadow-[0_8px_22px_-8px_rgba(15,23,42,0.08)] hover:shadow-[0_22px_42px_-16px_rgba(105,9,17,0.18)] ${className}`}
      style={{
        background: "linear-gradient(180deg, #ffffff 0%, #f4f7fa 100%)",
        boxShadow:
          "inset 0 1px 0 rgba(255, 255, 255, 0.95), 0 8px 22px -8px rgba(15, 23, 42, 0.08)",
      }}
    >
      {/* Texas Logo Crimson Crest */}
      <div
        aria-hidden="true"
        className="h-[2.5px] w-full opacity-75 group-hover:opacity-100 transition-opacity duration-300 shrink-0"
        style={{
          background:
            "linear-gradient(90deg, #690911 0%, #aa0b1b 45%, #e7212b 100%)",
        }}
      />

      {/* Frosted Architectural Image Stage */}
      <div
        className={`relative ${imageHeightClass} mx-2.5 mt-2.5 rounded-[14px] overflow-hidden border border-[#dde4eb] shrink-0`}
        style={{
          background:
            "radial-gradient(circle at 50% 42%, rgba(255,255,255,0.95) 0%, rgba(235,240,245,0.72) 72%), linear-gradient(160deg, #eef2f6 0%, #e1e8ef 100%)",
        }}
      >
        <TexasLogoFacetMark className="w-28 h-28 absolute right-2.5 bottom-0.5 text-[#8a302f]/[0.055] group-hover:text-[#aa0b1b]/[0.095] transition-colors duration-300 pointer-events-none" />

        {topLeftSlot ? (
          <div className="absolute top-3 left-3 z-20">{topLeftSlot}</div>
        ) : badgeText ? (
          <span className="absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/94 border border-[#d7dfe6] text-[10.5px] font-mono font-bold tracking-wider text-[#aa0b1b] shadow-2xs pointer-events-none">
            {badgeIconKey && (
              <ProductHierarchyIcon
                iconKey={badgeIconKey}
                size={12}
                className="text-[#aa0b1b]"
              />
            )}
            <span>{badgeText}</span>
          </span>
        ) : null}

        {countBadge && (
          <span className="absolute top-3 right-3 z-10 px-2.5 py-1 rounded-full bg-white/90 border border-[#d7dfe6] text-[10.5px] font-mono font-semibold text-[#475569] pointer-events-none">
            {countBadge}
          </span>
        )}

        {!countBadge && (
          <span
            aria-hidden="true"
            className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-white/94 border border-[#d7dfe6] text-[#111827] flex items-center justify-center shadow-2xs group-hover:bg-[#aa0b1b] group-hover:text-white group-hover:border-[#aa0b1b] transition-colors pointer-events-none"
          >
            <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
        )}

        <Link href={href} className="block w-full h-full">
          {resolvedSrc ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={resolvedSrc}
              alt={imageAlt || title}
              loading="lazy"
              className={`relative z-[1] w-full h-full transition-transform duration-500 ${
                isCover
                  ? "object-cover group-hover:scale-[1.04]"
                  : "object-contain p-3 mix-blend-multiply drop-shadow-[0_14px_16px_rgba(15,23,42,0.15)] group-hover:scale-[1.05]"
              }`}
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center text-[#64748b]">
              <Layers className="w-8 h-8 stroke-[1.5] mb-1.5 opacity-75" />
              <span className="text-[11px] font-mono uppercase tracking-wider font-semibold opacity-75">
                {title}
              </span>
            </div>
          )}
        </Link>
      </div>

      {/* Minimal Instant-Scan Copy */}
      <div className="px-5 pt-4 pb-5 flex flex-col flex-1 justify-between">
        <div>
          {eyebrow && (
            <span className="text-[10.5px] font-mono uppercase tracking-wider font-semibold text-[#64748b] block truncate mb-0.5">
              {eyebrow}
            </span>
          )}

          <Link href={href} className="block">
            <h4 className="font-heading text-[18px] sm:text-[19px] font-bold text-[#111827] group-hover:text-[#aa0b1b] transition-colors leading-snug">
              {title}
            </h4>
          </Link>

          {highlightHtml ? (
            <p
              className="text-[13px] text-[#475569] leading-snug mt-1.5 line-clamp-2 [&_b]:text-[#111827] [&_b]:font-semibold"
              dangerouslySetInnerHTML={{ __html: highlightHtml }}
            />
          ) : description ? (
            <p className="text-[13px] text-[#475569] leading-snug mt-1.5 line-clamp-2 [&_b]:text-[#111827] [&_b]:font-semibold">
              {renderHighlightedDescription(description, highlightTerms)}
            </p>
          ) : null}

          {subLinks && subLinks.length > 0 && (
            <ul className="mt-4 pt-2.5 border-t border-[#e2e8f0] divide-y divide-[#eef2f6]">
              {subLinks.map((sub) => (
                <li key={sub.label}>
                  <Link
                    href={sub.href}
                    className="group/link flex items-center justify-between py-1.5 text-[13px] font-medium text-[#1e293b] hover:text-[#aa0b1b] transition-colors"
                  >
                    <span className="truncate pr-2">{sub.label}</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 text-[#94a3b8] group-hover/link:text-[#aa0b1b] group-hover/link:translate-x-0.5 transition-all shrink-0"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        {footerLabel && (
          <div className="mt-3.5 pt-2.5 border-t border-[#e2e8f0] flex items-center justify-end">
            <Link
              href={href}
              className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#aa0b1b] hover:underline"
            >
              <span>{footerLabel}</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </article>
  );
}
