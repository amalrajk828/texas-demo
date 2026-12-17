import type { Metadata } from "next";
import {
  PageHero,
  Section,
  Container,
  SectionHeading,
  CTASection,
} from "@/components/v3";
import HangingStatCards from "@/components/v3/service/HangingStatCards";
import ServiceFaqAccordion from "@/components/v3/service/ServiceFaqAccordion";
import SolutionsHubCatalog from "@/components/v3/solution/SolutionsHubCatalog";
import { BreadcrumbJsonLd } from "@/components/schema/BreadcrumbJsonLd";
import { SpeakableJsonLd } from "@/components/schema/SpeakableJsonLd";
import { FaqPageJsonLd } from "@/components/schema/FaqPageJsonLd";
import { solutionsFaq } from "@/lib/pageFaqData";

export const metadata: Metadata = {
  title: "Industrial Solutions — Metering, Analyzers, Automation & Turnkey Packages",
  description:
    "Explore 16 integrated industrial engineering solutions from Texas Technical Services: custody transfer & fiscal metering, TEXAFLOW SCADA, CEMS, gas quality analysis, process automation, Industrial AI, WHCP/HIPPS/HPU packages, ISO 11064 control rooms, and third-party QA.",
  alternates: { canonical: "/solutions/" },
  openGraph: {
    title: "Industrial Solutions — Texas Technical Services",
    description:
      "Turnkey custody metering, analyzers, automation, engineered packages, control rooms, and QA solutions for energy and heavy process industries across Kuwait and the GCC.",
    url: "/solutions/",
    images: [{ url: "/og-default.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Industrial Solutions — Texas Technical Services",
    description:
      "16 turnkey engineering solutions spanning custody metering, CEMS & analyzers, automation & AI, engineered skids, ISO 11064 control rooms, and NDT QA.",
    images: ["/og-default.png"],
  },
  keywords: [
    "industrial solutions Kuwait",
    "custody transfer fiscal metering systems",
    "TEXAFLOW metering control",
    "CEMS continuous emission monitoring",
    "process plant automation SCADA",
    "industrial AI predictive maintenance",
    "turnkey control rooms ISO 11064",
    "engineered packages WHCP HIPPS HPU",
    "automatic crude sampling blending",
  ],
};

const STATS = [
  { value: "16", label: "Engineered Solutions" },
  { value: "4", label: "Core Business Domains" },
  { value: "API / ISO", label: "Fiscal & QA Compliance" },
  { value: "Turnkey", label: "Design, FAT & SAT" },
];

export default function SolutionsPage() {
  return (
    <div className="min-h-screen bg-[#ffffff] font-sans antialiased text-[#1a1a1a]">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", href: "/" },
          { name: "Solutions", href: "/solutions/" },
        ]}
      />
      <SpeakableJsonLd headline="Industrial Solutions — Metering, Analyzers, Automation & Turnkey Packages" />
      <FaqPageJsonLd items={solutionsFaq} />

      {/* ── 1. Page Hero + Hanging Stat Cards ── */}
      <PageHero
        title="Turnkey Industrial Engineering Solutions"
        subtitle="Integrated custody transfer metering, analytical houses, vendor-neutral plant automation, custom safety skids, ISO 11064 command centers, and accredited QA execution across the GCC."
        category="Solutions Architecture"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Solutions" }]}
        primaryCta={{ label: "Request Engineering Scope", href: "/contacts/" }}
        secondaryCta={{ label: "Explore 16 Solutions", href: "#all-solutions" }}
        flatBg={true}
        className="!pb-8 sm:!pb-10"
      />

      <section aria-label="Solutions portfolio highlights" className="w-full bg-[#ffffff] pb-10 sm:pb-12">
        <Container>
          <HangingStatCards stats={STATS} className="!mb-0" />
        </Container>
      </section>

      {/* ── 2. All 16 Solutions Grouped by Business Domain ── */}
      <Section tone="light" className="cap-section--pinned">
        <Container>
          <SectionHeading
            eyebrow="Complete Solutions Portfolio"
            title="16 Integrated Systems Across Four Domains"
            description="Every engineering solution spans lifecycle execution — from specification, process integration, and FAT testing to on-site commissioning and long-term maintenance."
            align="center"
            className="mb-10 sm:mb-12"
          />

          <SolutionsHubCatalog />
        </Container>
      </Section>

      {/* ── 3. FAQ Section ── */}
      <Section tone="white">
        <Container>
          <SectionHeading
            eyebrow="Solutions FAQ"
            title="Questions About Our Engineering Solutions"
            description="Technical guidance across fiscal custody systems, emissions compliance, multi-vendor automation migrations, and turnkey fit-outs."
            align="center"
          />
          <div className="max-w-[840px] mx-auto mt-10">
            <ServiceFaqAccordion items={solutionsFaq} />
          </div>
        </Container>
      </Section>

      {/* ── 4. Peel-Corner Closing CTA ── */}
      <CTASection
        variant="white"
        eyebrow="Engineering Consultation"
        title="Need a Custom Integrated Package?"
        description="Connect directly with our lead engineers in Kuwait and Dubai to scope custody skids, analyzer shelters, plant automation, or turnkey command rooms."
        primaryCta={{ label: "Contact Engineering Team", href: "/contacts/" }}
        secondaryCta={{ label: "Request RFQ Quote", href: "/contacts/" }}
      />
    </div>
  );
}
