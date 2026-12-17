import {
  PRODUCT_PILLARS,
  normalizeProductPath,
  type ProductIconKey,
} from "@/lib/product-hierarchy";
import { INDUSTRIES_DATA } from "@/lib/industries/industries-data";
import {
  SOLUTION_MAIN_CATEGORIES,
  SOLUTIONS_CATALOG,
} from "@/lib/solutions-catalog";
import type { NavHierarchyIconKey } from "@/components/v3/productIcons";

export interface ProgressiveTier3Item {
  label: string;
  href: string;
  specHint?: string;
  image?: string;
}

export interface ProgressiveSubcategory {
  id: string;
  label: string;
  href: string;
  desc: string;
  iconKey: NavHierarchyIconKey;
  countLabel?: string;
  matchPaths: string[];
  items: ProgressiveTier3Item[];
}

export interface ProgressivePillar {
  id: string;
  title: string;
  shortTitle: string;
  badge: string;
  iconKey: NavHierarchyIconKey;
  subcategories: ProgressiveSubcategory[];
}

export interface ProgressiveMenuConfig {
  menuKey: "products" | "services" | "industries" | "solutions";
  col1Title: string;
  col1AriaLabel: string;
  defaultViewAllHref: string;
  defaultViewAllLabel: string;
  pillars: ProgressivePillar[];
}

const PRODUCTS_PROGRESSIVE_PILLARS: ProgressivePillar[] = PRODUCT_PILLARS.map((pillar) => ({
  id: pillar.id,
  title: pillar.title,
  shortTitle: pillar.shortTitle,
  badge: pillar.badge,
  iconKey: pillar.iconKey,
  subcategories: pillar.subcategories.map((sub) => ({
    id: sub.id,
    label: sub.label,
    href: sub.href,
    desc: sub.desc,
    iconKey: sub.iconKey,
    countLabel: sub.countLabel,
    matchPaths: sub.matchPaths,
    items: sub.featuredProducts.map((fp) => ({
      label: fp.label,
      href: fp.href,
      specHint: fp.specHint,
    })),
  })),
}));

