import type { NavHierarchyIconKey } from "@/components/v3/productIcons";
import { resolveServiceCardThumbnail } from "@/lib/services/service-image-overrides";

export type ServiceMainCategoryId =
  | "flow-measurement-calibration"
  | "inspection-testing"
  | "automation-engineering"
  | "support-lifecycle";

export interface ServiceCatalogEntry {
  id: string;
  slug: string;
  label: string;
  mainCategoryId: ServiceMainCategoryId;
  mainCategoryTitle: string;
  subcategoryId: string;
  subcategoryTitle: string;
  subcategoryHref: string;
  greyTag: string;
  href: string;
  iconKey: NavHierarchyIconKey;
  image: string;
  description: string;
  industries: string[];
  extraMatchPaths?: string[];
}

export interface ServiceMainCategoryGroup {
  id: ServiceMainCategoryId;
  title: string;
  shortTitle: string;
  badge: string;
  iconKey: NavHierarchyIconKey;
  description: string;
}

export const SERVICE_MAIN_CATEGORIES: ServiceMainCategoryGroup[] = [
  {
    id: "flow-measurement-calibration",
    title: "Flow Measurement & Calibration",
    shortTitle: "Flow & Calibration",
    badge: "01 · Metering & ISO 17025 Lab",
    iconKey: "gauge",
    description:
      "Custody transfer flow metering integration, flow computer configuration, accredited ISO 17025 lab calibration, and mobile proving services.",
  },
  {
    id: "inspection-testing",
    title: "Inspection & Testing",
    shortTitle: "Inspection & Testing",
    badge: "02 · Independent QA & NDT",
    iconKey: "shield",
    description:
      "Independent third-party inspection, QA/QC consultancy, conventional & phased array NDT, and ISO-accredited mechanical testing.",
  },
  {
    id: "automation-engineering",
    title: "Automation & Engineering",
    shortTitle: "Automation & Sites",
    badge: "03 · PLC/SCADA & Commissioning",
    iconKey: "cpu",
    description:
      "Multi-vendor PLC programming, SCADA/HMI development, custom reporting, IEC 61439 panel building, and full site commissioning.",
  },
  {
    id: "support-lifecycle",
    title: "Support & Lifecycle",
    shortTitle: "Support & Lifecycle",
    badge: "04 · Spares, AMC & Monitoring",
    iconKey: "wrench",
    description:
      "24/7 Kuwait & UAE technical support, operator training, OEM spare parts, prover retrofits, diaphragm seal filling, and AMC lifecycle care.",
  },
];

export const SERVICE_SUBCATEGORY_DESCRIPTIONS: Record<string, string> = {
  "sub-flow-measurement-services":
    "Metering control skids, migrations, flow computers, audits & mobile proving",
  "sub-flow-calibration-lab":
    "ISO 17025 accredited calibration, real-fluid testing, certification & overhaul",
  "sub-inspection-testing":
    "Third-party inspection, QA consultancy, NDT, PAUT & mechanical testing",
  "sub-industrial-automation-services":
    "PLC programming, SCADA/HMI, MIS reporting, upgrades & control panels",
  "sub-site-commissioning":
    "Engineering design, field installation, loop checking, SAT & ergonomic studies",
  "sub-support-training":
    "24/7 regional support in Kuwait & UAE, operator training & firmware upgrades",
  "sub-spare-parts-repair":
    "OEM spare parts supply, legacy prover drive retrofits & diaphragm seal filling",
  "sub-premium-options":
    "Preventive AMC agreements, 10-year control room lifecycle & remote telemetry",
};

