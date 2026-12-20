"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  PRODUCT_PILLARS,
  normalizeProductPath,
  type ProductPillar,
} from "@/lib/product-hierarchy";
import { ProductHierarchyIcon } from "../productIcons";
import CategoryMountainGrid, { type CategoryItem } from "./CategoryMountainGrid";

interface ProductsPillarDirectoryProps {
  categories: CategoryItem[];
}

/**
 * Organizes the 12 product lines on `/products/` into KROHNE-style Main Category Pillars
 * (Tier 1) -> Sub-category Cards & Sub-branch Quick Links (Tier 2), without altering URLs or card copy.
 */
export default function ProductsPillarDirectory({
  categories,
}: ProductsPillarDirectoryProps) {
  const [activePillarId, setActivePillarId] = useState<string>("all");

  // Sync optional hash anchor (/products/#flow-field-instrumentation) cleanly after mount
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace(/^#/, "").trim();
      if (!hash) return;
      const matched = PRODUCT_PILLARS.find((p) => p.id === hash);
      if (matched) {
        setActivePillarId(matched.id);
        const target = document.getElementById(matched.id);
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    window.addEventListener("popstate", syncFromHash);
    return () => {
      window.removeEventListener("hashchange", syncFromHash);
      window.removeEventListener("popstate", syncFromHash);
    };
  }, []);

  const pillarSections = useMemo(() => {
    const catByHref = new Map<string, CategoryItem>();
    categories.forEach((cat) => {
      catByHref.set(normalizeProductPath(cat.href), cat);
    });

    return PRODUCT_PILLARS.map((pillar: ProductPillar) => {
      const matchedCats = pillar.topLevelCategoryPaths
        .map((href) => catByHref.get(normalizeProductPath(href)))
        .filter((item): item is CategoryItem => Boolean(item));
      return {
        pillar,
        cards: matchedCats,
      };
    }).filter((entry) => entry.cards.length > 0);
  }, [categories]);

  const visibleSections = useMemo(() => {
    if (activePillarId === "all") return pillarSections;
    return pillarSections.filter((s) => s.pillar.id === activePillarId);
  }, [pillarSections, activePillarId]);

  return (
    <div>
      {/* ── Tier 1: Main Category Pillar Filter Tabs ── */}
      <div
        className="flex flex-wrap items-center gap-2.5 mb-10"
        role="tablist"
        aria-label="Filter by Main Product Category"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activePillarId === "all"}
          onClick={() => setActivePillarId("all")}
          className={`px-4 py-2.5 rounded-full text-[13px] font-semibold transition-all duration-200 cursor-pointer border outline-none focus-visible:ring-2 focus-visible:ring-[#8a302f] focus-visible:ring-offset-2 active:scale-[0.98] ${
            activePillarId === "all"
              ? "bg-[#171717] text-white border-[#171717] shadow-sm"
              : "bg-white text-[#4a4846] border-black/[0.08] hover:border-[#8a302f]/40 hover:text-[#171717]"
          }`}
        >
          All Main Categories ({categories.length})
        </button>

        {pillarSections.map(({ pillar, cards }) => {
          const isSelected = activePillarId === pillar.id;
          return (
            <button
              key={pillar.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActivePillarId(pillar.id)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-[13px] font-semibold transition-all duration-200 cursor-pointer border outline-none focus-visible:ring-2 focus-visible:ring-[#8a302f] focus-visible:ring-offset-2 active:scale-[0.98] ${
                isSelected
                  ? "bg-[#8a302f] text-white border-[#8a302f] shadow-sm"
                  : "bg-white text-[#4a4846] border-black/[0.08] hover:border-[#8a302f]/40 hover:text-[#8a302f]"
              }`}
            >
              <ProductHierarchyIcon iconKey={pillar.iconKey} size={14} />
              <span>
                {pillar.shortTitle} ({cards.length})
              </span>
            </button>
          );
        })}
      </div>

      {/* ── Main Category Sections -> Sub-category Mountain Cards ── */}
      <div className="flex flex-col gap-16">
        {visibleSections.map(({ pillar, cards }) => (
          <div
            key={`${pillar.id}-${activePillarId}`}
            id={pillar.id}
            className="scroll-mt-28"
          >
            {/* Main Category Header Bar */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 mb-8 border-b border-black/[0.08]">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.14em] font-bold text-[#8a302f] mb-1.5">
                  <ProductHierarchyIcon iconKey={pillar.iconKey} size={14} />
                  <span>{pillar.badge}</span>
                </div>
                <h3 className="font-heading text-[22px] sm:text-[28px] font-bold text-[#171717] tracking-tight leading-snug">
                  <Link
                    href={`/products/${pillar.id}/`}
                    className="inline-flex items-center gap-2 hover:text-[#8a302f] transition-colors"
                  >
                    <span>{pillar.title}</span>
                    <ArrowUpRight className="w-5 h-5 text-[#8a302f]/75" aria-hidden="true" />
                  </Link>
                </h3>
                <p className="text-[14.5px] text-[#595956] leading-relaxed mt-1">
                  {pillar.description}
                </p>
              </div>
              <span className="text-[12px] font-mono font-semibold text-[#6b7280] shrink-0">
                {cards.length} Product Lines · {pillar.subcategories.length} Sub-categories
              </span>
            </div>

            {/* Existing Mountain Cards for this Main Category */}
            <CategoryMountainGrid categories={cards} />

            {/* Tier 2 Sub-category & Branch Quick Links */}
            <div className="mt-7 p-4 sm:p-5 rounded-[20px] bg-[#fafafa] border border-black/[0.06]">
              <div className="text-[11px] font-mono uppercase tracking-[0.12em] font-bold text-[#6b7280] mb-3">
                Direct Sub-Categories in {pillar.shortTitle}
              </div>
              <div className="flex flex-wrap gap-2">
                {pillar.subcategories.map((sub) => (
                  <Link
                    key={sub.id}
                    href={sub.href}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white border border-black/[0.08] text-[13px] font-semibold text-[#1a1a1a] hover:border-[#8a302f]/45 hover:text-[#8a302f] transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[#8a302f]"
                  >
                    <ProductHierarchyIcon
                      iconKey={sub.iconKey}
                      size={14}
                      className="text-[#8a302f]"
                    />
                    <span>{sub.label}</span>
                    {sub.countLabel && (
                      <span className="text-[11px] font-mono text-[#6b7280]">
                        ({sub.countLabel})
                      </span>
                    )}
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#8a302f]/75" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