const SERVICES_PROGRESSIVE_PILLARS: ProgressivePillar[] = [
  {
    id: "svc-flow-measurement",
    title: "Flow Measurement & Custody Transfer",
    shortTitle: "Flow Measurement",
    badge: "01 · Metering & Calibration",
    iconKey: "gauge",
    subcategories: [
      {
        id: "svc-flow-systems",
        label: "Systems, Skids & Config",
        href: "/service/flow-measurement-solutions/",
        desc: "Turnkey custody metering integration, upgrades, flow computers & startup support",
        iconKey: "boxes",
        countLabel: "6 Services",
        matchPaths: [
          "/service/flow-measurement-solutions/",
          "/service/metering-control-system-integration/",
          "/service/upgrade-of-metering-control-system/",
          "/service/flow-computer-configuration/",
          "/service/new-installation-design-and-commissioning/",
          "/service/commissioning-and-after-sales-support/",
        ],
        items: [
          {
            label: "Flow Measurement Overview",
            href: "/service/flow-measurement-solutions/",
            specHint: "CORE DISCIPLINE",
            image: "/images/services/TRAINING.jpg",
          },
          {
            label: "Metering Control System Integration",
            href: "/service/metering-control-system-integration/",
            specHint: "SKID & SCADA INTEGRATION",
            image: "/images/services/metering-control-integration.png",
          },
          {
            label: "Upgrade of Metering Control System",
            href: "/service/upgrade-of-metering-control-system/",
            specHint: "RETROFIT & MIGRATION",
            image: "/images/services/metering-upgrade.png",
          },
          {
            label: "Flow Computer Configuration",
            href: "/service/flow-computer-configuration/",
            specHint: "API MPMS · AGA · OIML",
            image: "/images/services/flow-computer.png",
          },
          {
            label: "New Installation Design & Commissioning",
            href: "/service/new-installation-design-and-commissioning/",
            specHint: "SIZING & DESIGN",
            image: "/images/services/20220524_110650-scaled.jpg",
          },
          {
            label: "Commissioning & After-Sales Support",
            href: "/service/commissioning-and-after-sales-support/",
            specHint: "FIELD LIFECYCLE",
            image: "/images/services/commissioning.png",
          },
        ],
      },
      {
        id: "svc-flow-calibration",
        label: "Calibration, Audits & Spares",
        href: "/service/flow-meter-calibration/",
        desc: "ISO 17025 meter calibration, uncertainty audits, helical repair & genuine parts",
        iconKey: "wrench",
        countLabel: "8 Services",
        matchPaths: [
          "/service/flow-meter-calibration/",
          "/flow-meter-calibration-services-kuwait/",
          "/service/validation-and-uncertainty-calculations/",
          "/service/audits-and-specialized-consultancy/",
          "/service/repair-upgrades-for-helical-flow-meters/",
          "/service/metering-expert-services/",
          "/service/genuine-spare-parts/",
          "/service/advanced-training/",
        ],
        items: [
          {
            label: "Flow Meter Calibration",
            href: "/service/flow-meter-calibration/",
            specHint: "ISO 17025 TRACEABLE",
            image: "/images/services/Banc-Calibr.jpg",
          },
          {
            label: "Flow Meter Calibration (Kuwait)",
            href: "/flow-meter-calibration-services-kuwait/",
            specHint: "REGIONAL PROVER FLEET",
            image: "/images/services/calibration.jpg",
          },
          {
            label: "Validation & Uncertainty Calculations",
            href: "/service/validation-and-uncertainty-calculations/",
            specHint: "AUDIT & METROLOGY",
            image: "/images/services/validation.jpg",
          },
          {
            label: "Audits & Specialized Consultancy",
            href: "/service/audits-and-specialized-consultancy/",
            specHint: "FISCAL COMPLIANCE",
            image: "/images/services/audits-1500x750-1.jpeg",
          },
          {
            label: "Repair & Upgrades (Helical Meters)",
            href: "/service/repair-upgrades-for-helical-flow-meters/",
            specHint: "OVERHAUL & REFURB",
            image: "/images/services/helical-repair.webp",
          },
          {
            label: "Metering Expert Services",
            href: "/service/metering-expert-services/",
            specHint: "SPECIALIST ENGINEERING",
            image: "/images/services/metering-experts.jpg",
          },
          {
            label: "Genuine Spare Parts",
            href: "/service/genuine-spare-parts/",
            specHint: "CRITICAL SPARES",
            image: "/images/services/spare-parts.png",
          },
          {
            label: "Advanced Metering Training",
            href: "/service/advanced-training/",
            specHint: "OPERATOR CERTIFICATION",
            image: "/images/services/TRAINING.jpg",
          },
        ],
      },
    ],
  },
  {
    id: "svc-inspection-testing",
    title: "Inspection & Testing (NDT)",
    shortTitle: "Inspection & Testing",
    badge: "02 · NDT, Mechanical & Integrity",
    iconKey: "shield",
    subcategories: [
      {
        id: "svc-ndt-core",
        label: "Non-Destructive Testing (NDT)",
        href: "/service/non-destructive-testing-ndt/",
        desc: "Conventional volumetric and surface weld/material examinations (UT, RT, MT, PT, VI)",
        iconKey: "activity",
        countLabel: "6 Pages",
        matchPaths: [
          "/service/inspection-testing/",
          "/service/non-destructive-testing-ndt/",
          "/service/ultrasonic-testing-ut/",
          "/service/radiographic-testing-rt/",
          "/service/magnetic-particle-inspection-mt/",
          "/service/liquid-penetrant-dye-penetrant-examination-pt/",
          "/service/visual-inspection-vi/",
        ],
        items: [
          {
            label: "Inspection & Testing Overview",
            href: "/service/inspection-testing/",
            specHint: "CORE DISCIPLINE",
            image: "/images/services/Usinage-2.jpg",
          },
          {
            label: "Non-Destructive Testing (NDT)",
            href: "/service/non-destructive-testing-ndt/",
            specHint: "ALL NDT METHODS",
            image: "/images/services/ndt.jpg",
          },
          {
            label: "Ultrasonic Testing (UT)",
            href: "/service/ultrasonic-testing-ut/",
            specHint: "WALL THICKNESS & FLAWS",
            image: "/images/services/Non-Destructive-Testing-NDT.jpg.webp",
          },
          {
            label: "Radiographic Testing (RT)",
            href: "/service/radiographic-testing-rt/",
            specHint: "X-RAY & GAMMA WELDS",
            image: "/images/services/rgt.webp",
          },
          {
            label: "Magnetic Particle Inspection (MT)",
            href: "/service/magnetic-particle-inspection-mt/",
            specHint: "SURFACE CRACK CHECK",
            image: "/images/services/Magnetic-Particle-Inspection.jpg",
          },
          {
            label: "Liquid / Dye Penetrant (PT)",
            href: "/service/liquid-penetrant-dye-penetrant-examination-pt/",
            specHint: "NON-POROUS SURFACES",
            image: "/images/services/PT.jpg",
          },
          {
            label: "Visual Inspection (VI)",
            href: "/service/visual-inspection-vi/",
            specHint: "ASNT CERTIFIED VISUAL",
            image: "/images/services/ndt.jpg",
          },
        ],
      },
      {
        id: "svc-specialized-ndt",
        label: "Specialized NDT & Asset Integrity",
        href: "/service/specialized-inspection-service/",
        desc: "PAUT, TOFD, ECT, MFL tank floor scans, PMI metallurgy & PWHT services",
        iconKey: "radio",
        countLabel: "11 Services",
        matchPaths: [
          "/service/specialized-inspection-service/",
          "/service/phased-array-ultrasonic-testing/",
          "/service/time-of-flight-diffraction/",
          "/service/eddy-current-testing/",
          "/service/magnetic-flux-leakage/",
          "/service/gamma-ray-pipe-crawler-inspection-systems/",
          "/service/videoscope/",
          "/service/metallurgical-services/",
          "/service/corrosion-control-services-2/",
          "/service/heat-treatment-services/",
          "/service/torque-tightening-bolt-tensioning/",
        ],
        items: [
          {
            label: "Specialized Inspection Overview",
            href: "/service/specialized-inspection-service/",
            specHint: "ADVANCED DIAGNOSTICS",
            image: "/images/services/phased-array.jpg",
          },
          {
            label: "Phased Array Ultrasonic (PAUT)",
            href: "/service/phased-array-ultrasonic-testing/",
            specHint: "HIGH-RES WELD IMAGING",
            image: "/images/services/phased-array.jpg",
          },
          {
            label: "Time of Flight Diffraction (TOFD)",
            href: "/service/time-of-flight-diffraction/",
            specHint: "CRACK TIP SIZING",
            image: "/images/services/time-of-flight-diffraction-tofd-ultrasonic-testing.jpg",
          },
          {
            label: "Eddy Current Testing (ECT)",
            href: "/service/eddy-current-testing/",
            specHint: "HEAT EXCHANGER TUBES",
            image: "/images/services/Eddy-Current-Testing.jpg",
          },
          {
            label: "Magnetic Flux Leakage (MFL)",
            href: "/service/magnetic-flux-leakage/",
            specHint: "TANK FLOOR & PIPELINE",
            image: "/images/services/Magnetic-Flux-Leakage.jpg",
          },
          {
            label: "Gamma Ray Pipe Crawler",
            href: "/service/gamma-ray-pipe-crawler-inspection-systems/",
            specHint: "INTERNAL PIPE WELDS",
            image: "/images/services/jme-her-pipeline-crawler-buggy-controller.webp",
          },
          {
            label: "Videoscope Remote Visual",
            href: "/service/videoscope/",
            specHint: "BORESCOPE INSPECTION",
            image: "/images/services/Videoscope.webp",
          },
          {
            label: "Metallurgical Services (PMI)",
            href: "/service/metallurgical-services/",
            specHint: "ALLOY VERIFICATION",
            image: "/images/services/Metallurgical-Services.jpg",
          },
          {
            label: "Corrosion Control Services",
            href: "/service/corrosion-control-services-2/",
            specHint: "INTEGRITY PROTECTION",
            image: "/images/services/maxresdefault.jpg",
          },
          {
            label: "Heat Treatment Services (PWHT)",
            href: "/service/heat-treatment-services/",
            specHint: "THERMAL STRESS RELIEF",
            image: "/images/services/Heat-Treatment-Services.jpeg",
          },
          {
            label: "Torque Tightening & Bolt Tensioning",
            href: "/service/torque-tightening-bolt-tensioning/",
            specHint: "FLANGE INTEGRITY",
            image: "/images/services/Gearwrench-Torque-Wrench.jpg",
          },
        ],
      },
      {
        id: "svc-mechanical-testing",
        label: "Mechanical Testing Lab",
        href: "/service/mechanical-testing/",
        desc: "Destructive laboratory tests for tensile, impact toughness, hardness & weld validation",
        iconKey: "layers",
        countLabel: "7 Pages",
        matchPaths: [
          "/service/mechanical-testing/",
          "/service/tensile-test/",
          "/service/impact-test/",
          "/service/hardness-test/",
          "/service/bend-test/",
          "/service/fracture-test/",
          "/service/macro-and-micro-test/",
        ],
        items: [
          {
            label: "Mechanical Testing Overview",
            href: "/service/mechanical-testing/",
            specHint: "ASTM / ISO LAB SUITE",
            image: "/images/services/mechanical-testing.jpg",
          },
          {
            label: "Tensile Test",
            href: "/service/tensile-test/",
            specHint: "YIELD & ULTIMATE STRENGTH",
            image: "/images/services/tensile-test2.jpg",
          },
          {
            label: "Impact Test (Charpy / Izod)",
            href: "/service/impact-test/",
            specHint: "NOTCH TOUGHNESS",
            image: "/images/services/charpy_impact_test.jpg",
          },
          {
            label: "Hardness Test",
            href: "/service/hardness-test/",
            specHint: "ROCKWELL · VICKERS · BRINELL",
            image: "/images/services/Hardness-Test.jpg",
          },
          {
            label: "Bend Test",
            href: "/service/bend-test/",
            specHint: "WELD DUCTILITY",
            image: "/images/services/Three_point_flexural_test-scaled.jpg",
          },
          {
            label: "Fracture Test",
            href: "/service/fracture-test/",
            specHint: "CRACK RESISTANCE",
            image: "/images/services/fracture-testing.jpg",
          },
          {
            label: "Macro & Micro Test",
            href: "/service/macro-and-micro-test/",
            specHint: "METALLOGRAPHY",
            image: "/images/services/Macro-and-Micro-Test.jpg",
          },
        ],
      },
      {
        id: "svc-lifting-facade",
        label: "Lifting, Anchors & Facade Testing",
        href: "/service/lifting-equipment-inspection/",
        desc: "Cranes & lifting gear certification, anchor pullout & building envelope tests",
        iconKey: "building",
        countLabel: "6 Tests",
        matchPaths: [
          "/service/lifting-equipment-inspection/",
          "/service/pullout-test/",
          "/service/exterior-windows-doors-curtain-wall-testing/",
          "/service/water-penetration-test/",
          "/service/air-permeability-test/",
          "/service/hose-test/",
        ],
        items: [
          {
            label: "Lifting Equipment Inspection",
            href: "/service/lifting-equipment-inspection/",
            specHint: "CRANES · HOISTS · ELEVATORS",
            image: "/images/services/lifting_eq_inspection.jpg",
          },
          {
            label: "Pullout Test (Bolts & Anchors)",
            href: "/service/pullout-test/",
            specHint: "STRUCTURAL LOAD TEST",
            image: "/images/services/ANCHORS-PULL-TESTING.jpg",
          },
          {
            label: "Exterior Curtain Wall & Window Testing",
            href: "/service/exterior-windows-doors-curtain-wall-testing/",
            specHint: "FACADE PERFORMANCE",
            image: "/images/services/water-penetration.png",
          },
          {
            label: "Water Penetration Test",
            href: "/service/water-penetration-test/",
            specHint: "ASTM E1105 CHECK",
            image: "/images/services/WATER-PENETRATION-TEST.jpg",
          },
          {
            label: "Air Permeability Test",
            href: "/service/air-permeability-test/",
            specHint: "ASTM E783 LEAKAGE",
            image: "/images/services/AIR-PERMEABILITY-TEST.jpg",
          },
          {
            label: "Hose Test Facade Water Check",
            href: "/service/hose-test/",
            specHint: "AAMA 501.2 SPRAY",
            image: "/images/services/HOSE-TEST.jpg",
          },
        ],
      },
    ],
  },
  {
    id: "svc-industrial-automation",
    title: "Industrial Automation & SCADA",
    shortTitle: "Industrial Automation",
    badge: "03 · PLC, DCS, SCADA & SIS",
    iconKey: "cpu",
    // Natural 2-column list — no forced synthetic 3rd column needed
    subcategories: [
      {
        id: "svc-auto-overview",
        label: "Industrial Process Automation",
        href: "/service/industrial-automation/",
        desc: "Turnkey PLC, DCS, SCADA & Safety Instrumented Systems (SIS)",
        iconKey: "cpu",
        matchPaths: ["/service/industrial-automation/"],
        items: [],
      },
      {
        id: "svc-auto-plant",
        label: "Process Plant Automation",
        href: "/service/plant-automation/",
        desc: "Integrated plant control, instrumentation & energy efficiency",
        iconKey: "workflow",
        matchPaths: ["/service/plant-automation/"],
        items: [],
      },
      {
        id: "svc-auto-upgrade",
        label: "Control System Integration & Upgrade",
        href: "/service/system-software-upgrade/",
        desc: "Legacy PLC/HMI migrations & live supervisory modernization",
        iconKey: "monitor",
        matchPaths: ["/service/system-software-upgrade/"],
        items: [],
      },
      {
        id: "svc-auto-commissioning",
        label: "Commissioning & Start-Up Support",
        href: "/service/commissioning-and-start-up-support/",
        desc: "Loop checks, FAT/SAT testing & safe hot commissioning",
        iconKey: "zap",
        matchPaths: ["/service/commissioning-and-start-up-support/"],
        items: [],
      },
      {
        id: "svc-auto-plc-scada",
        label: "PLC & SCADA Systems Integration",
        href: "/plc-scada-systems-integration/",
        desc: "Redundant process controllers, OPC UA telemetry & plant HMIs",
        iconKey: "sliders",
        matchPaths: ["/plc-scada-systems-integration/"],
        items: [],
      },
      {
        id: "svc-auto-pdm",
        label: "Predictive Maintenance & Monitoring",
        href: "/predictive-maintenance-condition-monitoring-gcc/",
        desc: "Vibration diagnostics & asset health across GCC plants",
        iconKey: "activity",
        matchPaths: ["/predictive-maintenance-condition-monitoring-gcc/"],
        items: [],
      },
    ],
  },
  {
    id: "svc-construction",
    title: "Construction & Fabrication",
    shortTitle: "Construction & E&I",
    badge: "04 · Steel, E&I & Access",
    iconKey: "hardhat",
    // Natural 2-column list — links directly to each real service page
    subcategories: [
      {
        id: "svc-con-overview",
        label: "Industrial Construction Overview",
        href: "/service/constructions/",
        desc: "Turnkey EPC steel fabrication, piping, civil & E&I execution",
        iconKey: "hardhat",
        matchPaths: ["/service/constructions/"],
        items: [],
      },
      {
        id: "svc-con-ei",
        label: "Electrical & Instrumentation Works",
        href: "/service/electrical-instrumentation-works/",
        desc: "Field instrument installation, tray routing & loop termination",
        iconKey: "zap",
        matchPaths: ["/service/electrical-instrumentation-works/"],
        items: [],
      },
      {
        id: "svc-con-steel-fab",
        label: "Steel Fabrication",
        href: "/service/steel-fabrication/",
        desc: "Skid frames, pipe racks & custom structural assemblies",
        iconKey: "wrench",
        matchPaths: ["/service/steel-fabrication/"],
        items: [],
      },
      {
        id: "svc-con-steel-erect",
        label: "Structural Steel Erection",
        href: "/service/structural-steel-erection/",
        desc: "Site crane rigging & heavy plant framework installation",
        iconKey: "building",
        matchPaths: ["/service/structural-steel-erection/"],
        items: [],
      },
      {
        id: "svc-con-cable",
        label: "HV/LV Cable Structure Supports",
        href: "/service/high-and-low-voltage-cable-steel-structure-supports/",
        desc: "Engineered overhead & trench cable steel support spans",
        iconKey: "layers",
        matchPaths: ["/service/high-and-low-voltage-cable-steel-structure-supports/"],
        items: [],
      },
      {
        id: "svc-con-handrail",
        label: "Hand Rail Fabrication",
        href: "/service/hand-rail-fabrication/",
        desc: "Safety guardrails & industrial platform accessways",
        iconKey: "shield",
        matchPaths: ["/service/hand-rail-fabrication/"],
        items: [],
      },
      {
        id: "svc-con-access",
        label: "Suspended Access Equipment",
        href: "/service/supply-and-installation-of-suspended-access-equipments/",
        desc: "BMU cradles, monorails & facade maintenance systems",
        iconKey: "boxes",
        matchPaths: ["/service/supply-and-installation-of-suspended-access-equipments/"],
        items: [],
      },
    ],
  },
];

