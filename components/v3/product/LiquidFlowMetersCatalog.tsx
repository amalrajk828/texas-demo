"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import type { Product } from "@/lib/products";
import LiquidProductCard from "./LiquidProductCard";
import PeerSubcategoriesBar from "./PeerSubcategoriesBar";
import "./LiquidFlowMetersCatalog.css";

interface LiquidFlowMetersCatalogProps {
  heroTitle?: string;
  categoryPath?: string;
  products: Product[];
}

interface FilterOption {
  id: string;
  label: string;
}

const FILTER_OPTIONS: FilterOption[] = [
  { id: "all", label: "All" },
  { id: "helical", label: "Helical Turbine" },
  { id: "ultrasonic", label: "Ultrasonic" },
  { id: "clamp-on", label: "Clamp-On / Non-Intrusive" },
  { id: "custody", label: "Custody Transfer" },
  { id: "portable", label: "Portable" },
];

export default function LiquidFlowMetersCatalog({
  heroTitle = "Liquid Flow Meters",
  categoryPath = "/products/flow-meters/liquid-flow-meters/",
  products,
}: LiquidFlowMetersCatalogProps) {
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [visibleSlugs, setVisibleSlugs] = useState<Set<string>>(new Set());
  const gridRef = useRef<HTMLDivElement>(null);

  // Filtered products list by measurement principle / functionality
  const filteredProducts = useMemo(() => {
    if (activeFilter === "all") return products;
    const filterLower = activeFilter.toLowerCase();
    return products.filter((p) => {
      const searchable = [
        p.series,
        p.tag,
        p.name,
        p.description,
        p.statement,
        ...(p.keyApplications || []),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      if (filterLower === "clamp-on") {
        return searchable.includes("clamp-on") || searchable.includes("non-intrusive");
      }
      if (filterLower === "helical") {
        return searchable.includes("helical") || p.slug.startsWith("heliflu");
      }
      return searchable.includes(filterLower);
    });
  }, [products, activeFilter]);

  // IntersectionObserver for staggered fade-up on scroll
  useEffect(() => {
    if (typeof window === "undefined") return;

    // Check prefers-reduced-motion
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
    <section id="product-models" className="liquid-catalog-section lfm-catalog">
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

        {/* ── Filter Pills ── */}
        <div className="liquid-filters" role="tablist" aria-label="Product filter categories">
          {FILTER_OPTIONS.map((f) => (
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

        <PeerSubcategoriesBar categoryPath={categoryPath} />
      </div>
    </section>
  );
}
