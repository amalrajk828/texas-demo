"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useMotionTemplate,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, Building2, Layers, Search, X } from "lucide-react";
import {
  EXCEL_INDUSTRIES_ORDERED,
  EXCEL_PRODUCT_FAMILIES,
  KROHNE_DISCIPLINES,
  type ExcelProductFamily,
} from "@/lib/excel-products-catalog";
import Container from "../Container";
import TexasVisualCard, {
  TexasLogoFacetMark,
  toConciseHighlightSentence,
} from "./TexasVisualCard";
import VisualCatalogFieldShowcase from "./VisualCatalogFieldShowcase";
import VisualCatalogMotionBand from "./VisualCatalogMotionBand";
import {
  matchesProductKeyword,
  normalizePathKey,
  type ProductPreviewItem,
} from "./products-preview-types";
import "./visual-catalog-theme.css";

interface ProductsKrohneViewProps {
  products: ProductPreviewItem[];
  /** Optional frosted switcher bar rendered seamlessly at top of the disciplines band */
  topSlot?: React.ReactNode;
}

function resolveFamilyImage(
  href: string,
  bySlug: Map<string, string>,
  byParent: Map<string, string>
): string {
  if (href.startsWith("/portfolio/")) {
    const slug = href.replace(/^\/portfolio\/|\/$/g, "");
    return bySlug.get(slug) || "/flow_metering_skid.jpg";
  }
  const norm = normalizePathKey(href);
  return byParent.get(norm) || "/flow_metering_skid.jpg";
}

function matchesExcelFamily(
  family: ExcelProductFamily,
  disciplineId: string,
  query: string,
  industry: string
): boolean {
  if (disciplineId !== "all" && family.disciplineId !== disciplineId) {
    return false;
  }
  if (industry !== "all" && !family.industries.includes(industry)) {
    return false;
  }
  const q = query.trim().toLowerCase();
  if (!q) return true;
  const hay = [
    family.name,
    family.excelCategory,
    family.variants,
    family.applications,
    ...family.industries,
  ]
    .join(" ")
    .toLowerCase();
  return hay.includes(q);
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.23, 1, 0.32, 1];

