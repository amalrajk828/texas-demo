import type { LucideIcon } from "lucide-react";
import {
  Gauge,
  ShieldCheck,
  Cpu,
  Brain,
  Boxes,
  Activity,
  Workflow,
  Radio,
  Monitor,
  Tablet,
  Zap,
  Wrench,
  Flame,
  Factory,
  Pipette,
  Snowflake,
  Droplets,
  Building2,
  Layers,
} from "lucide-react";

export interface NavChild {
  label: string;
  href: string;
  desc?: string;
  highlight?: boolean;
  icon?: LucideIcon;
  group?: string;
}

export interface NavItem {
  label: string;
  href: string;
  id: string;
  sectionId?: string;
  children?: NavChild[];
}

export const SERVICES_CHILDREN: NavChild[] = [
  {
    label: "Flow Measurement & Custody Transfer",
    href: "/services/#flow-measurement-calibration",
    desc: "Turnkey fiscal metering skids, prover loops & batch auditing",
    icon: Gauge,
    group: "Core Services",
  },
  {
    label: "Inspection & Testing (NDT)",
    href: "/services/#inspection-testing",
    desc: "UT, RT, MT, PT, structural testing & welder certification",
    icon: ShieldCheck,
    group: "Core Services",
  },
  {
    label: "Industrial Automation & SCADA",
    href: "/services/#automation-engineering",
    desc: "PLC, DCS, SCADA & Safety Instrumented Systems (SIS)",
    icon: Cpu,
    group: "Core Services",
  },
  {
    label: "Explore All Services →",
    href: "/services/",
    highlight: true,
  },
];

export const INDUSTRIES_CHILDREN: NavChild[] = [
  {
    label: "Oil & Gas Production",
    href: "/industries/oil-gas/",
    desc: "Upstream wellhead allocation, gathering centers & pipelines",
    icon: Flame,
    group: "Energy & Hydrocarbons",
  },
  {
    label: "Refining & Petrochemicals",
    href: "/industries/refinery/",
    desc: "Downstream clean hydrocarbon export & steam distribution",
    icon: Factory,
    group: "Energy & Hydrocarbons",
  },
  {
    label: "Petrochemical Complexes",
    href: "/industries/petrochemicals/",
    desc: "High-precision ethylene, propylene & gas mass flow",
    icon: Pipette,
    group: "Energy & Hydrocarbons",
  },
  {
    label: "LNG Terminals & Cryogenics",
    href: "/industries/lng/",
    desc: "Custody transfer for cryogenic liquefied natural gas",
    icon: Snowflake,
    group: "Energy & Hydrocarbons",
  },
  {
    label: "Power & Desalination",
    href: "/industries/power-plant/",
    desc: "Seawater intake, boiler feed water & heavy fuel delivery",
    icon: Zap,
    group: "Power & Heavy Industry",
  },
  {
    label: "Water Treatment",
    href: "/industries/water-treatment/",
    desc: "Municipal & industrial water flow monitoring",
    icon: Droplets,
    group: "Power & Heavy Industry",
  },
  {
    label: "Cement & Manufacturing",
    href: "/industries/cement/",
    desc: "Continuous process control & automated batch weighing",
    icon: Building2,
    group: "Power & Heavy Industry",
  },
  {
    label: "Metal & Steel Processing",
    href: "/industries/metal-steel/",
    desc: "Furnace automation & high-temperature sensor systems",
    icon: Layers,
    group: "Power & Heavy Industry",
  },
  {
    label: "View All Industry Sectors →",
    href: "/industries/",
    highlight: true,
  },
];