const RAW_SERVICES_CATALOG: ServiceCatalogEntry[] = [
  // ── 1A. Flow Measurement & Calibration → Flow Measurement Services (8) ──
  {
    id: "svc-metering-control-integration",
    slug: "metering-control-system-integration",
    label: "Metering Control System Integration",
    mainCategoryId: "flow-measurement-calibration",
    mainCategoryTitle: "Flow Measurement & Calibration",
    subcategoryId: "sub-flow-measurement-services",
    subcategoryTitle: "Flow Measurement Services",
    subcategoryHref: "/service/flow-measurement-solutions/",
    greyTag: "TEXAFLOW · SCADA",
    href: "/service/metering-control-system-integration/",
    iconKey: "cpu",
    image: "/images/services/metering-control-integration.png",
    description:
      "Development and integration of custody transfer flow metering control systems powered by TEXAFLOW supervisory SCADA.",
    industries: ["Oil & Gas", "Refinery", "LNG", "Pipelines", "Terminals & Depots", "Aviation Fuel"],
  },
  {
    id: "svc-metering-control-upgrade",
    slug: "upgrade-of-metering-control-system",
    label: "Metering Control System Upgrade",
    mainCategoryId: "flow-measurement-calibration",
    mainCategoryTitle: "Flow Measurement & Calibration",
    subcategoryId: "sub-flow-measurement-services",
    subcategoryTitle: "Flow Measurement Services",
    subcategoryHref: "/service/flow-measurement-solutions/",
    greyTag: "MIGRATION",
    href: "/service/upgrade-of-metering-control-system/",
    iconKey: "workflow",
    image: "/images/services/metering-upgrade.png",
    description:
      "Upgrading existing custody metering control systems, PLCs, and legacy flow computers to current API/OIML standards.",
    industries: ["Oil & Gas", "Refinery", "LNG", "Pipelines", "Terminals & Depots", "Aviation Fuel"],
  },
  {
    id: "svc-flow-computer-config",
    slug: "flow-computer-configuration",
    label: "Flow Computer Configuration",
    mainCategoryId: "flow-measurement-calibration",
    mainCategoryTitle: "Flow Measurement & Calibration",
    subcategoryId: "sub-flow-measurement-services",
    subcategoryTitle: "Flow Measurement Services",
    subcategoryHref: "/service/flow-measurement-solutions/",
    greyTag: "API · AGA · OIML",
    href: "/service/flow-computer-configuration/",
    iconKey: "activity",
    image: "/images/services/flow-computer.png",
    description:
      "Configuration to API MPMS, AGA, ISO, NTEP, and OIML standards with seamless integration into plant control systems.",
    industries: ["Oil & Gas", "Refinery", "LNG", "Pipelines", "Terminals & Depots", "Aviation Fuel", "Power Plant"],
  },
  {
    id: "svc-helical-repair",
    slug: "repair-upgrades-for-helical-flow-meters",
    label: "Helical Flow Meter Repair & Upgrades",
    mainCategoryId: "flow-measurement-calibration",
    mainCategoryTitle: "Flow Measurement & Calibration",
    subcategoryId: "sub-flow-measurement-services",
    subcategoryTitle: "Flow Measurement Services",
    subcategoryHref: "/service/flow-measurement-solutions/",
    greyTag: "TZN · TLM",
    href: "/service/repair-upgrades-for-helical-flow-meters/",
    iconKey: "wrench",
    image: "/images/services/helical-repair.webp",
    description:
      "Preventive and corrective maintenance, performance and failure analysis, and OEM upgrades for helical flow meters.",
    industries: ["Oil & Gas", "Refinery", "LNG", "Pipelines", "Terminals & Depots", "Aviation Fuel"],
  },
  {
    id: "svc-metering-audits",
    slug: "audits-and-specialized-consultancy",
    label: "Metering Audits & Specialized Consultancy",
    mainCategoryId: "flow-measurement-calibration",
    mainCategoryTitle: "Flow Measurement & Calibration",
    subcategoryId: "sub-flow-measurement-services",
    subcategoryTitle: "Flow Measurement Services",
    subcategoryHref: "/service/flow-measurement-solutions/",
    greyTag: "AUDITS",
    href: "/service/audits-and-specialized-consultancy/",
    iconKey: "shield",
    image: "/images/services/audits-1500x750-1.jpeg",
    description:
      "Regulatory and standards compliance audits plus specialized technical consultancy for custody metering skid systems.",
    industries: ["Oil & Gas", "Refinery", "LNG", "Pipelines", "Terminals & Depots", "Aviation Fuel"],
  },
  {
    id: "svc-validation-uncertainty",
    slug: "validation-and-uncertainty-calculations",
    label: "Validation & Uncertainty Calculations",
    mainCategoryId: "flow-measurement-calibration",
    mainCategoryTitle: "Flow Measurement & Calibration",
    subcategoryId: "sub-flow-measurement-services",
    subcategoryTitle: "Flow Measurement Services",
    subcategoryHref: "/service/flow-measurement-solutions/",
    greyTag: "GUM",
    href: "/service/validation-and-uncertainty-calculations/",
    iconKey: "layers",
    image: "/images/services/validation.jpg",
    description:
      "GUM/ISO 5168 measurement uncertainty assessment and reduction for verifiable fiscal metering system validation.",
    industries: ["Oil & Gas", "Refinery", "LNG", "Pipelines", "Terminals & Depots", "Aviation Fuel"],
  },
  {
    id: "svc-on-site-proving",
    slug: "on-site-meter-proving",
    label: "On-Site Meter Proving & Calibration",
    mainCategoryId: "flow-measurement-calibration",
    mainCategoryTitle: "Flow Measurement & Calibration",
    subcategoryId: "sub-flow-measurement-services",
    subcategoryTitle: "Flow Measurement Services",
    subcategoryHref: "/service/flow-measurement-solutions/",
    greyTag: "MOBILE PROVERS",
    href: "/service/on-site-meter-proving/",
    iconKey: "gauge",
    image: "/images/services/calibration.jpg",
    description:
      "On-site field verification of custody meters using mobile provers and traceable master references without shutting down terminals.",
    industries: ["Oil & Gas", "Refinery", "LNG", "Pipelines", "Terminals & Depots", "Aviation Fuel"],
    extraMatchPaths: ["/flow-meter-calibration-services-kuwait/"],
  },
  {
    id: "svc-metering-experts",
    slug: "metering-expert-services",
    label: "Metering Expert Services",
    mainCategoryId: "flow-measurement-calibration",
    mainCategoryTitle: "Flow Measurement & Calibration",
    subcategoryId: "sub-flow-measurement-services",
    subcategoryTitle: "Flow Measurement Services",
    subcategoryHref: "/service/flow-measurement-solutions/",
    greyTag: "ENGINEERS",
    href: "/service/metering-expert-services/",
    iconKey: "boxes",
    image: "/images/services/metering-experts.jpg",
    description:
      "Dedicated specialist custody metering engineers supporting field operation, fiscal reconciliation, and skid optimization.",
    industries: ["Oil & Gas", "Refinery", "LNG", "Pipelines", "Terminals & Depots", "Aviation Fuel"],
  },

  // ── 1B. Flow Measurement & Calibration → Flow Calibration Laboratory (9) ──
  {
    id: "svc-accredited-calibration",
    slug: "flow-meter-calibration",
    label: "Accredited Flow Meter Calibration",
    mainCategoryId: "flow-measurement-calibration",
    mainCategoryTitle: "Flow Measurement & Calibration",
    subcategoryId: "sub-flow-calibration-lab",
    subcategoryTitle: "Flow Calibration Laboratory",
    subcategoryHref: "/service/flow-meter-calibration/",
    greyTag: "ISO 17025",
    href: "/service/flow-meter-calibration/",
    iconKey: "gauge",
    image: "/images/services/Banc-Calibr.jpg",
    description:
      "ISO / IEC 17025 (COFRAC / ILAC) accredited calibration of liquid flowmeters of all brands with uncertainty up to ±0.1%.",
    industries: ["Oil & Gas", "Refinery", "LNG", "Pipelines", "Terminals & Depots", "Aviation Fuel", "Petrochemicals", "Chemicals"],
  },
  {
    id: "svc-real-conditions-cal",
    slug: "real-conditions-calibration",
    label: "Real-Conditions Calibration",
    mainCategoryId: "flow-measurement-calibration",
    mainCategoryTitle: "Flow Measurement & Calibration",
    subcategoryId: "sub-flow-calibration-lab",
    subcategoryTitle: "Flow Calibration Laboratory",
    subcategoryHref: "/service/flow-meter-calibration/",
    greyTag: "REAL FLUIDS",
    href: "/service/real-conditions-calibration/",
    iconKey: "pipette",
    image: "/images/services/flow-measurement.jpg",
    description:
      "Calibration using actual process fluids or viscosity-matched hydrocarbons reproducing field temperature, flow rate, and pipe size.",
    industries: ["Oil & Gas", "Refinery", "LNG", "Pipelines", "Terminals & Depots", "Aviation Fuel"],
  },
  {
    id: "svc-master-meter-cert",
    slug: "master-meter-certification",
    label: "Master Meter Certification",
    mainCategoryId: "flow-measurement-calibration",
    mainCategoryTitle: "Flow Measurement & Calibration",
    subcategoryId: "sub-flow-calibration-lab",
    subcategoryTitle: "Flow Calibration Laboratory",
    subcategoryHref: "/service/flow-meter-calibration/",
    greyTag: "TRACEABILITY",
    href: "/service/master-meter-certification/",
    iconKey: "shield",
    image: "/images/services/metering-for-billing.jpg",
    description:
      "Multi-point certification and unbroken international traceability of custody reference master meters for prover & field verification.",
    industries: ["Oil & Gas", "Refinery", "LNG", "Pipelines", "Terminals & Depots", "Aviation Fuel"],
  },
  {
    id: "svc-prover-loop-cal",
    slug: "prover-loop-calibration",
    label: "Prover Loop Calibration",
    mainCategoryId: "flow-measurement-calibration",
    mainCategoryTitle: "Flow Measurement & Calibration",
    subcategoryId: "sub-flow-calibration-lab",
    subcategoryTitle: "Flow Calibration Laboratory",
    subcategoryHref: "/service/flow-meter-calibration/",
    greyTag: "WATERDRAW",
    href: "/service/prover-loop-calibration/",
    iconKey: "activity",
    image: "/images/services/Banc-Calibr.jpg",
    description:
      "Base-volume waterdraw calibration and API MPMS Ch. 4 certification of bidirectional, unidirectional, and small-volume provers.",
    industries: ["Oil & Gas", "Refinery", "LNG", "Pipelines", "Terminals & Depots", "Aviation Fuel"],
  },
  {
    id: "svc-meter-diagnostics",
    slug: "meter-diagnostics-profiling",
    label: "Meter Diagnostics & Profiling",
    mainCategoryId: "flow-measurement-calibration",
    mainCategoryTitle: "Flow Measurement & Calibration",
    subcategoryId: "sub-flow-calibration-lab",
    subcategoryTitle: "Flow Calibration Laboratory",
    subcategoryHref: "/service/flow-meter-calibration/",
    greyTag: "PERFORMANCE",
    href: "/service/meter-diagnostics-profiling/",
    iconKey: "layers",
    image: "/images/services/validation.jpg",
    description:
      "Performance verification, linearity curves, uncertainty analysis, and viscosity/temperature effect studies across meter technologies.",
    industries: ["Oil & Gas", "Refinery", "LNG", "Pipelines", "Terminals & Depots", "Aviation Fuel", "Petrochemicals"],
  },
  {
    id: "svc-meter-sizing",
    slug: "meter-sizing-selection",
    label: "Meter Sizing & Technology Selection",
    mainCategoryId: "flow-measurement-calibration",
    mainCategoryTitle: "Flow Measurement & Calibration",
    subcategoryId: "sub-flow-calibration-lab",
    subcategoryTitle: "Flow Calibration Laboratory",
    subcategoryHref: "/service/flow-meter-calibration/",
    greyTag: "SIZING",
    href: "/service/meter-sizing-selection/",
    iconKey: "flame",
    image: "/images/services/metering.png",
    description:
      "Independent engineering studies for optimal meter sizing, Reynolds number profiling, pressure drop modeling, and technology selection.",
    industries: ["Oil & Gas", "Refinery", "LNG", "Pipelines", "Terminals & Depots", "Aviation Fuel", "Petrochemicals", "Chemicals"],
  },
  {
    id: "svc-legal-metrology",
    slug: "legal-metrology-consulting",
    label: "Legal Metrology Consulting",
    mainCategoryId: "flow-measurement-calibration",
    mainCategoryTitle: "Flow Measurement & Calibration",
    subcategoryId: "sub-flow-calibration-lab",
    subcategoryTitle: "Flow Calibration Laboratory",
    subcategoryHref: "/service/flow-meter-calibration/",
    greyTag: "MID · OIML R117",
    href: "/service/legal-metrology-consulting/",
    iconKey: "shield",
    image: "/images/services/audits-1500x750-1.jpeg",
    description:
      "Regulatory advisory for fiscal and custody transfer legal metrology compliance under API MPMS, EU MID, and OIML R117.",
    industries: ["Oil & Gas", "Refinery", "LNG", "Pipelines", "Terminals & Depots", "Aviation Fuel"],
  },
  {
    id: "svc-meter-overhaul",
    slug: "meter-overhaul-refurbishment",
    label: "Meter Overhaul & Refurbishment",
    mainCategoryId: "flow-measurement-calibration",
    mainCategoryTitle: "Flow Measurement & Calibration",
    subcategoryId: "sub-flow-calibration-lab",
    subcategoryTitle: "Flow Calibration Laboratory",
    subcategoryHref: "/service/flow-meter-calibration/",
    greyTag: "ALL BRANDS",
    href: "/service/meter-overhaul-refurbishment/",
    iconKey: "wrench",
    image: "/images/services/helical-repair.webp",
    description:
      "Complete mechanical overhaul, refurbishment, firmware updates, and genuine spare parts restoration for all major flowmeter brands.",
    industries: ["Oil & Gas", "Refinery", "LNG", "Pipelines", "Terminals & Depots", "Aviation Fuel"],
  },
  {
    id: "svc-digital-certificates",
    slug: "digital-certificates-test-reports",
    label: "Digital Certificates & Test Reports",
    mainCategoryId: "flow-measurement-calibration",
    mainCategoryTitle: "Flow Measurement & Calibration",
    subcategoryId: "sub-flow-calibration-lab",
    subcategoryTitle: "Flow Calibration Laboratory",
    subcategoryHref: "/service/flow-meter-calibration/",
    greyTag: "AS-FOUND / AS-LEFT",
    href: "/service/digital-certificates-test-reports/",
    iconKey: "tablet",
    image: "/images/services/commissioning.png",
    description:
      "Full digital calibration certificates, signed K-factor curves, and traceable as-found / as-left test documentation.",
    industries: ["Oil & Gas", "Refinery", "LNG", "Pipelines", "Terminals & Depots", "Aviation Fuel"],
  },

  // ── 2. Inspection & Testing → Inspection & Testing (5) ───────────────────
  {
    id: "svc-third-party-inspection",
    slug: "third-party-inspection",
    label: "Third-Party Inspection",
    mainCategoryId: "inspection-testing",
    mainCategoryTitle: "Inspection & Testing",
    subcategoryId: "sub-inspection-testing",
    subcategoryTitle: "Inspection & Testing",
    subcategoryHref: "/service/inspection-testing/",
    greyTag: "INDEPENDENT",
    href: "/service/third-party-inspection/",
    iconKey: "shield",
    image: "/images/services/inspection-testing.jpg",
    description:
      "Independent vendor surveillance, FAT witness, and statutory inspection of equipment and materials for quality and safety.",
    industries: ["Oil & Gas", "Refinery", "Petrochemicals", "LNG", "Power Plant", "Water Treatment", "Cement", "Metal & Steel"],
  },
  {
    id: "svc-quality-consultancy",
    slug: "quality-consultancy",
    label: "Quality Consultancy",
    mainCategoryId: "inspection-testing",
    mainCategoryTitle: "Inspection & Testing",
    subcategoryId: "sub-inspection-testing",
    subcategoryTitle: "Inspection & Testing",
    subcategoryHref: "/service/inspection-testing/",
    greyTag: "ITP · WPS · PQR",
    href: "/service/quality-consultancy/",
    iconKey: "layers",
    image: "/images/services/Usinage-2.jpg",
    description:
      "Preparation and auditing of Inspection & Test Plans (ITP), Method Statements, WPS, PQR, and Welder Qualification (WQT).",
    industries: ["Oil & Gas", "Refinery", "Petrochemicals", "LNG", "Power Plant", "Water Treatment", "Cement", "Metal & Steel"],
  },
  {
    id: "svc-ndt",
    slug: "non-destructive-testing-ndt",
    label: "Non-Destructive Testing (NDT)",
    mainCategoryId: "inspection-testing",
    mainCategoryTitle: "Inspection & Testing",
    subcategoryId: "sub-inspection-testing",
    subcategoryTitle: "Inspection & Testing",
    subcategoryHref: "/service/inspection-testing/",
    greyTag: "VI · PT · MT · RT · UT",
    href: "/service/non-destructive-testing-ndt/",
    iconKey: "activity",
    image: "/images/services/Non-Destructive-Testing-NDT.jpg.webp",
    description:
      "ASNT Level II & III examination across Visual (VI), Dye Penetrant (PT), Magnetic Particle (MT), Radiographic (RT), and Ultrasonic (UT) methods.",
    industries: ["Oil & Gas", "Refinery", "Petrochemicals", "LNG", "Power Plant", "Water Treatment", "Cement", "Metal & Steel"],
  },
  {
    id: "svc-paut",
    slug: "phased-array-ultrasonic-testing",
    label: "Phased Array Ultrasonic Testing (PAUT)",
    mainCategoryId: "inspection-testing",
    mainCategoryTitle: "Inspection & Testing",
    subcategoryId: "sub-inspection-testing",
    subcategoryTitle: "Inspection & Testing",
    subcategoryHref: "/service/inspection-testing/",
    greyTag: "ADVANCED NDT",
    href: "/service/phased-array-ultrasonic-testing/",
    iconKey: "radio",
    image: "/images/services/phased-array.jpg",
    description:
      "Multi-element PAUT scanning for high-resolution detection of weld flaws, cracks, corrosion pitting, and material thickness mapping.",
    industries: ["Oil & Gas", "Refinery", "Petrochemicals", "LNG", "Power Plant", "Water Treatment", "Cement", "Metal & Steel"],
  },
  {
    id: "svc-mechanical-testing",
    slug: "mechanical-testing",
    label: "Mechanical Testing",
    mainCategoryId: "inspection-testing",
    mainCategoryTitle: "Inspection & Testing",
    subcategoryId: "sub-inspection-testing",
    subcategoryTitle: "Inspection & Testing",
    subcategoryHref: "/service/inspection-testing/",
    greyTag: "TENSILE · HARDNESS",
    href: "/service/mechanical-testing/",
    iconKey: "wrench",
    image: "/images/services/mechanical-testing.jpg",
    description:
      "Destructive mechanical testing including tensile, Charpy impact, Rockwell/Brinell hardness, bend, fracture, and macro/micro evaluation.",
    industries: ["Oil & Gas", "Refinery", "Petrochemicals", "Power Plant", "Metal & Steel"],
  },

  // ── 3A. Automation & Engineering → Industrial Automation Services (6) ────
  {
    id: "svc-control-system-design",
    slug: "plant-automation",
    label: "Control System Design & Implementation",
    mainCategoryId: "automation-engineering",
    mainCategoryTitle: "Automation & Engineering",
    subcategoryId: "sub-industrial-automation-services",
    subcategoryTitle: "Industrial Automation Services",
    subcategoryHref: "/service/industrial-automation/",
    greyTag: "PLC · DCS",
    href: "/service/plant-automation/",
    iconKey: "cpu",
    image: "/images/services/automation_full.jpg",
    description:
      "Turnkey engineering, architecture design, and implementation of process PLC, DCS, and SCADA control systems across heavy industries.",
    industries: ["Oil & Gas", "Refinery", "Petrochemicals", "LNG", "Power Plant", "Water Treatment", "Cement", "Metal & Steel", "Manufacturing"],
  },
  {
    id: "svc-plc-programming",
    slug: "plc-programming",
    label: "PLC Programming",
    mainCategoryId: "automation-engineering",
    mainCategoryTitle: "Automation & Engineering",
    subcategoryId: "sub-industrial-automation-services",
    subcategoryTitle: "Industrial Automation Services",
    subcategoryHref: "/service/industrial-automation/",
    greyTag: "MULTI-VENDOR",
    href: "/service/plc-programming/",
    iconKey: "cpu",
    image: "/images/services/automation.jpg",
    description:
      "IEC 61131-3 multi-brand PLC software engineering across Mitsubishi iQ-R, Siemens TIA Portal, Allen-Bradley Studio 5000, and Schneider.",
    industries: ["Oil & Gas", "Refinery", "Petrochemicals", "LNG", "Power Plant", "Water Treatment", "Cement", "Metal & Steel", "Manufacturing"],
  },
  {
    id: "svc-scada-hmi",
    slug: "scada-hmi-development",
    label: "SCADA Integration & HMI Development",
    mainCategoryId: "automation-engineering",
    mainCategoryTitle: "Automation & Engineering",
    subcategoryId: "sub-industrial-automation-services",
    subcategoryTitle: "Industrial Automation Services",
    subcategoryHref: "/service/industrial-automation/",
    greyTag: "ALARMS · TRENDS",
    href: "/service/scada-hmi-development/",
    iconKey: "monitor",
    image: "/images/services/Blank-Funky-Collage-Template.webp",
    description:
      "ISA-101 high-performance HMI graphics, SCADA telemetry integration, rationalized alarm management, and historical trending.",
    industries: ["Oil & Gas", "Refinery", "Petrochemicals", "LNG", "Power Plant", "Water Treatment", "Cement", "Metal & Steel", "Utilities"],
  },
  {
    id: "svc-custom-software-reporting",
    slug: "custom-software-reporting",
    label: "Custom Software & Reporting",
    mainCategoryId: "automation-engineering",
    mainCategoryTitle: "Automation & Engineering",
    subcategoryId: "sub-industrial-automation-services",
    subcategoryTitle: "Industrial Automation Services",
    subcategoryHref: "/service/industrial-automation/",
    greyTag: "MIS · BATCH REPORTS",
    href: "/service/custom-software-reporting/",
    iconKey: "brain",
    image: "/images/services/DigitalOilAndGas-1 (1).webp",
    description:
      "Tailored MIS plant dashboards, automated PDF/CSV shift and batch reconciliation reports, and ERP/historian data interfaces.",
    industries: ["Oil & Gas", "Refinery", "Petrochemicals", "LNG", "Power Plant", "Water Treatment", "Cement", "Metal & Steel"],
  },
  {
    id: "svc-legacy-scada-upgrades",
    slug: "system-software-upgrade",
    label: "Legacy System & SCADA Upgrades",
    mainCategoryId: "automation-engineering",
    mainCategoryTitle: "Automation & Engineering",
    subcategoryId: "sub-industrial-automation-services",
    subcategoryTitle: "Industrial Automation Services",
    subcategoryHref: "/service/industrial-automation/",
    greyTag: "MIGRATION",
    href: "/service/system-software-upgrade/",
    iconKey: "workflow",
    image: "/images/services/Blank-Funky-Collage-Template.webp",
    description:
      "Hot-cutover hardware migrations and SCADA software modernization eliminating obsolescence while preserving validated plant I/O.",
    industries: ["Oil & Gas", "Refinery", "Petrochemicals", "LNG", "Power Plant", "Water Treatment", "Cement", "Metal & Steel"],
  },
  {
    id: "svc-panel-building",
    slug: "panel-building",
    label: "Panel Building & System Integration",
    mainCategoryId: "automation-engineering",
    mainCategoryTitle: "Automation & Engineering",
    subcategoryId: "sub-industrial-automation-services",
    subcategoryTitle: "Industrial Automation Services",
    subcategoryHref: "/service/industrial-automation/",
    greyTag: "IEC 61439 · FAT",
    href: "/service/panel-building/",
    iconKey: "boxes",
    image: "/images/services/electrical-inst.png",
    description:
      "Custom PLC control cabinets, custody flow computer panels, Zone-rated marshalling racks, and full witnessed FAT validation.",
    industries: ["Oil & Gas", "Refinery", "Petrochemicals", "LNG", "Power Plant", "Water Treatment", "Cement", "Metal & Steel"],
  },

  // ── 3B. Automation & Engineering → Site & Commissioning (6) ──────────────
  {
    id: "svc-engineering-design",
    slug: "new-installation-design-and-commissioning",
    label: "Engineering & Design",
    mainCategoryId: "automation-engineering",
    mainCategoryTitle: "Automation & Engineering",
    subcategoryId: "sub-site-commissioning",
    subcategoryTitle: "Site & Commissioning",
    subcategoryHref: "/service/industrial-automation/",
    greyTag: "P&ID · SLD",
    href: "/service/new-installation-design-and-commissioning/",
    iconKey: "layers",
    image: "/images/services/20220524_110650-scaled.jpg",
    description:
      "Detail engineering deliverables including application studies, P&IDs, GA layouts, electrical SLDs, cable schedules, and loop drawings.",
    industries: ["Oil & Gas", "Refinery", "Petrochemicals", "LNG", "Power Plant", "Water Treatment", "Cement", "Metal & Steel"],
  },
  {
    id: "svc-installation-supervision",
    slug: "electrical-instrumentation-works",
    label: "Installation & Supervision",
    mainCategoryId: "automation-engineering",
    mainCategoryTitle: "Automation & Engineering",
    subcategoryId: "sub-site-commissioning",
    subcategoryTitle: "Site & Commissioning",
    subcategoryHref: "/service/industrial-automation/",
    greyTag: "FIELD WORKS",
    href: "/service/electrical-instrumentation-works/",
    iconKey: "zap",
    image: "/images/services/electrical-inst.png",
    description:
      "Field supply, E&I installation supervision, impulse tubing & compression fittings, tray routing, and junction box termination.",
    industries: ["Oil & Gas", "Refinery", "Petrochemicals", "LNG", "Power Plant", "Water Treatment", "Cement", "Metal & Steel"],
  },
  {
    id: "svc-pre-commissioning-loop",
    slug: "pre-commissioning-loop-checking",
    label: "Pre-Commissioning & Loop Checking",
    mainCategoryId: "automation-engineering",
    mainCategoryTitle: "Automation & Engineering",
    subcategoryId: "sub-site-commissioning",
    subcategoryTitle: "Site & Commissioning",
    subcategoryHref: "/service/industrial-automation/",
    greyTag: "I/O · ESD",
    href: "/service/pre-commissioning-loop-checking/",
    iconKey: "activity",
    image: "/images/services/electrical.jpg",
    description:
      "Systematic cold & hot loop checks, PLC/DCS I/O matrix verification, interlock cause-and-effect validation, and ESD trip testing.",
    industries: ["Oil & Gas", "Refinery", "Petrochemicals", "LNG", "Power Plant", "Water Treatment", "Cement", "Metal & Steel"],
  },
  {
    id: "svc-commissioning-startup",
    slug: "commissioning-and-start-up-support",
    label: "Commissioning & Start-Up",
    mainCategoryId: "automation-engineering",
    mainCategoryTitle: "Automation & Engineering",
    subcategoryId: "sub-site-commissioning",
    subcategoryTitle: "Site & Commissioning",
    subcategoryHref: "/service/industrial-automation/",
    greyTag: "FAT · SAT",
    href: "/service/commissioning-and-start-up-support/",
    iconKey: "shield",
    image: "/images/services/DigitalOilAndGas-1 (1).webp",
    description:
      "End-to-end Factory & Site Acceptance Testing (FAT/SAT), loop tuning, performance validation runs, and structured plant handover.",
    industries: ["Oil & Gas", "Refinery", "Petrochemicals", "LNG", "Power Plant", "Water Treatment", "Cement", "Metal & Steel"],
    extraMatchPaths: ["/service/commissioning-and-after-sales-support/"],
  },
  {
    id: "svc-instrument-calibration",
    slug: "instrument-calibration",
    label: "Instrument Calibration",
    mainCategoryId: "automation-engineering",
    mainCategoryTitle: "Automation & Engineering",
    subcategoryId: "sub-site-commissioning",
    subcategoryTitle: "Site & Commissioning",
    subcategoryHref: "/service/industrial-automation/",
    greyTag: "PRESSURE · TEMP · LEVEL",
    href: "/service/instrument-calibration/",
    iconKey: "gauge",
    image: "/images/services/calibration.jpg",
    description:
      "Bench and in-situ calibration of pressure transmitters, RTD/thermocouples, radar level gauges, and online process analyzers.",
    industries: ["Oil & Gas", "Refinery", "Petrochemicals", "LNG", "Power Plant", "Water Treatment", "Cement", "Metal & Steel"],
  },
  {
    id: "svc-ergonomic-study",
    slug: "ergonomic-study-iso-11064",
    label: "Ergonomic Study (ISO 11064)",
    mainCategoryId: "automation-engineering",
    mainCategoryTitle: "Automation & Engineering",
    subcategoryId: "sub-site-commissioning",
    subcategoryTitle: "Site & Commissioning",
    subcategoryHref: "/solutions/turnkey-control-rooms/",
    greyTag: "CONTROL ROOMS",
    href: "/service/ergonomic-study-iso-11064/",
    iconKey: "building",
    image: "/about/overview-control-room.jpg",
    description:
      "Human-factors control room engineering covering layout, video-wall sightlines, reach envelopes, lighting, acoustics, and operator workload.",
    industries: ["Oil & Gas", "Power Plant", "Utilities", "Security & Public Safety", "Aviation Fuel"],
  },

  // ── 4A. Support & Lifecycle → Support & Training (3) ─────────────────────
  {
    id: "svc-24-7-support",
    slug: "24-7-technical-support",
    label: "24/7 Technical Support",
    mainCategoryId: "support-lifecycle",
    mainCategoryTitle: "Support & Lifecycle",
    subcategoryId: "sub-support-training",
    subcategoryTitle: "Support & Training",
    subcategoryHref: "/services/",
    greyTag: "KUWAIT · UAE",
    href: "/service/24-7-technical-support/",
    iconKey: "radio",
    image: "/images/services/commissioning.png",
    description:
      "Rapid-response on-site and remote field engineering support stationed in Ahmadi (Kuwait) and Dubai (UAE) for continuous operations.",
    industries: ["Oil & Gas", "Refinery", "Petrochemicals", "LNG", "Power Plant", "Water Treatment", "Cement", "Metal & Steel"],
  },
  {
    id: "svc-training",
    slug: "advanced-training",
    label: "Training",
    mainCategoryId: "support-lifecycle",
    mainCategoryTitle: "Support & Lifecycle",
    subcategoryId: "sub-support-training",
    subcategoryTitle: "Support & Training",
    subcategoryHref: "/services/",
    greyTag: "OEM · ON-SITE",
    href: "/service/advanced-training/",
    iconKey: "layers",
    image: "/images/services/TRAINING.jpg",
    description:
      "Hands-on operation and maintenance training for flow metering, PLC/SCADA systems, analyzers, and safety loops on-site or at OEM hubs.",
    industries: ["Oil & Gas", "Refinery", "Petrochemicals", "LNG", "Power Plant", "Water Treatment", "Cement", "Metal & Steel"],
  },
  {
    id: "svc-software-support",
    slug: "software-support-upgrades",
    label: "Software Support & Upgrades",
    mainCategoryId: "support-lifecycle",
    mainCategoryTitle: "Support & Lifecycle",
    subcategoryId: "sub-support-training",
    subcategoryTitle: "Support & Training",
    subcategoryHref: "/services/",
    greyTag: "FIRMWARE",
    href: "/service/software-support-upgrades/",
    iconKey: "cpu",
    image: "/images/services/flow-computer.png",
    description:
      "Lifecycle maintenance, firmware patching, security hardening, and version upgrades for SCADA hosts, PLCs, and fiscal flow computers.",
    industries: ["Oil & Gas", "Refinery", "Petrochemicals", "LNG", "Power Plant", "Water Treatment", "Cement", "Metal & Steel"],
  },

  // ── 4B. Support & Lifecycle → Spare Parts & Repair (3) ───────────────────
  {
    id: "svc-genuine-spares",
    slug: "genuine-spare-parts",
    label: "Genuine Spare Parts",
    mainCategoryId: "support-lifecycle",
    mainCategoryTitle: "Support & Lifecycle",
    subcategoryId: "sub-spare-parts-repair",
    subcategoryTitle: "Spare Parts & Repair",
    subcategoryHref: "/services/",
    greyTag: "OEM PARTS",
    href: "/service/genuine-spare-parts/",
    iconKey: "boxes",
    image: "/images/services/spare-parts.png",
    description:
      "Factory-certified OEM spare parts across custody flowmeters, metering skids, PLCs, process analyzers, CEMS, and field sensors.",
    industries: ["Oil & Gas", "Refinery", "Petrochemicals", "LNG", "Power Plant", "Water Treatment", "Cement", "Metal & Steel"],
  },
  {
    id: "svc-prover-drive-retrofit",
    slug: "prover-drive-retrofit",
    label: "Prover Drive Retrofit",
    mainCategoryId: "support-lifecycle",
    mainCategoryTitle: "Support & Lifecycle",
    subcategoryId: "sub-spare-parts-repair",
    subcategoryTitle: "Spare Parts & Repair",
    subcategoryHref: "/services/",
    greyTag: "PROVERS",
    href: "/service/prover-drive-retrofit/",
    iconKey: "wrench",
    image: "/images/services/Banc-Calibr.jpg",
    description:
      "Modern electro-hydraulic drive retrofits, optical detector switches, 4-way diverter valve overhauls, and control upgrades for legacy provers.",
    industries: ["Oil & Gas", "Refinery", "LNG", "Pipelines", "Terminals & Depots", "Aviation Fuel"],
  },
  {
    id: "svc-diaphragm-seal-filling",
    slug: "diaphragm-seal-filling",
    label: "Diaphragm Seal Filling",
    mainCategoryId: "support-lifecycle",
    mainCategoryTitle: "Support & Lifecycle",
    subcategoryId: "sub-spare-parts-repair",
    subcategoryTitle: "Spare Parts & Repair",
    subcategoryHref: "/services/",
    greyTag: "SEALS",
    href: "/service/diaphragm-seal-filling/",
    iconKey: "droplets",
    image: "/images/services/calibration.jpg",
    description:
      "Vacuum evacuation, calibrated silicone/halocarbon capillary fill, and assembly verification for corrosive & high-temperature pressure seals.",
    industries: ["Oil & Gas", "Refinery", "Petrochemicals", "Chemicals"],
  },

  // ── 4C. Support & Lifecycle → Premium Options (3) ────────────────────────
  {
    id: "svc-amc",
    slug: "annual-maintenance-contracts",
    label: "Annual Maintenance Contracts (AMC)",
    mainCategoryId: "support-lifecycle",
    mainCategoryTitle: "Support & Lifecycle",
    subcategoryId: "sub-premium-options",
    subcategoryTitle: "Premium Options",
    subcategoryHref: "/services/",
    greyTag: "SLA",
    href: "/service/annual-maintenance-contracts/",
    iconKey: "shield",
    image: "/images/services/audits.png",
    description:
      "Structured multi-year preventive maintenance programs with scheduled calibration visits, health audits, and defined SLA response commitments.",
    industries: ["Oil & Gas", "Refinery", "Petrochemicals", "LNG", "Power Plant", "Water Treatment", "Cement", "Metal & Steel"],
  },
  {
    id: "svc-control-room-lifecycle",
    slug: "control-room-lifecycle-services",
    label: "Control Room Lifecycle Services",
    mainCategoryId: "support-lifecycle",
    mainCategoryTitle: "Support & Lifecycle",
    subcategoryId: "sub-premium-options",
    subcategoryTitle: "Premium Options",
    subcategoryHref: "/solutions/turnkey-control-rooms/",
    greyTag: "10-YEAR WARRANTY",
    href: "/service/control-room-lifecycle-services/",
    iconKey: "building",
    image: "/about/control-room.jpg",
    description:
      "Ongoing console maintenance, technology refresh, Moves/Adds/Changes (MAC), expansion studies, and up to 10-year structural warranty support.",
    industries: ["Oil & Gas", "Power Plant", "Utilities", "Security & Public Safety"],
  },
  {
    id: "svc-remote-monitoring",
    slug: "remote-monitoring",
    label: "Remote Monitoring",
    mainCategoryId: "support-lifecycle",
    mainCategoryTitle: "Support & Lifecycle",
    subcategoryId: "sub-premium-options",
    subcategoryTitle: "Premium Options",
    subcategoryHref: "/services/",
    greyTag: "METERING · SCADA",
    href: "/service/remote-monitoring/",
    iconKey: "activity",
    image: "/images/services/DigitalOilAndGas-1 (1).webp",
    description:
      "Secure remote telemetry uniting custody metering health diagnostics, TEXAFLOW alarms, and PLC/Ewon industrial asset visibility.",
    industries: ["Oil & Gas", "Pipelines", "Power Plant", "Water Treatment", "Utilities"],
  },
];

