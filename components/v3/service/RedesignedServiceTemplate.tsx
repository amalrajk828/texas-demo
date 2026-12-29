import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  Layers,
} from "lucide-react";
import {
  Container,
  Section,
  SectionHeading,
  PageHero,
  Button,
  SpecTable,
  CTASection,
} from "@/components/v3";
import { BreadcrumbJsonLd } from "@/components/schema/BreadcrumbJsonLd";
import { ServiceJsonLd } from "@/components/schema/ServiceJsonLd";
import { FaqPageJsonLd } from "@/components/schema/FaqPageJsonLd";
import ServiceFaqAccordion from "./ServiceFaqAccordion";
import HangingStatCards, { HangingCardChrome } from "./HangingStatCards";
import FlowMeterVideoCard from "@/components/v3/product/FlowMeterVideoCard";
import { ProductShowcaseGrid } from "@/components/v3/product/ProductCard";
import type { ServicePageData } from "./types";
import { getServiceHeroImage } from "@/lib/services/hero-images";
import { resolveLinkedCardVisual } from "@/lib/card-image-resolver";
import {
  isTexasServiceCoverImage,
  isWhiteCutoutServiceCard,
  resolveServiceCardThumbnail,
} from "@/lib/services/service-image-overrides";
import "./cap-card-pinned.css";

interface RedesignedServiceTemplateProps {
  data: ServicePageData;
}

const DEFAULT_PRIMARY_CTA = {
  label: "Contact Engineering Team",
  href: "/contacts/",
};

const DEFAULT_SECONDARY_CTA = {
  label: "Explore All Services",
  href: "/services/",
};

const DEFAULT_CTA_DESCRIPTION =
  "Speak directly with our flow measurement and process automation engineers in Kuwait and Dubai for custom technical sizing, compliance audits, and commercial proposals.";

const CARD_TINT_PALETTE = [
  { t1: "#dedede", t2: "#f5f5f5" }, // unified light studio grey matching product cards
] as const;

const INDUSTRY_IMAGES: Record<string, string> = {
  "oil-gas": "/oil_and_gas.jpg",
  refinery: "/refinery.webp",
  petrochemicals: "/petrochemical.webp",
  lng: "/lng.jpg",
  "power-plant": "/power_plant.jpg",
  "water-treatment": "/water_treatment.webp",
  cement: "/cement_industry.jpg",
  "metal-steel": "/metal_and_steel.jpg",
  pipelines: "/oil_and_gas.jpg",
  "terminals-depots": "/refinery.webp",
  "aviation-fuel": "/refinery.webp",
  chemicals: "/petrochemical.webp",
  manufacturing: "/metal_and_steel.jpg",
  utilities: "/water_treatment.webp",
  "security-public-safety": "/power_plant.jpg",
};

const LIVE_INDUSTRY_SLUGS = new Set([
  "oil-gas",
  "refinery",
  "petrochemicals",
  "lng",
  "power-plant",
  "water-treatment",
  "cement",
  "metal-steel",
]);

const RELATED_SERVICE_IMAGES: Record<string, { src: string; cutout?: boolean }> = {
  "flow-computer-configuration": {
    src: "/images/services/flow-computer.png",
    cutout: true,
  },
  "flow-meter-calibration": {
    src: "/images/services/Banc-Calibr.jpg",
  },
  "metering-control-system-integration": {
    src: "/images/services/metering-control-integration.png",
  },
  "non-destructive-testing-ndt": {
    src: "/images/services/ndt.jpg",
  },
  "mechanical-testing": {
    src: "/images/services/mechanical-testing.jpg",
  },
  "specialized-inspection-service": {
    src: "/images/services/inspection-testing.jpg",
  },
  "plant-automation": {
    src: "/images/services/automation_full.jpg",
  },
  "system-software-upgrade": {
    src: "/images/services/automation.jpg",
  },
  "commissioning-and-start-up-support": {
    src: "/images/services/commissioning.png",
  },
};

function buildPastelTintBackground(index: number, radialColor = "#ffffff"): string {
  const tint = CARD_TINT_PALETTE[index % CARD_TINT_PALETTE.length];
  return `radial-gradient(circle at 50% 38%, ${radialColor}a6 0%, ${radialColor}1a 72%), linear-gradient(160deg, ${tint.t1}, ${tint.t2})`;
}

