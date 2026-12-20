"use client";

import React from "react";
import {
  PageHero,
  Section,
  Container,
  SectionHeading,
  CTASection,
  Button,
} from "@/components/v3";
import TexasVisualCard, { toConciseHighlightSentence } from "./TexasVisualCard";
import ServiceFaqAccordion from "@/components/v3/service/ServiceFaqAccordion";
import { BreadcrumbJsonLd } from "@/components/schema/BreadcrumbJsonLd";
import { ItemListJsonLd } from "@/components/schema/ItemListJsonLd";
import { FaqPageJsonLd } from "@/components/schema/FaqPageJsonLd";
import { SpeakableJsonLd } from "@/components/schema/SpeakableJsonLd";
import { productsListingFaq } from "@/lib/pageFaqData";
import type { ProductCategoryData } from "@/lib/product-categories";
import type { Product } from "@/lib/products";
import { PRODUCT_PILLARS, buildCategoryBreadcrumbs } from "@/lib/product-hierarchy";
import ProductStackShowcase from "./ProductStackShowcase";
import FlowMeterVideoCard from "./FlowMeterVideoCard";
import LiquidFlowMetersCatalog from "./LiquidFlowMetersCatalog";
import ProductCatalogShowcase from "./ProductCatalogShowcase";
import {
  FLOW_METERS_SHOWCASE_CONFIG,
  ANALYZERS_SHOWCASE_CONFIG,
} from "./showcase-configs";

interface ProductCategoryTemplateProps {
  data: ProductCategoryData;
  products: Product[];
}

export default function ProductCategoryTemplate({
  data,
  products,
}: ProductCategoryTemplateProps) {
  const hasSubcategories = Boolean(data.subcategories && data.subcategories.length > 0);
  const isFlowMetersRoot = data.key === "flow-meters" || data.path === "/products/flow-meters/";
  const isAnalyzersRoot = data.key === "analyzers" || data.path === "/products/analyzers/";
  const isStackShowcase = isFlowMetersRoot || isAnalyzersRoot;
  const isLiquidFlowMeters =
    data.key === "flow-meters/liquid-flow-meters" ||
    data.path === "/products/flow-meters/liquid-flow-meters/";
  const showProductGrid = !hasSubcategories; // Safeguard: keep product catalog only on leaf pages where it is the sole main content

  const breadcrumbItems = buildCategoryBreadcrumbs(data.path, data.heroTitle);
  const heroBreadcrumbs = breadcrumbItems.map((b) => ({
    label: b.name,
    href: b.href,
  }));
  const categoryFaqs =
    data.faqs && data.faqs.length > 0 ? data.faqs : productsListingFaq;

  return (
    <>
      <BreadcrumbJsonLd items={breadcrumbItems} />
      <SpeakableJsonLd headline={data.metaTitle || data.heroTitle} />
      <ItemListJsonLd
        name={data.heroTitle}
        description={data.geoSummary || data.metaDesc}
        url={data.path}
        itemType="Product"
        items={products.map((p) => ({
          name: p.name,
          url: `/portfolio/${p.slug}/`,
          description: p.description || "",
        }))}
      />
      <FaqPageJsonLd items={categoryFaqs} />

      {/* ── 1. Page Hero ── */}
      <PageHero
        title={data.heroTitle}
        subtitle={data.subtitle}
        breadcrumbs={heroBreadcrumbs}
        flatBg={true}
        className={
          isFlowMetersRoot
            ? "!pt-[92px] sm:!pt-[100px] !pb-4 sm:!pb-5 [&>div>nav]:mb-3"
            : "!pt-28 !pb-8 sm:!pt-32 sm:!pb-10"
        }
        primaryCta={
          isFlowMetersRoot
            ? undefined
            : hasSubcategories
            ? { label: "Browse Categories", href: "#sub-categories" }
            : { label: "Browse Equipment", href: "#liquid-catalog" }
        }
        secondaryCta={
          isFlowMetersRoot
            ? undefined
            : { label: "Request Datasheet", href: "/contacts/" }
        }
      />

      {isFlowMetersRoot && (
        <FlowMeterVideoCard
          fitAboveFold
          bottomActions={
            <>
              <Button href="#sub-categories" variant="primary" showArrow>
                Browse Categories
              </Button>
              <Button href="/contacts/" variant="outline">
                Request Technical Datasheet
              </Button>
            </>
          }
        />
      )}

      {/* ── 2. Sub-Categories (if available) ── */}
      {hasSubcategories && (
        isStackShowcase ? (
          <ProductStackShowcase
            config={isAnalyzersRoot ? ANALYZERS_SHOWCASE_CONFIG : FLOW_METERS_SHOWCASE_CONFIG}
          />
        ) : (
          <Section id="sub-categories" tone="light" className="!bg-[#ffffff]">
            <Container>
              <SectionHeading
                title={
                  PRODUCT_PILLARS.some((p) => p.id === data.key)
                    ? `Explore ${data.heroTitle}`
                    : "Select Measurement Technology"
                }
              />
              <div
                className={`grid gap-6 mt-10 ${
                  data.subcategories.length === 2
                    ? "grid-cols-1 md:grid-cols-2"
                    : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
                }`}
              >
                {data.subcategories.map((sub, idx) => (
                  <TexasVisualCard
                    key={sub.href + idx}
                    href={sub.href}
                    title={sub.title}
                    imageSrc={sub.image}
                    badgeText={String(idx + 1).padStart(2, "0")}
                    description={toConciseHighlightSentence(sub.description, 92)}
                    footerLabel="Explore Category"
                    imageHeightClass="h-[235px]"
                    fit={sub.fit}
                  />
                ))}
              </div>
            </Container>
          </Section>
        )
      )}

      {/* ── 3. Product Catalog Grid (Safeguard: rendered only on leaf pages as the sole main content) ── */}
      {showProductGrid && (
        isLiquidFlowMeters ? (
          <LiquidFlowMetersCatalog
            heroTitle={data.heroTitle}
            categoryPath={data.path}
            products={products}
            standards={data.standards}
          />
        ) : (
          <ProductCatalogShowcase
            heroTitle={data.heroTitle}
            categoryPath={data.path}
            products={products}
            standards={data.standards}
          />
        )
      )}

      {/* ── 4. Frequently Asked Questions ── */}
      <Section
        tone="light"
        className="!bg-[#ffffff] !mt-0 !pt-4"
      >
        <Container>
          <SectionHeading
            title="Frequently Asked Questions"
          />
          <ServiceFaqAccordion items={categoryFaqs} />
        </Container>
      </Section>

      {/* ── 5. CTA Section ── */}
      <CTASection
        title={`Looking for Custom Sizing or ${data.heroTitle} Quotation?`}
        subtitle="Our applications engineers analyze your process flow rates, fluid properties, and design pressures to configure the optimal instrumentation package."
        primaryCta={{ label: "Request Engineering Quote", href: "/contacts/" }}
        secondaryCta={{ label: "View All Products", href: "/products/" }}
      />
    </>
  );
}