const SUBCATEGORY_COUNTS = new Map<string, number>();
for (const entry of RAW_SERVICES_CATALOG) {
  SUBCATEGORY_COUNTS.set(
    entry.mainCategoryId,
    (SUBCATEGORY_COUNTS.get(entry.mainCategoryId) || 0) + 1
  );
}

const SUBCATEGORIES_PER_MAIN = new Map<string, Set<string>>();
for (const entry of RAW_SERVICES_CATALOG) {
  if (!SUBCATEGORIES_PER_MAIN.has(entry.mainCategoryId)) {
    SUBCATEGORIES_PER_MAIN.set(entry.mainCategoryId, new Set());
  }
  SUBCATEGORIES_PER_MAIN.get(entry.mainCategoryId)!.add(entry.subcategoryId);
}

export const SERVICES_CATALOG: ServiceCatalogEntry[] = RAW_SERVICES_CATALOG.map((entry) => {
  const subCount = SUBCATEGORIES_PER_MAIN.get(entry.mainCategoryId)?.size || 1;
  return {
    ...entry,
    subcategoryHref:
      subCount > 1
        ? `/services/#${entry.subcategoryId}`
        : `/services/#${entry.mainCategoryId}`,
    image: resolveServiceCardThumbnail(entry.href, entry.image),
  };
});

export const SERVICES_CATALOG_COUNT = SERVICES_CATALOG.length; // 43
