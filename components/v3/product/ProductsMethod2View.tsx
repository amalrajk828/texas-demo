"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Command,
  Layers,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { ProductHierarchyIcon } from "../productIcons";
import {
  INDUSTRY_FILTERS,
  METHOD2_CATEGORIES,
  matchesIndustryBucket,
  matchesMethod2Category,
  matchesProductKeyword,
  type ProductPreviewItem,
} from "./products-preview-types";

interface ProductsMethod2ViewProps {
  products: ProductPreviewItem[];
}

const FEATURED_SLUGS = [
  "flow-metering-skid",
  "flowsic600-xt",
  "mcs100ft",
  "melsec-iq-r-series",
];

export default function ProductsMethod2View({
  products,
}: ProductsMethod2ViewProps) {
  const router = useRouter();
  const prefersReducedMotion = useReducedMotion();

  const [selectedCatId, setSelectedCatId] = useState<string>("all");
  const [selectedIndustry, setSelectedIndustry] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [showAllResults, setShowAllResults] = useState<boolean>(false);

  // Command palette state (Cmd+K / Ctrl+K)
  const [paletteOpen, setPaletteOpen] = useState<boolean>(false);
  const [paletteQuery, setPaletteQuery] = useState<string>("");
  const [paletteIndex, setPaletteIndex] = useState<number>(0);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setPaletteOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const categoryCounts = useMemo(() => {
    const map = new Map<string, number>();
    METHOD2_CATEGORIES.forEach((cat) => {
      const count = products.filter((p) => matchesMethod2Category(p, cat)).length;
      map.set(cat.id, count);
    });
    return map;
  }, [products]);

  const featuredProducts = useMemo(() => {
    const picks = FEATURED_SLUGS.map((slug) =>
      products.find((p) => p.slug === slug)
    ).filter((p): p is ProductPreviewItem => Boolean(p));
    return picks.length >= 2 ? picks : products.slice(0, 4);
  }, [products]);

  const activeCategory = useMemo(
    () => METHOD2_CATEGORIES.find((c) => c.id === selectedCatId) ?? null,
    [selectedCatId]
  );

  const filteredProducts = useMemo(() => {
    return products.filter((item) => {
      if (activeCategory && !matchesMethod2Category(item, activeCategory)) {
        return false;
      }
      if (!matchesIndustryBucket(item, selectedIndustry)) {
        return false;
      }
      if (!matchesProductKeyword(item, searchQuery)) {
        return false;
      }
      return true;
    });
  }, [products, activeCategory, selectedIndustry, searchQuery]);

  const hasActiveFilter =
    selectedCatId !== "all" ||
    selectedIndustry !== "all" ||
    searchQuery.trim() !== "";

  const visibleProducts = showAllResults
    ? filteredProducts
    : filteredProducts.slice(0, 12);

  // Command palette results
  const paletteCategories = useMemo(() => {
    const q = paletteQuery.trim().toLowerCase();
    if (!q) return METHOD2_CATEGORIES.slice(0, 4);
    return METHOD2_CATEGORIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.tagline.toLowerCase().includes(q)
    ).slice(0, 4);
  }, [paletteQuery]);

  const paletteProducts = useMemo(() => {
    const q = paletteQuery.trim();
    if (!q) return featuredProducts;
    return products.filter((p) => matchesProductKeyword(p, q)).slice(0, 8);
  }, [paletteQuery, products, featuredProducts]);

  const paletteTargets = useMemo(() => {
    const items: { label: string; sub: string; href: string; kind: "Category" | "Product" }[] = [];
    paletteCategories.forEach((c) =>
      items.push({
        label: c.name,
        sub: c.tagline,
        href: c.href,
        kind: "Category",
      })
    );
    paletteProducts.forEach((p) =>
      items.push({
        label: p.name,
        sub: p.category,
        href: `/portfolio/${p.slug}/`,
        kind: "Product",
      })
    );
    return items;
  }, [paletteCategories, paletteProducts]);

  const resetFilters = () => {
    setSelectedCatId("all");
    setSelectedIndustry("all");
    setSearchQuery("");
    setShowAllResults(false);
  };

  return (
    <div className="space-y-12">
      {/* ── 1. Search Bar + Command Palette Trigger ── */}
      <div className="rounded-3xl border border-black/[0.08] bg-[#f8f7f5] p-4 sm:p-5 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        <div className="relative flex-1">
          <Search
            className="w-4 h-4 text-[#7a7773] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setShowAllResults(false);
            }}
            placeholder={`Filter ${products.length} products by model, standard, application, or brand...`}
            aria-label="Filter catalog products"
            className="w-full pl-11 pr-10 py-3 rounded-2xl bg-white border border-black/[0.08] text-[14px] text-[#171717] placeholder:text-[#8a8680] focus:outline-none focus:ring-2 focus:ring-[#8a302f]/40"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear filter search"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full hover:bg-black/[0.06] flex items-center justify-center text-[#595956] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={() => {
            setPaletteIndex(0);
            setPaletteOpen(true);
          }}
          className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-[#171717] text-white text-[13px] font-semibold hover:bg-[#8a302f] transition-colors cursor-pointer shrink-0"
        >
          <Command className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Quick Jump</span>
          <kbd className="px-1.5 py-0.5 rounded bg-white/15 text-[11px] font-mono">
            ⌘K
          </kbd>
        </button>
      </div>

      {/* ── 2. 9 Category Tiles (3x3 SaaS Grid) ── */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
          <div>
            <span className="text-[11.5px] font-mono uppercase tracking-[0.14em] text-[#8a302f] font-bold block mb-1">
              9 Functional Categories
            </span>
            <h3 className="font-heading text-[24px] sm:text-[30px] font-bold text-[#171717] leading-tight">
              Browse by System &amp; Equipment Type
            </h3>
          </div>
          {selectedCatId !== "all" && (
            <button
              type="button"
              onClick={() => setSelectedCatId("all")}
              className="text-[12.5px] font-semibold text-[#8a302f] hover:underline cursor-pointer self-start sm:self-auto"
            >
              Show all 9 categories
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {METHOD2_CATEGORIES.map((cat) => {
            const count = categoryCounts.get(cat.id) ?? 0;
            const isSelected = selectedCatId === cat.id;

            return (
              <div
                key={cat.id}
                className={`group relative rounded-3xl border p-5 transition-all duration-200 flex flex-col justify-between ${
                  isSelected
                    ? "bg-[#8a302f] text-white border-[#8a302f] shadow-lg"
                    : "bg-white text-[#171717] border-black/[0.08] hover:-translate-y-1 hover:shadow-[0_18px_36px_-18px_rgba(0,0,0,0.22)] hover:border-[#8a302f]/35"
                }`}
              >
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCatId((prev) => (prev === cat.id ? "all" : cat.id));
                    setShowAllResults(false);
                  }}
                  className="text-left w-full cursor-pointer outline-none"
                >
                  <div className="flex items-center justify-between gap-2 mb-3.5">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                          isSelected
                            ? "bg-white/15 text-white"
                            : "bg-[#f8f7f5] text-[#8a302f] border border-black/[0.06]"
                        }`}
                      >
                        <ProductHierarchyIcon iconKey={cat.iconKey} size={17} />
                      </span>
                      <span
                        className={`text-[11px] font-mono font-bold tracking-wider ${
                          isSelected ? "text-white/80" : "text-[#8a302f]"
                        }`}
                      >
                        ({cat.num})
                      </span>
                    </div>

                    <span
                      className={`px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold ${
                        isSelected
                          ? "bg-white/15 text-white"
                          : "bg-[#f8f7f5] text-[#4b5563]"
                      }`}
                    >
                      {count} {count === 1 ? "model" : "models"}
                    </span>
                  </div>

                  <h4 className="font-heading text-[18px] font-bold leading-snug">
                    {cat.name}
                  </h4>
                  <p
                    className={`text-[13.5px] leading-relaxed mt-1.5 ${
                      isSelected ? "text-white/85" : "text-[#595956]"
                    }`}
                  >
                    {cat.tagline}
                  </p>
                </button>

                <div
                  className={`mt-4 pt-3 border-t flex items-center justify-between gap-2 ${
                    isSelected ? "border-white/15" : "border-black/[0.06]"
                  }`}
                >
                  <span
                    className={`text-[11.5px] font-mono truncate ${
                      isSelected ? "text-white/80" : "text-[#6b7280]"
                    }`}
                  >
                    {cat.subgroups.slice(0, 3).join(" · ")}
                  </span>
                  <Link
                    href={cat.href}
                    className={`inline-flex items-center gap-1 text-[12px] font-semibold shrink-0 transition-transform group-hover:translate-x-0.5 ${
                      isSelected
                        ? "text-white underline-offset-2 hover:underline"
                        : "text-[#8a302f] hover:underline"
                    }`}
                  >
                    <span>Open</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── 3. Featured Products Bento (1 Large 2-row + 3 Small Cards) ── */}
      {!hasActiveFilter && featuredProducts.length >= 2 && (
        <div>
          <div className="flex items-end justify-between gap-3 mb-6">
            <div>
              <span className="text-[11.5px] font-mono uppercase tracking-[0.14em] text-[#8a302f] font-bold block mb-1">
                Flagship Systems
              </span>
              <h3 className="font-heading text-[24px] sm:text-[28px] font-bold text-[#171717] leading-tight">
                Featured Engineered Solutions
              </h3>
            </div>
            <span className="text-[12px] font-mono text-[#6b7280] hidden sm:inline">
              Bento Highlight · Custody, Flow, CEMS &amp; PLC
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Large Primary Bento Card */}
            {featuredProducts[0] && (
              <Link
                href={`/portfolio/${featuredProducts[0].slug}/`}
                className="group lg:col-span-6 lg:row-span-2 rounded-[32px] border border-black/[0.08] bg-white p-3 pb-6 flex flex-col justify-between shadow-xs hover:-translate-y-1 hover:shadow-xl transition-all duration-300"
              >
                <div
                  className="relative w-full h-[240px] lg:h-[310px] rounded-[24px] overflow-hidden"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 38%, rgba(255,255,255,0.68) 0%, rgba(255,255,255,0.12) 72%), linear-gradient(160deg, #c9c1ad, #efebdf)",
                  }}
                >
                  <span className="absolute top-3.5 left-3.5 z-10 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#171717] text-white text-[11px] font-mono font-semibold">
                    <Sparkles className="w-3 h-3" aria-hidden="true" />
                    <span>Featured System</span>
                  </span>
                  <span className="absolute top-3.5 right-3.5 z-10 w-9 h-9 rounded-full bg-white/95 text-[#171717] flex items-center justify-center shadow-sm group-hover:bg-[#8a302f] group-hover:text-white transition-colors">
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                  {featuredProducts[0].image && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={featuredProducts[0].image}
                      alt={featuredProducts[0].name}
                      className="w-full h-full object-contain p-6 mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
                    />
                  )}
                </div>

                <div className="px-4 pt-5">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#8a302f] font-bold">
                    {featuredProducts[0].category}
                  </span>
                  <h4 className="font-heading text-[22px] font-bold text-[#171717] group-hover:text-[#8a302f] transition-colors mt-1">
                    {featuredProducts[0].name}
                  </h4>
                  <p className="text-[14px] text-[#595956] leading-relaxed mt-1.5 line-clamp-2">
                    {featuredProducts[0].description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {featuredProducts[0].standards.slice(0, 3).map((std) => (
                      <span
                        key={std}
                        className="px-2.5 py-1 rounded-full bg-[#f8f7f5] border border-black/[0.06] text-[11px] font-mono text-[#374151]"
                      >
                        {std}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            )}

            {/* 3 Secondary Bento Cards */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              {featuredProducts.slice(1, 4).map((item) => (
                <Link
                  key={item.slug}
                  href={`/portfolio/${item.slug}/`}
                  className="group rounded-[26px] border border-black/[0.08] bg-white p-3.5 flex items-center gap-4 hover:-translate-y-0.5 hover:shadow-lg hover:border-[#8a302f]/30 transition-all duration-200"
                >
                  <div
                    className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl shrink-0 overflow-hidden flex items-center justify-center p-2.5"
                    style={{
                      background:
                        "radial-gradient(circle at 50% 38%, rgba(255,255,255,0.68) 0%, rgba(255,255,255,0.12) 72%), linear-gradient(160deg, #c9c1ad, #efebdf)",
                    }}
                  >
                    {item.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <Layers className="w-6 h-6 text-[#6b7280]" />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <span className="text-[10.5px] font-mono uppercase tracking-wider text-[#8a302f] font-bold block">
                      {item.category}
                    </span>
                    <h4 className="font-heading text-[16.5px] font-bold text-[#171717] group-hover:text-[#8a302f] transition-colors truncate mt-0.5">
                      {item.name}
                    </h4>
                    <p className="text-[12.5px] text-[#595956] line-clamp-2 mt-1">
                      {item.tagline || item.description}
                    </p>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {item.standards.slice(0, 2).map((std) => (
                        <span
                          key={std}
                          className="px-2 py-0.5 rounded bg-[#f8f7f5] text-[10.5px] font-mono text-[#374151]"
                        >
                          {std}
                        </span>
                      ))}
                    </div>
                  </div>

                  <ArrowRight
                    className="w-4 h-4 text-[#9ca3af] group-hover:text-[#8a302f] group-hover:translate-x-1 transition-all shrink-0 mr-1"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── 4. Browse by Industry + Live Filtered Product Directory ── */}
      <div className="pt-4 border-t border-black/[0.08]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-5">
          <div>
            <span className="text-[11.5px] font-mono uppercase tracking-[0.14em] text-[#8a302f] font-bold block mb-1">
              Browse by Industry &amp; Live Catalog
            </span>
            <h3 className="font-heading text-[22px] sm:text-[26px] font-bold text-[#171717]">
              {activeCategory ? activeCategory.name : "All Engineered Products"}
            </h3>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-[12.5px] font-mono text-[#6b7280]">
              Showing {visibleProducts.length} of {filteredProducts.length} models
            </span>
            {hasActiveFilter && (
              <button
                type="button"
                onClick={resetFilters}
                className="px-3 py-1.5 rounded-full bg-[#8a302f]/10 text-[#8a302f] text-[12px] font-semibold hover:bg-[#8a302f]/15 cursor-pointer"
              >
                Clear filters
              </button>
            )}
          </div>
        </div>

        {/* Industry Filter Chips */}
        <div className="flex flex-wrap gap-2 mb-7">
          {INDUSTRY_FILTERS.map((ind) => {
            const isOn = selectedIndustry === ind.id;
            return (
              <button
                key={ind.id}
                type="button"
                onClick={() => {
                  setSelectedIndustry(ind.id);
                  setShowAllResults(false);
                }}
                className={`px-3.5 py-2 rounded-full text-[12.5px] font-semibold border transition-colors cursor-pointer ${
                  isOn
                    ? "bg-[#171717] text-white border-[#171717]"
                    : "bg-white text-[#4a4846] border-black/[0.08] hover:border-[#8a302f]/40 hover:text-[#8a302f]"
                }`}
              >
                {ind.label}
              </button>
            );
          })}
        </div>

        {/* Filtered Product Cards or Empty State */}
        {filteredProducts.length === 0 ? (
          <div className="rounded-3xl border border-black/[0.08] bg-[#f8f7f5] p-10 text-center">
            <p className="font-heading text-[18px] font-bold text-[#171717] mb-2">
              No models match your current filter combination
            </p>
            <p className="text-[14px] text-[#595956] mb-5">
              Clear your filters or send your process conditions directly to our applications engineers.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={resetFilters}
                className="px-5 py-2.5 rounded-full bg-[#171717] text-white text-[13px] font-semibold cursor-pointer hover:opacity-90"
              >
                Clear All Filters
              </button>
              <Link
                href="/contacts/"
                className="px-5 py-2.5 rounded-full bg-[#8a302f] text-white text-[13px] font-semibold hover:opacity-90"
              >
                Request Engineering Quote
              </Link>
            </div>
          </div>
        ) : (
          <>
            <motion.div
              layout={!prefersReducedMotion}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
            >
              <AnimatePresence mode="popLayout">
                {visibleProducts.map((item) => (
                  <motion.div
                    key={item.slug}
                    layout={!prefersReducedMotion}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.22 }}
                  >
                    <Link
                      href={`/portfolio/${item.slug}/`}
                      className="group h-full rounded-3xl border border-black/[0.08] bg-white p-4 flex flex-col justify-between hover:-translate-y-1 hover:shadow-lg hover:border-[#8a302f]/30 transition-all duration-200"
                    >
                      <div>
                        <div className="flex items-start gap-3.5">
                          <div
                            className="w-20 h-20 rounded-2xl shrink-0 overflow-hidden flex items-center justify-center p-2"
                            style={{
                              background:
                                "radial-gradient(circle at 50% 38%, rgba(255,255,255,0.68) 0%, rgba(255,255,255,0.12) 72%), linear-gradient(160deg, #c9c1ad, #efebdf)",
                            }}
                          >
                            {item.image ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img
                                src={item.image}
                                alt={item.name}
                                loading="lazy"
                                className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-300"
                              />
                            ) : (
                              <Layers className="w-6 h-6 text-[#6b7280]" />
                            )}
                          </div>

                          <div className="min-w-0 flex-1">
                            <span className="text-[10.5px] font-mono uppercase tracking-wider text-[#8a302f] font-bold block truncate">
                              {item.category}
                            </span>
                            <h4 className="font-heading text-[16px] font-bold text-[#171717] group-hover:text-[#8a302f] transition-colors leading-snug mt-0.5">
                              {item.name}
                            </h4>
                            {item.brand && (
                              <span className="text-[11.5px] text-[#6b7280] block mt-0.5 truncate">
                                {item.brand}
                              </span>
                            )}
                          </div>
                        </div>

                        {item.description && (
                          <p className="text-[13px] text-[#595956] leading-relaxed mt-3 line-clamp-2">
                            {item.description}
                          </p>
                        )}
                      </div>

                      <div className="mt-4 pt-3 border-t border-black/[0.06] flex items-center justify-between gap-2">
                        <div className="flex flex-wrap gap-1">
                          {item.standards.slice(0, 2).map((std) => (
                            <span
                              key={std}
                              className="px-2 py-0.5 rounded bg-[#f8f7f5] text-[10.5px] font-mono text-[#374151]"
                            >
                              {std}
                            </span>
                          ))}
                        </div>
                        <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#8a302f] shrink-0">
                          <span>Specs</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </span>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>

            {filteredProducts.length > 12 && (
              <div className="mt-7 text-center">
                <button
                  type="button"
                  onClick={() => setShowAllResults((prev) => !prev)}
                  className="px-6 py-3 rounded-full bg-[#171717] text-white text-[13px] font-semibold hover:bg-[#8a302f] transition-colors cursor-pointer"
                >
                  {showAllResults
                    ? "Show Compact Preview (12)"
                    : `View All ${filteredProducts.length} Matching Models`}
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {/* ── Command Palette Modal (Cmd+K / Ctrl+K) ── */}
      {paletteOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-start justify-center pt-[12vh] p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Quick product and category jump"
          onClick={() => setPaletteOpen(false)}
        >
          <div
            className="w-full max-w-2xl rounded-3xl bg-white border border-black/[0.1] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 px-5 py-4 border-b border-black/[0.08]">
              <Search className="w-4 h-4 text-[#8a302f] shrink-0" aria-hidden="true" />
              <input
                type="text"
                autoFocus
                value={paletteQuery}
                onChange={(e) => {
                  setPaletteQuery(e.target.value);
                  setPaletteIndex(0);
                }}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    setPaletteIndex((i) =>
                      paletteTargets.length > 0 ? (i + 1) % paletteTargets.length : 0
                    );
                  } else if (e.key === "ArrowUp") {
                    e.preventDefault();
                    setPaletteIndex((i) =>
                      paletteTargets.length > 0
                        ? (i - 1 + paletteTargets.length) % paletteTargets.length
                        : 0
                    );
                  } else if (e.key === "Enter" && paletteTargets[paletteIndex]) {
                    e.preventDefault();
                    setPaletteOpen(false);
                    router.push(paletteTargets[paletteIndex].href);
                  }
                }}
                placeholder="Jump to category, product model, or standard..."
                className="w-full text-[15px] text-[#171717] placeholder:text-[#8a8680] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setPaletteOpen(false)}
                className="px-2 py-1 rounded-lg bg-[#f8f7f5] text-[11px] font-mono text-[#595956] cursor-pointer"
              >
                ESC
              </button>
            </div>

            <div className="max-h-[55vh] overflow-y-auto p-3 space-y-1">
              {paletteTargets.length === 0 ? (
                <div className="p-8 text-center text-[14px] text-[#595956]">
                  No results for &ldquo;{paletteQuery}&rdquo;
                </div>
              ) : (
                paletteTargets.map((target, idx) => {
                  const isActive = idx === paletteIndex;
                  return (
                    <Link
                      key={`${target.kind}-${target.href}-${target.label}`}
                      href={target.href}
                      onClick={() => setPaletteOpen(false)}
                      onMouseEnter={() => setPaletteIndex(idx)}
                      className={`flex items-center justify-between gap-3 px-4 py-3 rounded-2xl transition-colors ${
                        isActive ? "bg-[#8a302f]/10 text-[#8a302f]" : "hover:bg-[#f8f7f5]"
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="font-heading text-[14.5px] font-bold text-[#171717] truncate">
                          {target.label}
                        </div>
                        <div className="text-[12px] text-[#6b7280] truncate">
                          {target.sub}
                        </div>
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-white border border-black/[0.08] text-[10.5px] font-mono uppercase text-[#4b5563] shrink-0">
                        {target.kind}
                      </span>
                    </Link>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
