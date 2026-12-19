"use client";

import React, { useMemo } from "react";
import { ProductShowcaseGrid } from "@/components/v3/product/ProductCard";
import { ProductHierarchyIcon, type NavHierarchyIconKey } from "@/components/v3/productIcons";
import { useCategoryHashFilter } from "@/lib/useCategoryHashFilter";

export type IndustryMainCategoryId =
  | "ind-energy-hydrocarbons"
  | "ind-power-heavy";

export interface IndustryFilterItem {
  name: string;
  slug: string;
  sub: string;
  image: string;
  desc: string;
  mainCategoryId: IndustryMainCategoryId;
}

const INDUSTRY_MAIN_CATEGORIES: {
  id: IndustryMainCategoryId;
  shortTitle: string;
  iconKey: NavHierarchyIconKey;
}[] = [
  {
    id: "ind-energy-hydrocarbons",
    shortTitle: "Energy & Hydrocarbons",
    iconKey: "flame",
  },
  {
    id: "ind-power-heavy",
    shortTitle: "Power & Heavy Industry",
    iconKey: "zap",
  },
];

const INDUSTRY_CATEGORY_IDS = INDUSTRY_MAIN_CATEGORIES.map((c) => c.id);

interface IndustriesFilterGridProps {
  items: IndustryFilterItem[];
}

export default function IndustriesFilterGrid({ items }: IndustriesFilterGridProps) {
  const { activeCategory, selectCategory } =
    useCategoryHashFilter<IndustryMainCategoryId>({
      validIds: INDUSTRY_CATEGORY_IDS,
      containerId: "all-industries",
      basePath: "/industries/",
    });

  const filteredItems = useMemo(() => {
    if (activeCategory === "all") return items;
    return items.filter((ind) => ind.mainCategoryId === activeCategory);
  }, [items, activeCategory]);

  return (
    <div id="all-industries" className="scroll-mt-28">
      {/* Category Filter Pills — matching /solutions/ & /products/ catalog rhythm */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-10 border-b border-black/[0.06]">
        <div
          role="tablist"
          aria-label="Filter industries by sector category"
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
            All Industries ({items.length})
          </button>

          {INDUSTRY_MAIN_CATEGORIES.map((cat) => {
            const count = items.filter((ind) => ind.mainCategoryId === cat.id).length;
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
          {items.length} Industry Sectors Cataloged
        </span>
      </div>

      <ProductShowcaseGrid
        items={filteredItems.map((ind) => ({
          key: ind.slug,
          href: `/industries/${ind.slug}/`,
          imageSrc: ind.image,
          imageAlt: ind.name,
          title: ind.name,
          description: ind.desc,
        }))}
      />
    </div>
  );
}
