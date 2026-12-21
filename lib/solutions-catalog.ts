import type { NavHierarchyIconKey } from "@/components/v3/productIcons";

export type SolutionMainCategoryId =
  | "metering-custody"
  | "analyzers-environment"
  | "automation-digital"
  | "packages-control-rooms-qa";

export interface SolutionCatalogEntry {
  id: string;
  slug: string;
  label: string;
  shortTitle: string;
  mainCategoryId: SolutionMainCategoryId;
  mainCategoryTitle: string;
  subcategoryId: string;
  subcategoryTitle: string;
  subcategoryHref: string;
  greyTag: string;
  href: string;
  iconKey: NavHierarchyIconKey;
  image: string;
  tagline: string;
  description: string;
  stats: { label: string; val: string }[];
  partnerLink?: {
    label: string;
    href: string;
  };
  extraMatchPaths?: string[];
}

export interface SolutionMainCategoryGroup {
  id: SolutionMainCategoryId;
  title: string;
  shortTitle: string;
  badge: string;
  iconKey: NavHierarchyIconKey;
  description: string;
}

export const SOLUTION_MAIN_CATEGORIES: SolutionMainCategoryGroup[] = [
  {
    id: "metering-custody",
    title: "Metering & Custody",
    shortTitle: "Metering & Custody",
    badge: "01 · Fiscal Systems & Terminals",
    iconKey: "gauge",
    description:
      "Complete custody transfer skids, TEXAFLOW supervisory control, prover verification, automatic sampling, and terminal loading systems.",
  },
  {
    id: "analyzers-environment",
    title: "Analyzers & Environment",
    shortTitle: "Analyzers & Environment",
    badge: "02 · Emissions, Gas Quality & Shelters",
    iconKey: "activity",
    description:
      "Continuous emission monitoring (CEMS), BTU/gas composition measurement, SWAS panels, and Zone-rated analyzer houses.",
  },
  {
    id: "automation-digital",
    title: "Automation & Digital",
    shortTitle: "Automation & Digital",
    badge: "03 · PLC/SCADA & Industrial AI",
    iconKey: "cpu",
    description:
      "Vendor-neutral process automation, multi-vendor legacy control upgrades, Plant Historians, and predictive Industrial AI platforms.",
  },
  {
    id: "packages-control-rooms-qa",
    title: "Packages, Control Rooms & QA",
    shortTitle: "Packages, Control Rooms & QA",
    badge: "04 · Engineered Skids, Consoles & Inspection",
    iconKey: "shield",
    description:
      "Chemical dosing skids, custom wellhead/HIPPS/HPU safety packages, ISO 11064 control rooms, and independent third-party QA inspection.",
  },
];

