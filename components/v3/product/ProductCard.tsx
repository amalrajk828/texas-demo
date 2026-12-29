"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Layers } from "lucide-react";

export interface CardTint {
  t1: string;
  t2: string;
}

export const UNIFIED_CARD_TINT: CardTint = { t1: "#dedede", t2: "#f5f5f5" };

export const CARD_TINT_PALETTE: CardTint[] = [
  UNIFIED_CARD_TINT, // neutral light studio grey (unified across all showcase cards)
];

function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace("#", "");
  const r = parseInt(clean.substring(0, 2), 16) || 0;
  const g = parseInt(clean.substring(2, 4), 16) || 0;
  const b = parseInt(clean.substring(4, 6), 16) || 0;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

/**
 * Curated domain & product benefit phrases prioritized longest-first so key
 * terms inside existing copy are bolded (#1a1a1a) matching the Products card
 * highlight treatment without modifying original copy.
 */
const DEFAULT_HIGHLIGHT_PHRASES = [
  "fiscal custody transfer",
  "turnkey custody transfer",
  "turnkey fiscal metering skids",
  "fiscal metering skids",
  "fiscal-grade gas measurement",
  "continuous emissions monitoring",
  "continuous extractive gas analysis",
  "extractive gas analysis",
  "extractive stack gas analysis",
  "cryogenic flow metering",
  "cryogenic liquid service",
  "industrial process automation",
  "metallurgical testing",
  "oil and gas operations",
  "oil and gas measurement",
  "oil and gas",
  "refinery operations",
  "petrochemical products",
  "petrochemical facilities",
  "power generation",
  "water treatment facilities",
  "water treatment",
  "cement industry",
  "metal and steel",
  "LNG plant operations",
  "LNG custody",
  "flow metering solutions",
  "flow metering systems",
  "gas flow metering",
  "custody transfer meter",
  "custody transfer",
  "custody flow computers",
  "custody flow computers",
  "flow computer validation",
  "custody transfer flow computer",
  "calibration proving loops",
  "master meter proving",
  "measurement uncertainty audits",
  "measurement uncertainty",
  "phased array ultrasonic",
  "radiographic testing",
  "plant turnaround inspection",
  "DCS control architectures",
  "PLC/HMI engineering",
  "high-availability telemetry",
  "ultrasonic flare measurement",
  "ultrasonic liquid flowmeter",
  "ultrasonic gas measurement",
  "ultrasonic flowmeter",
  "ultrasonic flow meters",
  "transit-time liquid flowmeter",
  "transit time measurement",
  "helical turbine",
  "full-bore ultrasonic",
  "portable ultrasonic flowmeter",
  "non-invasive portable flowmeter",
  "clamp-on",
  "emission measurement",
  "emissions monitoring",
  "process automation",
  "analytical instrumentation",
  "dust measurement",
  "gas analyzers",
  "flow computers",
  "flow meters",
  "flow measurement",
  "process control",
  "quality control",
  "master meter",
  "CEMS",
];

/**
 * Highlights 3-6 key words in an existing description string using `<b>` elements,
 * keeping every character of the original text intact.
 */
