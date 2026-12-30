"use client";

import React, { useEffect, useState } from "react";
import { Compass, History, LayoutGrid, Layers } from "lucide-react";
import ProductsPillarDirectory from "./ProductsPillarDirectory";
import type { CategoryItem } from "./CategoryMountainGrid";
import ProductsMethod1View from "./ProductsMethod1View";
import ProductsMethod2View from "./ProductsMethod2View";
import ProductsKrohneView from "./ProductsKrohneView";
import type {
  Method1PillarCard,
  ProductPreviewItem,
} from "./products-preview-types";

export type PreviewMethod = "original" | "method1" | "method2" | "disciplines";

interface CategoryShortcut {
  title: string;
  href: string;
  meta?: string;
}

interface ProductsPreviewSwitcherProps {
  categories: CategoryItem[];
  pillars: Method1PillarCard[];
  products: ProductPreviewItem[];
  categoryShortcuts: CategoryShortcut[];
}

export default function ProductsPreviewSwitcher({
  categories,
  pillars,
  products,
  categoryShortcuts,
}: ProductsPreviewSwitcherProps) {
  const [activeMethod, setActiveMethod] = useState<PreviewMethod>("original");

  // Sync ?preview=... query param cleanly without synchronous setState in effect
  useEffect(() => {
    const syncFromUrl = () => {
      const params = new URLSearchParams(window.location.search);
      const param = params.get("preview");
      if (
        param === "original" ||
        param === "method1" ||
        param === "method2" ||
        param === "disciplines"
      ) {
        setActiveMethod(param);
      } else if (param === "krohne") {
        setActiveMethod("disciplines");
      }
    };
    const raf = requestAnimationFrame(syncFromUrl);
    const handleFilterSwitch = () => {
      setActiveMethod("original");
    };
    window.addEventListener("popstate", syncFromUrl);
    window.addEventListener("tts-filter-category", handleFilterSwitch);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("popstate", syncFromUrl);
      window.removeEventListener("tts-filter-category", handleFilterSwitch);
    };
  }, []);

  const selectMethod = (method: PreviewMethod) => {
    setActiveMethod(method);
    const url = new URL(window.location.href);
    url.searchParams.set("preview", method);
    window.history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
  };

  return (
    <div>
      {/* ── Layout Preview Tab Switcher ── */}
      <div className="mb-10 rounded-3xl border border-[#8a302f]/20 bg-[#fcfaf8] p-4 sm:p-5 flex flex-col xl:flex-row xl:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#8a302f] font-bold block">
            Layout Comparison Preview
          </span>
          <p className="text-[13.5px] text-[#4a4846] mt-1">
            {activeMethod === "disciplines"
              ? "Recommended: 6 visual discipline cards (homepage frosted slate + Texas logo prism) with a simple 75-product catalog directly below."
              : activeMethod === "original"
              ? "Catalog · 75 Products: All 75 Excel product families with 2-tier pillar/category filters, search, pagination, and Services-style cards."
              : activeMethod === "method1"
              ? "Method 1: Clean 4 Main Pillar cards matching your top Navbar + instant quick search across all live models."
              : "Method 2: Unified 9-category SaaS overview with Cmd+K palette, Featured Bento, and Industry filtering."}
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Preview product listing layout"
          className="inline-flex flex-wrap items-center gap-1.5 rounded-2xl bg-white border border-black/[0.08] p-1.5 shrink-0"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeMethod === "original"}
            onClick={() => selectMethod("original")}
            className={`inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-[13px] font-semibold transition-all cursor-pointer ${
              activeMethod === "original"
                ? "bg-[#8a302f] text-white shadow-xs"
                : "text-[#4a4846] hover:text-[#8a302f] hover:bg-[#f8f7f5]"
            }`}
          >
            <History className="w-4 h-4" aria-hidden="true" />
            <span>Catalog · 75 Products</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeMethod === "disciplines"}
            onClick={() => selectMethod("disciplines")}
            className={`inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-[13px] font-semibold transition-all cursor-pointer ${
              activeMethod === "disciplines"
                ? "bg-[#aa0b1b] text-white shadow-xs"
                : "text-[#4a4846] hover:text-[#aa0b1b] hover:bg-[#f8f7f5]"
            }`}
          >
            <Compass className="w-4 h-4" aria-hidden="true" />
            <span>6 Disciplines · Visual Catalog</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeMethod === "method1"}
            onClick={() => selectMethod("method1")}
            className={`inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-[13px] font-semibold transition-all cursor-pointer ${
              activeMethod === "method1"
                ? "bg-[#171717] text-white shadow-xs"
                : "text-[#4a4846] hover:text-[#171717] hover:bg-[#f8f7f5]"
            }`}
          >
            <Layers className="w-4 h-4" aria-hidden="true" />
            <span>Method 1 · Main 4 Pillars</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeMethod === "method2"}
            onClick={() => selectMethod("method2")}
            className={`inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-[13px] font-semibold transition-all cursor-pointer ${
              activeMethod === "method2"
                ? "bg-[#8a302f] text-white shadow-xs"
                : "text-[#4a4846] hover:text-[#8a302f] hover:bg-[#f8f7f5]"
            }`}
          >
            <LayoutGrid className="w-4 h-4" aria-hidden="true" />
            <span>Method 2 · 9-Category SaaS</span>
          </button>
        </div>
      </div>

      {/* ── Active Preview Panel ── */}
      {activeMethod === "disciplines" ? (
        <ProductsKrohneView products={products} />
      ) : activeMethod === "original" ? (
        <>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-[12px] font-mono uppercase tracking-wider text-[#8b1e1e] font-bold block mb-1">
                Complete Equipment Spectrum
              </span>
              <h2 className="font-heading text-[28px] sm:text-[40px] font-bold text-[#171717] leading-tight">
                Explore All 75 Industrial Products
              </h2>
            </div>
            <span className="text-[#7a7773] text-[13px] font-mono font-medium">
              75 Product Families Across 4 Pillars &amp; 13 Categories
            </span>
          </div>

          <ProductsPillarDirectory categories={categories} products={products} />
        </>
      ) : activeMethod === "method1" ? (
        <ProductsMethod1View
          pillars={pillars}
          products={products}
          categoryShortcuts={categoryShortcuts}
        />
      ) : (
        <ProductsMethod2View products={products} />
      )}
    </div>
  );
}
