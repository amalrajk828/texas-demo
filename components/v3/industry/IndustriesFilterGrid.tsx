"use client";

import React, { useMemo } from "react";
import { ProductShowcaseGrid } from "@/components/v3/product/ProductCard";
import CategoryFilterBar from "@/components/v3/CategoryFilterBar";
import type { NavHierarchyIconKey } from "@/components/v3/productIcons";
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
      {/* Category Filter Bar — mobile Filter button + desktop pills */}
      <CategoryFilterBar<IndustryMainCategoryId>
        ariaLabel="Filter industries by sector category"
        allLabel="All Industries"
        totalCount={items.length}
        countSummary={`${items.length} Industry Sectors Cataloged`}
        categories={INDUSTRY_MAIN_CATEGORIES.map((cat) => ({
          id: cat.id,
          label: cat.shortTitle,
          count: items.filter((ind) => ind.mainCategoryId === cat.id).length,
          iconKey: cat.iconKey,
        }))}
        activeCategory={activeCategory}
        onSelectCategory={selectCategory}
        className="mb-10"
      />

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