export default function ProductsKrohneView({
  products,
  topSlot,
}: ProductsKrohneViewProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedIndustry, setSelectedIndustry] = useState("all");
  const [activeDiscipline, setActiveDiscipline] = useState("all");
  const [showAllCatalog, setShowAllCatalog] = useState(false);

  const reduceMotion = Boolean(useReducedMotion());
  const disciplinesRef = useRef<HTMLElement>(null);
  const catalogRef = useRef<HTMLElement>(null);

  const { scrollYProgress: discProgress } = useScroll({
    target: disciplinesRef,
    offset: ["start end", "end start"],
  });
  const discWatermarkY = useTransform(
    discProgress,
    [0, 1],
    reduceMotion ? [0, 0] : [-40, 80]
  );
  const discWatermarkTransform = useMotionTemplate`translate3d(0, ${discWatermarkY}px, 0)`;

  const { scrollYProgress: catProgress } = useScroll({
    target: catalogRef,
    offset: ["start end", "end start"],
  });
  const catWatermarkY = useTransform(
    catProgress,
    [0, 1],
    reduceMotion ? [0, 0] : [50, -70]
  );
  const catWatermarkTransform = useMotionTemplate`translate3d(0, ${catWatermarkY}px, 0)`;

  const trimmed = searchQuery.trim();
  const isFiltering =
    trimmed !== "" || selectedIndustry !== "all" || activeDiscipline !== "all";
  const showDisciplinesGrid = !trimmed && selectedIndustry === "all";

  const { imageBySlug, imageByParent } = useMemo(() => {
    const bySlug = new Map<string, string>();
    const byParent = new Map<string, string>();
    products.forEach((p) => {
      if (p.image) {
        bySlug.set(p.slug, p.image);
        const norm = normalizePathKey(p.parentPath);
        if (!byParent.has(norm)) byParent.set(norm, p.image);
      }
    });
    return { imageBySlug: bySlug, imageByParent: byParent };
  }, [products]);

  const disciplineCounts = useMemo(() => {
    const map = new Map<string, number>();
    EXCEL_PRODUCT_FAMILIES.forEach((f) => {
      map.set(f.disciplineId, (map.get(f.disciplineId) ?? 0) + 1);
    });
    return map;
  }, []);

  const filteredFamilies = useMemo(() => {
    return EXCEL_PRODUCT_FAMILIES.filter((f) =>
      matchesExcelFamily(f, activeDiscipline, trimmed, selectedIndustry)
    );
  }, [activeDiscipline, trimmed, selectedIndustry]);

  const visibleCatalogItems = useMemo(() => {
    if (isFiltering || showAllCatalog) return filteredFamilies;
    return filteredFamilies.slice(0, 12);
  }, [filteredFamilies, isFiltering, showAllCatalog]);

  const matchingDeepModels = useMemo(() => {
    if (!trimmed) return [];
    return products.filter((p) => matchesProductKeyword(p, trimmed)).slice(0, 6);
  }, [trimmed, products]);

  const resetFinder = () => {
    setSearchQuery("");
    setSelectedIndustry("all");
    setActiveDiscipline("all");
    setShowAllCatalog(false);
  };

  return (
    <div>
      {/* ── Band 1: Preview Switcher + Finder + 6 Core Engineering Disciplines ── */}
      <section
        id="vc-disciplines"
        ref={disciplinesRef}
        className="vc-section-disciplines scroll-mt-20 pt-10 sm:pt-12 pb-16 sm:pb-24 overflow-hidden"
      >
        {/* Subtle parallax logo prism accent */}
        <motion.div
          style={{ transform: discWatermarkTransform }}
          aria-hidden="true"
          className="pointer-events-none select-none absolute -right-12 top-24 text-[#0f172a]/[0.025]"
        >
          <TexasLogoFacetMark className="w-[340px] h-[340px] sm:w-[440px] sm:h-[440px]" />
        </motion.div>

        <Container className="relative z-10">
          {/* Optional frosted mode switcher inside the mist band */}
          {topSlot && <div className="mb-8 sm:mb-10">{topSlot}</div>}

          {/* 1. Simple Finder Bar (Frosted Glass Surface) */}
          <div className="vc-glass-surface rounded-[22px] p-3.5 sm:p-4 mb-12 sm:mb-14">
            <div className="flex flex-col md:flex-row md:items-center gap-3">
              <div className="relative flex-1">
                <Search
                  className="w-4 h-4 text-[#8a302f] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Find a product, model, or application (e.g. Coriolis, CEMS, Prover, FLOWSIC)..."
                  aria-label="Find a product, model, or application"
                  className="w-full pl-11 pr-10 py-3 rounded-xl bg-[#ffffff] border border-[#cbd5e1] text-[14px] text-[#111827] placeholder:text-[#64748b] focus:outline-none focus:ring-2 focus:ring-[#aa0b1b]/35 focus:border-[#aa0b1b]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full hover:bg-black/[0.06] flex items-center justify-center text-[#595956] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div className="relative flex items-center">
                <Building2
                  className="w-4 h-4 text-[#64748b] absolute left-3.5 pointer-events-none"
                  aria-hidden="true"
                />
                <select
                  value={selectedIndustry}
                  onChange={(e) => setSelectedIndustry(e.target.value)}
                  aria-label="Filter by industry"
                  className="w-full md:w-auto pl-10 pr-8 py-3 rounded-xl bg-[#ffffff] border border-[#cbd5e1] text-[13.5px] font-medium text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#aa0b1b]/35 cursor-pointer"
                >
                  <option value="all">All Industries</option>
                  {EXCEL_INDUSTRIES_ORDERED.map((ind) => (
                    <option key={ind} value={ind}>
                      {ind}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* 2. Top Grid: 6 Core Product Disciplines */}
          {showDisciplinesGrid && (
            <div>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7 sm:mb-8">
                <div>
                  <span className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.14em] text-[#aa0b1b] font-bold mb-1.5">
                    <span className="w-4 h-[1.5px] bg-[#aa0b1b] inline-block" />
                    Product Disciplines
                  </span>
                  <h2 className="font-heading text-[26px] sm:text-[34px] font-bold text-[#111827] leading-tight tracking-tight">
                    6 Core Engineering Categories
                  </h2>
                </div>
                <span className="text-[12.5px] font-mono text-[#64748b]">
                  Select a category or browse the full catalog below
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {KROHNE_DISCIPLINES.map((card, idx) => {
                  const familyCount = disciplineCounts.get(card.id) ?? 0;
                  return (
                    <motion.div
                      key={card.id}
                      initial={
                        reduceMotion
                          ? false
                          : { opacity: 0, transform: "translate3d(0, 18px, 0) scale(0.985)" }
                      }
                      whileInView={{
                        opacity: 1,
                        transform: "translate3d(0, 0, 0) scale(1)",
                      }}
                      viewport={{ once: true, amount: 0.12 }}
                      transition={{
                        duration: 0.5,
                        delay: reduceMotion ? 0 : Math.min(idx * 0.055, 0.28),
                        ease: EASE_OUT_EXPO,
                      }}
                      className="h-full"
                    >
                      <TexasVisualCard
                        href={card.href}
                        title={card.title}
                        imageSrc={card.image}
                        badgeText={card.num}
                        badgeIconKey={card.iconKey}
                        countBadge={`${familyCount} Products`}
                        highlightHtml={card.highlightHtml}
                        subLinks={card.subLinks}
                        footerLabel={`Explore ${card.shortLabel}`}
                        imageHeightClass="h-[240px] sm:h-[258px]"
                      />
                    </motion.div>
                  );
                })}
              </div>
            </div>
          )}
        </Container>
      </section>

      {/* ── Band 2: Real-World Applications Editorial Showcase ── */}
      {showDisciplinesGrid && <VisualCatalogFieldShowcase />}

      {/* ── Band 3: 3D Texas Logo Mosaic & Engineering Standards Band ── */}
      {showDisciplinesGrid && <VisualCatalogMotionBand />}

      {/* ── Band 3: Complete Product Catalog (Cool Porcelain Stone Surface) ── */}
      <section
        id="vc-catalog"
        ref={catalogRef}
        className="vc-section-catalog scroll-mt-20 py-16 sm:py-22 overflow-hidden border-b border-[#dfe3e8]"
      >
        {/* Subtle parallax watermark behind catalog */}
        <motion.div
          style={{ transform: catWatermarkTransform }}
          aria-hidden="true"
          className="pointer-events-none select-none absolute -left-16 bottom-20 text-[#334155]/[0.035]"
        >
          <TexasLogoFacetMark className="w-[320px] h-[320px] sm:w-[420px] sm:h-[420px]" />
        </motion.div>

        <Container className="relative z-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
            <div>
              <span className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.14em] text-[#aa0b1b] font-bold mb-1.5">
                <span className="w-4 h-[1.5px] bg-[#aa0b1b] inline-block" />
                Complete Equipment Index
              </span>
              <h2 className="font-heading text-[26px] sm:text-[32px] font-bold text-[#111827] leading-tight tracking-tight">
                Product Catalog
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-[12.5px] font-mono text-[#475569]">
                Showing {visibleCatalogItems.length} of {filteredFamilies.length} products
              </span>
              {isFiltering && (
                <button
                  type="button"
                  onClick={resetFinder}
                  className="px-3.5 py-1.5 rounded-full bg-[#aa0b1b]/10 text-[#aa0b1b] text-[12px] font-semibold hover:bg-[#aa0b1b]/15 cursor-pointer transition-colors"
                >
                  Reset
                </button>
              )}
            </div>
          </div>

          {/* Simple Discipline Filter Pills */}
          <div
            className="flex flex-wrap gap-2 mb-8"
            role="tablist"
            aria-label="Filter product catalog by discipline"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeDiscipline === "all"}
              onClick={() => {
                setActiveDiscipline("all");
                setShowAllCatalog(false);
              }}
              className={`px-3.5 py-2 rounded-full text-[12.5px] font-semibold border cursor-pointer active:scale-[0.97] transition-all ${
                activeDiscipline === "all"
                  ? "bg-[#111827] text-white border-[#111827] shadow-xs"
                  : "vc-chip-surface"
              }`}
            >
              All ({EXCEL_PRODUCT_FAMILIES.length})
            </button>

            {KROHNE_DISCIPLINES.map((d) => {
              const count = disciplineCounts.get(d.id) ?? 0;
              const isOn = activeDiscipline === d.id;
              return (
                <button
                  key={d.id}
                  type="button"
                  role="tab"
                  aria-selected={isOn}
                  onClick={() => {
                    setActiveDiscipline(d.id);
                    setShowAllCatalog(false);
                  }}
                  className={`px-3.5 py-2 rounded-full text-[12.5px] font-semibold border cursor-pointer active:scale-[0.97] transition-all ${
                    isOn
                      ? "bg-[#aa0b1b] text-white border-[#aa0b1b] shadow-xs"
                      : "vc-chip-surface"
                  }`}
                >
                  {d.shortLabel} ({count})
                </button>
              );
            })}
          </div>

          {/* Optional Specific Model Hits when searching a model code */}
          {matchingDeepModels.length > 0 && (
            <div className="mb-8 vc-glass-surface rounded-2xl p-4 sm:p-5">
              <div className="text-[11px] font-mono uppercase tracking-wider font-bold text-[#475569] mb-3">
                Direct Model Matches ({matchingDeepModels.length})
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {matchingDeepModels.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/portfolio/${item.slug}/`}
                    className="group flex items-center gap-3 p-2.5 rounded-xl bg-[#ffffff] border border-[#e2e8f0] hover:border-[#aa0b1b]/40 transition-colors"
                  >
                    <div className="w-12 h-12 rounded-lg bg-[#f1f5f9] shrink-0 flex items-center justify-center p-1 overflow-hidden">
                      {item.image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-contain mix-blend-multiply"
                        />
                      ) : (
                        <Layers className="w-4 h-4 text-[#64748b]" />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="font-heading text-[13.5px] font-bold text-[#111827] group-hover:text-[#aa0b1b] truncate">
                        {item.name}
                      </div>
                      <div className="text-[11px] text-[#64748b] truncate">
                        {item.category}
                      </div>
                    </div>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#94a3b8] group-hover:text-[#aa0b1b] shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Visual Product Catalog Grid */}
          {visibleCatalogItems.length === 0 ? (
            <div className="vc-glass-surface rounded-2xl p-10 text-center">
              <p className="font-heading text-[17px] font-bold text-[#111827] mb-1.5">
                No matching products found
              </p>
              <p className="text-[13.5px] text-[#475569] mb-4">
                Try clearing your keyword or selecting All Industries.
              </p>
              <button
                type="button"
                onClick={resetFinder}
                className="px-5 py-2.5 rounded-full bg-[#aa0b1b] text-white text-[13px] font-semibold cursor-pointer active:scale-[0.97] transition-transform"
              >
                Show All Products
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {visibleCatalogItems.map((fam, idx) => {
                  const imgSrc = resolveFamilyImage(
                    fam.href,
                    imageBySlug,
                    imageByParent
                  );
                  return (
                    <motion.div
                      key={fam.no}
                      initial={
                        reduceMotion
                          ? false
                          : { opacity: 0, transform: "translate3d(0, 14px, 0) scale(0.985)" }
                      }
                      whileInView={{
                        opacity: 1,
                        transform: "translate3d(0, 0, 0) scale(1)",
                      }}
                      viewport={{ once: true, amount: 0.08 }}
                      transition={{
                        duration: 0.4,
                        delay: reduceMotion ? 0 : Math.min((idx % 4) * 0.04, 0.16),
                        ease: EASE_OUT_EXPO,
                      }}
                      className="h-full"
                    >
                      <TexasVisualCard
                        href={fam.href}
                        title={fam.name}
                        eyebrow={fam.excelCategory}
                        badgeText={`#${String(fam.no).padStart(2, "0")}`}
                        imageSrc={imgSrc}
                        description={toConciseHighlightSentence(fam.applications, 74)}
                        imageHeightClass="h-[188px]"
                      />
                    </motion.div>
                  );
                })}
              </div>

              {!isFiltering && filteredFamilies.length > 12 && (
                <div className="mt-10 text-center">
                  <button
                    type="button"
                    onClick={() => setShowAllCatalog((prev) => !prev)}
                    className="px-7 py-3 rounded-full bg-[#111827] text-white text-[13px] font-semibold hover:bg-[#aa0b1b] active:scale-[0.97] transition-all cursor-pointer shadow-[0_12px_28px_-14px_rgba(15,23,42,0.5)]"
                  >
                    {showAllCatalog
                      ? "Show Compact View (12)"
                      : `Show All ${filteredFamilies.length} Products`}
                  </button>
                </div>
              )}
            </>
          )}
        </Container>
      </section>
    </div>
  );
}