/**
 * Shared service template aligned 1:1 with the product pages design system
 * (/products/flow-meters/, /products/flow-meters/liquid-flow-meters/, /portfolio/*)
 * while preserving 100% of each service page's copy, schema, links, images, and FAQs.
 */
export default function RedesignedServiceTemplate({
  data,
}: RedesignedServiceTemplateProps) {
  const {
    slug,
    category,
    title,
    subtitle,
    breadcrumbs,
    primaryCta = DEFAULT_PRIMARY_CTA,
    secondaryCta = DEFAULT_SECONDARY_CTA,
    heroImage,
    stats,
    overview,
    capabilities,
    process,
    specifications,
    partners,
    industriesServed,
    relatedServices,
    faq,
    comparisonBlog,
    ctaBanner,
    jsonLd,
  } = data;

  const isFlowHeroVideo = slug === "flow-measurement-solutions";
  const resolvedHeroVisual =
    heroImage || overview?.image || getServiceHeroImage(slug, title);
  const heroObjectPosition =
    resolvedHeroVisual &&
    "objectPosition" in resolvedHeroVisual &&
    typeof resolvedHeroVisual.objectPosition === "string"
      ? resolvedHeroVisual.objectPosition
      : undefined;
  const isHeroCutout = Boolean(
    resolvedHeroVisual &&
      !isTexasServiceCoverImage(resolvedHeroVisual.src) &&
      (("fit" in resolvedHeroVisual && resolvedHeroVisual.fit === "contain") ||
        resolvedHeroVisual.src.endsWith(".png"))
  );

  const breadcrumbItems = breadcrumbs.map((b) => ({
    name: b.label,
    href: b.href || `/service/${slug}/`,
  }));

  const jumpTargetHref =
    capabilities && capabilities.items.length > 0 ? "#capabilities" : "#overview";

  return (
    <div className="w-full bg-[#ffffff] text-[#1a1a1a]">
      {/* ── JSON-LD Structured Data ── */}
      <BreadcrumbJsonLd items={breadcrumbItems} />
      <ServiceJsonLd
        name={title}
        description={jsonLd.description}
        url={`/service/${slug}/`}
        serviceType={jsonLd.serviceType}
        areaServed={
          jsonLd.areaServed || [
            "Kuwait",
            "United Arab Emirates",
            "Saudi Arabia",
            "Bahrain",
            "Qatar",
            "Oman",
          ]
        }
      />
      {faq && faq.length > 0 && <FaqPageJsonLd items={faq} />}

      {/* ── 1. Page Hero (Product Category PageHero Design) ── */}
      <PageHero
        title={title}
        subtitle={isFlowHeroVideo ? undefined : subtitle}
        category={category}
        breadcrumbs={breadcrumbs}
        primaryCta={isFlowHeroVideo ? undefined : primaryCta}
        secondaryCta={isFlowHeroVideo ? undefined : secondaryCta}
        flatBg={true}
        className={isFlowHeroVideo ? "!pt-[96px] sm:!pt-[104px] !pb-2 sm:!pb-3" : "!pb-8 sm:!pb-10"}
      />

      {/* Hero Visual Showcase & Stats (Flow page places video first after heading, then text, CTAs & stats below) */}
      {isFlowHeroVideo ? (
        <section
          aria-label={`${title} highlights`}
          className="w-full bg-[#ffffff] pt-1 pb-12 sm:pt-2 sm:pb-16"
        >
          <Container>
            <div
              className="mx-auto w-[92%] sm:w-[82%] md:w-[75%] max-w-[1200px]"
              style={{
                maxWidth: "min(92vw, 960px, max(320px, calc((100dvh - 380px) * 16 / 9)))",
              }}
            >
              <FlowMeterVideoCard
                cardOnly
                jumpHref={jumpTargetHref}
                jumpAriaLabel={title}
              />
            </div>

            {subtitle && (
              <div className="mt-7 sm:mt-8 text-[16px] sm:text-[18px] text-[#595956] leading-[1.65] max-w-[680px] mx-auto text-center">
                {subtitle}
              </div>
            )}

            <div className="mt-6 sm:mt-7 flex flex-wrap gap-3.5 items-center justify-center">
              <Button href={primaryCta.href} variant="primary" showArrow>
                {primaryCta.label}
              </Button>
              <Button href={secondaryCta.href} variant="outline">
                {secondaryCta.label}
              </Button>
            </div>

            {stats && stats.length > 0 && (
              <HangingStatCards stats={stats} className="mt-8 sm:mt-10 !mb-0" />
            )}
          </Container>
        </section>
      ) : (
        (stats?.length || resolvedHeroVisual) && (
          <section
            aria-label={`${title} highlights`}
            className="w-full bg-[#ffffff] pb-12 sm:pb-16"
          >
            <Container>
              {stats && stats.length > 0 && <HangingStatCards stats={stats} />}

              {resolvedHeroVisual && (
                <div className="mx-auto w-full sm:w-[92%] md:w-[86%] max-w-[1160px]">
                  <div className="group rounded-[32px] sm:rounded-[48px] bg-[#ffffff] border border-[#e5e5e5] p-2 shadow-[0_18px_44px_-16px_rgba(0,0,0,0.12),0_4px_14px_-4px_rgba(0,0,0,0.05)] transition-shadow duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:shadow-[0_24px_54px_-16px_rgba(0,0,0,0.16),0_8px_20px_-4px_rgba(0,0,0,0.06)]">
                    <div
                      className="relative aspect-[16/9] max-h-[500px] w-full overflow-hidden rounded-[24px] sm:rounded-[40px]"
                      style={{
                        background: isHeroCutout
                          ? buildPastelTintBackground(0, "#ffffff")
                          : "#e9edf0",
                      }}
                    >
                      <Image
                        src={resolvedHeroVisual.src}
                        alt={resolvedHeroVisual.alt}
                        fill
                        priority
                        sizes="(max-width: 767px) 94vw, (max-width: 1200px) 86vw, 1140px"
                        className={
                          isHeroCutout
                            ? "object-contain p-6 sm:p-10 drop-shadow-[0_14px_22px_rgba(0,0,0,0.18)]"
                            : "object-cover"
                        }
                        style={
                          heroObjectPosition
                            ? { objectPosition: heroObjectPosition }
                            : undefined
                        }
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rounded-[24px] sm:rounded-[40px] shadow-[inset_0_0_34px_rgba(0,0,0,0.14),inset_0_-46px_60px_-34px_rgba(0,0,0,0.28)] ring-1 ring-inset ring-black/[0.04]"
                      />
                      <a
                        href={jumpTargetHref}
                        aria-label={title}
                        className="absolute top-3.5 right-3.5 sm:top-[18px] sm:right-[18px] z-10 inline-flex h-[38px] w-[38px] items-center justify-center rounded-full bg-[#ffffff] text-[#171717] shadow-[0_6px_16px_rgba(0,0,0,0.16)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#171717] hover:text-[#ffffff] hover:rotate-45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a302f] focus-visible:ring-offset-2"
                      >
                        <ArrowUpRight className="h-[17px] w-[17px]" strokeWidth={2.2} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </Container>
          </section>
        )
      )}

      {/* ── Optional Comparison Blog Callout ── */}
      {comparisonBlog && (
        <div className="py-4 bg-[#ffffff] border-y border-black/[0.06]">
          <Container>
            <div className="max-w-[1160px] mx-auto flex items-center justify-between flex-wrap gap-3 rounded-[20px] bg-[#ffffff] border border-[#e5e5e5] px-5 py-3.5 shadow-[0_8px_22px_-12px_rgba(0,0,0,0.08)]">
              <div className="flex items-center gap-2.5 text-[13.5px] font-medium text-[#171717]">
                <span className="w-2 h-2 rounded-full bg-[#8a302f] shrink-0" aria-hidden="true" />
                <span>Technical Guide:</span>
                <span className="font-semibold text-[#8a302f]">{comparisonBlog.title}</span>
              </div>
              <Link
                href={comparisonBlog.href}
                className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#8a302f] hover:text-[#6f2423] transition-colors"
              >
                <span>Read Full Article</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </Container>
        </div>
      )}

      {/* ── 2. Overview & Engineering Scope ── */}
      {overview && (
        <Section id="overview" tone="light" className="!bg-[#ffffff]">
          <Container>
            <SectionHeading
              eyebrow={overview.eyebrow || "Overview & Engineering Scope"}
              title={overview.heading}
              align="center"
              className="max-w-[64rem] mx-auto mb-8 sm:mb-10"
            />

            {overview.image ? (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center max-w-[1240px] mx-auto mb-10 sm:mb-12">
                <div className="lg:col-span-5">
                  <div className="rounded-[36px] sm:rounded-[44px] bg-[#ffffff] border border-[#e5e5e5] p-2.5 shadow-[0_18px_44px_-16px_rgba(0,0,0,0.10),0_4px_14px_-4px_rgba(0,0,0,0.04)]">
                    <div
                      className="relative aspect-[4/3] w-full rounded-[28px] sm:rounded-[36px] overflow-hidden"
                      style={{
                        background:
                          overview.image.fit === "contain" ||
                          overview.image.src.endsWith(".png")
                            ? buildPastelTintBackground(0, "#ffffff")
                            : "#f0f0ee",
                      }}
                    >
                      <Image
                        src={overview.image.src}
                        alt={overview.image.alt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 42vw"
                        className={
                          overview.image.fit === "contain" ||
                          overview.image.src.endsWith(".png")
                            ? "object-contain p-5 drop-shadow-[0_14px_20px_rgba(0,0,0,0.18)]"
                            : "object-cover"
                        }
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rounded-[28px] sm:rounded-[36px] shadow-[inset_0_0_28px_rgba(0,0,0,0.10)]"
                      />
                    </div>

                    {overview.badge && (
                      <div className="px-4 pt-3.5 pb-2.5 flex items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#8a302f]/[0.08] text-[#8a302f] border border-[#8a302f]/20 font-mono text-[10.5px] font-bold tracking-[0.08em] uppercase shrink-0">
                          {overview.badge.title}
                        </span>
                        {overview.badge.subtitle && (
                          <span className="text-[13px] font-semibold text-[#171717] text-right leading-snug">
                            {overview.badge.subtitle}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <div className="space-y-4 text-[15.5px] sm:text-[16.5px] text-[#595956] leading-[1.75]">
                    {overview.paragraphs.map((paragraph, pIdx) => (
                      <p key={pIdx}>{paragraph}</p>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="max-w-[1120px] mx-auto mb-8 sm:mb-10">
                <div className="space-y-4 text-[15.5px] sm:text-[16.5px] text-[#595956] leading-[1.75] text-left sm:text-center">
                  {overview.paragraphs.map((paragraph, pIdx) => (
                    <p key={pIdx}>{paragraph}</p>
                  ))}
                </div>
              </div>
            )}

            {overview.checklist && overview.checklist.length > 0 && (
              <div className="max-w-[1120px] mx-auto rounded-[26px] bg-[#ffffff] border border-[#e5e5e5] p-6 sm:p-7 shadow-[0_12px_28px_-14px_rgba(0,0,0,0.07)] mb-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-x-8">
                  {overview.checklist.map((item, cIdx) => (
                    <div key={cIdx} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="w-4 h-4 text-[#8a302f] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span className="text-[14px] font-medium text-[#171717] leading-snug">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex justify-center">
              <Button href={primaryCta.href} variant="primary">
                Inquire About This Service
              </Button>
            </div>
          </Container>
        </Section>
      )}

      {/* ── 3. Key Capabilities (Pinned-Note Cards on Ruled Paper Surface) ── */}
      {capabilities && capabilities.items.length > 0 && (
        <Section
          id="capabilities"
          tone="light"
          className="cap-section--pinned border-t border-black/[0.05]"
        >
          <Container>
            <div className="max-w-[1240px] mx-auto">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10 sm:mb-12">
                <div>
                  <span className="block font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-[#8b1e1e] mb-2.5">
                    {capabilities.eyebrow || "Capabilities"}
                  </span>
                  <h2 className="font-heading text-[28px] sm:text-[38px] lg:text-[44px] font-bold tracking-[-0.03em] leading-[1.1] text-[#171717] text-balance">
                    {capabilities.title}
                  </h2>
                  {capabilities.description && (
                    <p className="text-[15.5px] sm:text-[16.5px] text-[#595956] leading-[1.65] max-w-[700px] mt-3.5">
                      {capabilities.description}
                    </p>
                  )}
                </div>
                <span className="font-mono text-[12px] font-medium tracking-[0.04em] text-[#7a7773] shrink-0 pb-1">
                  01 — {String(capabilities.items.length).padStart(2, "0")}
                </span>
              </div>

              {(() => {
                const linkedVisuals = capabilities.items.map((item) =>
                  item.href ? resolveLinkedCardVisual(item.href, item.title) : null
                );
                const showImageCards = capabilities.items.every((item, idx) =>
                  Boolean(item.href && linkedVisuals[idx])
                );

                if (showImageCards) {
                  return (
                    <ProductShowcaseGrid
                      items={capabilities.items.map((item, idx) => ({
                        key: `${item.href}-${idx}`,
                        href: item.href!,
                        title: item.title,
                        imageSrc: linkedVisuals[idx]!.imageSrc,
                        imageAlt: item.title,
                        description: item.description,
                        variant: linkedVisuals[idx]!.variant,
                      }))}
                    />
                  );
                }

                return (
              <div className="cap-card-grid">
                {capabilities.items.map((item, idx) => {
                  const ItemIcon = item.icon || Layers;
                  const formattedNum = String(idx + 1).padStart(2, "0");
                  const isLink = Boolean(item.href);

                  const pinnedCard = (
                    <div
                      className="cap-card--pinned group/cap"
                      data-palette={idx % 5}
                    >
                      {/* Inner Tinted Pastel Panel */}
                      <div className="cap-card-panel">
                        {/* Top row: Large light number, icon chip, and arrow badge */}
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span className="cap-pinned-num">{formattedNum}</span>

                          <div className="flex items-center gap-1.5">
                            <span className="cap-pinned-icon" aria-hidden="true">
                              <ItemIcon className="w-[16px] h-[16px]" strokeWidth={1.9} />
                            </span>
                            {isLink && (
                              <span aria-hidden="true" className="cap-pinned-arrow">
                                <ArrowUpRight className="w-[14px] h-[14px]" strokeWidth={2.3} />
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Category Label */}
                        <div
                          className="text-[10.5px] font-mono font-bold uppercase tracking-[0.08em] mb-1.5"
                          style={{ color: "var(--accent-text)" }}
                        >
                          {item.category || `Capability ${formattedNum}`}
                        </div>

                        {/* Title in Bold Dark Navy */}
                        <h3 className="font-heading text-[18px] sm:text-[19px] font-bold tracking-[-0.02em] text-[#0f172a] leading-[1.26] mb-2">
                          {item.title}
                        </h3>

                        {/* Description in Smaller Muted Dark Grey */}
                        <p className="text-[13.5px] sm:text-[14px] text-[#334155] leading-[1.58] flex-1 mb-4">
                          {item.description}
                        </p>

                        {/* View More Link Row */}
                        {isLink && (
                          <div
                            className="mt-auto pt-3 border-t border-black/[0.08] flex items-center justify-between text-[12.5px] font-bold"
                            style={{ color: "var(--accent-text)" }}
                          >
                            <span className="group-hover/cap:underline underline-offset-4">
                              View more
                            </span>
                            <ChevronRight
                              className="cap-pinned-chevron w-4 h-4 transition-transform duration-200 group-hover/cap:translate-x-1"
                              aria-hidden="true"
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  );

                  const mobileConnector =
                    idx < capabilities.items.length - 1 ? (
                      <svg
                        className="cap-card-connector"
                        viewBox="0 0 112 44"
                        fill="none"
                        aria-hidden="true"
                        focusable="false"
                      >
                        <path
                          d="M16 2 C52 8, 86 20, 96 42"
                          stroke="rgba(15, 23, 42, 0.25)"
                          strokeWidth="1.5"
                          strokeDasharray="4 4"
                          strokeLinecap="round"
                        />
                      </svg>
                    ) : null;

                  return (
                    <div key={item.title || idx} className="cap-card-item">
                      {isLink ? (
                        <Link href={item.href!} className="cap-card-link group">
                          {pinnedCard}
                        </Link>
                      ) : (
                        <div className="h-full flex">{pinnedCard}</div>
                      )}
                      {mobileConnector}
                    </div>
                  );
                })}
              </div>
                );
              })()}
            </div>
          </Container>
        </Section>
      )}

      {/* ── 4. How We Deliver (Product Feature Squircle Cards) ── */}
      {process && process.steps.length > 0 && (
        <Section id="process" tone="light" className="!bg-[#ffffff] border-t border-black/[0.05]">
          <Container>
            <div className="max-w-[1240px] mx-auto">
              <SectionHeading
                eyebrow={process.eyebrow || "Our Methodology"}
                title={process.title}
                description={process.description}
              />

              <div
                className={`grid grid-cols-1 sm:grid-cols-2 ${
                  process.steps.length === 3
                    ? "lg:grid-cols-3 max-w-[960px] mx-auto"
                    : "lg:grid-cols-4"
                } gap-6 items-stretch`}
              >
                {process.steps.map((step, idx) => {
                  const num = step.stepNumber !== undefined ? step.stepNumber : idx + 1;
                  const formattedNum = String(num).padStart(2, "0");

                  return (
                    <div
                      key={step.title || idx}
                      className="card-glass-interactive group relative flex flex-col h-full rounded-[30px] p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1.5 overflow-hidden"
                    >
                      <div className="flex items-center justify-between mb-5">
                        <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#8a302f]/[0.08] text-[#8a302f] font-mono text-[11px] font-bold uppercase tracking-[0.08em]">
                          STEP {num}
                        </span>
                        <span className="font-mono text-[14px] font-bold text-[#8a302f]/50 group-hover:text-[#8a302f] transition-colors">
                          {formattedNum}
                        </span>
                      </div>

                      <h3 className="font-heading text-[17.5px] font-bold text-[#171717] mb-2.5 leading-[1.3]">
                        {step.title}
                      </h3>

                      <p className="text-[14px] text-[#1a1a1a]/90 leading-[1.65] flex-1">
                        {step.description}
                      </p>

                      <div
                        className="mt-6 h-[2px] w-10 group-hover:w-16 bg-[#8a302f] rounded-full transition-all duration-300"
                        aria-hidden="true"
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          </Container>
        </Section>
      )}

      {/* ── 5. Technical Specifications & Standards ── */}
      {specifications && specifications.rows.length > 0 && (
        <Section
          id="specifications"
          tone="light"
          className="!bg-[#ffffff] border-t border-black/[0.05]"
        >
          <Container size="narrow">
            <SectionHeading
              eyebrow={specifications.eyebrow || "Compliance & Engineering"}
              title={specifications.title || "Technical Specifications & Standards"}
              description={specifications.description}
            />
            <SpecTable
              headers={specifications.headers}
              rows={specifications.rows}
              caption={specifications.caption}
            />
          </Container>
        </Section>
      )}

      {/* ── 6. Equipment & OEM Partners / Accreditations ── */}
      {partners && partners.items.length > 0 && (
        <Section
          id="partners"
          tone="light"
          className="!bg-[#ffffff] border-t border-black/[0.05]"
        >
          <Container>
            <div className="max-w-[1240px] mx-auto">
              <SectionHeading
                eyebrow={partners.eyebrow || "Authorized Partnerships"}
                title={partners.title}
                description={partners.description}
              />

              <div
                className={`mx-auto grid grid-cols-1 sm:grid-cols-2 ${
                  partners.items.length <= 4
                    ? "max-w-[300px] sm:max-w-[600px] lg:max-w-[1160px] lg:grid-cols-4"
                    : "max-w-[300px] sm:max-w-[600px] lg:max-w-[880px] lg:grid-cols-3"
                } gap-x-6 gap-y-9 pt-5 items-stretch`}
              >
                {partners.items.map((partner) => {
                  const cardContent = (
                    <div className="service-hanging-card group relative flex flex-col items-center justify-center gap-3.5 text-center w-full h-full aspect-square rounded-[20px] p-5 pt-7">
                      <HangingCardChrome />

                      {partner.url && (
                        <span
                          aria-hidden="true"
                          className="absolute top-3.5 right-3.5 text-[#475569]/55 group-hover:text-[#8a302f] transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </span>
                      )}

                      <div className="relative w-full h-16 sm:h-[72px] shrink-0 flex items-center justify-center">
                        {partner.logo ? (
                          <Image
                            src={partner.logo}
                            alt={`${partner.name} emblem`}
                            fill
                            loading="eager"
                            className="service-hanging-card-logo object-contain"
                            sizes="(max-width: 640px) 260px, (max-width: 1024px) 260px, 240px"
                          />
                        ) : (
                          <div className="px-3.5 py-2.5 rounded-xl border border-[#8a302f]/20 bg-white/80 font-mono text-[11.5px] font-bold tracking-[0.06em] uppercase text-[#8a302f] leading-tight">
                            {partner.name}
                          </div>
                        )}
                      </div>

                      <div className="w-full">
                        {partner.category && (
                          <span className="block font-mono text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#8a302f] mb-1">
                            {partner.category}
                          </span>
                        )}
                        <h3 className="font-heading text-[14.5px] font-bold text-[#111827] group-hover:text-[#8a302f] transition-colors">
                          {partner.name}
                        </h3>
                        {partner.description && (
                          <p className="text-[12.5px] text-[#4b5563] mt-1 leading-relaxed">
                            {partner.description}
                          </p>
                        )}
                      </div>
                    </div>
                  );

                  return partner.url ? (
                    <Link
                      key={partner.name}
                      href={partner.url}
                      className="block w-full h-full aspect-square rounded-[20px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a302f] focus-visible:ring-offset-2"
                    >
                      {cardContent}
                    </Link>
                  ) : (
                    <div key={partner.name} className="w-full h-full aspect-square">
                      {cardContent}
                    </div>
                  );
                })}
              </div>
            </div>
          </Container>
        </Section>
      )}

      {/* ── 7. Industries Served (Mountain Squircle Cards matching /industries/) ── */}
      {industriesServed && industriesServed.items.length > 0 && (
        <Section
          id="industries"
          tone="light"
          className="!bg-[#ffffff] border-t border-black/[0.05]"
        >
          <Container>
            <div className="max-w-[1240px] mx-auto">
              <SectionHeading
                eyebrow={industriesServed.eyebrow || "Sectors"}
                title={industriesServed.title}
                description={industriesServed.description}
              />

              <div
                className={`grid grid-cols-1 sm:grid-cols-2 ${
                  industriesServed.items.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"
                } gap-6 items-stretch`}
              >
                {industriesServed.items.map((ind, idx) => {
                  const hasDedicatedPage = LIVE_INDUSTRY_SLUGS.has(ind.slug);
                  const indHref = hasDedicatedPage ? `/industries/${ind.slug}/` : "/industries/";
                  const indImage = INDUSTRY_IMAGES[ind.slug];

                  return (
                    <Link
                      key={ind.slug || idx}
                      href={indHref}
                      className="mountain-card group flex flex-col w-full h-full rounded-[34px] bg-[#ffffff] border border-[#e5e5e5] p-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a302f] focus-visible:ring-offset-4"
                    >
                      <div
                        className="mountain-shot is-cover relative w-full !h-auto aspect-[4/3] !rounded-[26px] overflow-hidden"
                        style={{ background: buildPastelTintBackground(idx) }}
                      >
                        <span
                          aria-hidden="true"
                          className="mountain-go"
                        >
                          <ArrowUpRight className="w-[15px] h-[15px]" strokeWidth={2.5} />
                        </span>

                        {indImage ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={indImage}
                            alt={ind.name}
                            loading="lazy"
                            className="cover-img"
                          />
                        ) : (
                          <div className="w-full h-full flex flex-col items-center justify-center text-[#525252]">
                            <Layers className="w-8 h-8 mb-1.5 opacity-75" />
                          </div>
                        )}
                      </div>

                      <div className="px-4 pt-5 pb-6 flex flex-col flex-1">
                        <h3 className="font-mono text-[12px] font-bold uppercase tracking-[0.06em] text-[#8a302f] mb-2">
                          {ind.name}
                        </h3>
                        {ind.description && (
                          <p className="text-[14.5px] font-medium text-[#171717] leading-[1.6] flex-1 mb-4">
                            {ind.description}
                          </p>
                        )}
                        <span className="mt-auto inline-flex items-center gap-1.5 text-[12.5px] font-bold text-[#171717] group-hover:text-[#8a302f] transition-colors">
                          <span>View {ind.name}</span>
                          <ChevronRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </Container>
        </Section>
      )}

      {/* ── 8. Related Services (Mountain Squircle Cards) ── */}
      {relatedServices && relatedServices.items.length > 0 && (
        <Section
          id="related-services"
          tone="light"
          className="!bg-[#ffffff] border-t border-black/[0.05]"
        >
          <Container>
            <div className="max-w-[1240px] mx-auto">
              <SectionHeading
                eyebrow={relatedServices.eyebrow || "Connected Disciplines"}
                title={relatedServices.title}
                description={relatedServices.description}
              />

              <div
                className={`grid grid-cols-1 ${
                  relatedServices.items.length === 2
                    ? "md:grid-cols-2 max-w-[840px] mx-auto"
                    : "md:grid-cols-3"
                } gap-7 items-stretch`}
              >
                {relatedServices.items.map((item, idx) => {
                  const itemHref = `/service/${item.slug}/`;
                  const visual = RELATED_SERVICE_IMAGES[item.slug];
                  const fallback = !visual ? getServiceHeroImage(item.slug, item.label) : undefined;
                  const baseImageSrc = visual?.src || fallback?.src;
                  const imageSrc = baseImageSrc ? resolveServiceCardThumbnail(item.slug, baseImageSrc) : resolveServiceCardThumbnail(item.slug, "");
                  const isWhiteCard =
                    isWhiteCutoutServiceCard(imageSrc) &&
                    !imageSrc?.endsWith("-cutout.png");
                  const isCutout = Boolean(
                    imageSrc &&
                      !isTexasServiceCoverImage(imageSrc) &&
                      (isWhiteCard ||
                        imageSrc.endsWith("-cutout.png") ||
                        visual?.cutout ||
                        (fallback && "fit" in fallback && fallback.fit === "contain") ||
                        imageSrc.endsWith(".png"))
                  );

                  return (
                    <Link
                      key={item.slug || idx}
                      href={itemHref}
                      className="mountain-card group flex flex-col w-full h-full rounded-[36px] sm:rounded-[42px] bg-[#ffffff] border border-[#e5e5e5] p-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a302f] focus-visible:ring-offset-4"
                    >
                      <div
                        className={`mountain-shot ${
                          isCutout ? "is-cutout" : "is-cover"
                        } relative w-full !h-auto aspect-[4/3] !rounded-[28px] sm:!rounded-[34px] overflow-hidden`}
                        style={{ background: buildPastelTintBackground(idx + 2) }}
                      >
                        <span aria-hidden="true" className="mountain-go">
                          <ArrowUpRight className="w-[15px] h-[15px]" strokeWidth={2.5} />
                        </span>

                        {imageSrc ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={imageSrc}
                            alt={item.label}
                            loading="lazy"
                            className={
                              isCutout
                                ? isWhiteCard
                                  ? "cutout-img cutout-multiply"
                                  : "cutout-img"
                                : "cover-img"
                            }
                          />
                        ) : (
                          <div className="w-full h-full flex flex-col items-center justify-center text-[#525252]">
                            <Layers className="w-8 h-8 mb-1.5 opacity-75" />
                          </div>
                        )}
                      </div>

                      <div className="px-5 pt-5 pb-6 sm:px-6 sm:pb-7 flex flex-col flex-1">
                        <h3 className="font-heading text-[18px] font-bold text-[#171717] group-hover:text-[#8a302f] transition-colors mb-2.5 leading-[1.3]">
                          {item.label}
                        </h3>
                        {item.description && (
                          <p className="text-[14.5px] text-[#171717] leading-[1.65] flex-1 mb-5">
                            {item.description}
                          </p>
                        )}
                        <div className="mt-auto pt-4 border-t border-black/[0.06] flex items-center justify-between text-[13px] font-bold text-[#8a302f]">
                          <span className="group-hover:underline underline-offset-4 decoration-[#8a302f]">
                            Explore {item.label}
                          </span>
                          <ChevronRight className="w-4 h-4 text-[#8a302f] transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </Container>
        </Section>
      )}

      {/* ── 9. Frequently Asked Questions (Exact Shared Product FAQ Component) ── */}
      {faq && faq.length > 0 && (
        <Section
          id="faq"
          tone="light"
          className="!bg-[#ffffff] !mt-0 !pt-8 border-t border-black/[0.05]"
        >
          <Container>
            <SectionHeading
              eyebrow="Frequently Asked Questions"
              title={`Questions About ${title}`}
            />
            <ServiceFaqAccordion items={faq} />
          </Container>
        </Section>
      )}

      {/* ── 10. CTA Card with Signature Top-Right Corner Peel (CTASection) ── */}
      <CTASection
        variant="white"
        eyebrow={ctaBanner?.eyebrow || "Ready to Discuss Your Requirements?"}
        title={ctaBanner?.title || "Consult Our Senior Engineering Specialists"}
        description={ctaBanner?.description || DEFAULT_CTA_DESCRIPTION}
        primaryCta={ctaBanner?.primaryCta || primaryCta}
        secondaryCta={ctaBanner?.secondaryCta || secondaryCta}
      />
    </div>
  );
}