function getIndustryIcon(slug: string): NavHierarchyIconKey {
  switch (slug) {
    case "oil-gas":
      return "flame";
    case "refinery":
      return "factory";
    case "petrochemicals":
      return "pipette";
    case "lng":
      return "snowflake";
    case "power-plant":
      return "zap";
    case "water-treatment":
      return "droplets";
    case "cement":
      return "building";
    case "metal-steel":
      return "layers";
    default:
      return "factory";
  }
}

function buildIndustrySectorNode(
  slug: string,
  subtitle: string
): ProgressiveSubcategory {
  const data = INDUSTRIES_DATA[slug];

  return {
    id: `ind-${slug}`,
    label: data?.name || slug,
    href: `/industries/${slug}/`,
    desc: subtitle,
    iconKey: getIndustryIcon(slug),
    matchPaths: [`/industries/${slug}/`],
    items: [],
  };
}

const INDUSTRIES_PROGRESSIVE_PILLARS: ProgressivePillar[] = [
  {
    id: "ind-energy-hydrocarbons",
    title: "Energy & Hydrocarbons",
    shortTitle: "Energy & Hydrocarbons",
    badge: "01 · Upstream, Midstream & Cryogenic",
    iconKey: "flame",
    subcategories: [
      buildIndustrySectorNode("oil-gas", "Wellhead metering & pipelines"),
      buildIndustrySectorNode("refinery", "Refining, blending & CEMS"),
      buildIndustrySectorNode("petrochemicals", "Polymer & process analyzers"),
      buildIndustrySectorNode("lng", "Cryogenic LNG & flare metering"),
    ],
  },
  {
    id: "ind-power-heavy",
    title: "Power & Heavy Industry",
    shortTitle: "Power & Heavy Industry",
    badge: "02 · Utilities, Water & Materials",
    iconKey: "zap",
    subcategories: [
      buildIndustrySectorNode("power-plant", "Generation metering & CEMS"),
      buildIndustrySectorNode("water-treatment", "Desalination, flow & SCADA"),
      buildIndustrySectorNode("cement", "Kiln emissions & dust control"),
      buildIndustrySectorNode("metal-steel", "Furnace monitoring & NDT"),
    ],
  },
];

