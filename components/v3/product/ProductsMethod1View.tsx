"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Layers, Search, Sparkles, X } from "lucide-react";
import { ProductHierarchyIcon } from "../productIcons";
import {
  matchesProductKeyword,
  type Method1PillarCard,
  type ProductPreviewItem,
} from "./products-preview-types";

interface CategoryShortcut {
  title: string;
  href: string;
  meta?: string;
}

interface ProductsMethod1ViewProps {
  pillars: Method1PillarCard[];
  products: ProductPreviewItem[];
  categoryShortcuts: CategoryShortcut[];
}

const QUICK_HINTS = ["FLOWSIC600", "API MPMS", "CEMS", "MELSEC", "Prover", "XLAT"];

export default function ProductsMethod1View({
  pillars,
  products,
  categoryShortcuts,
}: ProductsMethod1ViewProps) {
  const [query, setQuery] = useState("");
  const trimmed = query.trim();

  const matchingCategories = useMemo(() => {
    if (!trimmed) return [];
    const q = trimmed.toLowerCase();
    return categoryShortcuts
      .filter(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          (c.meta ?? "").toLowerCase().includes(q)
      )
      .slice(0, 4);
  }, [trimmed, categoryShortcuts]);

  const matchingProducts = useMemo(() => {
    if (!trimmed) return [];
    return products.filter((p) => matchesProductKeyword(p, trimmed));
  }, [trimmed, products]);

  return (
    <div className="space-y-10">
      {/* ── Compact Engineer Quick Search ── */}
      <div className="rounded-3xl border border-black/[0.08] bg-[#f8f7f5] p-4 sm:p-5">
        <div className="flex flex-col md:flex-row md:items-center gap-3">
          <div className="relative flex-1">
            <Search
              className="w-4 h-4 text-[#7a7773] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Know a model or standard? Search across ${products.length} engineered products (e.g. FLOWSIC600, API MPMS, MELSEC)...`}
              aria-label="Quick search across all products"
              className="w-full pl-11 pr-10 py-3 rounded-2xl bg-white border border-black/[0.08] text-[14px] text-[#171717] placeholder:text-[#8a8680] focus:outline-none focus:ring-2 focus:ring-[#8a302f]/40"
            />
            {trimmed && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full hover:bg-black/[0.06] flex items-center justify-center text-[#595956] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#6b7280] mr-1 hidden sm:inline">
              Try:
            </span>
            {QUICK_HINTS.map((hint) => (
              <button
                key={hint}
                type="button"
                onClick={() => setQuery(hint)}
                className="px-2.5 py-1.5 rounded-full bg-white border border-black/[0.08] text-[12px] font-medium text-[#374151] hover:border-[#8a302f]/45 hover:text-[#8a302f] transition-colors cursor-pointer"
              >
                {hint}
              </button>
            ))}
          </div>
        </div>

        {/* Live Search Results (only shown when user types) */}
        {trimmed && (
          <div className="mt-5 pt-5 border-t border-black/[0.08]">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[12px] font-mono uppercase tracking-wider font-bold text-[#8a302f]">
                {matchingProducts.length} Matching Models · {matchingCategories.length} Categories
              </span>
              <button
                type="button"
                onClick={() => setQuery("")}
                className="text-[12.5px] font-semibold text-[#595956] hover:text-[#8a302f] cursor-pointer"
              >
                Back to 4 Main Pillars
              </button>
            </div>

            {matchingCategories.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-4">
                {matchingCategories.map((cat) => (
                  <Link
                    key={cat.href + cat.title}
                    href={cat.href}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#171717] text-white text-[12.5px] font-semibold hover:bg-[#8a302f] transition-colors"
                  >
                    <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Category: {cat.title}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            )}

            {matchingProducts.length === 0 ? (
              <div className="rounded-2xl bg-white border border-black/[0.06] p-6 text-center">
                <p className="text-[14px] text-[#595956] mb-3">
                  No direct product matches found for &ldquo;{trimmed}&rdquo;.
                </p>
                <Link
                  href={`/contacts/?product=${encodeURIComponent(trimmed)}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#8a302f] text-white text-[13px] font-semibold hover:opacity-90"
                >
                  <span>Ask an Engineer for {trimmed}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {matchingProducts.slice(0, 9).map((item) => (
                  <Link
                    key={item.slug}
                    href={`/portfolio/${item.slug}/`}
                    className="group flex items-start gap-3.5 p-3.5 rounded-2xl bg-white border border-black/[0.08] hover:border-[#8a302f]/40 hover:shadow-md transition-all"
                  >
                    <div className="w-16 h-16 rounded-xl bg-[#f4f1ea] border border-black/[0.05] shrink-0 overflow-hidden flex items-center justify-center p-1.5">
                      {item.image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-contain mix-blend-multiply"
                        />
                      ) : (
                        <Layers className="w-5 h-5 text-[#9ca3af]" />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="text-[10.5px] font-mono uppercase tracking-wider text-[#8a302f] font-bold block truncate">
                        {item.category}
                      </span>
                      <h4 className="font-heading text-[14.5px] font-bold text-[#171717] group-hover:text-[#8a302f] transition-colors truncate">
                        {item.name}
                      </h4>
                      {item.standards.length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-1.5">
                          {item.standards.slice(0, 2).map((s) => (
                            <span
                              key={s}
                              className="px-2 py-0.5 rounded bg-[#f8f7f5] text-[10.5px] font-mono text-[#4b5563]"
                            >
                              {s}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                    <ArrowUpRight
                      className="w-4 h-4 text-[#9ca3af] group-hover:text-[#8a302f] shrink-0 mt-1 transition-colors"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>
            )}

            {matchingProducts.length > 9 && (
              <p className="text-[12px] font-mono text-[#6b7280] mt-3">
                Showing top 9 of {matchingProducts.length} matches. Refine your search or open a pillar below to compare specs.
              </p>
            )}
          </div>
        )}
      </div>

      {/* ── Main 4 Pillar Cards (Clean 2x2 Grid, Matches Top Navbar 1:1) ── */}
      {!trimmed && (
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
            <div>
              <span className="text-[11.5px] font-mono uppercase tracking-[0.14em] text-[#8a302f] font-bold block mb-1">
                4 Core Engineering Pillars
              </span>
              <h3 className="font-heading text-[24px] sm:text-[32px] font-bold text-[#171717] leading-tight">
                Select a Product Discipline to Explore
              </h3>
            </div>
            <span className="text-[12.5px] font-mono text-[#6b7280]">
              Matches Top Navbar · Zero Duplicate Clutter
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-8">
            {pillars.map((pillar) => (
              <Link
                key={pillar.id}
                href={pillar.href}
                className="group relative flex flex-col rounded-[40px] bg-white border border-black/[0.08] p-2.5 pb-7 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.08)] hover:-translate-y-1.5 hover:shadow-[0_32px_60px_-24px_rgba(0,0,0,0.28)] hover:border-[#8a302f]/30 transition-all duration-300 outline-none focus-visible:ring-2 focus-visible:ring-[#8a302f] focus-visible:ring-offset-4"
              >
                {/* Warm-sand Studio Image Well */}
                <div
                  className="relative w-full h-[230px] sm:h-[250px] rounded-[32px] overflow-hidden shrink-0"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 38%, rgba(255,255,255,0.68) 0%, rgba(255,255,255,0.12) 72%), linear-gradient(160deg, #c9c1ad, #efebdf)",
                  }}
                >
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      boxShadow:
                        "inset 0 0 34px rgba(0, 0, 0, 0.22), inset 0 -46px 60px -34px rgba(0, 0, 0, 0.28)",
                    }}
                  />

                  {/* Top-left count pill */}
                  <span className="absolute top-4 left-4 z-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/92 backdrop-blur-xs text-[11.5px] font-mono font-semibold text-[#171717] shadow-xs">
                    <ProductHierarchyIcon
                      iconKey={pillar.iconKey}
                      size={13}
                      className="text-[#8a302f]"
                    />
                    <span>
                      {pillar.lineCount} Lines · {pillar.productCount} Models
                    </span>
                  </span>

                  {/* Top-right arrow button */}
                  <span
                    aria-hidden="true"
                    className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/95 text-[#171717] flex items-center justify-center shadow-md group-hover:bg-[#171717] group-hover:text-white group-hover:rotate-45 transition-all duration-300"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </span>

                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={pillar.image}
                    alt={pillar.title}
                    loading="lazy"
                    className="absolute left-1/2 top-1/2 w-[82%] h-[82%] object-contain -translate-x-1/2 -translate-y-1/2 mix-blend-multiply drop-shadow-[0_18px_16px_rgba(0,0,0,0.2)] group-hover:scale-[1.06] transition-transform duration-500"
                  />
                </div>

                {/* Card Copy */}
                <div className="px-5 sm:px-6 pt-6 flex flex-col flex-1">
                  <span className="text-[11.5px] font-mono uppercase tracking-[0.14em] font-bold text-[#8a302f]">
                    {pillar.badge}
                  </span>
                  <h4 className="font-heading text-[22px] sm:text-[26px] font-bold text-[#171717] group-hover:text-[#8a302f] transition-colors mt-1.5 leading-snug">
                    {pillar.title}
                  </h4>
                  <p className="text-[14.5px] text-[#595956] leading-relaxed mt-2">
                    {pillar.description}
                  </p>

                  {/* Non-cluttered scope preview tags */}
                  <div className="mt-5 pt-4 border-t border-black/[0.06] flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1.5">
                      {pillar.subLineLabels.map((lbl) => (
                        <span
                          key={lbl}
                          className="px-2.5 py-1 rounded-full bg-[#f8f7f5] border border-black/[0.06] text-[11.5px] font-medium text-[#374151]"
                        >
                          {lbl}
                        </span>
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#8a302f] shrink-0">
                      <span>Explore</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
