"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronDown, ChevronRight, ArrowRight } from "lucide-react";
import {
  PROGRESSIVE_MENU_CONFIGS,
  findProgressivePillarForPath,
  getProgressiveMenuConfig,
  type ProgressiveMenuConfig,
} from "@/lib/nav-hierarchies";
import { normalizeProductPath } from "@/lib/product-hierarchy";
import { ProductHierarchyIcon } from "./productIcons";

interface MobileProductsMenuProps {
  config?: ProgressiveMenuConfig;
  menuLabel?: string;
  pathname: string | null;
  onNavigate: () => void;
}

/**
 * Adaptive Mobile Accordion for Products, Services, Industries & Solutions:
 *   Tier 1: Main Category Pillars / Disciplines
 *   Tier 2: Sub-categories or Direct Items (tap label to navigate or chevron to expand Tier 3)
 *   Tier 3: Detail links (rendered when the Tier 2 node has child items)
 */
export default function MobileProductsMenu({
  config,
  menuLabel,
  pathname,
  onNavigate,
}: MobileProductsMenuProps) {
  const resolvedConfig =
    config ||
    (menuLabel ? getProgressiveMenuConfig(menuLabel) : null) ||
    PROGRESSIVE_MENU_CONFIGS.Products;
  const matchedPillar = findProgressivePillarForPath(
    resolvedConfig.pillars,
    pathname,
    null,
    resolvedConfig.defaultViewAllHref
  );
  const [expandedPillarId, setExpandedPillarId] = useState<string | null>(
    matchedPillar?.id || resolvedConfig.pillars[0]?.id || null
  );
  const [expandedSubId, setExpandedSubId] = useState<string | null>(null);

  useEffect(() => {
    const syncFromHash = () => {
      const cleanHash = window.location.hash.replace(/^#/, "").trim();
      const matched = findProgressivePillarForPath(
        resolvedConfig.pillars,
        pathname,
        cleanHash,
        resolvedConfig.defaultViewAllHref
      );
      if (matched) {
        setExpandedPillarId(matched.id);
      }
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    window.addEventListener("tts-filter-category", syncFromHash);
    return () => {
      window.removeEventListener("hashchange", syncFromHash);
      window.removeEventListener("tts-filter-category", syncFromHash);
    };
  }, [pathname, resolvedConfig]);

  const normPath = normalizeProductPath(pathname);

  const handleLinkClick = (href: string) => {
    const hashIdx = href.indexOf("#");
    if (hashIdx !== -1 && typeof window !== "undefined") {
      const hash = href.slice(hashIdx + 1);
      window.dispatchEvent(new CustomEvent("tts-filter-category", { detail: { hash } }));
    }
    onNavigate();
  };

  return (
    <div className="flex flex-col gap-1.5 py-1">
      {resolvedConfig.pillars.map((pillar) => {
        const isPillarOpen = expandedPillarId === pillar.id;
        return (
          <div
            key={pillar.id}
            className="rounded-[14px] border border-black/[0.06] bg-white/55 overflow-hidden"
          >
            {/* Tier 1: Main Category Accordion Trigger */}
            <button
              type="button"
              onClick={() =>
                setExpandedPillarId((prev) => (prev === pillar.id ? null : pillar.id))
              }
              aria-expanded={isPillarOpen}
              className={`flex items-center justify-between w-full min-h-[44px] px-3 py-2.5 text-left transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[#8a302f] ${isPillarOpen
                ? "bg-[#8a302f]/[0.08] text-[#8a302f]"
                : "text-[#1a1a1a] active:bg-[#8a302f]/[0.06]"
                }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-8 h-8 rounded-[9px] bg-white border border-black/[0.08] text-[#8B2E2E] flex items-center justify-center shrink-0">
                  <ProductHierarchyIcon iconKey={pillar.iconKey} size={16} />
                </span>
                <div className="min-w-0">
                  <span className="block text-[10px] font-mono font-bold uppercase tracking-wider text-[#8a302f]/80">
                    {pillar.badge}
                  </span>
                  <span className="block text-[13.5px] font-bold leading-snug truncate">
                    {pillar.title}
                  </span>
                </div>
              </div>
              <ChevronDown
                size={15}
                className={`shrink-0 ml-2 transition-transform duration-200 ${isPillarOpen ? "rotate-180 text-[#8a302f]" : "text-black/45"
                  }`}
                aria-hidden="true"
              />
            </button>

            {/* Tier 2: Sub-categories or Direct Items */}
            {isPillarOpen && (
              <div className="flex flex-col gap-1 px-2.5 pb-2.5 pt-1 border-t border-black/[0.05]">
                {pillar.subcategories.length === 1 && pillar.subcategories[0].items.length > 0 ? (
                  <>
                    {pillar.subcategories[0].items.map((detail) => (
                      <Link
                        key={detail.href + detail.label}
                        href={detail.href}
                        onClick={onNavigate}
                        className="flex items-center justify-between gap-2 min-h-[40px] px-3 py-1.5 rounded-lg bg-white/80 hover:bg-[#8a302f]/[0.06] border border-black/[0.05] text-[12.5px] font-medium text-[#1a1a1a] active:text-[#8a302f] outline-none focus-visible:ring-2 focus-visible:ring-[#8a302f]"
                      >
                        <span className="truncate">{detail.label}</span>
                        <ChevronRight
                          size={13}
                          className="text-[#8a302f] shrink-0"
                          aria-hidden="true"
                        />
                      </Link>
                    ))}
                  </>
                ) : (
                  pillar.subcategories.map((sub) => {
                  const subBase = sub.href.split("#")[0];
                  const hasTier3 = sub.items.length > 0;
                  const isSubActive =
                    pathname !== null &&
                    (normPath === subBase || sub.matchPaths.includes(normPath));
                  const isSubOpen = hasTier3 && expandedSubId === sub.id;

                  return (
                    <div
                      key={sub.id}
                      className={`rounded-[10px] border transition-colors ${isSubActive
                        ? "bg-[#8a302f]/[0.07] border-[#8a302f]/25"
                        : "bg-white/75 border-black/[0.05]"
                        }`}
                    >
                      <div className="flex items-center justify-between gap-1 min-h-[44px] pl-2.5 pr-1">
                        <Link
                          href={sub.href}
                          onClick={() => handleLinkClick(sub.href)}
                          className="flex items-center gap-2.5 flex-1 min-w-0 py-2 outline-none focus-visible:ring-2 focus-visible:ring-[#8a302f] rounded-md"
                        >
                          <ProductHierarchyIcon
                            iconKey={sub.iconKey}
                            size={15}
                            className="text-[#8B2E2E] shrink-0"
                          />
                          <div className="min-w-0 flex-1">
                            <span
                              className={`block text-[13px] font-semibold leading-tight truncate ${isSubActive ? "text-[#8a302f]" : "text-[#1a1a1a]"
                                }`}
                            >
                              {sub.label}
                            </span>
                            {sub.countLabel ? (
                              <span className="block text-[10.5px] text-[#6b7280] font-mono">
                                {sub.countLabel}
                              </span>
                            ) : (
                              sub.desc && (
                                <span className="block text-[11px] text-[#595956] truncate">
                                  {sub.desc}
                                </span>
                              )
                            )}
                          </div>
                          {!hasTier3 && (
                            <ArrowRight
                              size={13}
                              className="text-[#8a302f] shrink-0 mr-1.5"
                              aria-hidden="true"
                            />
                          )}
                        </Link>

                        {hasTier3 && (
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedSubId((prev) => (prev === sub.id ? null : sub.id))
                            }
                            aria-expanded={isSubOpen}
                            aria-label={`Toggle ${sub.label} items`}
                            className="w-10 h-10 flex items-center justify-center rounded-lg text-[#8a302f] hover:bg-[#8a302f]/[0.08] active:bg-[#8a302f]/[0.14] outline-none focus-visible:ring-2 focus-visible:ring-[#8a302f] shrink-0"
                          >
                            <ChevronDown
                              size={14}
                              className={`transition-transform duration-200 ${isSubOpen ? "rotate-180" : ""
                                }`}
                              aria-hidden="true"
                            />
                          </button>
                        )}
                      </div>

                      {/* Tier 3: Detail Links */}
                      {isSubOpen && hasTier3 && (
                        <div className="flex flex-col gap-1 px-2.5 pb-2 pt-1 border-t border-black/[0.05]">
                          {sub.items.map((detail) => (
                            <Link
                              key={detail.href + detail.label}
                              href={detail.href}
                              onClick={onNavigate}
                              className="flex items-center justify-between gap-2 min-h-[38px] px-2.5 py-1.5 rounded-lg bg-[#faf9f8] hover:bg-[#8a302f]/[0.06] text-[12.5px] font-medium text-[#1a1a1a] active:text-[#8a302f] outline-none focus-visible:ring-2 focus-visible:ring-[#8a302f]"
                            >
                              <span className="truncate">{detail.label}</span>
                              <ChevronRight
                                size={13}
                                className="text-[#8a302f] shrink-0"
                                aria-hidden="true"
                              />
                            </Link>
                          ))}
                          <Link
                            href={sub.href}
                            onClick={() => handleLinkClick(sub.href)}
                            className="inline-flex items-center gap-1.5 px-2.5 pt-1 text-[11.5px] font-bold text-[#8a302f]"
                          >
                            <span>View all in {sub.label}</span>
                            <ArrowRight size={12} aria-hidden="true" />
                          </Link>
                        </div>
                      )}
                    </div>
                  );
                }))}
                {pillar.href && (
                  <Link
                    href={pillar.href}
                    onClick={() => handleLinkClick(pillar.href!)}
                    className="inline-flex items-center justify-between gap-2 px-3 py-2 mt-0.5 rounded-[10px] bg-[#8a302f]/[0.06] text-[12px] font-bold text-[#8a302f]"
                  >
                    <span>Filter {pillar.shortTitle}</span>
                    <ArrowRight size={13} aria-hidden="true" />
                  </Link>
                )}
              </div>
            )}
          </div>
        );
      })}

      {/* View All Catalog CTA */}
      <Link
        href={resolvedConfig.defaultViewAllHref}
        onClick={onNavigate}
        className="shrink-0 mt-1 flex items-center justify-center min-h-[44px] p-2.5 rounded-full border border-dashed border-[#8a302f]/30 bg-[#8a302f]/[0.06] text-[#8a302f] font-bold text-xs text-center outline-none focus-visible:ring-2 focus-visible:ring-[#8a302f]"
      >
        {resolvedConfig.defaultViewAllLabel}
      </Link>
    </div>
  );
}
