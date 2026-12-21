"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronRight } from "lucide-react";
import {
  SOLUTION_MAIN_CATEGORIES,
  SOLUTION_SUBCATEGORIES,
  SOLUTION_SUBCATEGORY_PARENT_MAP,
  SOLUTIONS_CATALOG,
  type SolutionMainCategoryId,
} from "@/lib/solutions-catalog";
import { useCategoryHashFilter } from "@/lib/useCategoryHashFilter";
import CategoryFilterBar, { SubcategoryFilterBar } from "@/components/v3/CategoryFilterBar";
import { ProductHierarchyIcon } from "@/components/v3/productIcons";
import "@/components/v3/service/cap-card-pinned.css";

const SOLUTION_CATEGORY_IDS = SOLUTION_MAIN_CATEGORIES.map((c) => c.id);

export default function SolutionsHubCatalog() {
  const {
    activeCategory,
    activeSubcategory,
    selectCategory,
    selectSubcategory,
  } = useCategoryHashFilter<SolutionMainCategoryId>({
    validIds: SOLUTION_CATEGORY_IDS,
    containerId: "all-solutions",
    basePath: "/solutions/",
    subCategoryParentMap: SOLUTION_SUBCATEGORY_PARENT_MAP,
  });

  const activeCategoryMeta = useMemo(
    () => SOLUTION_MAIN_CATEGORIES.find((c) => c.id === activeCategory) || null,
    [activeCategory]
  );

  const subCategoriesForActive = useMemo(() => {
    if (activeCategory === "all") return [];
    const list = SOLUTION_SUBCATEGORIES.filter((s) => s.mainCategoryId === activeCategory);
    return list.length > 1 ? list : [];
  }, [activeCategory]);

  const activeCategoryTotal = useMemo(
    () =>
      activeCategory === "all"
        ? SOLUTIONS_CATALOG.length
        : SOLUTIONS_CATALOG.filter((s) => s.mainCategoryId === activeCategory).length,
    [activeCategory]
  );

  const visibleSolutions = useMemo(
    () =>
      SOLUTIONS_CATALOG.filter((s) => {
        if (activeCategory !== "all" && s.mainCategoryId !== activeCategory) return false;
        if (activeSubcategory !== "all" && s.subcategoryId !== activeSubcategory) return false;
        return true;
      }),
    [activeCategory, activeSubcategory]
  );

  return (
    <div id="all-solutions" className="scroll-mt-28">
      {/* Category Filter Bar — mobile Filter button + desktop pills */}
      <CategoryFilterBar<SolutionMainCategoryId>
        ariaLabel="Filter solutions by business domain"
        allLabel="All Solutions"
        totalCount={SOLUTIONS_CATALOG.length}
        countSummary={`${SOLUTIONS_CATALOG.length} Turnkey Solutions Cataloged`}
        categories={SOLUTION_MAIN_CATEGORIES.map((cat) => ({
          id: cat.id,
          label: cat.shortTitle,
          count: SOLUTIONS_CATALOG.filter((s) => s.mainCategoryId === cat.id).length,
          iconKey: cat.iconKey,
        }))}
        activeCategory={activeCategory}
        onSelectCategory={selectCategory}
        className={subCategoriesForActive.length > 0 ? "mb-4" : "mb-10 sm:mb-12"}
      />

      {/* Sub-category Filter Pills (shown below primary filter when domain has multiple groups) */}
      <SubcategoryFilterBar
        ariaLabel={`Filter ${activeCategoryMeta?.shortTitle || "solution"} sub-categories`}
        allLabel={`All ${activeCategoryMeta?.shortTitle} (${activeCategoryTotal})`}
        subcategories={subCategoriesForActive}
        activeSubcategory={activeSubcategory}
        onSelectSubcategory={selectSubcategory}
        className="mb-10 sm:mb-12"
      />

      {/* Unified Solutions Card Grid — Pinned-Note Card Design adapted from Service Pages */}
      <div className="cap-section--pinned">
        <div className="cap-card-grid">
          {visibleSolutions.map((item, idx) => {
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
                    idx < visibleSolutions.length - 1 ? (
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
      </div>
    </div>
  );
}
