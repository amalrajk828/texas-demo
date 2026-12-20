"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Check,
  Columns3,
  FileText,
  Filter,
  LayoutGrid,
  Search,
  Table2,
  X,
} from "lucide-react";
import type { Product } from "@/lib/products";
import { getSubGroupFilters } from "@/lib/product-hierarchy";
import TexasVisualCard, { toConciseHighlightSentence } from "./TexasVisualCard";
import PeerSubcategoriesBar from "./PeerSubcategoriesBar";

export type ExplorerVariant = "pcs" | "liquid";

export interface SaaSCatalogExplorerProps {
  heroTitle: string;
  categoryPath?: string;
  products: Product[];
  standards?: string[];
  variant?: ExplorerVariant;
}

const LIQUID_PRINCIPLE_FILTERS = [
  { id: "all", label: "All Technologies" },
  { id: "helical", label: "Helical & Turbine" },
  { id: "ultrasonic", label: "Ultrasonic & Inline" },
  { id: "clamp-on", label: "Clamp-On Ultrasonic" },
  { id: "coriolis-pd-mag", label: "Coriolis / PD / Mag" },
  { id: "custody", label: "Custody Transfer" },
  { id: "portable", label: "Portable Meters" },
];

function matchesLiquidPrinciple(product: Product, filterId: string): boolean {
  if (filterId === "all") return true;
  const hay = [
    product.slug,
    product.name,
    product.tagline,
    product.measurementType,
    product.description,
    ...(product.models ?? []),
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();

  switch (filterId) {
    case "helical":
      return hay.includes("helical") || hay.includes("turbine") || hay.includes("heliflu");
    case "ultrasonic":
      return (
        hay.includes("ultrasonic") ||
        hay.includes("sonic") ||
        hay.includes("fh83") ||
        hay.includes("uf ")
      );
    case "clamp-on":
      return hay.includes("clamp") || hay.includes("minisonic") || hay.includes("uf 8");
    case "coriolis-pd-mag":
      return (
        hay.includes("coriolis") ||
        hay.includes("displacement") ||
        hay.includes("electromagnetic") ||
        hay.includes("rotameter") ||
        hay.includes("water-flow") ||
        hay.includes("chemical-injection")
      );
    case "custody":
      return hay.includes("custody") || hay.includes("fiscal") || hay.includes("master-meter");
    case "portable":
      return hay.includes("portable") || hay.includes("801p");
    default:
      return true;
  }
}

function getCompareRows(items: Product[]) {
  const rows: { label: string; values: string[] }[] = [
    {
      label: "System Category",
      values: items.map((p) => p.category || "Industrial System"),
    },
    {
      label: "Measurement / Series",
      values: items.map((p) => p.measurementType || p.series || p.tagline || "—"),
    },
    {
      label: "Media / Domain",
      values: items.map((p) => p.fluidPhase || "Industrial Process"),
    },
    {
      label: "Standards",
      values: items.map((p) =>
        p.standards && p.standards.length > 0 ? p.standards.join(", ") : "—"
      ),
    },
    {
      label: "Target Industries",
      values: items.map((p) =>
        p.industries && p.industries.length > 0 ? p.industries.slice(0, 3).join(", ") : "Oil & Gas, Utilities"
      ),
    },
  ];

  const dynamicParams = new Set<string>();
  items.forEach((item) => {
    (item.specs ?? []).slice(0, 6).forEach((s) => {
      dynamicParams.add(s.parameter);
    });
  });

  Array.from(dynamicParams)
    .slice(0, 8)
    .forEach((param) => {
      rows.push({
        label: param,
        values: items.map((item) => {
          const found = (item.specs ?? []).find((s) => s.parameter === param);
          return found?.value || "—";
        }),
      });
    });

  return rows;
}

export default function SaaSCatalogExplorer({
  categoryPath = "",
  products,
  standards,
  variant = "pcs",
}: SaaSCatalogExplorerProps) {
  const wrapperClass = variant === "liquid" ? "lfm-catalog" : "pcs-catalog";
  const subGroupFilters = useMemo(
    () => (categoryPath ? getSubGroupFilters(categoryPath) : []),
    [categoryPath]
  );

  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedPhase, setSelectedPhase] = useState<string>("all");
  const [selectedStandard, setSelectedStandard] = useState<string>("all");
  const [viewMode, setViewMode] = useState<"cards" | "matrix">("cards");
  const [compareSlugs, setCompareSlugs] = useState<string[]>([]);
  const [compareOpen, setCompareOpen] = useState<boolean>(false);

  // Sync URL query parameters and #sub= hash filters from NavDropdownPanel
  useEffect(() => {
    const syncFromUrl = () => {
      const params = new URLSearchParams(window.location.search);
      const qParam = params.get("q");
      const techParam = params.get("tech");
      const phaseParam = params.get("phase");
      const stdParam = params.get("std");
      const viewParam = params.get("view");

      if (qParam !== null) setSearchQuery(qParam);
      if (techParam) setActiveFilter(techParam);
      if (phaseParam) setSelectedPhase(phaseParam);
      if (stdParam) setSelectedStandard(stdParam);
      if (viewParam === "matrix" || viewParam === "cards") {
        setViewMode(viewParam);
      }

      const hash = window.location.hash;
      const match = hash.match(/sub=([a-z0-9-]+)/i);
      if (match && subGroupFilters.some((g) => g.id === match[1])) {
        setActiveFilter(match[1]);
        const target = document.getElementById("liquid-catalog");
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    };

    syncFromUrl();
    window.addEventListener("hashchange", syncFromUrl);
    window.addEventListener("popstate", syncFromUrl);
    return () => {
      window.removeEventListener("hashchange", syncFromUrl);
      window.removeEventListener("popstate", syncFromUrl);
    };
  }, [subGroupFilters]);

  // Persist lightweight filter state back into URL query string without navigation reload
  useEffect(() => {
    const url = new URL(window.location.href);
    const setOrDel = (k: string, val: string, defaultVal: string) => {
      if (val && val !== defaultVal) url.searchParams.set(k, val);
      else url.searchParams.delete(k);
    };
    setOrDel("q", searchQuery.trim(), "");
    setOrDel("tech", activeFilter, "all");
    setOrDel("phase", selectedPhase, "all");
    setOrDel("std", selectedStandard, "all");
    setOrDel("view", viewMode, "cards");
    const nextUrl = `${url.pathname}${url.search}${url.hash}`;
    const curUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    if (nextUrl !== curUrl) {
      window.history.replaceState(null, "", nextUrl);
    }
  }, [searchQuery, activeFilter, selectedPhase, selectedStandard, viewMode]);

  const phaseOptions = useMemo(() => {
    const set = new Set<string>();
    products.forEach((p) => {
      if (p.fluidPhase) set.add(p.fluidPhase);
    });
    return Array.from(set).sort();
  }, [products]);

  const standardOptions = useMemo(() => {
    const set = new Set<string>();
    products.forEach((p) => {
      (p.standards ?? []).forEach((s) => set.add(s));
    });
    return Array.from(set).sort();
  }, [products]);

  // Build Tier-2 chip filter buttons
  const filterTabs = useMemo(() => {
    if (variant === "liquid") {
      return LIQUID_PRINCIPLE_FILTERS;
    }
    if (subGroupFilters.length > 0) {
      return [
        { id: "all", label: `All (${products.length})` },
        ...subGroupFilters.map((g) => ({ id: g.id, label: g.label })),
      ];
    }
    // Derive unique sub-category / measurementType groups dynamically if none declared
    const groupMap = new Map<string, number>();
    products.forEach((p) => {
      const key = p.measurementType || p.category;
      if (key) groupMap.set(key, (groupMap.get(key) ?? 0) + 1);
    });
    if (groupMap.size <= 1) return [];
    return [
      { id: "all", label: `All (${products.length})` },
      ...Array.from(groupMap.keys()).map((k) => ({ id: k, label: k })),
    ];
  }, [variant, subGroupFilters, products]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((p) => {
      // 1. Primary pill filter
      if (activeFilter !== "all") {
        if (variant === "liquid") {
          if (!matchesLiquidPrinciple(p, activeFilter)) return false;
        } else if (subGroupFilters.length > 0) {
          const matchedGroup = subGroupFilters.find((g) => g.id === activeFilter);
          if (matchedGroup && !matchedGroup.slugs.includes(p.slug)) return false;
        } else {
          const key = p.measurementType || p.category;
          if (key !== activeFilter) return false;
        }
      }

      // 2. Fluid phase filter
      if (selectedPhase !== "all" && p.fluidPhase !== selectedPhase) {
        return false;
      }

      // 3. Standards filter
      if (
        selectedStandard !== "all" &&
        !(p.standards ?? []).includes(selectedStandard)
      ) {
        return false;
      }

      // 4. Text search across title, models, specs, standards, descriptions
      if (q) {
        const hay = [
          p.name,
          p.label,
          p.slug,
          p.tagline,
          p.category,
          p.description,
          p.geoSummary,
          p.measurementType,
          ...(p.models ?? []),
          ...(p.standards ?? []),
          ...(p.keyApplications ?? []),
          ...(p.specs ?? []).map((s) => `${s.parameter} ${s.value}`),
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }

      return true;
    });
  }, [
    products,
    activeFilter,
    variant,
    subGroupFilters,
    selectedPhase,
    selectedStandard,
    searchQuery,
  ]);

  const toggleCompare = (slug: string) => {
    setCompareSlugs((prev) => {
      if (prev.includes(slug)) return prev.filter((s) => s !== slug);
      if (prev.length >= 3) return [...prev.slice(1), slug];
      return [...prev, slug];
    });
  };

  const comparedProducts = useMemo(
    () => products.filter((p) => compareSlugs.includes(p.slug)),
    [products, compareSlugs]
  );

  const compareRows = useMemo(
    () => (comparedProducts.length >= 2 ? getCompareRows(comparedProducts) : []),
    [comparedProducts]
  );

  const resetAllFilters = () => {
    setActiveFilter("all");
    setSearchQuery("");
    setSelectedPhase("all");
    setSelectedStandard("all");
  };

  const hasActiveFacet =
    activeFilter !== "all" ||
    searchQuery.trim() !== "" ||
    selectedPhase !== "all" ||
    selectedStandard !== "all";

  return (
    <section id="liquid-catalog" className={`liquid-catalog-section ${wrapperClass}`}>
      <div className="liquid-catalog-container !pt-6 !pb-20">
        {/* ── Minimal Compact Bar: Standards + Count ── */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div className="flex flex-wrap items-center gap-1.5">
            {(standards ?? []).map((std) => (
              <span
                key={std}
                className="px-2.5 py-1 rounded-full bg-[#f8f7f5] border border-black/[0.07] text-[11.5px] font-mono font-medium text-[#374151]"
              >
                {std}
              </span>
            ))}
          </div>
          <span className="text-[12px] font-mono text-[#6b7280]">
            {filteredProducts.length} of {products.length}
          </span>
        </div>

        {/* ── Primary Technology / Sub-group Pills ── */}
        {filterTabs.length > 0 && (
          <div className="liquid-filters !mb-5" role="tablist" aria-label="Filter models by group">
            {filterTabs.map((tab) => {
              const isOn = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isOn}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`liquid-filter-btn ${isOn ? "on" : ""}`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        )}

        {/* ── SaaS Control Toolbar: Search + Facet Dropdowns + View Toggle ── */}
        <div className="mb-8 rounded-2xl border border-black/[0.08] bg-[#f8f7f5] p-3.5 sm:p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex flex-1 flex-wrap items-center gap-2.5">
            {/* Search Input */}
            <div className="relative flex-1 min-w-[210px]">
              <Search className="w-4 h-4 text-[#7a7773] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search models, specs, or standards..."
                aria-label="Search models"
                className="w-full pl-10 pr-3.5 py-2 rounded-xl bg-white border border-black/[0.08] text-[13.5px] text-[#171717] placeholder:text-[#8a8680] focus:outline-none focus:ring-2 focus:ring-[#8a302f]/40"
              />
            </div>

            {/* Fluid / Media Filter */}
            {phaseOptions.length > 1 && (
              <div className="relative flex items-center">
                <Filter className="w-3.5 h-3.5 text-[#7a7773] ml-3 mr-1.5 hidden sm:block" />
                <select
                  value={selectedPhase}
                  onChange={(e) => setSelectedPhase(e.target.value)}
                  aria-label="Filter by media or domain"
                  className="px-3 py-2 rounded-xl bg-white border border-black/[0.08] text-[13px] font-medium text-[#171717] focus:outline-none focus:ring-2 focus:ring-[#8a302f]/40 cursor-pointer"
                >
                  <option value="all">All Media / Domains</option>
                  {phaseOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Compliance Standard Filter */}
            {standardOptions.length > 1 && (
              <select
                value={selectedStandard}
                onChange={(e) => setSelectedStandard(e.target.value)}
                aria-label="Filter by standard"
                className="px-3 py-2 rounded-xl bg-white border border-black/[0.08] text-[13px] font-medium text-[#171717] focus:outline-none focus:ring-2 focus:ring-[#8a302f]/40 cursor-pointer"
              >
                <option value="all">All Standards</option>
                {standardOptions.map((std) => (
                  <option key={std} value={std}>
                    {std}
                  </option>
                ))}
              </select>
            )}

            {hasActiveFacet && (
              <button
                type="button"
                onClick={resetAllFilters}
                className="px-3 py-2 rounded-xl text-[12.5px] font-semibold text-[#8a302f] hover:bg-[#8a302f]/[0.08] transition-colors cursor-pointer"
              >
                Reset filters
              </button>
            )}
          </div>

          {/* Right: Compare Counter + Cards / Matrix Toggle */}
          <div className="flex items-center justify-between lg:justify-end gap-2.5">
            {compareSlugs.length > 0 && (
              <button
                type="button"
                onClick={() => setCompareOpen(true)}
                disabled={compareSlugs.length < 2}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-[12.5px] font-semibold bg-[#8a302f] text-white disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer transition-opacity"
              >
                <Columns3 className="w-3.5 h-3.5" />
                <span>Compare ({compareSlugs.length}/3)</span>
              </button>
            )}

            <div
              className="inline-flex items-center rounded-xl bg-white border border-black/[0.08] p-1"
              role="group"
              aria-label="Catalog display mode"
            >
              <button
                type="button"
                onClick={() => setViewMode("cards")}
                aria-pressed={viewMode === "cards"}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12.5px] font-semibold transition-colors cursor-pointer ${
                  viewMode === "cards"
                    ? "bg-[#171717] text-white"
                    : "text-[#4a4846] hover:text-[#171717]"
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Cards</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("matrix")}
                aria-pressed={viewMode === "matrix"}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12.5px] font-semibold transition-colors cursor-pointer ${
                  viewMode === "matrix"
                    ? "bg-[#171717] text-white"
                    : "text-[#4a4846] hover:text-[#171717]"
                }`}
              >
                <Table2 className="w-3.5 h-3.5" />
                <span>Spec Matrix</span>
              </button>
            </div>
          </div>
        </div>

        {/* ── Empty State ── */}
        {filteredProducts.length === 0 && (
          <div className="rounded-3xl border border-black/[0.08] bg-[#f8f7f5] p-10 text-center">
            <p className="font-heading text-[18px] font-semibold text-[#171717] mb-2">
              No matching systems found
            </p>
            <p className="text-[14px] text-[#595956] mb-5">
              Try clearing your search keyword or switching technology and standard filters.
            </p>
            <button
              type="button"
              onClick={resetAllFilters}
              className="px-5 py-2.5 rounded-full bg-[#8a302f] text-white text-[13px] font-semibold cursor-pointer hover:opacity-90"
            >
              Show All {products.length} Systems
            </button>
          </div>
        )}

        {/* ── Cards View (Unified Frosted Slate + Texas Crest Visual Cards) ── */}
        {filteredProducts.length > 0 && viewMode === "cards" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => {
              const isSelected = compareSlugs.includes(product.slug);
              const imageSrc =
                product.image || product.heroImage || "/placeholder.png";
              const shortDesc = toConciseHighlightSentence(
                product.tagline || product.description,
                88
              );

              return (
                <TexasVisualCard
                  key={product.slug}
                  href={`/portfolio/${product.slug}/`}
                  title={product.name}
                  eyebrow={product.measurementType || product.series || product.category}
                  imageSrc={imageSrc}
                  highlightHtml={product.statement || null}
                  description={product.statement ? null : shortDesc}
                  footerLabel="View Specs"
                  imageHeightClass="h-[225px]"
                  topLeftSlot={
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        toggleCompare(product.slug);
                      }}
                      aria-pressed={isSelected}
                      title={
                        isSelected
                          ? "Remove from comparison"
                          : "Add to comparison (up to 3)"
                      }
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold border transition-all cursor-pointer shadow-2xs ${
                        isSelected
                          ? "bg-[#aa0b1b] text-white border-[#aa0b1b]"
                          : "bg-white/95 text-[#374151] border-[#d7dfe6] hover:border-[#aa0b1b]/50 hover:text-[#aa0b1b]"
                      }`}
                    >
                      {isSelected && <Check className="w-3 h-3" />}
                      <span>{isSelected ? "Comparing" : "Compare"}</span>
                    </button>
                  }
                />
              );
            })}
          </div>
        )}

        {/* ── Spec Matrix Table View ── */}
        {filteredProducts.length > 0 && viewMode === "matrix" && (
          <div className="overflow-x-auto rounded-3xl border border-black/[0.08] bg-white shadow-sm">
            <table className="w-full text-left border-collapse min-w-[820px]">
              <thead>
                <tr className="bg-[#171717] text-white text-[11.5px] font-mono uppercase tracking-wider">
                  <th className="py-3.5 px-4">Compare</th>
                  <th className="py-3.5 px-4">Equipment / Model</th>
                  <th className="py-3.5 px-4">Principle / Series</th>
                  <th className="py-3.5 px-4">Media / Domain</th>
                  <th className="py-3.5 px-4">Key Standards</th>
                  <th className="py-3.5 px-4">Primary Highlight</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/[0.06] text-[13.5px]">
                {filteredProducts.map((p) => {
                  const isSelected = compareSlugs.includes(p.slug);
                  const topSpec = p.specs?.[0];
                  return (
                    <tr
                      key={p.slug}
                      className="hover:bg-[#f8f7f5] transition-colors"
                    >
                      <td className="py-3.5 px-4 align-top">
                        <button
                          type="button"
                          onClick={() => toggleCompare(p.slug)}
                          aria-pressed={isSelected}
                          className={`w-6 h-6 rounded-md border flex items-center justify-center cursor-pointer ${
                            isSelected
                              ? "bg-[#8a302f] border-[#8a302f] text-white"
                              : "bg-white border-black/20 text-transparent hover:border-[#8a302f]"
                          }`}
                          aria-label={`Select ${p.name} for comparison`}
                        >
                          <Check className="w-3.5 h-3.5" />
                        </button>
                      </td>
                      <td className="py-3.5 px-4 align-top">
                        <Link
                          href={`/portfolio/${p.slug}/`}
                          className="font-heading font-bold text-[#171717] hover:text-[#8a302f] block"
                        >
                          {p.name}
                        </Link>
                        {p.tagline && (
                          <span className="text-[12px] text-[#6b7280] block mt-0.5">
                            {p.tagline}
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-4 align-top text-[#374151]">
                        {p.measurementType || p.series || p.category}
                      </td>
                      <td className="py-3.5 px-4 align-top text-[#374151]">
                        {p.fluidPhase || "Process"}
                      </td>
                      <td className="py-3.5 px-4 align-top">
                        <div className="flex flex-wrap gap-1">
                          {(p.standards ?? []).slice(0, 3).map((std) => (
                            <span
                              key={std}
                              className="px-2 py-0.5 rounded bg-[#f4f2ee] border border-black/[0.06] text-[11px] font-mono text-[#374151]"
                            >
                              {std}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="py-3.5 px-4 align-top text-[12.5px] text-[#4b5563] max-w-[260px]">
                        {topSpec
                          ? `${topSpec.parameter}: ${topSpec.value}`
                          : p.description?.slice(0, 85) + "..."}
                      </td>
                      <td className="py-3.5 px-4 align-top text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-2">
                          <Link
                            href={`/portfolio/${p.slug}/`}
                            className="px-3 py-1.5 rounded-full bg-[#171717] text-white text-[12px] font-semibold hover:bg-[#8a302f] transition-colors"
                          >
                            Specs
                          </Link>
                          <Link
                            href={`/contacts/?product=${encodeURIComponent(p.name)}`}
                            className="px-3 py-1.5 rounded-full border border-black/[0.12] text-[#171717] text-[12px] font-semibold hover:border-[#8a302f] hover:text-[#8a302f] transition-colors"
                          >
                            Quote
                          </Link>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* ── Tier-2 Sibling Sub-category Bar (KROHNE horizontal flow) ── */}
        <PeerSubcategoriesBar categoryPath={categoryPath} />
      </div>

      {/* ── Sticky Bottom Comparison Tray (when >= 1 model selected) ── */}
      {compareSlugs.length > 0 && !compareOpen && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[min(94vw,760px)] rounded-2xl bg-[#171717] text-white px-4 py-3 shadow-2xl border border-white/10 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-mono uppercase tracking-wider text-white/70">
              Compare ({compareSlugs.length}/3):
            </span>
            {comparedProducts.map((item) => (
              <span
                key={item.slug}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 text-[12px] font-medium"
              >
                <span>{item.name}</span>
                <button
                  type="button"
                  onClick={() => toggleCompare(item.slug)}
                  aria-label={`Remove ${item.name}`}
                  className="hover:text-red-300 cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCompareSlugs([])}
              className="px-3 py-1.5 rounded-lg text-[12px] text-white/80 hover:text-white cursor-pointer"
            >
              Clear
            </button>
            <button
              type="button"
              disabled={comparedProducts.length < 2}
              onClick={() => setCompareOpen(true)}
              className="px-4 py-1.5 rounded-full bg-[#8a302f] text-white text-[12.5px] font-semibold disabled:opacity-40 cursor-pointer"
            >
              Compare Side-by-Side
            </button>
          </div>
        </div>
      )}

      {/* ── Side-by-Side Comparison Modal ── */}
      {compareOpen && comparedProducts.length >= 2 && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Side-by-side product specification comparison"
        >
          <div className="bg-white rounded-3xl w-full max-w-5xl max-h-[88vh] flex flex-col overflow-hidden shadow-2xl">
            <div className="px-6 py-4 border-b border-black/[0.08] flex items-center justify-between bg-[#f8f7f5]">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#8a302f] font-bold block">
                  Engineering Comparison
                </span>
                <h3 className="font-heading text-[20px] font-bold text-[#171717]">
                  Side-by-Side Specification Matrix
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setCompareOpen(false)}
                className="w-9 h-9 rounded-full bg-white border border-black/[0.1] flex items-center justify-center text-[#171717] hover:bg-[#171717] hover:text-white transition-colors cursor-pointer"
                aria-label="Close comparison"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="overflow-auto p-6">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-black/[0.1]">
                    <th className="py-3 pr-4 text-[12px] font-mono uppercase tracking-wider text-[#7a7773] w-[200px]">
                      Parameter
                    </th>
                    {comparedProducts.map((item) => (
                      <th key={item.slug} className="py-3 px-4 align-top">
                        <div className="font-heading text-[16px] font-bold text-[#171717]">
                          {item.name}
                        </div>
                        <div className="flex flex-wrap gap-2 mt-2">
                          <Link
                            href={`/portfolio/${item.slug}/`}
                            className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#8a302f] hover:underline"
                          >
                            <FileText className="w-3.5 h-3.5" />
                            <span>Full Specs</span>
                          </Link>
                          <Link
                            href={`/contacts/?product=${encodeURIComponent(item.name)}`}
                            className="text-[12px] font-semibold text-[#171717] hover:underline"
                          >
                            Request Quote
                          </Link>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/[0.06] text-[13.5px]">
                  {compareRows.map((row) => (
                    <tr key={row.label}>
                      <td className="py-3 pr-4 font-mono text-[12px] font-semibold text-[#595956] uppercase tracking-wide">
                        {row.label}
                      </td>
                      {row.values.map((val, i) => (
                        <td key={i} className="py-3 px-4 text-[#171717]">
                          {val}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
