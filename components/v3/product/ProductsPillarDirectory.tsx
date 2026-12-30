"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { ChevronLeft, ChevronRight, Search, X } from "lucide-react";
import {
  EXCEL_CATEGORIES_ORDERED,
  EXCEL_CATEGORY_ICONS,
  EXCEL_PRODUCT_FAMILIES,
  buildExcelProductDescription,
  toProductSubFilterId,
} from "@/lib/excel-products-catalog";
import { normalizeProductPath } from "@/lib/product-hierarchy";
import { useCategoryHashFilter } from "@/lib/useCategoryHashFilter";
import CategoryFilterBar from "@/components/v3/CategoryFilterBar";
import { ProductShowcaseGrid } from "./ProductCard";
import { CATALOG_HIGHLIGHT_TERMS } from "./TexasVisualCard";
import type { CategoryItem } from "./CategoryMountainGrid";
import type { ProductPreviewItem } from "./products-preview-types";

interface ProductsPillarDirectoryProps {
  categories?: CategoryItem[];
  products?: ProductPreviewItem[];
}

const PER_PAGE = 9;
const PRODUCT_CATEGORY_IDS = EXCEL_CATEGORIES_ORDERED.map((cat) => toProductSubFilterId(cat));
const LEGACY_HASH_ALIASES: Record<string, string> = {
  "drives-servo-motion": "sub-industrial-automation",
  "flow-field-instrumentation": "sub-flow-measurement",
  "analyzers-industrial-sensors": "sub-analytical-measurement",
  "automation-scada-control": "sub-industrial-automation",
};

const TRANSPARENT_CUTOUT_PATHS = new Set<string>([
  "/flow_run.png",
  "/gas_metering_skid.png",
  "/cems.webp",
  "/images/cems/cems_das/1.png",
  "/images/cems/special_shelter/1.png",
  "/images/dust_analyzers/dusthunder_t100/1.png",
  "/images/field_instruments/condition_monitoring_sensors/1.png",
  "/images/field_instruments/flow_sensor/1.png",
  "/images/field_instruments/level_sensors/1.png",
  "/images/field_instruments/pressure_sensors/1.png",
  "/images/field_instruments/temperature_sensors/1.png",
  "/images/field_instruments/temperature_sensors/2.png",
  "/images/flare_meters/flowsic100_flare_xt/1.png",
  "/images/flow_metering_skid/1.png",
  "/images/flow_metering_skid/2.png",
  "/images/flow_metering_skid/3.png",
  "/images/frequency-inverters/FR-E800.webp",
  "/images/gas_flow_meters/1.png",
  "/images/gas_flow_meters/flowsic600_xt/1.png",
  "/images/got/GOT2000-Series.png",
  "/images/liquid_flow_meters/fh_sonic/1.png",
  "/images/liquid_flow_meters/helical_tlm/1.png",
  "/images/plc/FX5U.png",
  "/images/plc/MELSEC-iQ-R-Series.png",
  "/images/products-cutout/Liquid%20Flow%20Meters/helical_tzn.webp",
  "/images/sensors/Photoelectric Sensors.png",
  "/images/sensors/Radar Sensors.png",
]);

const WHITE_BG_CUTOUT_PATHS = new Set<string>([
  "/flow_metering_skid.jpg",
  "/images/acservos/MR-JE-Servo-Amplifier.webp",
  "/images/cems/1.jpg",
  "/images/control_room_interior_and_console/xlat/2.jpg",
  "/images/gas_analyzers/1.jpg",
  "/images/gas_analyzers/gm32/1.jpg",
  "/images/liquid_flow_meters/minisonic_2/1.jpg",
  "/images/liquid_flow_meters/1.png",
  "/images/iconics/GENESIS64.webp",
]);

/**
 * Products directory displaying all 75 Excel product families using Services & Solutions
 * two-tier filtering (`CategoryFilterBar` + `SubcategoryFilterBar`), search, pagination,
 * and `ProductShowcaseGrid` studio cards.
 */
