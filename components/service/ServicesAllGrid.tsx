"use client";
import { useRef, useState, useEffect, useMemo } from "react";
import { flushSync } from "react-dom";
import { ChevronLeft, ChevronRight, Search, X } from "lucide-react";
import { ProductShowcaseGrid } from "@/components/v3/product/ProductCard";

import {
  SERVICE_MAIN_CATEGORIES,
  type ServiceMainCategoryId,
} from "@/lib/services-catalog";
import {
  ALL_SERVICES,
  SERVICES_ALL_COUNT,
} from "@/lib/services-listing";
import { isWhiteCutoutServiceCard } from "@/lib/services/service-image-overrides";
import { ProductHierarchyIcon } from "@/components/v3/productIcons";
import { useCategoryHashFilter } from "@/lib/useCategoryHashFilter";

const SERVICE_MAIN_CATEGORY_IDS = SERVICE_MAIN_CATEGORIES.map((c) => c.id);

const PER_PAGE = 9;

export default function ServicesAllGrid({ initialPage = 1 }: { initialPage?: number }) {
  const [page, setPage] = useState(initialPage);
  const [searchQuery, setSearchQuery] = useState("");
  const searchRef = useRef<HTMLDivElement>(null);

  const { activeCategory, selectCategory } =
    useCategoryHashFilter<ServiceMainCategoryId>({
      validIds: SERVICE_MAIN_CATEGORY_IDS,
      containerId: "all-services",
      basePath: "/services/",
    });

  // Sync page with initialPage after mount / props change to avoid render side-effects
  useEffect(() => {
    setPage(initialPage);
  }, [initialPage]);

  useEffect(() => {
    setPage(1);
  }, [activeCategory]);

  const filteredServices = useMemo(() => ALL_SERVICES.filter((svc) => {
    if (activeCategory !== "all" && svc.mainCategoryId !== activeCategory) {
      return false;
    }
    const query = searchQuery.toLowerCase().trim();
    if (!query) return true;
    return (
      svc.title.toLowerCase().includes(query) ||
      svc.body.toLowerCase().includes(query) ||
      svc.category.toLowerCase().includes(query)
    );
  }), [searchQuery, activeCategory]);

  const totalPages = Math.ceil(filteredServices.length / PER_PAGE);
  const start = (page - 1) * PER_PAGE;
  const currentServices = filteredServices.slice(start, start + PER_PAGE);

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
    <section
      id="all-services"
      className="relative py-16 sm:py-20 overflow-hidden bg-[#ffffff] scroll-mt-24"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        {/* Category Filter Pills — matching /solutions/ & /products/ catalog rhythm */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-8 border-b border-black/[0.06]">
          <div
            role="tablist"
            aria-label="Filter services by engineering category"
            className="flex flex-wrap items-center gap-2.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === "all"}
              onClick={() => {
                selectCategory("all");
                setPage(1);
              }}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-[13px] font-semibold transition-all duration-200 border cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#8a302f] focus-visible:ring-offset-2 active:scale-[0.98] ${activeCategory === "all"
                ? "bg-[#1a1a1a] text-white border-[#1a1a1a] shadow-sm"
                : "bg-white text-[#3d3d3a] border-black/[0.1] hover:border-[#8a302f]/40 hover:text-[#8a302f]"
                }`}
            >
              All Services ({ALL_SERVICES.length})
            </button>

            {SERVICE_MAIN_CATEGORIES.map((cat) => {
              const count = ALL_SERVICES.filter((s) => s.mainCategoryId === cat.id).length;
              const isSelected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    selectCategory(cat.id);
                    setPage(1);
                  }}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-[13px] font-semibold transition-all duration-200 border cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#8a302f] focus-visible:ring-offset-2 active:scale-[0.98] ${isSelected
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
            {ALL_SERVICES.length} Engineering Services Cataloged
          </span>
        </div>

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
              placeholder={`Search ${SERVICES_ALL_COUNT} engineering services...`}
              className="w-full pl-12 pr-10 py-3 bg-white/90 backdrop-blur-md border border-black/[0.08] rounded-xl text-[14px] text-[#1a1c20] placeholder-gray-500 focus:outline-none focus:border-[#6b191b] focus:ring-2 focus:ring-[#6b191b]/20 transition-all duration-200 shadow-sm"
            />
            {searchQuery && (
              <button
                onClick={() => {
                  setSearchQuery("");
                  setPage(1);
                }}
                className="absolute right-4 text-gray-400 hover:text-gray-600 transition-colors"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Empty State vs Grid */}
        {filteredServices.length === 0 ? (
          <div className="text-center py-16 bg-white/80 backdrop-blur-md border border-black/[0.06] rounded-2xl p-8 mb-14 shadow-sm">
            <Search className="w-10 h-10 text-gray-400 mx-auto mb-4" />
            <h3 className="text-[16px] font-bold text-[#1a1c20] mb-1">No Services Found</h3>
            <p className="text-[13px] text-gray-500">
              We couldn't find any services matching &ldquo;{searchQuery}&rdquo;.
            </p>
          </div>
        ) : (
          <div className="mb-14 scroll-mt-[88px]">
            <ProductShowcaseGrid
              items={currentServices.map((svc, i) => ({
                key: `${svc.href}-${page}-${i}`,
                href: svc.href,
                title: svc.title,
                imageSrc: svc.image,
                imageAlt: svc.title,
                description: svc.body,
                variant: isWhiteCutoutServiceCard(svc.image) ? "cutout" : "cover",
              }))}
            />
          </div>
        )}

        {/* Pagination */}
        {filteredServices.length > 0 && (
          <>
            <div className="flex items-center justify-center gap-2 flex-wrap">
              <button
                onClick={() => goTo(Math.max(1, page - 1))}
                disabled={page === 1}
                className="min-w-[44px] min-h-[44px] rounded-lg border border-black/[0.08] bg-white flex items-center justify-center text-[#1a1c20] hover:border-[#6b191b] hover:text-[#6b191b] disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200 shadow-sm"
                aria-label="Previous page"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  onClick={() => goTo(p)}
                  className={`min-w-[44px] min-h-[44px] rounded-lg border text-[13px] font-semibold transition-all duration-200 ${p === page
                    ? "bg-[#6b191b] border-[#6b191b] text-white shadow-md shadow-[#6b191b]/20"
                    : "bg-white border-black/[0.08] text-[#1a1c20] hover:border-[#6b191b] hover:text-[#6b191b] shadow-sm"
                    }`}
                >
                  {p}
                </button>
              ))}
              <button
                onClick={() => goTo(Math.min(totalPages, page + 1))}
                disabled={page === totalPages}
                className="min-w-[44px] min-h-[44px] rounded-lg border border-black/[0.08] bg-white flex items-center justify-center text-[#1a1c20] hover:border-[#6b191b] hover:text-[#6b191b] disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200 shadow-sm"
                aria-label="Next page"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
            <p className="text-center text-[12px] text-gray-500 mt-4">
              Page {page} of {totalPages} ({filteredServices.length} Total Services)
            </p>
          </>
        )}
      </div>
    </section>
  );
}