export const SOLUTIONS_CATALOG: SolutionCatalogEntry[] = [
  // ── 1. Metering & Custody ──────────────────────────────────────────────
  {
    id: "sol-custody-fiscal",
    slug: "custody-fiscal-metering",
    label: "Custody & Fiscal Metering",
    shortTitle: "Custody & Fiscal Metering",
    mainCategoryId: "metering-custody",
    mainCategoryTitle: "Metering & Custody",
    subcategoryId: "sub-custody-control",
    subcategoryTitle: "Custody & Control",
    subcategoryHref: "/solutions/#sub-custody-control",
    greyTag: "TURNKEY SYSTEMS",
    href: "/solutions/custody-fiscal-metering/",
    iconKey: "boxes",
    image: "/images/solutions/cutouts/01-custody-transfer-fiscal-metering-systems.png",
    tagline: "Liquid & Gas Custody Transfer Metering Packages",
    description:
      "End-to-end fiscal metering skids integrating flow meters, flow computers, provers, automatic sampling, and supervisory control from design through FAT and commissioning.",
    stats: [
      { label: "Compliance", val: "API MPMS · AGA · OIML R117" },
      { label: "Scope", val: "Skids, Computers, Provers & FAT" },
    ],
  },
  {
    id: "sol-texaflow",
    slug: "texaflow",
    label: "TEXAFLOW Metering Control",
    shortTitle: "TEXAFLOW Metering Control",
    mainCategoryId: "metering-custody",
    mainCategoryTitle: "Metering & Custody",
    subcategoryId: "sub-custody-control",
    subcategoryTitle: "Custody & Control",
    subcategoryHref: "/solutions/#sub-custody-control",
    greyTag: "SUPERVISORY CONTROL",
    href: "/solutions/texaflow/",
    iconKey: "gauge",
    image: "/images/solutions/cutouts/02-metering-control-system-texaflow.png",
    tagline: "Proprietary Custody Metering SCADA & Control",
    description:
      "TTS proprietary custody metering control and SCADA platform uniting real-time flow computer integration, automated proving sequences, multi-product batching, and API/OIML reports.",
    stats: [
      { label: "Standard", val: "API MPMS Ch. 4 & 21 / OIML R117" },
      { label: "Operation", val: "Automatic & Manual Redundant SCADA" },
    ],
  },
  {
    id: "sol-metering-upgrades",
    slug: "metering-control-upgrades",
    label: "Metering Control Upgrades",
    shortTitle: "Metering Control Upgrades",
    mainCategoryId: "metering-custody",
    mainCategoryTitle: "Metering & Custody",
    subcategoryId: "sub-custody-control",
    subcategoryTitle: "Custody & Control",
    subcategoryHref: "/solutions/#sub-custody-control",
    greyTag: "MIGRATION",
    href: "/solutions/metering-control-upgrades/",
    iconKey: "sliders",
    image: "/images/solutions/cutouts/03-metering-control-system-upgrades.png",
    tagline: "Brownfield Control & Flow Computer Modernization",
    description:
      "Zero-disruption upgrades replacing obsolete PLC/RTU hardware, migrating legacy flow computers, and modernizing HMI reporting to current fiscal audit standards.",
    stats: [
      { label: "Migration", val: "Hardware, Flow Computers & HMI" },
      { label: "Assurance", val: "Standards & Uncertainty Audit" },
    ],
  },
  {
    id: "sol-proving-calibration",
    slug: "proving-calibration",
    label: "Meter Proving & Calibration",
    shortTitle: "Meter Proving & Calibration",
    mainCategoryId: "metering-custody",
    mainCategoryTitle: "Metering & Custody",
    subcategoryId: "sub-proving-sampling-loading",
    subcategoryTitle: "Proving, Sampling & Loading",
    subcategoryHref: "/solutions/#sub-proving-sampling-loading",
    greyTag: "PROVERS · ISO 17025",
    href: "/solutions/proving-calibration/",
    iconKey: "wrench",
    image: "/images/solutions/cutouts/04-meter-proving-calibration-systems.png",
    tagline: "Fixed, Compact, Mobile Provers & Lab Calibration",
    description:
      "High-repeatability unidirectional and bidirectional sphere provers, compact piston provers, mobile proving units, automated proving control, and ISO 17025 calibration.",
    stats: [
      { label: "Prover Types", val: "Fixed, Compact & Mobile Units" },
      { label: "Accreditation", val: "ISO 17025 & API MPMS Ch. 4" },
    ],
  },
  {
    id: "sol-sampling-blending",
    slug: "sampling-blending",
    label: "Auto Sampling & Blending",
    shortTitle: "Auto Sampling & Blending",
    mainCategoryId: "metering-custody",
    mainCategoryTitle: "Metering & Custody",
    subcategoryId: "sub-proving-sampling-loading",
    subcategoryTitle: "Proving, Sampling & Loading",
    subcategoryHref: "/solutions/#sub-proving-sampling-loading",
    greyTag: "CRUDE & PRODUCTS",
    href: "/solutions/sampling-blending/",
    iconKey: "droplets",
    image: "/images/solutions/cutouts/05-automatic-sampling-blending-systems.png",
    tagline: "Representative Fiscal Sampling & Ratio Blending",
    description:
      "Flow-proportional jet-mix, in-line, and fast-loop automatic samplers with portable/stationary receivers, BS&W/density analyzers, and automated blending skids.",
    stats: [
      { label: "Compliance", val: "ISO 3171 / API MPMS Ch. 8.2" },
      { label: "Scope", val: "Samplers, Receivers & BS&W / Density" },
    ],
  },
  {
    id: "sol-loading-automation",
    slug: "loading-automation",
    label: "Loading & Unloading",
    shortTitle: "Loading & Unloading",
    mainCategoryId: "metering-custody",
    mainCategoryTitle: "Metering & Custody",
    subcategoryId: "sub-proving-sampling-loading",
    subcategoryTitle: "Proving, Sampling & Loading",
    subcategoryHref: "/solutions/#sub-proving-sampling-loading",
    greyTag: "TRUCK · RAIL · MARINE",
    href: "/solutions/loading-automation/",
    iconKey: "workflow",
    image: "/images/solutions/cutouts/06-loading-unloading-automation.png",
    tagline: "Automated Terminal Batching & Loading Skids",
    description:
      "Turnkey truck gantry, railcar, and marine jetty loading/unloading skids featuring preset batch controllers, additive dosing, grounding interlocks, and terminal management.",
    stats: [
      { label: "Modes", val: "Road Tankers, Rail & Marine Jetties" },
      { label: "Control", val: "Batch Controllers & TAS Integration" },
    ],
  },

  // ── 2. Analyzers & Environment ─────────────────────────────────────────
  {
    id: "sol-cems",
    slug: "cems",
    label: "Emission Monitoring (CEMS)",
    shortTitle: "Emission Monitoring (CEMS)",
    mainCategoryId: "analyzers-environment",
    mainCategoryTitle: "Analyzers & Environment",
    subcategoryId: "sub-emissions-gas-quality",
    subcategoryTitle: "Emissions & Gas Quality",
    subcategoryHref: "/solutions/#sub-emissions-gas-quality",
    greyTag: "COMPLIANCE",
    href: "/solutions/cems/",
    iconKey: "wind",
    image: "/images/solutions/cutouts/08-continuous-emission-monitoring-cems.png",
    tagline: "Continuous Stack Emission & Dust Compliance",
    description:
      "Complete CEMS packages combining multi-component gas analyzers, optical dust monitors, heated sample probes, air-conditioned shelters, and regulatory DAS reporting.",
    stats: [
      { label: "Compliance", val: "EPA 40 CFR · EN 14181 · GCC BAT" },
      { label: "Includes", val: "Gas Analyzers, Dust, Cabins & DAS" },
    ],
  },
  {
    id: "sol-gas-quality-energy",
    slug: "gas-quality-energy",
    label: "Gas Quality & Energy",
    shortTitle: "Gas Quality & Energy",
    mainCategoryId: "analyzers-environment",
    mainCategoryTitle: "Analyzers & Environment",
    subcategoryId: "sub-emissions-gas-quality",
    subcategoryTitle: "Emissions & Gas Quality",
    subcategoryHref: "/solutions/#sub-emissions-gas-quality",
    greyTag: "GC · LASER ANALYSIS",
    href: "/solutions/gas-quality-energy/",
    iconKey: "flame",
    image: "/images/solutions/cutouts/09-natural-gas-quality-energy-measurement.png",
    tagline: "Natural Gas Composition, BTU & Contaminant Analysis",
    description:
      "Online gas chromatographs, TDLAS/OA-ICOS laser analyzers for trace H2S, H2O, and CO2, and conditioning systems calculating calorific value and Wobbe Index.",
    stats: [
      { label: "Measurements", val: "BTU, Wobbe Index, H2S, H2O & CO2" },
      { label: "Standards", val: "ISO 6976 · GPA 2172 · ASTM" },
    ],
  },
  {
    id: "sol-analyzer-shelters",
    slug: "analyzer-shelters",
    label: "Analyzer Systems & Shelters",
    shortTitle: "Analyzer Systems & Shelters",
    mainCategoryId: "analyzers-environment",
    mainCategoryTitle: "Analyzers & Environment",
    subcategoryId: "sub-analyzer-packages",
    subcategoryTitle: "Analyzer Packages",
    subcategoryHref: "/solutions/#sub-analyzer-packages",
    greyTag: "SWAS · GC SHELTERS",
    href: "/solutions/analyzer-shelters/",
    iconKey: "building",
    image: "/images/solutions/cutouts/07-analyzer-systems-shelters.png",
    tagline: "Integrated Analyzer Houses, SWAS & Conditioning",
    description:
      "Turnkey climate-controlled analyzer shelters with fast-loop sample conditioning, GC houses, Steam & Water Analysis Systems (SWAS), water quality racks, and Zone HVAC.",
    stats: [
      { label: "Classification", val: "Zone 1 / Zone 2 Ex-Certified Cabins" },
      { label: "Systems", val: "GC Shelters, SWAS & Sample Conditioning" },
    ],
  },

  // ── 3. Automation & Digital ────────────────────────────────────────────
  {
    id: "sol-process-automation",
    slug: "process-automation",
    label: "Process Plant Automation",
    shortTitle: "Process Plant Automation",
    mainCategoryId: "automation-digital",
    mainCategoryTitle: "Automation & Digital",
    subcategoryId: "sub-process-automation",
    subcategoryTitle: "Process Automation",
    subcategoryHref: "/solutions/#sub-process-automation",
    greyTag: "PLC · SCADA · VFD",
    href: "/solutions/process-automation/",
    iconKey: "cpu",
    image: "/images/solutions/cutouts/10-process-plant-automation.png",
    tagline: "Vendor-Neutral PLC, HMI, Drive & SCADA Systems",
    description:
      "Turnkey process plant automation spanning PLC/DCS engineering, high-availability SCADA, HMI visualization, VFD motor drives, control panels, and custom plant reporting.",
    stats: [
      { label: "Scope", val: "PLC, HMI, VFD, SCADA & Reporting" },
      { label: "Safety", val: "SIS & Functional Control Enclosures" },
    ],
    partnerLink: {
      label: "Mitsubishi Electric",
      href: "/solutions/mitsubishi-electric/",
    },
    extraMatchPaths: ["/solutions/mitsubishi-electric/"],
  },
  {
    id: "sol-system-integration",
    slug: "system-integration",
    label: "Integration & Legacy Upgrades",
    shortTitle: "Integration & Legacy Upgrades",
    mainCategoryId: "automation-digital",
    mainCategoryTitle: "Automation & Digital",
    subcategoryId: "sub-process-automation",
    subcategoryTitle: "Process Automation",
    subcategoryHref: "/solutions/#sub-process-automation",
    greyTag: "MULTI-VENDOR",
    href: "/solutions/system-integration/",
    iconKey: "layers",
    image: "/images/solutions/cutouts/11-control-system-integration-legacy-upgrades.png",
    tagline: "Multi-Vendor Modernization, Historian & ISA-95",
    description:
      "Seamless legacy PLC/SCADA migrations, multi-vendor protocol bridging, high-speed Plant Historians, and ISA-95 enterprise connectivity with zero plant disruption.",
    stats: [
      { label: "Connectivity", val: "ISA-95 · OPC UA · Historians" },
      { label: "Scope", val: "Multi-Vendor PLC & SCADA Migration" },
    ],
  },
  {
    id: "sol-industrial-ai",
    slug: "industrial-ai",
    label: "AI & Predictive Maintenance",
    shortTitle: "AI & Predictive Maintenance",
    mainCategoryId: "automation-digital",
    mainCategoryTitle: "Automation & Digital",
    subcategoryId: "sub-industrial-ai",
    subcategoryTitle: "Industrial AI",
    subcategoryHref: "/solutions/#sub-industrial-ai",
    greyTag: "ASSET HEALTH",
    href: "/solutions/industrial-ai/",
    iconKey: "brain",
    image: "/images/solutions/cutouts/12-industrial-ai-predictive-maintenance.png",
    tagline: "Anomaly Detection, RUL & Energy / ESG Intelligence",
    description:
      "Industrial AI and machine learning platforms delivering multivariate anomaly detection, remaining-useful-life (RUL) forecasting, digital twin tuning, and ESG energy tracking.",
    stats: [
      { label: "Impact", val: "Up to 50% Lower Unplanned Downtime" },
      { label: "Modules", val: "Anomaly AI, RUL & ESG Dashboards" },
    ],
    partnerLink: {
      label: "Space AI",
      href: "/solutions/space-ai/",
    },
    extraMatchPaths: ["/solutions/space-ai/"],
  },

  // ── 4. Packages, Control Rooms & QA ────────────────────────────────────
  {
    id: "sol-chemical-injection",
    slug: "chemical-injection",
    label: "Chemical Injection Packages",
    shortTitle: "Chemical Injection Packages",
    mainCategoryId: "packages-control-rooms-qa",
    mainCategoryTitle: "Packages, Control Rooms & QA",
    subcategoryId: "sub-engineered-packages",
    subcategoryTitle: "Engineered Packages",
    subcategoryHref: "/solutions/#sub-engineered-packages",
    greyTag: "DOSING SKIDS",
    href: "/solutions/chemical-injection/",
    iconKey: "pipette",
    image: "/images/solutions/cutouts/15-chemical-injection-packages.png",
    tagline: "Precision Chemical Dosing & Flow Metering Skids",
    description:
      "Self-contained chemical dosing skids pairing low-flow positive displacement/Coriolis meters, high-pressure dosing pumps, tanks, and automated PLC ratio controls.",
    stats: [
      { label: "Service", val: "Corrosion, Scale & Demulsifier Dosing" },
      { label: "Assembly", val: "Skid-Mounted Pumps, Meters & PLC" },
    ],
  },
  {
    id: "sol-engineered-packages",
    slug: "engineered-packages",
    label: "WHCP, HIPPS & HPU",
    shortTitle: "WHCP, HIPPS & HPU",
    mainCategoryId: "packages-control-rooms-qa",
    mainCategoryTitle: "Packages, Control Rooms & QA",
    subcategoryId: "sub-engineered-packages",
    subcategoryTitle: "Engineered Packages",
    subcategoryHref: "/solutions/#sub-engineered-packages",
    greyTag: "UP TO SIL 3",
    href: "/solutions/engineered-packages/",
    iconKey: "sliders",
    image: "/images/solutions/cutouts/16-engineered-packages.png",
    tagline: "Wellhead Control Panels, HIPPS & Hydraulic Power",
    description:
      "Custom-engineered mechanical, hydraulic, and safety control packages covering single/multi-well WHCPs, High Integrity Pressure Protection (HIPPS), and HPUs up to SIL 3 scope.",
    stats: [
      { label: "Packages", val: "WHCP, HIPPS & Hydraulic Power Units" },
      { label: "Integrity", val: "Engineered Up to SIL 3 Scope*" },
    ],
  },
  {
    id: "sol-turnkey-control-rooms",
    slug: "turnkey-control-rooms",
    label: "Turnkey Control Rooms",
    shortTitle: "Turnkey Control Rooms",
    mainCategoryId: "packages-control-rooms-qa",
    mainCategoryTitle: "Packages, Control Rooms & QA",
    subcategoryId: "sub-control-rooms",
    subcategoryTitle: "Control Rooms",
    subcategoryHref: "/solutions/#sub-control-rooms",
    greyTag: "ISO 11064",
    href: "/solutions/turnkey-control-rooms/",
    iconKey: "monitor",
    image: "/images/solutions/cutouts/13-turnkey-control-rooms.png",
    tagline: "Mission-Critical Control Centers & Command Suites",
    description:
      "Complete design, build, and maintenance of ISO 11064 control rooms — ergonomic studies, 24/7 consoles, raised floors, ceilings, acoustics, lighting, video walls, AV/KVM, and HVAC.",
    stats: [
      { label: "Ergonomics", val: "ISO 11064 Human Factors Study" },
      { label: "Fit-Out", val: "Consoles, Floors, Video Wall & HVAC" },
    ],
    partnerLink: {
      label: "PWS Floor Solutions",
      href: "/solutions/pws-floor-solutions/",
    },
    extraMatchPaths: [
      "/solutions/pws-floor-solutions/",
      "/products/control-room-interior-and-console/",
    ],
  },
  {
    id: "sol-inspection-qa",
    slug: "inspection-qa",
    label: "Third-Party Inspection & QA",
    shortTitle: "Third-Party Inspection & QA",
    mainCategoryId: "packages-control-rooms-qa",
    mainCategoryTitle: "Packages, Control Rooms & QA",
    subcategoryId: "sub-inspection-qa",
    subcategoryTitle: "Inspection & QA",
    subcategoryHref: "/solutions/#sub-inspection-qa",
    greyTag: "NDT · CERTIFICATION",
    href: "/solutions/inspection-qa/",
    iconKey: "shield",
    image: "/images/solutions/cutouts/14-third-party-inspection-quality-assurance.png",
    tagline: "Independent QA Plans, NDT, Material Lab & Witnessing",
    description:
      "Impartial third-party quality assurance encompassing ITP execution, conventional and specialized NDT, mechanical testing laboratories, and regulatory equipment certification.",
    stats: [
      { label: "Disciplines", val: "NDT, PAUT/TOFD & Mechanical Lab" },
      { label: "Governance", val: "ITP Execution & Witness Certification" },
    ],
  },
];