const SOLUTION_SUBCATEGORY_DESCRIPTIONS: Record<string, string> = {
  "sub-custody-control": "Fiscal skids, TEXAFLOW supervisory control & metering cabinet upgrades",
  "sub-proving-sampling-loading": "Fixed/compact/mobile provers, ISO 3171 sampling & terminal batching",
  "sub-emissions-gas-quality": "Continuous stack CEMS emissions, process GC BTU & laser H2S/H2O",
  "sub-analyzer-packages": "Ex-certified GC shelters, SWAS boiler water racks & HVAC",
  "sub-process-automation": "Vendor-neutral PLC/SCADA/VFD engineering & multi-vendor migration",
  "sub-industrial-ai": "Anomaly detection, remaining-useful-life (RUL) & ESG dashboards",
  "sub-engineered-packages": "Chemical dosing skids, wellhead control panels, HIPPS & HPUs",
  "sub-control-rooms": "ISO 11064 ergonomic studies, 24/7 consoles, raised floors & AV/KVM",
  "sub-inspection-qa": "Inspection test plans, NDT, mechanical lab & equipment certification",
};

const SOLUTIONS_PROGRESSIVE_PILLARS: ProgressivePillar[] = SOLUTION_MAIN_CATEGORIES.map((group) => {
  const groupItems = SOLUTIONS_CATALOG.filter((item) => item.mainCategoryId === group.id);
  const subMap = new Map<string, typeof groupItems>();
  for (const item of groupItems) {
    const existing = subMap.get(item.subcategoryId);
    if (existing) existing.push(item);
    else subMap.set(item.subcategoryId, [item]);
  }

  const subcategories: ProgressiveSubcategory[] = Array.from(subMap.entries()).map(
    ([subId, children]) => {
      const lead = children[0];
      return {
        id: subId,
        label: lead.subcategoryTitle,
        href: lead.subcategoryHref,
        desc: SOLUTION_SUBCATEGORY_DESCRIPTIONS[subId] || group.description,
        iconKey: lead.iconKey,
        countLabel: `${children.length} ${children.length === 1 ? "Solution" : "Solutions"}`,
        matchPaths: children.flatMap((c) => [c.href, ...(c.extraMatchPaths || [])]),
        items: children.map((c) => ({
          label: c.label,
          href: c.href,
          specHint: c.greyTag,
          image: c.image,
        })),
      };
    }
  );

  return {
    id: group.id,
    title: group.title,
    shortTitle: group.shortTitle,
    badge: group.badge,
    iconKey: group.iconKey,
    subcategories,
  };
});

