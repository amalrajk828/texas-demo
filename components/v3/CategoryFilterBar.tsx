"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, SlidersHorizontal } from "lucide-react";
import { ProductHierarchyIcon, type NavHierarchyIconKey } from "@/components/v3/productIcons";

export interface CategoryFilterOption<T extends string> {
  id: T;
  label: string;
  count: number;
  iconKey?: NavHierarchyIconKey;
}

interface CategoryFilterBarProps<T extends string> {
  ariaLabel: string;
  allLabel: string;
  totalCount: number;
  countSummary: string;
  categories: CategoryFilterOption<T>[];
  activeCategory: T | "all";
  onSelectCategory: (category: T | "all") => void;
  dropdownOnly?: boolean;
  className?: string;
}

/**
 * Shared category filter control for Products, Services, Solutions, and Industries:
 * - Desktop (`lg:` and up) when `<= 6` categories: horizontal filter pills row
 * - Mobile/tablet (`< 1024px`) or large catalogs (`> 6` categories / `dropdownOnly`): compact "Filter" button displaying the active selection
 */
export default function CategoryFilterBar<T extends string>({
  ariaLabel,
  allLabel,
  totalCount,
  countSummary,
  categories,
  activeCategory,
  onSelectCategory,
  dropdownOnly,
  className = "",
}: CategoryFilterBarProps<T>) {
  const useDropdownAlways = dropdownOnly ?? categories.length > 6;
  const [mobileOpen, setMobileOpen] = useState(false);
  const mobileWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mobileOpen) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (mobileWrapRef.current && !mobileWrapRef.current.contains(e.target as Node)) {
        setMobileOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen]);

  const activeOption = categories.find((c) => c.id === activeCategory);
  const activeText = activeOption
    ? `${activeOption.label} (${activeOption.count})`
    : `${allLabel} (${totalCount})`;

  const handleSelect = (category: T | "all") => {
    onSelectCategory(category);
    setMobileOpen(false);
  };

  return (
    <div
      className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-black/[0.06] ${className}`}
    >
      {/* Compact "Filter" button + dropdown options (mobile/tablet, or all viewports for large catalogs) */}
      <div
        ref={mobileWrapRef}
        className={`relative ${useDropdownAlways
          ? "w-full sm:w-auto sm:min-w-[300px]"
          : "lg:hidden sm:w-full sm:max-w-[360px]"
          }`}
      >
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-haspopup="listbox"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`inline-flex items-center justify-between gap-2.5 flex-1 min-w-0 px-4 py-2.5 rounded-full text-[13px] font-semibold border transition-all duration-200 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#8a302f] focus-visible:ring-offset-2 active:scale-[0.99] ${activeCategory !== "all"
              ? "bg-[#8a302f] text-white border-[#8a302f] shadow-sm"
              : "bg-white text-[#1a1a1a] border-black/[0.12] shadow-sm hover:border-[#8a302f]/40"
              }`}
          >
            <span className="inline-flex items-center gap-2 min-w-0">
              <SlidersHorizontal className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="shrink-0">Filter:</span>
              <span className="truncate font-bold">{activeText}</span>
            </span>
            <ChevronDown
              className={`w-4 h-4 shrink-0 transition-transform duration-200 ${mobileOpen ? "rotate-180" : ""
                }`}
              aria-hidden="true"
            />
          </button>
        </div>

        {mobileOpen && (
          <div
            role="listbox"
            aria-label={ariaLabel}
            className={`absolute left-0 top-full mt-2 z-30 rounded-2xl bg-white border border-black/[0.09] shadow-[0_18px_40px_-12px_rgba(0,0,0,0.18)] p-2 space-y-1 max-h-[60vh] overflow-y-auto ${useDropdownAlways
              ? "right-0 sm:right-auto sm:min-w-full sm:w-[380px] max-w-[calc(100vw-32px)]"
              : "right-0"
              }`}
          >
            <button
              type="button"
              role="option"
              aria-selected={activeCategory === "all"}
              onClick={() => handleSelect("all")}
              className={`w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl text-[13px] font-semibold text-left transition-colors cursor-pointer ${activeCategory === "all"
                ? "bg-[#1a1a1a] text-white"
                : "text-[#3d3d3a] hover:bg-black/[0.04]"
                }`}
            >
              <span>
                {allLabel} ({totalCount})
              </span>
              {activeCategory === "all" && <Check className="w-4 h-4 shrink-0" aria-hidden="true" />}
            </button>

            {categories.map((cat) => {
              const isSelected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => handleSelect(cat.id)}
                  className={`w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl text-[13px] font-semibold text-left transition-colors cursor-pointer ${isSelected
                    ? "bg-[#8a302f] text-white"
                    : "text-[#3d3d3a] hover:bg-black/[0.04] hover:text-[#8a302f]"
                    }`}
                >
                  <span className="inline-flex items-center gap-2 min-w-0">
                    {cat.iconKey && <ProductHierarchyIcon iconKey={cat.iconKey} size={14} />}
                    <span className="truncate">
                      {cat.label} ({cat.count})
                    </span>
                  </span>
                  {isSelected && <Check className="w-4 h-4 shrink-0" aria-hidden="true" />}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Desktop (>= 1024px): Horizontal Category Filter Pills (for compact category sets) */}
      {!useDropdownAlways && (
        <div
          role="tablist"
          aria-label={ariaLabel}
          className="hidden lg:flex flex-wrap items-center gap-2.5"
        >
        <button
          type="button"
          role="tab"
          aria-selected={activeCategory === "all"}
          onClick={() => onSelectCategory("all")}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-[13px] font-semibold transition-all duration-200 border cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#8a302f] focus-visible:ring-offset-2 active:scale-[0.98] ${activeCategory === "all"
            ? "bg-[#1a1a1a] text-white border-[#1a1a1a] shadow-sm"
            : "bg-white text-[#3d3d3a] border-black/[0.1] hover:border-[#8a302f]/40 hover:text-[#8a302f]"
            }`}
        >
          {allLabel} ({totalCount})
        </button>

        {categories.map((cat) => {
          const isSelected = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => onSelectCategory(cat.id)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-[13px] font-semibold transition-all duration-200 border cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#8a302f] focus-visible:ring-offset-2 active:scale-[0.98] ${isSelected
                ? "bg-[#8a302f] text-white border-[#8a302f] shadow-sm"
                : "bg-white text-[#3d3d3a] border-black/[0.1] hover:border-[#8a302f]/40 hover:text-[#8a302f]"
                }`}
            >
              {cat.iconKey && <ProductHierarchyIcon iconKey={cat.iconKey} size={14} />}
              <span>
                {cat.label} ({cat.count})
              </span>
            </button>
          );
        })}
        </div>
      )}

      <span className="text-[12px] font-mono text-[#6b7280] shrink-0">
        {countSummary}
      </span>
    </div>
  );
}

export interface SubcategoryFilterOption {
  id: string;
  label: string;
  count: number;
  iconKey?: NavHierarchyIconKey;
}

interface SubcategoryFilterBarProps {
  ariaLabel: string;
  allLabel: string;
  subcategories: SubcategoryFilterOption[];
  activeSubcategory: string | "all";
  onSelectSubcategory: (subId: string | "all") => void;
  className?: string;
}

/**
 * Secondary horizontal pill row for sub-categories displayed directly below `CategoryFilterBar`.
 */
export function SubcategoryFilterBar({
  ariaLabel,
  allLabel,
  subcategories,
  activeSubcategory,
  onSelectSubcategory,
  className = "mb-8",
}: SubcategoryFilterBarProps) {
  if (subcategories.length === 0) return null;

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={`flex flex-wrap items-center gap-2 pb-6 border-b border-black/[0.06] ${className}`}
    >
      <button
        type="button"
        role="tab"
        aria-selected={activeSubcategory === "all"}
        onClick={() => onSelectSubcategory("all")}
        className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[12.5px] font-semibold transition-all duration-200 border cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#8a302f] focus-visible:ring-offset-2 active:scale-[0.98] ${activeSubcategory === "all"
          ? "bg-[#1a1a1a] text-white border-[#1a1a1a] shadow-sm"
          : "bg-[#faf9f8] text-[#3d3d3a] border-black/[0.09] hover:border-[#8a302f]/40 hover:text-[#8a302f]"
          }`}
      >
        <span>{allLabel}</span>
      </button>

      {subcategories.map((sub) => {
        const isSelected = activeSubcategory === sub.id;
        return (
          <button
            key={sub.id}
            type="button"
            role="tab"
            aria-selected={isSelected}
            onClick={() => onSelectSubcategory(sub.id)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[12.5px] font-semibold transition-all duration-200 border cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#8a302f] focus-visible:ring-offset-2 active:scale-[0.98] ${isSelected
              ? "bg-[#8a302f] text-white border-[#8a302f] shadow-sm"
              : "bg-[#faf9f8] text-[#3d3d3a] border-black/[0.09] hover:border-[#8a302f]/40 hover:text-[#8a302f]"
              }`}
          >
            {sub.iconKey && <ProductHierarchyIcon iconKey={sub.iconKey} size={13} />}
            <span>
              {sub.label} ({sub.count})
            </span>
          </button>
        );
      })}
    </div>
  );
}
