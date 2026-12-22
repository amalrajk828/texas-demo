"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Download,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Gauge,
  Layers,
  Zap,
  Activity,
  Cpu,
  FileText,
  ExternalLink,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import {
  Section,
  Container,
  SectionHeading,
  CTASection,
  SpecTable,
  type SpecRow,
} from "@/components/v3";
import LiquidProductCard from "@/components/v3/product/LiquidProductCard";
import { BreadcrumbJsonLd } from "@/components/schema/BreadcrumbJsonLd";
import { ProductJsonLd } from "@/components/schema/ProductJsonLd";
import { SpeakableJsonLd } from "@/components/schema/SpeakableJsonLd";
import { FaqPageJsonLd } from "@/components/schema/FaqPageJsonLd";
import ServiceFaqAccordion from "@/components/v3/service/ServiceFaqAccordion";
import type { Product, ProductCrossLink, ProductSubModel } from "@/lib/products";
import type { FaqItem } from "@/lib/pageFaqData";
import { buildProductDetailBreadcrumbs } from "@/lib/product-hierarchy";

export interface DetailGalleryImage {
  src: string;
  alt: string;
}

export interface DetailFeature {
  title: string;
  description: string;
  iconName?: string;
}

export interface DetailQuickFact {
  label: string;
  value: string;
}

export interface DetailDownloadItem {
  title: string;
  url: string;
  fileType?: string;
  description?: string;
}

export interface RedesignedProductData {
  slug: string;
  name: string;
  brand: string;
  category: string;
  badge?: string;
  parentPath?: string;
  shortDescription: string;
  longDescription?: string;
  highlightChips?: string[];
  heroImage: string;
  tint?: string;
  galleryImages?: DetailGalleryImage[];
  quickFacts?: DetailQuickFact[];
  keyFeatures?: DetailFeature[];
  specifications?: SpecRow[];
  applications?: string[];
  industries?: string[];
  downloads?: DetailDownloadItem[];
  geoSummary?: string;
  standards?: string[];
  subModels?: ProductSubModel[];
  relatedServices?: ProductCrossLink[];
  relatedSolutions?: ProductCrossLink[];
  faqs?: FaqItem[];
}

interface RedesignedProductDetailTemplateProps {
  product: RedesignedProductData;
  relatedProducts: Product[];
}

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Gauge,
  Layers,
  Zap,
  ShieldCheck,
  Activity,
  Cpu,
  FileText,
  Sparkles,
};

