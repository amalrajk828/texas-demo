"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronRight } from "lucide-react";
import {
  SOLUTION_MAIN_CATEGORIES,
  SOLUTIONS_CATALOG,
  type SolutionMainCategoryId,
} from "@/lib/solutions-catalog";
import { useCategoryHashFilter } from "@/lib/useCategoryHashFilter";
import { ProductHierarchyIcon } from "@/components/v3/productIcons";
import SectionHeading from "@/components/v3/SectionHeading";
import "@/components/v3/service/cap-card-pinned.css";

const SOLUTION_CATEGORY_IDS = SOLUTION_MAIN_CATEGORIES.map((c) => c.id);

export default function SolutionsHubCatalog() {
  const { activeCategory, selectCategory } = useCategoryHashFilter<SolutionMainCategoryId>({
    validIds: SOLUTION_CATEGORY_IDS,
    containerId: "all-solutions",
    basePath: "/solutions/",
  });

  const visibleGroups =
    activeCategory === "all"
      ? SOLUTION_MAIN_CATEGORIES
      : SOLUTION_MAIN_CATEGORIES.filter((g) => g.id === activeCategory);

  return (
    <div id="all-solutions" className="space-y-12 sm:space-y-16 scroll-mt-28">
      {/* Category Filter Pills — matching /products/ catalog rhythm */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-black/[0.06]">
        <div
          role="tablist"
          aria-label="Filter solutions by business domain"
          className="flex flex-wrap items-center gap-2.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === "all"}
            onClick={() => selectCategory("all")}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-[13px] font-semibold transition-all duration-200 border cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#8a302f] focus-visible:ring-offset-2 active:scale-[0.98] ${
              activeCategory === "all"
                ? "bg-[#1a1a1a] text-white border-[#1a1a1a] shadow-sm"
                : "bg-white text-[#3d3d3a] border-black/[0.1] hover:border-[#8a302f]/40 hover:text-[#8a302f]"
            }`}
          >
            All Solutions ({SOLUTIONS_CATALOG.length})
          </button>

          {SOLUTION_MAIN_CATEGORIES.map((cat) => {
            const count = SOLUTIONS_CATALOG.filter((s) => s.mainCategoryId === cat.id).length;
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => selectCategory(cat.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-[13px] font-semibold transition-all duration-200 border cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#8a302f] focus-visible:ring-offset-2 active:scale-[0.98] ${
                  isSelected
                    ? "bg-[#8a302f] text-white border-[#8a302f] shadow-sm"
                    : "bg-white text-[#3d3d3a] border-black/[0.1] hover:border-[#8a302f]/40 hover:text-[#8a302f]"
                }`}
              >
                <ProductHierarchyIcon iconKey={cat.iconKey} size={14} />
                <span>
                  {cat.shortTitle} ({count})
                </span>
              </button>
            );
          })}
        </div>

        <span className="text-[12px] font-mono text-[#6b7280] shrink-0">
          {SOLUTIONS_CATALOG.length} Turnkey Solutions Cataloged
        </span>
      </div>

      {/* Grouped Category Sections — Pinned-Note Card Design adapted from Service Pages */}
      <div className="space-y-16 sm:space-y-20">
        {visibleGroups.map((group) => {
          const items = SOLUTIONS_CATALOG.filter((s) => s.mainCategoryId === group.id);
          return (
            <section
              key={group.id}
              id={`section-${group.id}`}
              aria-labelledby={`heading-${group.id}`}
              className="scroll-mt-28 cap-section--pinned"
            >
              <SectionHeading
                eyebrow={group.badge}
                title={group.title}
                description={group.description}
                align="left"
                className="mb-8 sm:mb-10"
              />

              <div className="cap-card-grid">
                {items.map((item, idx) => {
                  const formattedNum = String(idx + 1).padStart(2, "0");

                  const pinnedCard = (
                    <div className="cap-card--pinned group/cap" data-palette={idx % 5}>
                      {/* Inner Frosted Slate-Glass Panel */}
                      <div className="cap-card-panel">
                        {/* Top row: Large light number, icon chip, and arrow badge */}
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span className="cap-pinned-num">{formattedNum}</span>

                          <div className="flex items-center gap-1.5">
                            <span className="cap-pinned-icon" aria-hidden="true">
                              <ProductHierarchyIcon iconKey={item.iconKey} size={16} />
                            </span>
                            <Link
                              href={item.href}
                              aria-label={`Explore ${item.label}`}
                              className="cap-pinned-arrow"
                            >
                              <ArrowUpRight className="w-[14px] h-[14px]" strokeWidth={2.3} />
                            </Link>
                          </div>
                        </div>

                        {/* Sub-category + Grey Tag */}
                        <div
                          className="text-[10.5px] font-mono font-bold uppercase tracking-[0.08em] mb-1.5"
                          style={{ color: "var(--accent-text)" }}
                        >
                          {item.subcategoryTitle} · {item.greyTag}
                        </div>

                        {/* Title in Bold Dark Navy */}
                        <h3 className="font-heading text-[18px] sm:text-[19px] font-bold tracking-[-0.02em] text-[#0f172a] leading-[1.26] mb-2">
                          <Link
                            href={item.href}
                            className="hover:text-[#8a302f] transition-colors focus:outline-none"
                          >
                            {item.label}
                          </Link>
                        </h3>

                        {/* Description in Darker Readable Ink */}
                        <p className="text-[13.5px] sm:text-[14px] text-[#334155] leading-[1.58] flex-1 mb-4">
                          {item.description}
                        </p>

                        {/* Optional Partner Platform Child Link */}
                        {item.partnerLink && (
                          <div className="mb-3">
                            <Link
                              href={item.partnerLink.href}
                              className="inline-flex items-center justify-between w-full px-3 py-1.5 rounded-[10px] bg-white/75 hover:bg-white border border-black/[0.07] text-[12px] font-semibold text-[#8a302f] transition-colors"
                            >
                              <span>Partner: {item.partnerLink.label}</span>
                              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                            </Link>
                          </div>
                        )}

                        {/* View More Link Row */}
                        <Link
                          href={item.href}
                          className="mt-auto pt-3 border-t border-black/[0.08] flex items-center justify-between text-[12.5px] font-bold"
                          style={{ color: "var(--accent-text)" }}
                        >
                          <span className="group-hover/cap:underline underline-offset-4">
                            View more
                          </span>
                          <ChevronRight
                            className="cap-pinned-chevron w-4 h-4 transition-transform duration-200 group-hover/cap:translate-x-1"
                            aria-hidden="true"
                          />
                        </Link>
                      </div>
                    </div>
                  );

                  const mobileConnector =
                    idx < items.length - 1 ? (
                      <svg
                        className="cap-card-connector"
                        viewBox="0 0 112 44"
                        fill="none"
                        aria-hidden="true"
                        focusable="false"
                      >
                        <path
                          d="M18 4 C56 4, 58 40, 94 40"
                          stroke="#8a302f"
                          strokeOpacity="0.28"
                          strokeWidth="1.6"
                          strokeDasharray="4 4"
                          strokeLinecap="round"
                        />
                      </svg>
                    ) : null;

                  return (
                    <div key={item.id} className="cap-card-item">
                      {pinnedCard}
                      {mobileConnector}
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
