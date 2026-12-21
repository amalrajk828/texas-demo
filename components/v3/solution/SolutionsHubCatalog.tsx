"use client";

import React, { useMemo } from "react";
import { ProductShowcaseGrid } from "@/components/v3/product/ProductCard";
import {
  SOLUTION_MAIN_CATEGORIES,
  SOLUTION_SUBCATEGORIES,
  SOLUTION_SUBCATEGORY_PARENT_MAP,
  SOLUTIONS_CATALOG,
  type SolutionMainCategoryId,
} from "@/lib/solutions-catalog";
import { useCategoryHashFilter } from "@/lib/useCategoryHashFilter";
import CategoryFilterBar, { SubcategoryFilterBar } from "@/components/v3/CategoryFilterBar";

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

      {/* Solutions Showcase Grid — matches Services / Products card design */}
      <ProductShowcaseGrid
        items={visibleSolutions.map((item) => ({
          key: item.id,
          href: item.href,
          title: item.label,
          imageSrc: item.image,
          imageAlt: item.label,
          description: item.description,
          variant: "cutout",
        }))}
      />
    </div>
  );
}