export function renderHighlightedDescription(
  text: string,
  customTerms?: string[]
): React.ReactNode {
  if (!text) return null;

  // Focus matching inside the first ~135 chars so bold keywords appear within 3 clamped lines
  const searchWindow = text.slice(0, 145);
  const candidates = (customTerms?.length ? customTerms : DEFAULT_HIGHLIGHT_PHRASES)
    .slice()
    .sort((a, b) => b.length - a.length);

  const matches: Array<{ start: number; end: number }> = [];
  let highlightedWords = 0;

  for (const phrase of candidates) {
    if (highlightedWords >= 6) break;
    const escaped = phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(`(?<![A-Za-z0-9])${escaped}(?![A-Za-z0-9])`, "i");
    const match = regex.exec(searchWindow);
    if (!match || match.index === undefined) continue;

    const start = match.index;
    const end = start + match[0].length;
    const overlaps = matches.some((m) => start < m.end && end > m.start);
    if (overlaps) continue;

    const wordCount = match[0].trim().split(/\s+/).length;
    if (highlightedWords + wordCount > 6 && highlightedWords >= 2) continue;

    matches.push({ start, end });
    highlightedWords += wordCount;
  }

  // Fallback if fewer than 2 words matched: bold first meaningful multi-word noun/phrase segment
  if (matches.length === 0) {
    const fallbackMatch = /[A-Za-z0-9-]{4,}(?:\s+[A-Za-z0-9-]{3,}){1,2}/.exec(searchWindow);
    if (fallbackMatch && fallbackMatch.index !== undefined) {
      matches.push({
        start: fallbackMatch.index,
        end: fallbackMatch.index + fallbackMatch[0].length,
      });
    }
  }

  matches.sort((a, b) => a.start - b.start);

  const nodes: React.ReactNode[] = [];
  let cursor = 0;
  matches.forEach((m, idx) => {
    if (m.start > cursor) {
      nodes.push(text.slice(cursor, m.start));
    }
    nodes.push(<b key={`hl-${idx}`}>{text.slice(m.start, m.end)}</b>);
    cursor = m.end;
  });
  if (cursor < text.length) {
    nodes.push(text.slice(cursor));
  }
  return nodes;
}

export interface ProductCardProps {
  href: string;
  title: string;
  label?: string;
  imageSrc?: string | null;
  imageAlt?: string;
  description?: string | null;
  statementHtml?: string | null;
  highlightTerms?: string[];
  index?: number;
  isVisible?: boolean;
  tint?: CardTint;
  radialColor?: string;
  variant?: "cutout" | "cover";
  cutoutMultiply?: boolean;
  dataTags?: string;
  className?: string;
}

/**
 * Shared Mountain / Product Showcase Card
 * Reused directly by LiquidProductCard (/products/*) and all Industries pages.
 */
export default function ProductCard({
  href,
  title,
  label,
  imageSrc,
  imageAlt,
  description,
  statementHtml,
  highlightTerms,
  index = 0,
  isVisible = true,
  tint,
  radialColor = "#ffffff",
  variant = "cover",
  cutoutMultiply = false,
  dataTags,
  className = "",
}: ProductCardProps) {
  const isCover = variant === "cover";
  const displayLabel = label || title;
  const resolvedTint = tint || UNIFIED_CARD_TINT;
  const delayMs = (index % 3) * 90;

  const radialBg = `radial-gradient(circle at 50% 38%, ${hexToRgba(radialColor, 0.65)} 0%, ${hexToRgba(radialColor, 0.1)} 72%), linear-gradient(160deg, ${resolvedTint.t1}, ${resolvedTint.t2})`;

  const resolvedSrc = imageSrc?.trim() || "";
  const isWhiteStudioCutout =
    cutoutMultiply ||
    (resolvedSrc.startsWith("/images/texas-services-cards/") &&
      !resolvedSrc.endsWith("-cutout.png"));

  return (
    <Link
      href={href}
      className={`mountain-card ${isCover ? "mountain-card--industry" : ""} ${isVisible ? "in" : ""} ${className}`}
      style={
        {
          "--t1": resolvedTint.t1,
          "--t2": resolvedTint.t2,
          transitionDelay: `${delayMs}ms`,
        } as React.CSSProperties
      }
      data-tags={dataTags || undefined}
    >
      <div
        className={`mountain-shot ${isCover ? "is-cover" : "is-cutout"}`}
        style={{ background: radialBg }}
      >
        <span
          role={isCover ? "img" : undefined}
          aria-label={isCover ? `View ${title}` : undefined}
          aria-hidden={isCover ? undefined : true}
          className="mountain-go absolute top-4 right-4 z-10 w-[38px] h-[38px] min-w-[38px] min-h-[38px] rounded-full bg-white/95 text-[#171717] flex items-center justify-center shadow-md shrink-0 pointer-events-none"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            width="15"
            height="15"
            aria-hidden="true"
            className="w-[15px] h-[15px] min-w-[15px] min-h-[15px] shrink-0 block"
          >
            <path d="M7 17L17 7M8 7h9v9" />
          </svg>
        </span>

        {resolvedSrc ? (
          isCover ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={resolvedSrc}
              alt={imageAlt || title}
              width={400}
              height={300}
              loading="lazy"
              draggable={false}
              className="cover-img"
            />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={resolvedSrc}
              alt={imageAlt || title}
              loading="lazy"
              className={isWhiteStudioCutout ? "cutout-img cutout-multiply" : "cutout-img"}
            />
          )
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-[#525252]">
            <Layers className="w-9 h-9 stroke-[1.5] mb-1.5 opacity-75" />
            <span className="text-[11px] font-mono uppercase tracking-wider font-semibold opacity-75">
              {displayLabel}
            </span>
          </div>
        )}
      </div>

      <div className="mountain-txt">
        <div className="mountain-lab">{displayLabel}</div>
        {statementHtml ? (
          <p
            className="mountain-say"
            dangerouslySetInnerHTML={{ __html: statementHtml }}
          />
        ) : (
          <p className="mountain-say">
            {renderHighlightedDescription(description || "", highlightTerms)}
          </p>
        )}
      </div>
    </Link>
  );
}