export default function RedesignedProductDetailTemplate({
  product,
  relatedProducts,
}: RedesignedProductDetailTemplateProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const images = product.galleryImages && product.galleryImages.length > 0
    ? product.galleryImages
    : [{ src: product.heroImage, alt: product.name }];

  const currentImage = images[activeImageIndex] || images[0];

  const tintColor = product.tint || "#f3f3f3";
  const radialBg = `radial-gradient(circle at 50% 40%, ${tintColor} 0%, rgba(200, 210, 220, 0.35) 100%), linear-gradient(160deg, #b4bfca, #e4e9ee)`;

  const breadcrumbs = buildProductDetailBreadcrumbs({
    slug: product.slug,
    name: product.name,
    category: product.category,
    parentPath: product.parentPath,
  });

  const primaryDownload = product.downloads?.[0];

  return (
    <>
      <BreadcrumbJsonLd items={breadcrumbs} />
      <SpeakableJsonLd headline={`${product.name} — ${product.category}`} />
      <ProductJsonLd
        name={product.name}
        description={product.geoSummary || product.shortDescription || product.name}
        brand="Texas Technical Services"
        category={product.category}
        image={currentImage.src}
        url={`/portfolio/${product.slug}/`}
        additionalProperty={product.specifications?.slice(0, 10).map((s) => ({
          name: s.parameter || "",
          value: s.value || "",
        }))}
        subjectOf={product.downloads?.map((d) => ({
          name: d.title,
          url: d.url,
        }))}
        areaServed={[
          "Kuwait",
          "United Arab Emirates",
          "Saudi Arabia",
          "Qatar",
          "Oman",
          "Bahrain",
        ]}
      />
      {product.faqs && product.faqs.length > 0 && (
        <FaqPageJsonLd items={product.faqs} />
      )}

      {/* ── 1. Hero (Two Columns, Compact Height, No Placeholder) ── */}
      <section className="relative bg-[#ffffff] pt-28 pb-12 sm:pt-32 sm:pb-16 border-b border-black/[0.06] overflow-hidden">
        <Container>
          {/* Breadcrumb row */}
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex flex-wrap items-center gap-1.5 text-[12.5px] font-mono text-[#6b7280]">
              {breadcrumbs.map((item, idx) => (
                <li key={idx} className="flex items-center gap-1.5">
                  {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-[#9ca3af] shrink-0" />}
                  {idx === breadcrumbs.length - 1 ? (
                    <span className="font-semibold text-[#8a302f] truncate max-w-[200px] sm:max-w-none">
                      {item.name}
                    </span>
                  ) : (
                    <Link href={item.href} className="hover:text-[#1a1c20] transition-colors">
                      {item.name}
                    </Link>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column: Info & Actions */}
            <div className="lg:col-span-7">
              {product.badge && (
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#8a302f]/[0.08] text-[#8a302f] text-[12px] font-mono font-bold uppercase tracking-wider mb-3">
                  <span>{product.badge}</span>
                </div>
              )}

              <h1 className="font-heading text-[32px] sm:text-[42px] lg:text-[46px] font-bold text-[#1a1c20] leading-[1.08] tracking-tight mb-4">
                {product.name}
              </h1>

              {product.shortDescription && (
                <p className="text-[15.5px] sm:text-[17px] text-[#4b5563] leading-relaxed mb-6 max-w-2xl">
                  {product.shortDescription}
                </p>
              )}

              {/* Highlight Chips & Compliance Standards */}
              {((product.highlightChips && product.highlightChips.length > 0) ||
                (product.standards && product.standards.length > 0)) && (
                <div className="flex flex-wrap gap-2 mb-8">
                  {(product.highlightChips ?? []).map((chip, idx) => (
                    <span
                      key={`chip-${idx}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/80 border border-black/[0.06] text-[12.5px] text-[#374151] font-medium shadow-xs"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-[#8a302f]" />
                      <span>{chip}</span>
                    </span>
                  ))}
                  {(product.standards ?? []).map((std) => (
                    <span
                      key={`std-${std}`}
                      className="inline-flex items-center px-3 py-1.5 rounded-full bg-[#f8f7f5] border border-black/[0.08] text-[12px] font-mono font-semibold text-[#171717]"
                    >
                      {std}
                    </span>
                  ))}
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3.5">
                <Link
                  href={`/contacts/?product=${encodeURIComponent(product.name)}`}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-white text-[14px] font-semibold transition-all duration-300 hover:-translate-y-0.5 shadow-md"
                  style={{ backgroundColor: "var(--brand-action, #8a302f)" }}
                >
                  <span>Request Engineering Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                {primaryDownload && (
                  <a
                    href={primaryDownload.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-white hover:bg-[#ece9e6] text-[#1a1c20] border border-black/[0.08] text-[14px] font-semibold transition-all duration-300 shadow-xs hover:-translate-y-0.5"
                  >
                    <Download className="w-4 h-4 text-[#8a302f]" />
                    <span>Download Datasheet</span>
                  </a>
                )}
              </div>
            </div>

            {/* Right Column: Cutout Product Card */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div
                className="w-full rounded-[40px] bg-[#f4f4f4] p-5 sm:p-7 border-[6px] border-white shadow-[0_24px_48px_-12px_rgba(0,0,0,0.14)] relative overflow-hidden"
              >
                {/* Visual Frame */}
                <div
                  className="w-full aspect-[4/3] rounded-[30px] p-6 sm:p-8 relative flex items-center justify-center overflow-hidden transition-all duration-500"
                  style={{ background: radialBg }}
                >
                  <div className="relative w-full h-full flex items-center justify-center">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={currentImage.src}
                      alt={currentImage.alt || product.name}
                      className="max-h-full max-w-full object-contain transition-transform duration-500 hover:scale-105"
                      style={{
                        filter: "drop-shadow(0 18px 24px rgba(0,0,0,0.25))",
                      }}
                    />
                  </div>
                </div>

                {/* Thumbnail Strip (if multi-image) */}
                {images.length > 1 && (
                  <div className="mt-4 pt-3 border-t border-black/[0.06] flex items-center gap-2.5 overflow-x-auto pb-1">
                    {images.map((img, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setActiveImageIndex(idx)}
                        className={`relative w-16 h-12 rounded-[12px] bg-white border p-1 shrink-0 overflow-hidden transition-all duration-200 cursor-pointer ${activeImageIndex === idx
                          ? "border-[#8a302f] ring-2 ring-[#8a302f]/30 scale-105"
                          : "border-black/[0.08] opacity-70 hover:opacity-100"
                          }`}
                        title={img.alt}
                        aria-label={`View image ${idx + 1}`}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={img.src}
                          alt={img.alt}
                          className="w-full h-full object-contain"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ── Sticky Jump Navigation Bar ── */}
      <nav
        aria-label="Product sections"
        className="sticky top-[68px] z-30 bg-white/95 backdrop-blur-md border-b border-black/[0.06]"
      >
        <Container>
          <div className="flex items-center gap-2 overflow-x-auto py-3 text-[12.5px] font-semibold no-scrollbar">
            {(product.longDescription || product.geoSummary) && (
              <a
                href="#overview"
                className="px-3.5 py-1.5 rounded-full bg-[#f8f7f5] hover:bg-[#171717] hover:text-white text-[#374151] whitespace-nowrap transition-colors"
              >
                Overview
              </a>
            )}
            {product.keyFeatures && product.keyFeatures.length > 0 && (
              <a
                href="#features"
                className="px-3.5 py-1.5 rounded-full bg-[#f8f7f5] hover:bg-[#171717] hover:text-white text-[#374151] whitespace-nowrap transition-colors"
              >
                Key Features
              </a>
            )}
            {product.specifications && product.specifications.length > 0 && (
              <a
                href="#specifications"
                className="px-3.5 py-1.5 rounded-full bg-[#f8f7f5] hover:bg-[#171717] hover:text-white text-[#374151] whitespace-nowrap transition-colors"
              >
                Specifications
              </a>
            )}
            {product.subModels && product.subModels.length > 0 && (
              <a
                href="#models"
                className="px-3.5 py-1.5 rounded-full bg-[#f8f7f5] hover:bg-[#171717] hover:text-white text-[#374151] whitespace-nowrap transition-colors"
              >
                Models &amp; Variants
              </a>
            )}
            {((product.applications && product.applications.length > 0) ||
              (product.industries && product.industries.length > 0)) && (
              <a
                href="#applications"
                className="px-3.5 py-1.5 rounded-full bg-[#f8f7f5] hover:bg-[#171717] hover:text-white text-[#374151] whitespace-nowrap transition-colors"
              >
                Applications
              </a>
            )}
            {product.downloads && product.downloads.length > 0 && (
              <a
                href="#downloads"
                className="px-3.5 py-1.5 rounded-full bg-[#f8f7f5] hover:bg-[#171717] hover:text-white text-[#374151] whitespace-nowrap transition-colors"
              >
                Datasheets
              </a>
            )}
            {product.faqs && product.faqs.length > 0 && (
              <a
                href="#faq"
                className="px-3.5 py-1.5 rounded-full bg-[#f8f7f5] hover:bg-[#171717] hover:text-white text-[#374151] whitespace-nowrap transition-colors"
              >
                Engineering FAQ
              </a>
            )}
          </div>
        </Container>
      </nav>

      {/* ── 2. Overview (Centered Heading -> Paragraphs -> Quick Specs Table) ── */}
      {(product.longDescription || product.geoSummary) && (
        <div id="overview">
          <Section tone="light">
            <Container>
              <SectionHeading
                eyebrow="Overview"
                title="System Architecture & Performance"
                align="center"
                className="max-w-[54rem] mx-auto mb-6"
              />

              <div className="max-w-[880px] mx-auto text-left sm:text-center mb-10">
                {product.longDescription ? (
                  <div className="space-y-4 text-[15px] sm:text-[16px] text-[#4b5563] leading-relaxed">
                    {product.longDescription.split("\n\n").map((para, idx) => (
                      <p key={idx}>{para}</p>
                    ))}
                  </div>
                ) : (
                  product.geoSummary && (
                    <p className="text-[15px] sm:text-[16px] text-[#4b5563] leading-relaxed">
                      {product.geoSummary}
                    </p>
                  )
                )}
              </div>

              {product.quickFacts && product.quickFacts.length > 0 && (
                <div className="max-w-[760px] mx-auto">
                  <div className="card-glass-static rounded-[30px] p-7">
                    <div className="flex items-center gap-2 pb-4 mb-4 border-b border-black/[0.08]">
                      <div className="w-8 h-8 rounded-[10px] bg-white/85 border border-black/[0.06] flex items-center justify-center text-[#8a302f] shadow-2xs">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                      <h3 className="font-heading text-[17px] font-bold text-[#111827]">
                        Quick Specifications
                      </h3>
                    </div>

                    <dl className="space-y-3.5 text-[14px]">
                      {product.quickFacts.map((fact, idx) => (
                        <div
                          key={idx}
                          className="flex justify-between items-center gap-4 py-1 border-b border-black/[0.06] last:border-b-0"
                        >
                          <dt className="text-[#374151] font-mono text-[12.5px] uppercase tracking-wider">
                            {fact.label}
                          </dt>
                          <dd className="font-semibold text-[#111827] text-right">
                            {fact.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
              )}
            </Container>
          </Section>
        </div>
      )}

      {/* ── 3. Key Features ── */}
      {product.keyFeatures && product.keyFeatures.length > 0 && (
        <div id="features">
          <Section tone="grey">
          <Container>
            <SectionHeading
              eyebrow="Key Features"
              title="Advanced Technological Capabilities"
              description="Proprietary design features engineered to optimize flow metrology, minimize maintenance, and secure continuous plant uptime."
            />

            <div className="flex flex-wrap justify-center items-stretch gap-6 mt-10">
              {product.keyFeatures.map((feat, idx) => {
                const IconComponent = (feat.iconName && ICON_MAP[feat.iconName]) || Gauge;
                const featureCount = product.keyFeatures?.length ?? 0;
                const colSizing =
                  featureCount === 1
                    ? "w-full max-w-[360px]"
                    : featureCount === 2
                    ? "w-full sm:w-[calc((100%-24px)/2)] max-w-[360px]"
                    : featureCount === 3
                    ? "w-full sm:w-[calc((100%-24px)/2)] lg:w-[calc((100%-48px)/3)] max-w-[360px]"
                    : "w-full sm:w-[calc((100%-24px)/2)] lg:w-[calc((100%-72px)/4)] max-w-[340px]";
                return (
                  <div
                    key={idx}
                    className={`${colSizing} aspect-square card-glass-interactive rounded-[28px] p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1`}
                  >
                    <div>
                      <div className="w-11 h-11 rounded-[14px] bg-white/85 border border-black/[0.06] text-[#8a302f] flex items-center justify-center mb-4 shadow-2xs">
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <h3 className="font-heading text-[17.5px] font-bold text-[#111827] mb-2.5 leading-snug">
                        {feat.title}
                      </h3>
                      <p className="text-[13px] text-[#1a1a1a] leading-[1.55]">
                        {feat.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Container>
        </Section>
        </div>
      )}

      {/* ── 4. Technical Specifications & Models (Red Header SpecTable) ── */}
      {product.specifications && product.specifications.length > 0 && (
        <div id="specifications">
          <Section tone="light">
            <Container size="narrow">
              <SectionHeading
                eyebrow="Key Parameters"
                title="Technical Specifications & Models"
                description="Summary specifications for mechanical layout, process compatibility, and tender evaluation."
              />
              <div className="mt-8">
                <SpecTable rows={product.specifications} />
              </div>
            </Container>
          </Section>
        </div>
      )}

      {/* ── 4b. Sub-Models & Variant Lineup ── */}
      {product.subModels && product.subModels.length > 0 && (
        <div id="models">
          <Section tone="light" className="!pt-0">
            <Container size="narrow">
              <div className="card-glass-static rounded-[20px] overflow-hidden">
                <div className="px-6 py-4 bg-white/35 border-b border-[rgba(125,144,158,0.3)] flex items-center justify-between gap-3">
                  <h3
                    className="!font-heading text-[13px] font-bold uppercase tracking-wider"
                    style={{ color: "var(--brand-action, #8a302f)" }}
                  >
                    Model &amp; Series Selection Matrix
                  </h3>
                  <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#334155]">
                    {product.subModels.length} Configurations
                  </span>
                </div>
                <div className="overflow-x-auto focus-within:ring-2 focus-within:ring-[#8a302f]/20">
                  <table className="tts-data-table w-full text-left border-collapse text-[14px]">
                    <thead>
                      <tr className="border-none" style={{ backgroundColor: "var(--brand-action, #8a302f)" }}>
                        <th
                          className="py-3.5 px-6 text-[11px] font-bold uppercase tracking-[0.08em] text-white"
                          style={{ backgroundColor: "var(--brand-action, #8a302f)" }}
                        >
                          Model / Series
                        </th>
                        <th
                          className="py-3.5 px-6 text-[11px] font-bold uppercase tracking-[0.08em] text-white"
                          style={{ backgroundColor: "var(--brand-action, #8a302f)" }}
                        >
                          Application &amp; Architecture
                        </th>
                        <th
                          className="py-3.5 px-6 text-[11px] font-bold uppercase tracking-[0.08em] text-white"
                          style={{ backgroundColor: "var(--brand-action, #8a302f)" }}
                        >
                          Key Rating
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[rgba(125,144,158,0.28)]">
                      {product.subModels.map((m) => (
                        <tr
                          key={m.name}
                          className="transition-colors duration-200 hover:bg-[#8a302f]/[0.05] focus-within:bg-[#8a302f]/[0.06]"
                        >
                          <td className="py-3.5 px-6 font-semibold text-[#111827]">
                            <div>{m.name}</div>
                            {m.standards && (
                              <span className="text-[11px] font-mono font-normal text-[#475569] block mt-0.5">
                                {m.standards}
                              </span>
                            )}
                          </td>
                          <td className="py-3.5 px-6 text-[#1a1a1a]/90">
                            <div className="font-medium text-[#111827] mb-0.5">{m.tagline}</div>
                            <div className="text-[13px] text-[#334155]">{m.specs}</div>
                          </td>
                          <td className="py-3.5 px-6 font-mono text-[12px] font-semibold text-[#8a302f] whitespace-nowrap">
                            {m.pdfUrl ? (
                              <a
                                href={m.pdfUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 hover:underline"
                              >
                                <Download className="w-3.5 h-3.5" />
                                <span>Datasheet</span>
                              </a>
                            ) : (
                              <span>Available</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </Container>
          </Section>
        </div>
      )}

      {/* ── 5. Applications & Industries ── */}
      {((product.applications && product.applications.length > 0) ||
        (product.industries && product.industries.length > 0)) && (
        <div id="applications">
          <Section tone="grey">
            <Container>
              <SectionHeading
                eyebrow="Operating Domains"
                title="Applications & Industries Served"
                description="Field-proven performance across critical petrochemical installations, loading terminals, and pipeline corridors."
              />

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-10">
                {/* Process Applications */}
                {product.applications && product.applications.length > 0 && (
                  <div className="card-glass-static rounded-[30px] p-7 sm:p-8">
                    <div className="flex items-center gap-2 pb-4 mb-4 border-b border-black/[0.08]">
                      <span className="text-[12px] font-mono uppercase tracking-wider text-[#8a302f] font-bold">
                        Process Applications
                      </span>
                    </div>
                    <ul className="space-y-3">
                      {product.applications.map((app, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-[14px] text-[#1a1a1a]">
                          <CheckCircle2 className="w-4 h-4 text-[#8a302f] shrink-0 mt-0.5" />
                          <span>{app}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Target Industries */}
                {product.industries && product.industries.length > 0 && (
                  <div className="card-glass-static rounded-[30px] p-7 sm:p-8 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 pb-4 mb-4 border-b border-black/[0.08]">
                        <span className="text-[12px] font-mono uppercase tracking-wider text-[#8a302f] font-bold">
                          Target Industries
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-2.5 mt-2">
                        {product.industries.map((ind, idx) => (
                          <span
                            key={idx}
                            className="px-4 py-2 rounded-full bg-white/85 text-[#111827] text-[13px] font-medium border border-black/[0.08] shadow-2xs"
                          >
                            {ind}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-8 pt-4 border-t border-black/[0.08] text-[13px] text-[#374151]">
                      Certified for deployment across Kuwait, UAE, Saudi Arabia, and regional GCC facilities.
                    </div>
                  </div>
                )}
              </div>
            </Container>
          </Section>
        </div>
        )}

      {/* ── 6. Downloads ── */}
      {product.downloads && product.downloads.length > 0 && (
        <div id="downloads">
          <Section tone="light">
          <Container size="narrow">
            <SectionHeading
              eyebrow="Documentation"
              title="Technical Datasheets & Documentation"
              description="Download technical documentation, system specifications, and dimensional drawings."
            />

            <div className="space-y-4 mt-8">
              {product.downloads.map((dl, idx) => (
                <div
                  key={idx}
                  className="card-glass-interactive rounded-[24px] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all duration-200"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-[14px] bg-white/85 border border-black/[0.06] text-[#8a302f] flex items-center justify-center shrink-0 shadow-2xs">
                      <FileText className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-heading text-[16px] font-bold text-[#111827]">
                          {dl.title}
                        </span>
                        {dl.fileType && (
                          <span className="px-2 py-0.5 rounded text-[11px] font-mono font-bold bg-white/85 border border-[#8a302f]/20 text-[#8a302f]">
                            {dl.fileType}
                          </span>
                        )}
                      </div>
                      {dl.description && (
                        <p className="text-[13px] text-[#374151]">
                          {dl.description}
                        </p>
                      )}
                    </div>
                  </div>

                  <a
                    href={dl.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-white text-[13px] font-semibold transition-all duration-200 hover:opacity-90 shrink-0"
                    style={{ backgroundColor: "var(--brand-action, #8a302f)" }}
                  >
                    <Download className="w-4 h-4" />
                    <span>Download File</span>
                  </a>
                </div>
              ))}
            </div>
          </Container>
        </Section>
        </div>
      )}

      {/* ── 6b. Connected Engineering Services & Solutions ── */}
      {((product.relatedServices && product.relatedServices.length > 0) ||
        (product.relatedSolutions && product.relatedSolutions.length > 0)) && (
        <Section tone="light" className="!pt-0">
          <Container size="narrow">
            <div className="rounded-3xl border border-black/[0.08] bg-[#f8f7f5] p-6 sm:p-8">
              <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#8a302f] font-bold block mb-2">
                Lifecycle Support &amp; System Architecture
              </span>
              <h3 className="font-heading text-[20px] font-bold text-[#171717] mb-4">
                Related Engineering Services &amp; Turnkey Solutions
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {(product.relatedSolutions ?? []).map((sol) => (
                  <Link
                    key={sol.href}
                    href={sol.href}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#171717] text-white text-[13px] font-semibold hover:bg-[#8a302f] transition-colors"
                  >
                    <span>{sol.label}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                ))}
                {(product.relatedServices ?? []).map((srv) => (
                  <Link
                    key={srv.href}
                    href={srv.href}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-black/[0.1] text-[#171717] text-[13px] font-semibold hover:border-[#8a302f] hover:text-[#8a302f] transition-colors"
                  >
                    <span>{srv.label}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                ))}
              </div>
            </div>
          </Container>
        </Section>
      )}

      {/* ── 6c. Technical FAQ ── */}
      {product.faqs && product.faqs.length > 0 && (
        <div id="faq">
          <Section tone="light" className="!pt-0">
            <Container size="narrow">
              <SectionHeading
                eyebrow="Technical Guidance"
                title={`Frequently Asked Questions: ${product.name}`}
                description="Engineering selection, installation, and lifecycle support answers for GCC industrial plants."
              />
              <div className="mt-8">
                <ServiceFaqAccordion items={product.faqs} />
              </div>
            </Container>
          </Section>
        </div>
      )}

      {/* ── 7. Related Equipment (NEW Card Component with Tint & Cutout) ── */}
      {relatedProducts && relatedProducts.length > 0 && (
        <Section tone="grey">
          <Container>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <span className="text-[12px] font-mono uppercase tracking-wider text-[#8a302f] font-bold block mb-1">
                  Connected Systems
                </span>
                <h2 className="font-heading text-[28px] sm:text-[34px] font-bold text-[#1a1c20] leading-tight">
                  Related Equipment
                </h2>
              </div>
              <Link
                href="/portfolio/"
                className="inline-flex items-center gap-1.5 text-[13px] font-mono font-semibold text-[#8a302f] hover:underline"
              >
                <span>View Full Portfolio</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {relatedProducts.slice(0, 3).map((p, idx) => (
                <div key={p.slug} className="mountain-card-wrap">
                  <LiquidProductCard
                    product={p}
                    index={idx}
                    isVisible={true}
                  />
                </div>
              ))}
            </div>
          </Container>
        </Section>
      )}

      {/* ── 8. Final CTA Band ── */}
      <CTASection
        title={`Need Help Selecting the Right ${product.name} Configuration?`}
        subtitle={`Our application engineers and technical specialists assist with sizing, system integration, and field deployment for ${product.category || "industrial automation"} systems across Kuwait and the GCC.`}
        primaryCta={{
          label: "Request Engineering Quote",
          href: `/contacts/?product=${encodeURIComponent(product.name)}`,
        }}
        secondaryCta={{
          label: `Explore ${product.category || "Portfolio"}`,
          href: product.parentPath || "/portfolio/",
        }}
      />
    </>
  );
}