export default function ProductsPillarDirectory({
  categories = [],
  products = [],
}: ProductsPillarDirectoryProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [page, setPage] = useState(1);
  const searchRef = useRef<HTMLDivElement>(null);

  const { enrichedItems, categoryOptions } = useMemo(() => {
    const bySlug = new Map<string, string>();
    const byParent = new Map<string, string>();
    products.forEach((p) => {
      if (p.image) {
        bySlug.set(p.slug, p.image);
        const norm = normalizeProductPath(p.parentPath);
        if (!byParent.has(norm)) byParent.set(norm, p.image);
      }
    });
    categories.forEach((c) => {
      const norm = normalizeProductPath(c.href);
      byParent.set(norm, c.image);
    });

    const countByCat = new Map<string, number>();

    const items = EXCEL_PRODUCT_FAMILIES.map((fam) => {
      const catId = toProductSubFilterId(fam.excelCategory);
      countByCat.set(catId, (countByCat.get(catId) || 0) + 1);

      let image = "/flow_metering_skid.jpg";
      if (fam.href.startsWith("/portfolio/")) {
        const slug = fam.href.replace(/^\/portfolio\/|\/$/g, "");
        image = bySlug.get(slug) || byParent.get(normalizeProductPath(fam.href)) || image;
      } else {
        image = byParent.get(normalizeProductPath(fam.href)) || image;
      }

      return {
        fam,
        catId,
        image,
        description: buildExcelProductDescription(fam),
      };
    });

    const options = EXCEL_CATEGORIES_ORDERED.map((cat) => {
      const catId = toProductSubFilterId(cat);
      return {
        id: catId,
        label: cat,
        count: countByCat.get(catId) || 0,
        iconKey: EXCEL_CATEGORY_ICONS[cat] || "layers",
      };
    });

    return {
      enrichedItems: items,
      categoryOptions: options,
    };
  }, [categories, products]);

  const {
    activeCategory,
    selectCategory,
  } = useCategoryHashFilter<string>({
    validIds: PRODUCT_CATEGORY_IDS,
    containerId: "all-products",
    basePath: "/products/",
    subCategoryParentMap: LEGACY_HASH_ALIASES,
  });

  useEffect(() => {
    setPage(1);
  }, [activeCategory]);

  const filteredItems = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    return enrichedItems.filter((item) => {
      if (activeCategory !== "all" && item.catId !== activeCategory) {
        return false;
      }
      if (!query) return true;
      return (
        item.fam.name.toLowerCase().includes(query) ||
        item.fam.excelCategory.toLowerCase().includes(query) ||
        item.fam.variants.toLowerCase().includes(query) ||
        item.fam.applications.toLowerCase().includes(query) ||
        item.fam.industries.some((ind) => ind.toLowerCase().includes(query))
      );
    });
  }, [enrichedItems, activeCategory, searchQuery]);

  const totalPages = Math.ceil(filteredItems.length / PER_PAGE);
  const start = (page - 1) * PER_PAGE;
  const currentItems = filteredItems.slice(start, start + PER_PAGE);

  const goTo = (p: number) => {
    flushSync(() => {
      setPage(p);
    });

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const w = window as unknown as {
          __lenis?: { scrollTo?: (el: HTMLElement | number, opts?: { offset?: number }) => void };
          lenis?: { scrollTo?: (el: HTMLElement | number, opts?: { offset?: number }) => void };
        };
        const lenis = typeof window !== "undefined" ? w.__lenis || w.lenis : null;

        if (lenis && typeof lenis.scrollTo === "function" && searchRef.current) {
          lenis.scrollTo(searchRef.current, { offset: -88 });
        } else {
          searchRef.current?.scrollIntoView({ behavior: "auto", block: "start" });
        }
      });
    });
  };

  return (
    <div id="all-products" className="scroll-mt-28">
      {/* Category Filter Bar — mobile Filter button + desktop pills */}
      <CategoryFilterBar<string>
        ariaLabel="Filter products by category"
        allLabel="All Products"
        totalCount={enrichedItems.length}
        countSummary={`${enrichedItems.length} Industrial Products Cataloged`}
        categories={categoryOptions}
        activeCategory={activeCategory}
        onSelectCategory={(cat) => {
          selectCategory(cat);
          setPage(1);
        }}
        className="mb-8"
      />

      {/* Search Bar */}
      <div ref={searchRef} className="relative max-w-md mx-auto mb-12">
        <div className="relative flex items-center">
          <Search className="absolute left-4 w-5 h-5 text-gray-400 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setPage(1);
            }}
            placeholder={`Search ${enrichedItems.length} industrial products...`}
            className="w-full pl-12 pr-10 py-3 bg-white/90 backdrop-blur-md border border-black/[0.08] rounded-xl text-[14px] text-[#1a1c20] placeholder-gray-500 focus:outline-none focus:border-[#6b191b] focus:ring-2 focus:ring-[#6b191b]/20 transition-all duration-200 shadow-sm"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setPage(1);
              }}
              className="absolute right-4 text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
              aria-label="Clear search"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Empty State vs Unified ProductShowcaseGrid (matches Services & Solutions UI) */}
      {filteredItems.length === 0 ? (
        <div className="text-center py-16 bg-white/80 backdrop-blur-md border border-black/[0.06] rounded-2xl p-8 mb-14 shadow-sm">
          <Search className="w-10 h-10 text-gray-400 mx-auto mb-4" />
          <h3 className="text-[16px] font-bold text-[#1a1c20] mb-1">No Products Found</h3>
          <p className="text-[13px] text-gray-500">
            We couldn&apos;t find any products matching &ldquo;{searchQuery}&rdquo;.
          </p>
        </div>
      ) : (
        <div className="mb-14 scroll-mt-[88px]">
          <ProductShowcaseGrid
            items={currentItems.map(({ fam, image, description }) => {
              const isTransparent =
                TRANSPARENT_CUTOUT_PATHS.has(image) ||
                (image.startsWith("/images/product-photos/") && image.endsWith(".png"));
              const isWhiteCutout = WHITE_BG_CUTOUT_PATHS.has(image);
              return {
                key: `${fam.no}-${fam.href}-${page}`,
                href: fam.href,
                title: fam.name,
                imageSrc: image,
                imageAlt: fam.name,
                description,
                highlightTerms: CATALOG_HIGHLIGHT_TERMS,
                variant: isTransparent || isWhiteCutout ? "cutout" : "cover",
                cutoutMultiply: isWhiteCutout,
              };
            })}
          />
        </div>
      )}

      {/* Pagination (matches /services/) */}
      {filteredItems.length > PER_PAGE && (
        <>
          <div className="flex items-center justify-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={() => goTo(Math.max(1, page - 1))}
              disabled={page === 1}
              className="min-w-[44px] min-h-[44px] rounded-lg border border-black/[0.08] bg-white flex items-center justify-center text-[#1a1c20] hover:border-[#6b191b] hover:text-[#6b191b] disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200 shadow-sm cursor-pointer"
              aria-label="Previous page"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => goTo(p)}
                className={`min-w-[44px] min-h-[44px] rounded-lg border text-[13px] font-semibold transition-all duration-200 cursor-pointer ${
                  p === page
                    ? "bg-[#6b191b] border-[#6b191b] text-white shadow-md shadow-[#6b191b]/20"
                    : "bg-white border-black/[0.08] text-[#1a1c20] hover:border-[#6b191b] hover:text-[#6b191b] shadow-sm"
                }`}
              >
                {p}
              </button>
            ))}
            <button
              type="button"
              onClick={() => goTo(Math.min(totalPages, page + 1))}
              disabled={page === totalPages}
              className="min-w-[44px] min-h-[44px] rounded-lg border border-black/[0.08] bg-white flex items-center justify-center text-[#1a1c20] hover:border-[#6b191b] hover:text-[#6b191b] disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200 shadow-sm cursor-pointer"
              aria-label="Next page"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <p className="text-center text-[12px] text-gray-500 mt-4">
            Page {page} of {totalPages} ({filteredItems.length} Total Products)
          </p>
        </>
      )}
    </div>
  );
}
