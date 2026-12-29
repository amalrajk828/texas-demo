import type { Metadata } from "next";
import {
  PageHero,
  Section,
  Container,
  SectionHeading,
  CTASection,
} from "@/components/v3";
import ServiceFaqAccordion from "@/components/v3/service/ServiceFaqAccordion";
import { BreadcrumbJsonLd } from "@/components/schema/BreadcrumbJsonLd";
import { SpeakableJsonLd } from "@/components/schema/SpeakableJsonLd";
import { FaqPageJsonLd } from "@/components/schema/FaqPageJsonLd";
import { productsListingFaq } from "@/lib/pageFaqData";
import { products } from "@/lib/products";
import { PRODUCT_PILLARS, findPillarForPath } from "@/lib/product-hierarchy";
import ProductsPreviewSwitcher from "@/components/v3/product/ProductsPreviewSwitcher";
import type {
  Method1PillarCard,
  ProductPreviewItem,
} from "@/components/v3/product/products-preview-types";

export const metadata: Metadata = {
  title: "Flow Meters, Analyzers, PLCs & Industrial Automation Products",
  description:
    "Flow meters, analyzers, sensors, PLCs, SCADA, HMI panels, VFDs, AC servos, and custody metering systems engineered under the Texas Technical Services portfolio.",
  alternates: { canonical: "/products/" },
  openGraph: {
    title: "Flow Meters, Analyzers, PLCs & Industrial Automation Products",
    description:
      "Flow meters, analyzers, sensors, PLCs, SCADA, HMI panels, VFDs, AC servos, and custody metering systems engineered under the Texas Technical Services portfolio.",
    url: "/products/",
    images: [{ url: "/og-default.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Flow Meters, Analyzers, PLCs & Industrial Automation Products",
    description:
      "Flow meters, analyzers, sensors, PLCs, SCADA, HMI panels, VFDs, AC servos, and custody metering systems engineered under the Texas Technical Services portfolio.",
    images: ["/og-default.png"],
  },
  keywords: [
    "flow meters Kuwait",
    "industrial analyzers Kuwait",
    "PLC and SCADA products",
    "VFD and AC servo drives Kuwait",
    "HMI panels Kuwait",
    "SCADA telemetry Kuwait",
    "custody transfer metering skid",
    "industrial sensors and instrumentation",
    "process automation products GCC",
    "industrial automation hardware Kuwait",
  ],
};

const CATEGORIES = [
  {
    title: "Custody Metering Solutions",
    label: "Custody Transfer",
    statement: "High&#8209;accuracy <b>fiscal metering packages</b> for custody transfer of oil, gas, and LNG.",
    href: "/products/custody-metering-solutions/",
    image: "/images/product-photos/skid-custody-cutout.png",
    meta: "Fiscal Metering Skids",
  },
  {
    title: "Meter Provers & Calibration",
    label: "Fiscal Proving",
    statement: "<b>API MPMS Ch. 4.2</b> bidirectional, unidirectional, MagnaProve piston &amp; mobile provers.",
    href: "/products/provers/",
    image: "/images/services/Banc-Calibr.webp",
    meta: "Bidirectional · Piston · Mobile",
  },
  {
    title: "Auto Sampling & Blending",
    label: "ISO 3171 / API 8.2",
    statement: "<b>Jet-mix, in-line, fast-loop, LNG &amp; LACT</b> automatic sampling and ratio-blending packages.",
    href: "/products/sampling-systems/",
    image: "/images/services/metering.png",
    meta: "Samplers · BS&W · Blending",
  },
  {
    title: "Flow Meters",
    label: "Flow Measurement",
    statement: "<b>Precision flow measurement</b> instruments for liquids, gases, and flare applications.",
    href: "/products/flow-meters/",
    image: "/images/services/flow-measurement.jpg",
    meta: "Ultrasonic · Coriolis · Turbine",
  },
  {
    title: "Analyzers & CEMS",
    label: "Environmental Compliance",
    statement: "<b>Continuous emissions monitoring</b> systems, dust detection, and process gas analysis.",
    href: "/products/analyzers/",
    image: "/images/product-photos/37-cems-emission-analyzers.png",
    meta: "CEMS · Gas · Dust",
  },
  {
    title: "Control Room Interior & Console",
    label: "Control Room",
    statement: "<b>Ergonomic modular console</b> systems built for 24/7 mission&#8209;critical control centers.",
    href: "/products/control-room-interior-and-console/",
    image: "/images/control_room_interior_and_console/xlat/2.jpg",
    meta: "ISO 11064 Ergonomics",
  },
  {
    title: "Industrial Automation Systems",
    label: "Industrial Automation",
    statement: "<b>Turnkey DCS, safety instrumented</b> systems, IIoT gateways, BMS, and plant control cabinets.",
    href: "/products/industrial-automation/",
    image: "/images/services/automation.jpg",
    meta: "Turnkey DCS · SIS · Panels",
  },
  {
    title: "Industrial AI & Space AI",
    label: "Predictive Analytics",
    statement: "<b>Space AI &amp; MELSOFT Mailab</b> anomaly detection, predictive maintenance, and digital twins.",
    href: "/portfolio/industrial-ai/",
    image: "/images/services/DigitalOilAndGas-1 (1).webp",
    meta: "Predictive Maintenance · AI",
  },
  {
    title: "Field Instruments",
    label: "Field Instrumentation",
    statement: "<b>Pressure, temperature, and level</b> transmitters certified for hazardous environments.",
    href: "/products/field-instruments/",
    image: "/images/field_instruments/pressure_sensors/1.png",
    meta: "Pressure · Temp · Level",
  },
  {
    title: "Industrial Sensors",
    label: "Optical & Safety Sensors",
    statement: "<b>Optical detection</b>, safety light curtains, and industrial distance measurement systems.",
    href: "/products/sensors/",
    image: "/images/sensors/Photoelectric Sensors.png",
    meta: "Optical · Safety · Auto-ID",
  },
  {
    title: "PLC & Programmable Controllers",
    label: "PAC / PLC Controllers",
    statement: "<b>Modular and compact PLC systems</b> engineered for ultra&#8209;fast, reliable machine and process automation.",
    href: "/products/plc/",
    image: "/images/product-photos/41-plc-programmable-logic-controllers.png",
    meta: "PAC / PLC Controllers",
  },
  {
    title: "SCADA & IIoT Software",
    label: "SCADA & Telemetry",
    statement: "<b>Enterprise supervisory SCADA</b> software for real&#8209;time plant visualization, alarms, and telemetry.",
    href: "/products/iconics/",
    image: "/images/control_room_interior_and_console/xlat_cyber/1.jpg",
    meta: "SCADA & IIoT Systems",
  },
  {
    title: "Graphic Operator Panels (HMI)",
    label: "Industrial Touch HMIs",
    statement: "<b>Industrial graphic touch</b> screen interfaces with high&#8209;visibility operation and diagnostics.",
    href: "/products/got/",
    image: "/images/product-photos/42-hmi-operator-terminals.png",
    meta: "Touch HMIs",
  },
  {
    title: "Frequency Inverters (VFD)",
    label: "Drives & Motor Control",
    statement: "<b>Variable frequency drives</b> for energy&#8209;saving speed regulation and torque control.",
    href: "/products/frequency-inverter-vfd/",
    image: "/images/product-photos/43-variable-frequency-drives-vfd.png",
    meta: "Motor Inverters",
  },
  {
    title: "AC Servos & Motion",
    label: "Precision Motion Control",
    statement: "<b>High-precision AC servo drives</b> and servomotors engineered for accurate industrial positioning.",
    href: "/products/acservos/",
    image: "/images/product-photos/44-ac-servos-motion-control.png",
    meta: "Precision Motion",
  },
];

const PILLAR_HERO_IMAGES: Record<string, string> = {
  "flow-field-instrumentation": "/flow_metering_skid.jpg",
  "analyzers-industrial-sensors": "/cems.webp",
  "automation-scada-control": "/images/plc/MELSEC-iQ-R-Series.png",
  "drives-servo-motion": "/images/frequency-inverters/FR-A800.webp",
};

const STATS = [
  { value: "4", label: "Core Pillars" },
  { value: `${products.length}`, label: "Engineered Models" },
  { value: "100%", label: "Certified Systems" },
  { value: "Full", label: "Warranty & Support" },
];

export default function ProductsPage() {
  const faqItems = productsListingFaq;

  const productPreviews: ProductPreviewItem[] = products.map((p) => ({
    slug: p.slug,
    name: p.name,
    category: p.category,
    parentPath: p.parentPath,
    brand: p.brand,
    series: p.series,
    tagline: p.tagline,
    description: p.description,
    image: p.image,
    fluidPhase: p.fluidPhase,
    measurementType: p.measurementType,
    standards: (p.standards ?? []).slice(0, 4),
    industries: p.industries ?? [],
    keyApplications: (p.keyApplications ?? []).slice(0, 3),
    highlights: (p.specs ?? []).slice(0, 3).map((s) => ({
      label: s.parameter,
      value: s.value,
    })),
  }));

  const pillarCards: Method1PillarCard[] = PRODUCT_PILLARS.map((pillar) => {
    const count = products.filter(
      (p) => findPillarForPath(p.parentPath)?.id === pillar.id
    ).length;
    const catByHref = new Map(CATEGORIES.map((c) => [c.href, c]));
    const subLineLabels = pillar.topLevelCategoryPaths
      .map((href) => catByHref.get(href)?.title)
      .filter((t): t is string => Boolean(t));

    return {
      id: pillar.id,
      badge: pillar.badge,
      title: pillar.title,
      shortTitle: pillar.shortTitle,
      description: pillar.description,
      href: `/products/${pillar.id}/`,
      image: PILLAR_HERO_IMAGES[pillar.id] || "/flow_metering_skid.jpg",
      iconKey: pillar.iconKey,
      productCount: count,
      lineCount: pillar.topLevelCategoryPaths.length,
      subLineLabels,
    };
  });

  const categoryShortcuts = CATEGORIES.map((c) => ({
    title: c.title,
    href: c.href,
    meta: c.meta,
  }));

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", href: "/" },
          { name: "Products", href: "/products/" },
        ]}
      />
      <SpeakableJsonLd headline="Flow Meters, Analyzers, PLCs & Industrial Automation Products" />

      {/* ── 1. Page Hero ── */}
      <PageHero
        title="Industrial Automation & Measurement Products"
        subtitle="Integrated process instrumentation, custody transfer flow meters, analytical CEMS systems, and industrial control hardware engineered for Middle East plants."
        badge="Product Catalog"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/products/" },
        ]}
        stats={STATS}
        flatBg={true}
      />

      {/* ── 2. Product Catalog Layout Switcher (Original + Preview Modes) ── */}
      <Section tone="light" className="!bg-[#ffffff] !pt-8">
        <Container>
          <ProductsPreviewSwitcher
            categories={CATEGORIES}
            pillars={pillarCards}
            products={productPreviews}
            categoryShortcuts={categoryShortcuts}
          />
        </Container>
      </Section>

      {/* ── 3. Technical FAQ ── */}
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

      <FaqPageJsonLd items={productsListingFaq} />

      {/* ── 4. CTA Section ── */}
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
