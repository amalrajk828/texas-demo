"use client";

import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useSpring } from "framer-motion";
import { ChevronRight, ArrowRight } from "lucide-react";
import type { NavItem, NavChild } from "@/lib/navigation";
import {
  getProgressiveMenuConfig,
  findProgressivePillarForPath,
  type ProgressiveMenuConfig,
} from "@/lib/nav-hierarchies";
import { normalizeProductPath } from "@/lib/product-hierarchy";
import { getProductBySlug, getProductsByPath } from "@/lib/products";
import { ProductHierarchyIcon } from "./productIcons";
import "./nav-dd.css";

const THUMB_BOX_SIZE = 84;

function resolveTier3Thumbnail(href: string, explicitImage?: string): string | null {
  if (explicitImage) return explicitImage;
  const cleanHref = href.split("#")[0];
  if (cleanHref.startsWith("/portfolio/")) {
    const slug = cleanHref.replace(/^\/portfolio\/|\/$/g, "");
    return getProductBySlug(slug)?.image || null;
  }
  if (cleanHref.startsWith("/products/")) {
    return getProductsByPath(cleanHref)[0]?.image || null;
  }
  return null;
}

function getClampedThumbPosition(clientX: number, clientY: number) {
  const winW = typeof window !== "undefined" ? window.innerWidth : 1440;
  const winH = typeof window !== "undefined" ? window.innerHeight : 900;
  const margin = 12;

  let x = clientX + 18;
  if (x + THUMB_BOX_SIZE > winW - margin) {
    x = Math.max(margin, clientX - THUMB_BOX_SIZE - 16);
  }

  let y = clientY - THUMB_BOX_SIZE - 14;
  if (y < margin) {
    y = Math.min(winH - THUMB_BOX_SIZE - margin, clientY + 18);
  }
  return { x, y };
}

interface ProgressiveMegaPanelProps {
  config: ProgressiveMenuConfig;
  pathname: string | null;
  onClose: () => void;
  prefersReducedMotion?: boolean | null;
}

/**
 * Adaptive Progressive 1 -> 2 (-> 3 when Sub-categories have child items) Desktop Mega Menu:
 *   - Initial open: Column 1 (Main Categories / Disciplines) only
 *   - Hover/Focus/Click Pillar in Col 1 -> reveals Column 2 (Sub-categories or Direct Links)
 *   - Hover/Focus/Click Sub-category in Col 2 with children -> reveals Column 3 (Detail links + magnetic preview)
 *   - Sub-categories without children keep a clean 2-column layout without forcing an artificial 3rd column
 */