export interface ProductShowcaseGridItem {
  key: string;
  href: string;
  title: string;
  label?: string;
  imageSrc?: string | null;
  imageAlt?: string;
  description?: string | null;
  statementHtml?: string | null;
  highlightTerms?: string[];
  variant?: "cutout" | "cover";
  cutoutMultiply?: boolean;
}

interface ProductShowcaseGridProps {
  items: ProductShowcaseGridItem[];
  className?: string;
}

/**
 * Shared 3-col / 2-col / 1-col responsive grid matching Products catalog card layout
 * with IntersectionObserver staggered fade-up reveal.
 */
export function ProductShowcaseGrid({ items, className = "" }: ProductShowcaseGridProps) {
  const [visibleKeys, setVisibleKeys] = useState<Set<string>>(new Set());
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      const raf = requestAnimationFrame(() => {
        setVisibleKeys(new Set(items.map((item) => item.key)));
      });
      return () => cancelAnimationFrame(raf);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const key = entry.target.getAttribute("data-card-key");
            if (key) {
              setVisibleKeys((prev) => {
                if (prev.has(key)) return prev;
                const next = new Set(prev);
                next.add(key);
                return next;
              });
            }
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px 80px 0px" }
    );

    const wraps = gridRef.current?.querySelectorAll(".mountain-card-wrap");
    wraps?.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight + 80 && rect.bottom > -80) {
        const key = el.getAttribute("data-card-key");
        if (key) {
          setVisibleKeys((prev) => {
            if (prev.has(key)) return prev;
            const next = new Set(prev);
            next.add(key);
            return next;
          });
        }
      } else {
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, [items]);

  return (
    <div ref={gridRef} className={`mountain-showcase-grid ${className}`}>
      {items.map((item, idx) => (
        <div
          key={item.key}
          className="mountain-card-wrap"
          data-card-key={item.key}
        >
          <ProductCard
            variant={item.variant || "cover"}
            cutoutMultiply={item.cutoutMultiply}
            href={item.href}
            title={item.title}
            label={item.label}
            imageSrc={item.imageSrc}
            imageAlt={item.imageAlt}
            description={item.description}
            statementHtml={item.statementHtml}
            highlightTerms={item.highlightTerms}
            index={idx}
            isVisible={visibleKeys.has(item.key)}
          />
        </div>
      ))}
    </div>
  );
}
