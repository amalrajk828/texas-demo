"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { ChevronLeft, ChevronRight, Search, X } from "lucide-react";
import {
  EXCEL_PRODUCT_FAMILIES,
  type ExcelProductFamily,
} from "@/lib/excel-products-catalog";
import {
  PRODUCT_PILLARS,
  normalizeProductPath,
  type ProductIconKey,
} from "@/lib/product-hierarchy";
import { useCategoryHashFilter } from "@/lib/useCategoryHashFilter";
import CategoryFilterBar, { SubcategoryFilterBar } from "@/components/v3/CategoryFilterBar";
import { ProductShowcaseGrid } from "./ProductCard";
import { CATALOG_HIGHLIGHT_TERMS } from "./TexasVisualCard";
import type { CategoryItem } from "./CategoryMountainGrid";
import type { ProductPreviewItem } from "./products-preview-types";

interface ProductsPillarDirectoryProps {
  categories?: CategoryItem[];
  products?: ProductPreviewItem[];
}

const PER_PAGE = 9;
const PRODUCT_PILLAR_IDS = PRODUCT_PILLARS.map((p) => p.id);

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

const EXCEL_CATEGORY_ICONS: Record<string, ProductIconKey> = {
  "Flow Measurement": "gauge",
  "Flow Computers & Metering Control": "cpu",
  "Provers & Accessories": "sliders",
  "Automatic Sampling Systems": "droplets",
  "Metering Skids": "boxes",
  "Pressure Measurement": "wrench",
  "Temperature Measurement": "flame",
  "Level Measurement": "activity",
  "Analytical Measurement": "wind",
  "Industrial Sensors & Accessories": "shield",
  "Industrial Automation": "cpu",
  "Industrial Software": "monitor",
  "Control Room Solutions": "layers",
  "Drives & Servo Motion": "zap",
};

function resolvePillarId(fam: ExcelProductFamily): string {
  if (
    fam.disciplineId === "automation-drives-software" &&
    (fam.no === 61 || fam.no === 62 || /VFD|Servo/i.test(fam.name))
  ) {
    return "drives-servo-motion";
  }
  if (
    fam.disciplineId === "automation-drives-software" ||
    fam.disciplineId === "control-room-solutions"
  ) {
    return "automation-scada-control";
  }
  if (
    fam.disciplineId === "analytical-cems" ||
    fam.excelCategory === "Industrial Sensors & Accessories"
  ) {
    return "analyzers-industrial-sensors";
  }
  return "flow-field-instrumentation";
}

function resolveSubCategoryLabel(fam: ExcelProductFamily, pillarId: string): string {
  if (pillarId === "drives-servo-motion") {
    return "Drives & Servo Motion";
  }
  return fam.excelCategory;
}