export interface SolutionSubcategoryGroup {
  id: string;
  label: string;
  mainCategoryId: SolutionMainCategoryId;
  iconKey: NavHierarchyIconKey;
  count: number;
}

export const SOLUTION_SUBCATEGORIES: SolutionSubcategoryGroup[] = (() => {
  const map = new Map<string, SolutionSubcategoryGroup>();
  for (const entry of SOLUTIONS_CATALOG) {
    const existing = map.get(entry.subcategoryId);
    if (existing) {
      existing.count += 1;
    } else {
      map.set(entry.subcategoryId, {
        id: entry.subcategoryId,
        label: entry.subcategoryTitle,
        mainCategoryId: entry.mainCategoryId,
        iconKey: entry.iconKey,
        count: 1,
      });
    }
  }
  return Array.from(map.values());
})();

export const SOLUTION_SUBCATEGORY_PARENT_MAP: Record<string, SolutionMainCategoryId> =
  Object.fromEntries(
    SOLUTION_SUBCATEGORIES.map((sub) => [sub.id, sub.mainCategoryId])
  ) as Record<string, SolutionMainCategoryId>;

export function getSolutionsByCategory(categoryId: SolutionMainCategoryId): SolutionCatalogEntry[] {
  return SOLUTIONS_CATALOG.filter((item) => item.mainCategoryId === categoryId);
}
