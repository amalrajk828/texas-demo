"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import Link from "next/link";
import type { Product } from "@/lib/products";
import {
  getSubGroupFilters,
  getPeerSubcategories,
  normalizeProductPath,
} from "@/lib/product-hierarchy";
import LiquidProductCard from "./LiquidProductCard";
import "./ProductCatalogShowcase.css";

interface ProductCatalogShowcaseProps {
  heroTitle?: string;
  categoryPath?: string;
  products: Product[];
}

interface FilterOption {
  id: string;
  label: string;
  slugs?: string[];
}

export default function ProductCatalogShowcase({
  heroTitle = "Products",
  categoryPath = "",
  products,
}: ProductCatalogShowcaseProps) {
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [visibleSlugs, setVisibleSlugs] = useState<Set<string>>(new Set());
  const gridRef = useRef<HTMLDivElement>(null);

  const subGroupFilters = useMemo(
    () => (categoryPath ? getSubGroupFilters(categoryPath) : []),
    [categoryPath]
  );

  const { pillar, peers } = useMemo(
    () => (categoryPath ? getPeerSubcategories(categoryPath) : { pillar: undefined, peers: [] }),
    [categoryPath]
  );

  // Sync optional #sub=<id> hash navigation (e.g. from 3-tier Mega Menu links) on client only
  useEffect(() => {
    if (subGroupFilters.length === 0) return;

    const applyHashSubgroup = () => {
      const hash = window.location.hash;
      const match = hash.match(/#sub=([a-z0-9-]+)/i);
      if (match) {
        const subId = match[1];
        if (subGroupFilters.some((g) => g.id === subId)) {
          setActiveFilter(subId);
        }
      }
    };

    applyHashSubgroup();
    window.addEventListener("hashchange", applyHashSubgroup);
    return () => window.removeEventListener("hashchange", applyHashSubgroup);
  }, [subGroupFilters]);

  // Sub-category functionality filters take priority; otherwise group by clean product series
  const filterOptions: FilterOption[] = useMemo(() => {
    if (subGroupFilters.length > 0) {
      return [
        { id: "all", label: `All (${products.length})` },
        ...subGroupFilters.map((g) => ({
          id: g.id,
          label: `${g.label} (${g.slugs.filter((s) => products.some((p) => p.slug === s)).length})`,
          slugs: g.slugs,
        })),
      ];
    }

    const groupSet = new Set<string>();
    products.forEach((p) => {
      if (p.series && p.series.trim()) {
        groupSet.add(p.series.trim());
      }
    });

    const uniqueGroups = Array.from(groupSet);
    if (uniqueGroups.length > 1) {
      return [
        { id: "all", label: "All" },
        ...uniqueGroups.map((g) => ({ id: g, label: g })),
      ];
    }
    return [{ id: "all", label: "All" }];
  }, [products, subGroupFilters]);

  // Filtered products list
  const filteredProducts = useMemo(() => {
    if (activeFilter === "all") return products;

    const matchedSubGroup = subGroupFilters.find((g) => g.id === activeFilter);
    if (matchedSubGroup) {
      const slugSet = new Set(matchedSubGroup.slugs);
      return products.filter((p) => slugSet.has(p.slug));
    }

    const filterLower = activeFilter.toLowerCase();
    return products.filter((p) => {
      const matchBrand = (p.brand || "").toLowerCase().includes(filterLower);
      const matchSeries = (p.series || "").toLowerCase().includes(filterLower);
      const matchTag = (p.tag || "").toLowerCase().includes(filterLower);
      const matchName = (p.name || "").toLowerCase().includes(filterLower);
      const matchDesc = (p.description || "").toLowerCase().includes(filterLower);
      return matchBrand || matchSeries || matchTag || matchName || matchDesc;
    });
  }, [products, activeFilter, subGroupFilters]);

  // IntersectionObserver for staggered fade-up on scroll
  useEffect(() => {
    if (typeof window === "undefined") return;

    // Respect prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      const raf = requestAnimationFrame(() => {
        setVisibleSlugs(new Set(products.map((p) => p.slug)));
      });
      return () => cancelAnimationFrame(raf);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const slug = entry.target.getAttribute("data-slug");
            if (slug) {
              setVisibleSlugs((prev) => {
                const next = new Set(prev);
                next.add(slug);
                return next;
              });
            }
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    const cardElements = gridRef.current?.querySelectorAll(".mountain-card-wrap");
    cardElements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [products, filteredProducts]);

  return (
    <section id="product-models" className="liquid-catalog-section pcs-catalog">
      <div className="liquid-catalog-container">
        {/* ── Head Section ── */}
        <div className="liquid-catalog-head">
          <div>
            <div className="liquid-catalog-eyebrow">Precision Hardware</div>
            <h2 className="liquid-catalog-title">
              Available {heroTitle} Systems
            </h2>
          </div>
          <div className="liquid-catalog-count">
            {filteredProducts.length} of {products.length} Products Cataloged
          </div>
        </div>

        {/* ── Filter Pills (rendered only when more than 1 option exists) ── */}
        {filterOptions.length > 1 && (
          <div className="liquid-filters" role="tablist" aria-label="Product filter categories">
            {filterOptions.map((f) => (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={activeFilter === f.id}
                className={`liquid-filter-btn ${activeFilter === f.id ? "on" : ""}`}
                onClick={() => setActiveFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>
        )}

        {/* ── Product Grid (3 cols desktop, 2 cols tablet, 1 col mobile) ── */}
        <div className="liquid-grid" ref={gridRef}>
          {filteredProducts.map((product, idx) => (
            <div
              key={product.slug}
              className="mountain-card-wrap"
              data-slug={product.slug}
            >
              <LiquidProductCard
                product={product}
                index={idx}
                isVisible={visibleSlugs.has(product.slug)}
              />
            </div>
          ))}
        </div>

        {/* ── Tier 2 Peer Sub-category Cross-Navigation ── */}
        {pillar && peers.length > 1 && (
          <div className="mt-14 pt-8 border-t border-black/[0.08]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <span className="text-[11px] font-mono uppercase tracking-[0.14em] font-bold text-[#8a302f]">
                More Sub-Categories in {pillar.shortTitle}
              </span>
              <Link
                href={`/products/#${pillar.id}`}
                className="text-[12.5px] font-semibold text-[#595956] hover:text-[#8a302f] transition-colors"
              >
                Back to {pillar.shortTitle} Overview →
              </Link>
            </div>
            <div className="flex flex-wrap gap-2">
              {peers.map((peer) => {
                const peerBase = normalizeProductPath(peer.href.split("#")[0]);
                const currentNorm = normalizeProductPath(categoryPath);
                const isCurrent = peerBase === currentNorm;
                return (
                  <Link
                    key={peer.id}
                    href={peer.href}
                    className={`px-3.5 py-2 rounded-full text-[13px] font-semibold border transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[#8a302f] ${isCurrent
                      ? "bg-[#8a302f] text-white border-[#8a302f]"
                      : "bg-white text-[#1a1a1a] border-black/[0.08] hover:border-[#8a302f]/40 hover:text-[#8a302f]"
                      }`}
                  >
                    {peer.label}
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