function toSubFilterId(label: string): string {
  return `sub-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;
}

function buildDescription(fam: ExcelProductFamily): string {
  const app = fam.applications.trim().replace(/\.$/, "");
  const variants = fam.variants.trim().replace(/\.$/, "");
  if (!variants || variants.toLowerCase() === app.toLowerCase()) {
    return `${app}.`;
  }
  return `${variants} — for ${app.charAt(0).toLowerCase()}${app.slice(1)}.`;
}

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

  const { enrichedItems, subCategoriesByPillar, subParentMap } = useMemo(() => {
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
      if (!byParent.has(norm)) byParent.set(norm, c.image);
    });

    const parentMap: Record<string, string> = {};
    const subCountMap = new Map<
      string,
      { id: string; label: string; pillarId: string; iconKey: ProductIconKey; count: number }
    >();

    const items = EXCEL_PRODUCT_FAMILIES.map((fam) => {
      const pillarId = resolvePillarId(fam);
      const subLabel = resolveSubCategoryLabel(fam, pillarId);
      const subId = toSubFilterId(subLabel);
      parentMap[subId] = pillarId;

      const existingSub = subCountMap.get(`${pillarId}::${subId}`);
      if (existingSub) {
        existingSub.count += 1;
      } else {
        subCountMap.set(`${pillarId}::${subId}`, {
          id: subId,
          label: subLabel,
          pillarId,
          iconKey: EXCEL_CATEGORY_ICONS[subLabel] || "layers",
          count: 1,
        });
      }

      let image = "/flow_metering_skid.jpg";
      if (fam.href.startsWith("/portfolio/")) {
        const slug = fam.href.replace(/^\/portfolio\/|\/$/g, "");
        image = bySlug.get(slug) || byParent.get(normalizeProductPath(fam.href)) || image;
      } else {
        image = byParent.get(normalizeProductPath(fam.href)) || image;
      }

      return {
        fam,
        pillarId,
        subId,
        subLabel,
        image,
        description: buildDescription(fam),
      };
    });

    const byPillar: Record<
      string,
      Array<{ id: string; label: string; count: number; iconKey: ProductIconKey }>
    > = {};
    for (const sub of subCountMap.values()) {
      if (!byPillar[sub.pillarId]) byPillar[sub.pillarId] = [];
      byPillar[sub.pillarId].push({
        id: sub.id,
        label: sub.label,
        count: sub.count,
        iconKey: sub.iconKey,
      });
    }

    return {
      enrichedItems: items,
      subCategoriesByPillar: byPillar,
      subParentMap: parentMap,
    };
  }, [categories, products]);

  const {
    activeCategory,
    activeSubcategory,
    selectCategory,
    selectSubcategory,
  } = useCategoryHashFilter<string>({
    validIds: PRODUCT_PILLAR_IDS,
    containerId: "all-products",
    basePath: "/products/",
    subCategoryParentMap: subParentMap,
  });

  useEffect(() => {
    setPage(1);
  }, [activeCategory, activeSubcategory]);

  const activePillarMeta = useMemo(
    () => PRODUCT_PILLARS.find((p) => p.id === activeCategory) || null,
    [activeCategory]
  );

  const subCategoriesForActive = useMemo(() => {
    if (activeCategory === "all") return [];
    const list = subCategoriesByPillar[activeCategory] || [];
    return list.length > 1 ? list : [];
  }, [activeCategory, subCategoriesByPillar]);

  const activePillarTotal = useMemo(
    () =>
      activeCategory === "all"
        ? enrichedItems.length
        : enrichedItems.filter((item) => item.pillarId === activeCategory).length,
    [activeCategory, enrichedItems]
  );

  const filteredItems = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    return enrichedItems.filter((item) => {
      if (activeCategory !== "all" && item.pillarId !== activeCategory) {
        return false;
      }
      if (activeSubcategory !== "all" && item.subId !== activeSubcategory) {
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
  }, [enrichedItems, activeCategory, activeSubcategory, searchQuery]);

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
        ariaLabel="Filter products by main engineering pillar"
        allLabel="All Products"
        totalCount={enrichedItems.length}
        countSummary={`${enrichedItems.length} Industrial Products Cataloged`}
        categories={PRODUCT_PILLARS.map((pillar) => ({
          id: pillar.id,
          label: pillar.shortTitle,
          count: enrichedItems.filter((item) => item.pillarId === pillar.id).length,
          iconKey: pillar.iconKey,
        }))}
        activeCategory={activeCategory}
        onSelectCategory={(cat) => {
          selectCategory(cat);
          setPage(1);
        }}
        className={subCategoriesForActive.length > 0 ? "mb-4" : "mb-8"}
      />

      {/* Sub-category Filter Pills (shown below primary filter when a main pillar has multiple categories) */}
      <SubcategoryFilterBar
        ariaLabel={`Filter ${activePillarMeta?.shortTitle || "product"} sub-categories`}
        allLabel={`All ${activePillarMeta?.shortTitle} (${activePillarTotal})`}
        subcategories={subCategoriesForActive}
        activeSubcategory={activeSubcategory}
        onSelectSubcategory={(subId) => {
          selectSubcategory(subId);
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