function ProgressiveMegaPanel({
  config,
  pathname,
  onClose,
  prefersReducedMotion = false,
}: ProgressiveMegaPanelProps) {
  const normPath = normalizeProductPath(pathname);

  // Start collapsed to Column 1 ONLY until the user hovers/selects an option
  const [activePillarId, setActivePillarId] = useState<string | null>(null);
  const [activeSubId, setActiveSubId] = useState<string | null>(null);
  const [hoveredThumb, setHoveredThumb] = useState<{ label: string; image: string } | null>(null);

  const thumbX = useSpring(0, { stiffness: 460, damping: 32, mass: 0.35 });
  const thumbY = useSpring(0, { stiffness: 460, damping: 32, mass: 0.35 });

  const updateMagnetTarget = (clientX: number, clientY: number, snap = false) => {
    const { x, y } = getClampedThumbPosition(clientX, clientY);
    if (snap || prefersReducedMotion) {
      thumbX.jump(x);
      thumbY.jump(y);
    } else {
      thumbX.set(x);
      thumbY.set(y);
    }
  };

  const activePillar = activePillarId
    ? config.pillars.find((p) => p.id === activePillarId) || null
    : null;
  const rawActiveSub =
    activePillar && activeSubId
      ? activePillar.subcategories.find((s) => s.id === activeSubId) || null
      : null;
  const activeSub = rawActiveSub && rawActiveSub.items.length > 0 ? rawActiveSub : null;

  useEffect(() => {
    if (!activeSub || typeof window === "undefined") return;
    const seen = new Set<string>();
    for (const detail of activeSub.items) {
      const imgUrl = resolveTier3Thumbnail(detail.href, detail.image);
      if (imgUrl && !seen.has(imgUrl)) {
        seen.add(imgUrl);
        const preloader = new window.Image();
        preloader.src = imgUrl;
      }
    }
  }, [activeSub]);

  const visibleCols: 1 | 2 | 3 = activePillar ? (activeSub ? 3 : 2) : 1;

  const selectPillar = (pillarId: string) => {
    if (pillarId !== activePillarId) {
      setHoveredThumb(null);
      setActivePillarId(pillarId);
      setActiveSubId(null); // Reset Column 3 until user hovers a Column 2 item with children
    }
  };

  const selectSub = (subId: string | null) => {
    if (subId !== activeSubId) {
      setHoveredThumb(null);
      setActiveSubId(subId);
    }
  };

  const handleEscape = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    }
  };

  return (
    <div className="nav-dd-products-shell" data-cols={visibleCols}>
      {/* Unified Edge-to-Edge Solid #8a302f Header Strip (no white gaps between headings) */}
      <div className="nav-dd-products-head select-none">
        <div className="nav-dd-products-head-cell nav-dd-products-head-cell--1">
          {config.col1Title}
        </div>
        {activePillar && (
          <div className="nav-dd-products-head-cell nav-dd-products-head-cell--2">
            {activePillar.shortTitle}
          </div>
        )}
        {activePillar && activeSub && (
          <div className="nav-dd-products-head-cell nav-dd-products-head-cell--3">
            {activeSub.label}
          </div>
        )}
      </div>

      {/* Progressive 1 -> 2 (-> 3) Column Solid White Body Grid */}
      <div className="nav-dd-products-grid">
        {/* Column 1: Main Categories / Disciplines (Tier 1) */}
        <div className="nav-dd-prod-col">
          <div
            role="tablist"
            aria-label={config.col1AriaLabel}
            className="nav-dd-prod-scroll"
            data-lenis-prevent="true"
          >
            {config.pillars.map((pillar, idx) => {
              const isSelected = activePillar?.id === pillar.id;
              const isCurrentPathPillar =
                findProgressivePillarForPath(config.pillars, pathname)?.id === pillar.id;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onPointerEnter={(e) => {
                    if (e.pointerType !== "touch") selectPillar(pillar.id);
                  }}
                  onFocus={() => selectPillar(pillar.id)}
                  onClick={() => selectPillar(pillar.id)}
                  onKeyDown={(e) => {
                    handleEscape(e);
                    if (e.key === "ArrowDown") {
                      e.preventDefault();
                      const next = config.pillars[(idx + 1) % config.pillars.length];
                      selectPillar(next.id);
                    } else if (e.key === "ArrowUp") {
                      e.preventDefault();
                      const prev =
                        config.pillars[
                          (idx - 1 + config.pillars.length) % config.pillars.length
                        ];
                      selectPillar(prev.id);
                    }
                  }}
                  className={`nav-dd-prod-tier1-btn ${isSelected ? "is-active" : ""}`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={`w-8 h-8 rounded-[9px] flex items-center justify-center shrink-0 border bg-white text-[#8B2E2E] transition-colors ${
                        isSelected || isCurrentPathPillar ? "border-[#8B2E2E]" : "border-black/[0.08]"
                      }`}
                    >
                      <ProductHierarchyIcon iconKey={pillar.iconKey} size={16} />
                    </span>
                    <span
                      className={`text-[13.5px] font-bold leading-snug text-left min-w-0 ${
                        isSelected || isCurrentPathPillar ? "text-[#8a302f]" : "text-[#1a1a1a]"
                      }`}
                    >
                      {pillar.shortTitle}
                    </span>
                  </div>
                  <ChevronRight
                    size={15}
                    className={`shrink-0 transition-transform ${
                      isSelected ? "text-[#8a302f] translate-x-0.5" : "text-black/35"
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Column 2: Sub-categories or Direct Items (Tier 2 — appears on Col 1 hover/focus/click) */}
        {activePillar && (
          <div className="nav-dd-prod-col nav-dd-prod-col--bordered nav-dd-prod-col--reveal">
            <div className="nav-dd-prod-scroll" data-lenis-prevent="true">
              {activePillar.subcategories.map((sub) => {
                const subBase = sub.href.split("#")[0];
                const hasTier3 = sub.items.length > 0;
                const isSelected = activeSub?.id === sub.id;
                const isCurrentRoute =
                  pathname !== null &&
                  (normPath === subBase || sub.matchPaths.includes(normPath));

                return (
                  <div
                    key={sub.id}
                    onPointerEnter={(e) => {
                      if (e.pointerType !== "touch") {
                        selectSub(hasTier3 ? sub.id : null);
                      }
                    }}
                    onFocusCapture={() => selectSub(hasTier3 ? sub.id : null)}
                    className={`nav-dd-prod-sub-row ${isSelected ? "is-active" : ""}`}
                  >
                    <Link
                      href={sub.href}
                      onClick={() => {
                        setHoveredThumb(null);
                        onClose();
                      }}
                      onKeyDown={handleEscape}
                      className="nav-dd-prod-sub-link group/sublink"
                    >
                      <span
                        className={`w-8 h-8 rounded-[9px] flex items-center justify-center shrink-0 border bg-white text-[#8B2E2E] ${
                          isCurrentRoute || isSelected
                          ? "border-[#8B2E2E]"
                          : "border-black/[0.08]"
                        }`}
                      >
                        <ProductHierarchyIcon iconKey={sub.iconKey} size={15} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <span
                          className={`block text-[13px] font-semibold leading-snug whitespace-normal break-words ${
                            isCurrentRoute || isSelected
                              ? "text-[#8a302f]"
                              : "text-[#1a1a1a] group-hover/sublink:text-[#8a302f]"
                          }`}
                        >
                          {sub.label}
                        </span>
                        {sub.countLabel ? (
                          <span className="block text-[11px] font-mono text-[#6b7280] mt-0.5">
                            {sub.countLabel}
                          </span>
                        ) : (
                          sub.desc && (
                            <span className="block text-[11.5px] text-[#595956] leading-snug mt-0.5 line-clamp-2">
                              {sub.desc}
                            </span>
                          )
                        )}
                      </div>
                      {!hasTier3 && (
                        <ArrowRight
                          size={14}
                          className="text-[#8a302f] opacity-55 group-hover/sublink:opacity-100 shrink-0 ml-1 transition-opacity"
                          aria-hidden="true"
                        />
                      )}
                    </Link>

                    {hasTier3 && (
                      <button
                        type="button"
                        onClick={() => selectSub(sub.id)}
                        onKeyDown={handleEscape}
                        aria-label={`Preview ${sub.label}`}
                        aria-pressed={isSelected}
                        className={`w-8 h-8 rounded-[8px] flex items-center justify-center shrink-0 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[#8a302f] ${
                          isSelected
                            ? "bg-[#8a302f]/[0.12] text-[#8a302f]"
                            : "text-black/40 hover:bg-[#8a302f]/[0.08] hover:text-[#8a302f]"
                        }`}
                      >
                        <ChevronRight size={14} aria-hidden="true" />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Column 3: Detail Items (Tier 3 — appears only when selected Col 2 node has child items) */}
        {activePillar && activeSub && (
          <div className="nav-dd-prod-col nav-dd-prod-col--bordered nav-dd-prod-col--reveal">
            <p className="text-[12px] text-[#595956] leading-snug px-1 mb-1 whitespace-normal break-words shrink-0">
              {activeSub.desc}
            </p>

            <div
              className="nav-dd-prod-scroll"
              data-lenis-prevent="true"
              onPointerMove={(e) => {
                if (e.pointerType !== "touch" && hoveredThumb) {
                  updateMagnetTarget(e.clientX, e.clientY);
                }
              }}
              onPointerLeave={() => setHoveredThumb(null)}
            >
              {activeSub.items.map((detail) => (
                <Link
                  key={detail.href + detail.label}
                  href={detail.href}
                  onClick={() => {
                    setHoveredThumb(null);
                    onClose();
                  }}
                  onPointerEnter={(e) => {
                    if (e.pointerType === "touch") return;
                    if (
                      typeof window !== "undefined" &&
                      window.matchMedia &&
                      !window.matchMedia("(any-hover: hover)").matches
                    ) {
                      return;
                    }
                    const img = resolveTier3Thumbnail(detail.href, detail.image);
                    if (!img) {
                      setHoveredThumb(null);
                      return;
                    }
                    updateMagnetTarget(e.clientX, e.clientY, !hoveredThumb);
                    setHoveredThumb({ label: detail.label, image: img });
                  }}
                  onKeyDown={handleEscape}
                  className="nav-dd-prod-detail-link group/prod"
                >
                  <div className="min-w-0">
                    <span className="block text-[13.5px] font-semibold leading-snug truncate">
                      {detail.label}
                    </span>
                    {detail.specHint && (
                      <span className="block text-[10px] font-mono uppercase tracking-wider text-[#6b7280] mt-0.5 truncate">
                        {detail.specHint}
                      </span>
                    )}
                  </div>
                  <ArrowRight
                    size={14}
                    className="text-[#8a302f] opacity-75 group-hover/prod:opacity-100 shrink-0"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>

            <Link
              href={activeSub.href}
              onClick={onClose}
              onKeyDown={handleEscape}
              className="mt-1.5 inline-flex items-center gap-1.5 px-2 py-1 text-[12.5px] font-bold text-[#8a302f] hover:underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-[#8a302f] rounded-md w-fit"
            >
              <span>Explore {activeSub.label}</span>
              <ArrowRight size={13} aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>

      {/* Mouse-magnet thumbnail preview for 3rd table hover */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {hoveredThumb && (
              <motion.div
                key="nav-dd-magnet-thumb"
                aria-hidden="true"
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.88 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.9 }}
                transition={{ duration: prefersReducedMotion ? 0.1 : 0.15, ease: "easeOut" }}
                style={{
                  x: thumbX,
                  y: thumbY,
                  width: THUMB_BOX_SIZE,
                  height: THUMB_BOX_SIZE,
                }}
                className="fixed top-0 left-0 z-[1400] pointer-events-none rounded-[14px] bg-white p-1.5 border border-[#8a302f]/25 shadow-[0_14px_30px_-8px_rgba(26,5,5,0.28),0_4px_12px_-4px_rgba(0,0,0,0.12)] overflow-hidden"
              >
                <div className="relative w-full h-full rounded-[10px] bg-[#f7f8fa] overflow-hidden border border-black/[0.04]">
                  <Image
                    src={hoveredThumb.image}
                    alt=""
                    fill
                    sizes="84px"
                    loading="eager"
                    unoptimized
                    className="object-contain p-1"
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
}

export interface NavDropdownPanelProps {
  item: NavItem;
  pathname: string | null;
  onClose: () => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
  prefersReducedMotion?: boolean | null;
}

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect;

/**
 * Reusable NavDropdownPanel
 * - Centered under parent trigger button (clamped to viewport 16px margins)
 * - Pure pixel left positioning on wrapper, preserving Framer Motion transforms
 * - Progressive 1 -> 2 (-> 3) layout for Products, Services, Industries & Solutions
 * - Adaptive 2-column / 3-column smooth extension with curved 20px solid edges
 */
export default function NavDropdownPanel({
  item,
  pathname,
  onClose,
  onMouseEnter,
  onMouseLeave,
  prefersReducedMotion = false,
}: NavDropdownPanelProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const highlightChild = item.children?.find((c) => c.highlight);
  const regularChildren = item.children?.filter((c) => !c.highlight) || [];
  const progressiveConfig = getProgressiveMenuConfig(item.label);
  const isProgressiveMenu = Boolean(progressiveConfig);
  const footerLink = highlightChild
    ? { label: highlightChild.label, href: highlightChild.href }
    : progressiveConfig
    ? {
        label: progressiveConfig.defaultViewAllLabel,
        href: progressiveConfig.defaultViewAllHref,
      }
    : null;

  // Group children by their group name (fallback if a non-progressive menu is added later)
  const groupsMap = new Map<string, NavChild[]>();
  regularChildren.forEach((child) => {
    const gName = child.group || "";
    if (!groupsMap.has(gName)) groupsMap.set(gName, []);
    groupsMap.get(gName)!.push(child);
  });

  const groups = Array.from(groupsMap.entries());

  useIsomorphicLayoutEffect(() => {
    const wrapper = wrapperRef.current;
    const panel = panelRef.current;
    if (!wrapper || !panel) return;

    let anchoredProgressiveLeft: number | null = null;

    const updatePosition = (resetAnchor = false) => {
      const parent = wrapper.closest("li") || wrapper.parentElement;
      if (!parent) return;

      const liRect = parent.getBoundingClientRect();
      const panelWidth = panel.offsetWidth;
      const innerWidth = window.innerWidth;
      const liCenter = liRect.left + liRect.width / 2;

      const minLeft = 16;
      const maxLeft = innerWidth - panelWidth - 16;

      let left: number;
      if (isProgressiveMenu) {
        if (resetAnchor || anchoredProgressiveLeft === null) {
          anchoredProgressiveLeft = Math.max(minLeft, liCenter - panelWidth / 2);
        }
        left =
          maxLeft < minLeft
            ? minLeft
            : Math.max(minLeft, Math.min(anchoredProgressiveLeft, maxLeft));
        // Pin leftward clamp for this open session so returning from 3 cols to 2 cols
        // never jumps Column 1 rightward out from under the user's cursor.
        if (left < anchoredProgressiveLeft) {
          anchoredProgressiveLeft = left;
        }
      } else {
        left = liCenter - panelWidth / 2;
        left =
          maxLeft < minLeft
            ? minLeft
            : Math.max(minLeft, Math.min(left, maxLeft));
      }

      wrapper.style.left = `${Math.round(left - liRect.left)}px`;
    };

    updatePosition(true);
    const rafId = requestAnimationFrame(() => updatePosition(false));

    const handleResize = () => updatePosition(true);
    window.addEventListener("resize", handleResize);

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(() => updatePosition(false));
      ro.observe(panel);
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      ro?.disconnect();
    };
  }, [item, isProgressiveMenu]);

  return (
    <div
      ref={wrapperRef}
      data-nav-dd="true"
      className={`nav-dd nav-dd-wrapper ${isProgressiveMenu ? "nav-dd-wrapper--products" : ""}`}
      onPointerEnter={(e) => {
        if (e.pointerType !== "touch") onMouseEnter?.();
      }}
      onMouseLeave={onMouseLeave}
    >
      <motion.div
        ref={panelRef}
        layoutId={prefersReducedMotion || isProgressiveMenu ? undefined : "nav-menu"}
        initial={
          prefersReducedMotion
            ? { opacity: 0 }
            : { opacity: 0, y: -6, scale: 0.98 }
        }
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={
          prefersReducedMotion
            ? { opacity: 0 }
            : { opacity: 0, y: -6, scale: 0.98 }
        }
        transition={{ duration: 0.18, ease: "easeOut" }}
        className={`nav-dd-panel nav-dd__panel rounded-[20px] isolate flex flex-col ${
          isProgressiveMenu ? "nav-dd-panel--products p-0" : "p-5"
        }`}
        style={{
          background: "#ffffff",
          backgroundColor: "#ffffff",
          border: "1px solid #e5e7eb",
          boxShadow: "0 14px 36px -12px rgba(26, 5, 5, 0.22), 0 4px 12px -4px rgba(0, 0, 0, 0.08)",
        }}
        role="region"
        aria-label={`${item.label} submenu`}
      >
        {progressiveConfig ? (
          <ProgressiveMegaPanel
            config={progressiveConfig}
            pathname={pathname}
            onClose={onClose}
            prefersReducedMotion={prefersReducedMotion}
          />
        ) : (
          /* Standard column grid fallback */
          <div className="nav-dd-columns nav-dd__columns">
            {groups.map(([groupName, children], gIdx) => (
              <div key={gIdx} className="nav-dd-col nav-dd__col">
                {groupName && (
                  <div className="text-[11px] uppercase tracking-[0.14em] font-bold bg-[#8a302f] text-[#ffffff] px-3 py-1.5 rounded-[8px] mb-1 select-none min-w-0">
                    {groupName}
                  </div>
                )}

                {children.map((child, cIdx) => {
                  const isChildActive =
                    pathname === child.href ||
                    (child.href !== "/" && pathname?.startsWith(child.href));
                  const Icon = child.icon;

                  return (
                    <Link
                      key={cIdx}
                      href={child.href}
                      onClick={onClose}
                      onKeyDown={(e) => {
                        if (e.key === "Escape") {
                          e.preventDefault();
                          onClose();
                        }
                      }}
                      className={`group/item flex items-center gap-3 w-full min-w-0 px-3 py-2.5 rounded-[12px] transition-all duration-200 outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8a302f] focus-visible:ring-offset-1 ${
                        isChildActive
                        ? "bg-[#8a302f]/[0.08]"
                        : "hover:bg-[#8a302f]/[0.06] active:bg-[#8a302f]/[0.10]"
                      }`}
                    >
                      {Icon && (
                        <div
                          className={`w-9 h-9 min-w-9 min-h-9 rounded-[10px] flex items-center justify-center shrink-0 transition-colors duration-200 border bg-white text-[#8B2E2E] group-hover/item:text-[#8B2E2E] group-focus-visible/item:text-[#8B2E2E] group-active/item:text-[#8B2E2E] ${
                            isChildActive
                            ? "border-[#8B2E2E]"
                            : "border-black/[0.08] group-hover/item:border-[#8B2E2E] group-focus-visible/item:border-[#8B2E2E]"
                          }`}
                        >
                          <Icon size={18} strokeWidth={2} className="opacity-100" />
                        </div>
                      )}

                      <span
                        className={`nav-dd-title nav-dd__title text-[15px] font-semibold transition-colors duration-200 leading-tight min-w-0 ${
                          isChildActive
                          ? "text-[#8a302f]"
                          : "text-[#1a1a1a] group-hover/item:text-[#8a302f]"
                        }`}
                      >
                        {child.label}
                      </span>
                    </Link>
                  );
                })}
              </div>
            ))}
          </div>
        )}

        {/* Full-width "View All" Button at Bottom */}
        {footerLink && (
          <div
            className={`nav-dd-footer nav-dd__footer bg-[#ffffff] ${
              isProgressiveMenu ? "px-4 pb-3.5 pt-2 border-t border-black/[0.06]" : ""
            }`}
          >
            <Link
              href={footerLink.href}
              onClick={onClose}
              onKeyDown={(e) => {
                if (e.key === "Escape") {
                  e.preventDefault();
                  onClose();
                }
              }}
              className="group/viewall flex items-center justify-center p-2.5 rounded-full border border-dashed border-[#8a302f]/30 bg-[#ffffff] hover:bg-[#8a302f] hover:text-white transition-all duration-200 text-center outline-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8a302f] w-full"
            >
              <span className="text-[13px] font-bold text-[#8a302f] group-hover/viewall:text-white transition-colors">
                {footerLink.label}
              </span>
            </Link>
          </div>
        )}
      </motion.div>
    </div>
  );
}