export const PRODUCTS_CHILDREN: NavChild[] = [
  {
    label: "Flow Meters",
    href: "/products/#sub-flow-measurement",
    desc: "Ultrasonic, Coriolis mass & helical turbine meters",
    icon: Gauge,
    group: "Flow & Field",
  },
  {
    label: "Custody Metering Skids",
    href: "/products/#sub-metering-skids",
    desc: "API/AGA compliant liquid & gas fiscal metering skids",
    icon: Boxes,
    group: "Flow & Field",
  },
  {
    label: "Gas & CEMS Analyzers",
    href: "/products/#sub-analytical-measurement",
    desc: "Continuous emission monitoring & extractive analyzers",
    icon: Activity,
    group: "Analyzers & Sensors",
  },
  {
    label: "Sensors & Transmitters",
    href: "/products/#sub-industrial-sensors-accessories",
    desc: "Pressure, differential, level & temperature transmitters",
    icon: Radio,
    group: "Analyzers & Sensors",
  },
  {
    label: "Field Instruments",
    href: "/products/#sub-pressure-measurement",
    desc: "Pressure, temperature, level & proving instrumentation",
    icon: Wrench,
    group: "Flow & Field",
  },
  {
    label: "Industrial Automation Systems",
    href: "/products/#sub-industrial-automation",
    desc: "Turnkey DCS, PLC panels & safety instrumented systems",
    icon: Workflow,
    group: "Automation & SCADA",
  },
  {
    label: "Industrial Software & Historians",
    href: "/products/#sub-industrial-software",
    desc: "High-speed historians, OPC UA connectivity & Industrial AI",
    icon: Monitor,
    group: "Automation & SCADA",
  },
  {
    label: "Control Room Consoles",
    href: "/products/#sub-control-room-solutions",
    desc: "ISO 11064 consoles, workstations & turnkey control rooms",
    icon: Tablet,
    group: "Automation & SCADA",
  },
  {
    label: "VFD & AC Servos",
    href: "/products/#sub-industrial-automation",
    desc: "High-efficiency variable frequency drives & AC servos",
    icon: Zap,
    group: "Drives & Motion",
  },
  {
    label: "View All Products Catalog →",
    href: "/products/",
    highlight: true,
  },
];

export const SOLUTIONS_CHILDREN: NavChild[] = [
  {
    label: "Custody & Fiscal Metering",
    href: "/solutions/custody-fiscal-metering/",
    desc: "Liquid & gas fiscal skids, flow computers, provers, sampling & FAT",
    icon: Gauge,
    group: "Metering & Custody",
  },
  {
    label: "TEXAFLOW Metering Control",
    href: "/solutions/texaflow/",
    desc: "Proprietary custody transfer SCADA & automated proving platform",
    icon: Gauge,
    group: "Metering & Custody",
  },
  {
    label: "Metering Control Upgrades",
    href: "/solutions/metering-control-upgrades/",
    desc: "Obsolete hardware replacement & fiscal flow computer migration",
    icon: Wrench,
    group: "Metering & Custody",
  },
  {
    label: "Emission Monitoring (CEMS)",
    href: "/solutions/cems/",
    desc: "Gas analyzers, dust monitors, cabins & environmental DAS reporting",
    icon: Activity,
    group: "Analyzers & Environment",
  },
  {
    label: "Gas Quality & Energy",
    href: "/solutions/gas-quality-energy/",
    desc: "Online gas chromatographs, TDLAS H2S/H2O/CO2 & BTU analysis",
    icon: Flame,
    group: "Analyzers & Environment",
  },
  {
    label: "Process Plant Automation",
    href: "/solutions/process-automation/",
    desc: "Vendor-neutral PLC, HMI, VFD, SCADA engineering & reporting",
    icon: Cpu,
    group: "Automation & Digital",
  },
  {
    label: "AI & Predictive Maintenance",
    href: "/solutions/industrial-ai/",
    desc: "Anomaly detection, RUL prediction & ESG energy dashboards",
    icon: Brain,
    group: "Automation & Digital",
  },
  {
    label: "Turnkey Control Rooms",
    href: "/solutions/turnkey-control-rooms/",
    desc: "ISO 11064 ergonomics, 24/7 consoles, raised floors & AV/KVM",
    icon: Monitor,
    group: "Packages, Control Rooms & QA",
  },
  {
    label: "Explore All 16 Solutions →",
    href: "/solutions/",
    highlight: true,
  },
];

export const MAIN_NAV: NavItem[] = [
  {
    label: "Home",
    href: "/",
    id: "link-home",
    sectionId: "sequence",
  },
  {
    label: "About Us",
    href: "/about-us/",
    id: "link-about",
    sectionId: "about",
  },
  {
    label: "Products",
    href: "/products/",
    id: "link-products",
    sectionId: "products",
    children: PRODUCTS_CHILDREN,
  },
  {
    label: "Solutions",
    href: "/solutions/",
    id: "link-solutions",
    sectionId: "solutions",
    children: SOLUTIONS_CHILDREN,
  },
  {
    label: "Services",
    href: "/services/",
    id: "link-services",
    sectionId: "services",
    children: SERVICES_CHILDREN,
  },
  {
    label: "Industries",
    href: "/industries/",
    id: "link-industries",
    sectionId: "industries",
    children: INDUSTRIES_CHILDREN,
  },
  {
    label: "Blog",
    href: "/blog/",
    id: "link-blog",
    sectionId: "blog",
  },
  {
    label: "Clients",
    href: "/clients/",
    id: "link-clients",
    sectionId: "clients",
  },
];
