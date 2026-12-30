"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Compass, History, LayoutGrid, Layers } from "lucide-react";
import { PageHero, Section, Container, SectionHeading, CTASection, Button } from "@/components/v3";
import ServiceFaqAccordion from "@/components/v3/service/ServiceFaqAccordion";
import type { ServiceFaqItem } from "@/components/v3/service/types";
import ProductsPillarDirectory from "./ProductsPillarDirectory";
import type { CategoryItem } from "./CategoryMountainGrid";
import ProductsMethod1View from "./ProductsMethod1View";
import ProductsMethod2View from "./ProductsMethod2View";
import ProductsKrohneView from "./ProductsKrohneView";
import VisualCatalogHero, { type VisualCatalogStat } from "./VisualCatalogHero";
import type {
  Method1PillarCard,
  ProductPreviewItem,
} from "./products-preview-types";
import "./visual-catalog-theme.css";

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
  stats?: VisualCatalogStat[];
  faqItems?: ServiceFaqItem[];
}

export default function ProductsPreviewSwitcher({
  categories,
  pillars,
  products,
  categoryShortcuts,
  stats = [],
  faqItems = [],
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

  const isVisualCatalog = activeMethod === "disciplines";

  const switcherBar = (
    <div
      className={
        isVisualCatalog
          ? "vc-glass-surface rounded-[22px] p-4 sm:p-5 flex flex-col xl:flex-row xl:items-center justify-between gap-4"
          : "mb-10 rounded-3xl border border-[#8a302f]/20 bg-[#fcfaf8] p-4 sm:p-5 flex flex-col xl:flex-row xl:items-center justify-between gap-4"
      }
    >
      <div>
        <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#8a302f] font-bold block">
          Layout Comparison Preview
        </span>
        <p className="text-[13.5px] text-[#4a4846] mt-1">
          {activeMethod === "disciplines"
            ? "Recommended: 6 visual discipline cards (homepage frosted slate + Texas logo prism) with a simple 75-product catalog directly below."
            : activeMethod === "original"
            ? "Catalog · 75 Products: All 75 Excel product families with 13 category filters, search, pagination, and Services-style cards."
            : activeMethod === "method1"
            ? "Method 1: Clean 4 Main Pillar cards matching your top Navbar + instant quick search across all live models."
            : "Method 2: Unified 9-category SaaS overview with Cmd+K palette, Featured Bento, and Industry filtering."}
        </p>
      </div>

      <div
        role="tablist"
        aria-label="Preview product listing layout"
        className={
          isVisualCatalog
            ? "inline-flex flex-wrap items-center gap-1.5 rounded-2xl bg-[#f1f3f6] border border-[#dfe3e8] p-1.5 shrink-0"
            : "inline-flex flex-wrap items-center gap-1.5 rounded-2xl bg-white border border-black/[0.08] p-1.5 shrink-0"
        }
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeMethod === "original"}
          onClick={() => selectMethod("original")}
          className={`inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-[13px] font-semibold transition-all cursor-pointer ${
            activeMethod === "original"
              ? "bg-[#8a302f] text-white shadow-xs"
              : isVisualCatalog
              ? "vc-switcher-tab-inactive"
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
              : isVisualCatalog
              ? "vc-switcher-tab-inactive"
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
              : isVisualCatalog
              ? "vc-switcher-tab-inactive"
              : "text-[#4a4846] hover:text-[#8a302f] hover:bg-[#f8f7f5]"
          }`}
        >
          <LayoutGrid className="w-4 h-4" aria-hidden="true" />
          <span>Method 2 · 9-Category SaaS</span>
        </button>
      </div>
    </div>
  );

  // ── Visual Catalog Mode (immersive hero + free-motion scroll + distinct architectural sections) ──
  if (isVisualCatalog) {
    return (
      <>
        {/* 1. Immersive Free-Motion Hero */}
        <VisualCatalogHero stats={stats} familyCount={75} />

        {/* 2. Switcher + Finder + 6 Disciplines + Dark Standards Band + 75-Product Catalog */}
        <ProductsKrohneView products={products} topSlot={switcherBar} />

        {/* 3. Technical FAQ on warm mineral-linen backdrop */}
        {faqItems.length > 0 && (
          <section className="vc-section-faq py-16 sm:py-22 border-b border-[#dfe3e8]">
            <Container>
              <SectionHeading
                eyebrow="Equipment FAQ"
                title="Frequently Asked Questions on Products"
                description="Direct answers regarding lead times, hazardous area certifications, and comprehensive warranty coverage."
                align="center"
              />
              <div className="max-w-[840px] mx-auto mt-10">
                <ServiceFaqAccordion items={faqItems} />
              </div>
            </Container>
          </section>
        )}

        {/* 4. Dark Architectural Closing CTA Card blending seamlessly into precision macro photography */}
        <section className="vc-section-cta py-16 sm:py-24">
          <Container>
            <div
              className="relative rounded-[28px] overflow-hidden min-h-[380px] sm:min-h-[420px] flex items-center border border-white/[0.1] shadow-[0_32px_70px_-28px_rgba(10,14,22,0.52)]"
              style={{ backgroundColor: "#0c1016" }}
            >
              {/* Full-bleed moody Leica-macro brushed stainless instrumentation background */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/visual-catalog/cta-precision-macro.jpg"
                alt="Close-up of precision CNC-machined stainless-steel flow meter flanges and instrumentation tubing with crimson anodized collar"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover object-right pointer-events-none select-none"
              />

              {/* Seamless left obsidian feather scrim (zero hard split line) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(96deg, rgba(12,16,22,0.97) 0%, rgba(12,16,22,0.9) 40%, rgba(12,16,22,0.38) 68%, rgba(12,16,22,0.08) 100%)",
                }}
              />

              {/* Subtle top hairline specular sheen with crimson accent */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 inset-x-0 h-[2px]"
                style={{
                  background:
                    "linear-gradient(90deg, #aa0b1b 0%, rgba(231,33,43,0.6) 28%, rgba(255,255,255,0.18) 65%, transparent 100%)",
                }}
              />

              {/* Left-aligned executive CTA copy */}
              <div className="relative z-10 max-w-[620px] p-8 sm:p-12 lg:p-16">
                <span className="inline-flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-[0.16em] text-white/80 mb-5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#e7212b]" />
                  Catalog &amp; Sizing Quotations
                </span>

                <h2 className="font-heading text-[28px] sm:text-[38px] lg:text-[44px] font-black tracking-[-0.03em] leading-[1.1] text-white mb-4 text-balance">
                  Request Official Datasheets &amp; Commercial Pricing
                </h2>

                <p className="text-[15px] sm:text-[16.5px] leading-[1.66] text-white/72 max-w-[500px] mb-8">
                  Our product sales engineers provide competitive pricing, certified compliance documentation, and technical datasheets within 24 hours.
                </p>

                <div className="flex flex-wrap items-center gap-3.5">
                  <Button
                    href="/contacts/"
                    variant="primary"
                    size="lg"
                    showArrow
                    className="!rounded-full"
                  >
                    Request Product Quotation
                  </Button>
                  <Link
                    href="/contacts/"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-[14.5px] font-semibold text-white border border-white/22 bg-white/[0.06] backdrop-blur-md hover:bg-white/[0.14] hover:border-white/40 transition-colors"
                  >
                    <span>Contact Sales Desk</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>

                <div className="mt-9 pt-5 border-t border-white/[0.12] flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] font-mono uppercase tracking-[0.12em] text-white/55">
                  <span>24-Hour Response</span>
                  <span aria-hidden="true" className="text-white/25">·</span>
                  <span>Certified Datasheets</span>
                  <span aria-hidden="true" className="text-white/25">·</span>
                  <span>Kuwait, UAE &amp; GCC</span>
                </div>
              </div>
            </div>
          </Container>
        </section>
      </>
    );
  }

  // ── Other Preview Modes (Original / Method 1 / Method 2) — Unchanged Plain White Layout ──
  return (
    <>
      <PageHero
        title="Industrial Automation & Measurement Products"
        subtitle="Integrated process instrumentation, custody transfer flow meters, analytical CEMS systems, and industrial control hardware engineered for Middle East plants."
        badge="Product Catalog"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/products/" },
        ]}
        stats={stats}
        flatBg={true}
      />

      <Section tone="light" className="!bg-[#ffffff] !pt-8">
        <Container>
          {switcherBar}

          {activeMethod === "original" ? (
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
                  75 Product Families Across 13 Categories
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
        </Container>
      </Section>

      {faqItems.length > 0 && (
        <Section tone="light" className="!bg-[#ffffff] !mt-0 !pt-8">
          <Container>
            <SectionHeading
              eyebrow="Equipment FAQ"
              title="Frequently Asked Questions on Products"
              description="Direct answers regarding lead times, hazardous area certifications, and comprehensive warranty coverage."
              align="center"
            />
            <div className="max-w-[840px] mx-auto mt-10">
              <ServiceFaqAccordion items={faqItems} />
            </div>
          </Container>
        </Section>
      )}

      <CTASection
        variant="white"
        eyebrow="Catalog & Sizing Quotations"
        title="Request Official Datasheets & Commercial Pricing"
        description="Our product sales engineers provide competitive pricing, certified compliance documentation, and technical datasheets within 24 hours."
        primaryCta={{ label: "Request Product Quotation", href: "/contacts/" }}
        secondaryCta={{ label: "Contact Sales Desk", href: "/contacts/" }}
      />
    </>
  );
}