export const PROGRESSIVE_MENU_CONFIGS: Record<string, ProgressiveMenuConfig> = {
  Products: {
    menuKey: "products",
    col1Title: "Main Categories",
    col1AriaLabel: "Main Product Categories",
    defaultViewAllHref: "/products/",
    defaultViewAllLabel: "View All Products Catalog →",
    pillars: PRODUCTS_PROGRESSIVE_PILLARS,
  },
  Services: {
    menuKey: "services",
    col1Title: "Service Disciplines",
    col1AriaLabel: "Main Service Disciplines",
    defaultViewAllHref: "/services/",
    defaultViewAllLabel: "View All 60+ Services →",
    pillars: SERVICES_PROGRESSIVE_PILLARS,
  },
  Industries: {
    menuKey: "industries",
    col1Title: "Industry Sectors",
    col1AriaLabel: "Industry Sector Groups",
    defaultViewAllHref: "/industries/",
    defaultViewAllLabel: "View All Industry Sectors →",
    pillars: INDUSTRIES_PROGRESSIVE_PILLARS,
  },
  Solutions: {
    menuKey: "solutions",
    col1Title: "Solution Categories",
    col1AriaLabel: "Main Solution Categories",
    defaultViewAllHref: "/solutions/",
    defaultViewAllLabel: "Explore All 16 Solutions →",
    pillars: SOLUTIONS_PROGRESSIVE_PILLARS,
  },
};

export function getProgressiveMenuConfig(label: string): ProgressiveMenuConfig | null {
  return PROGRESSIVE_MENU_CONFIGS[label] || null;
}

export function findProgressivePillarForPath(
  pillars: ProgressivePillar[],
  pathname?: string | null
): ProgressivePillar | undefined {
  if (!pathname) return undefined;
  const norm = normalizeProductPath(pathname);
  return pillars.find((pillar) =>
    pillar.subcategories.some(
      (sub) =>
        norm === sub.href.split("#")[0] ||
        sub.matchPaths.some((mp) => norm === mp || norm.startsWith(mp)) ||
        sub.items.some((item) => item.href.split("#")[0] === norm)
    )
  );
}

// Re-export type for convenience if needed elsewhere
export type { ProductIconKey };
