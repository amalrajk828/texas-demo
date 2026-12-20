export interface ProductPreviewItem {
  slug: string;
  name: string;
  category: string;
  parentPath: string;
  brand?: string;
  series?: string;
  tagline?: string;
  description?: string;
  image?: string;
  fluidPhase?: string;
  measurementType?: string;
  standards: string[];
  industries: string[];
  keyApplications: string[];
  highlights: { label: string; value: string }[];
}

export interface Method1PillarCard {
  id: string;
  badge: string;
  title: string;
  shortTitle: string;
  description: string;
  href: string;
  image: string;
  iconKey:
    | "gauge"
    | "boxes"
    | "activity"
    | "radio"
    | "wrench"
    | "workflow"
    | "cpu"
    | "monitor"
    | "tablet"
    | "zap"
    | "droplets"
    | "wind"
    | "flame"
    | "shield"
    | "layers"
    | "sliders";
  productCount: number;
  lineCount: number;
  subLineLabels: string[];
}

export interface Method2CategoryTile {
  id: string;
  num: string;
  name: string;
  tagline: string;
  href: string;
  iconKey: Method1PillarCard["iconKey"];
  matchPaths: string[];
  matchSlugs?: string[];
  excludeSlugs?: string[];
  subgroups: string[];
}

export const INDUSTRY_FILTERS: { id: string; label: string; keywords: string[] }[] = [
  { id: "all", label: "All Industries", keywords: [] },
  {
    id: "oil-gas",
    label: "Oil & Gas",
    keywords: ["oil & gas", "upstream", "offshore", "custody", "separators"],
  },
  {
    id: "refineries",
    label: "Refineries & Petrochemicals",
    keywords: ["refiner", "petrochemical", "chemical", "sru"],
  },
  {
    id: "lng-pipelines",
    label: "LNG & Pipelines",
    keywords: ["lng", "pipeline", "gas processing", "terminal"],
  },
  {
    id: "power-utilities",
    label: "Power & Utilities",
    keywords: ["power", "desalination", "utilit", "substation", "hvac", "district cooling", "boiler"],
  },
  {
    id: "water",
    label: "Water & Wastewater",
    keywords: ["water", "wastewater", "effluent"],
  },
  {
    id: "cement-metals",
    label: "Cement & Metals",
    keywords: ["cement", "steel", "mining", "metal", "incineration"],
  },
  {
    id: "aviation",
    label: "Aviation Fuel & Marine",
    keywords: ["aviation", "marine", "truck", "rail", "loading"],
  },
  {
    id: "manufacturing",
    label: "Factory & Logistics",
    keywords: ["manufacturing", "packaging", "logistics", "assembly", "food", "pharma", "control room", "noc"],
  },
];

export const METHOD2_CATEGORIES: Method2CategoryTile[] = [
  {
    id: "flow-measurement",
    num: "01",
    name: "Flow Measurement",
    tagline: "Liquid, gas, flare, Coriolis, helical turbine & clamp-on meters",
    href: "/products/flow-meters/",
    iconKey: "gauge",
    matchPaths: [
      "/products/flow-meters",
      "/products/flow-meters/liquid-flow-meters",
      "/products/flow-meters/gas-flow-meters",
      "/products/flow-meters/flare-meters",
    ],
    subgroups: ["Ultrasonic", "Differential Pressure", "Volumetric", "Mass", "Flare & Specialty"],
  },
  {
    id: "metering-systems",
    num: "02",
    name: "Metering Systems & Software",
    tagline: "Custody flow computers (4000/7000, Flow-X) & TEXAFLOW SCADA control",
    href: "/products/custody-metering-solutions/",
    iconKey: "cpu",
    matchPaths: ["/products/custody-metering-solutions"],
    matchSlugs: ["flow-computer", "flow-metering-control-system"],
    subgroups: ["Flow Computers", "Metering Control"],
  },
  {
    id: "provers",
    num: "03",
    name: "Provers & Calibration",
    tagline: "API MPMS Ch. 4.2 bidirectional, unidirectional, MagnaProve & mobile provers",
    href: "/products/provers/",
    iconKey: "sliders",
    matchPaths: ["/products/provers"],
    subgroups: ["Sphere Provers", "Compact Piston", "Mobile & Spares"],
  },
  {
    id: "sampling-quality",
    num: "04",
    name: "Sampling & Quality",
    tagline: "ISO 3171 / API 8.2 jet-mix, in-line, fast-loop, LNG, LACT & BS&W",
    href: "/products/sampling-systems/",
    iconKey: "droplets",
    matchPaths: ["/products/sampling-systems"],
    subgroups: ["Auto Samplers", "Receivers & Controllers", "BS&W & Blending"],
  },
  {
    id: "skids-packages",
    num: "05",
    name: "Skids & Packages",
    tagline: "Turnkey custody metering skids, loading arms, LPG bottling & dosing skids",
    href: "/products/custody-metering-solutions/",
    iconKey: "boxes",
    matchPaths: ["/products/custody-metering-solutions"],
    excludeSlugs: ["flow-computer", "flow-metering-control-system"],
    subgroups: ["Metering Skids", "Loading & LPG", "Chemical Injection"],
  },
  {
    id: "process-instrumentation",
    num: "06",
    name: "Process Instrumentation",
    tagline: "Pressure, DP, temperature, radar/GWR level, manifolds, Ex boxes & sensors",
    href: "/products/field-instruments/",
    iconKey: "wrench",
    matchPaths: ["/products/field-instruments", "/products/sensors"],
    subgroups: ["Pressure & Temp", "Level & Flow", "Optical & Safety Sensors"],
  },
  {
    id: "analyzers-emissions",
    num: "07",
    name: "Analyzers & Emissions",
    tagline: "Turnkey CEMS, process GCs, TDLAS laser gas, dust monitors & SWAS",
    href: "/products/analyzers/",
    iconKey: "activity",
    matchPaths: [
      "/products/analyzers",
      "/products/analyzers/cems",
      "/products/analyzers/gas-analyzers",
      "/products/analyzers/dust-analyzers",
    ],
    subgroups: ["CEMS & Shelters", "Gas & Laser", "Dust & Water Analysis"],
  },
  {
    id: "automation-control",
    num: "08",
    name: "Automation & Control",
    tagline: "MELSEC PLCs, GENESIS64 SCADA, GOT HMIs, VFDs, AC servos & Space AI",
    href: "/products/industrial-automation/",
    iconKey: "zap",
    matchPaths: [
      "/products/industrial-automation",
      "/products/plc",
      "/products/iconics",
      "/products/got",
      "/products/frequency-inverter-vfd",
      "/products/acservos",
    ],
    subgroups: ["PLC & I/O", "SCADA & HMI", "VFDs & Servos", "AI & Robotics"],
  },
  {
    id: "control-room",
    num: "09",
    name: "Control Room Solutions",
    tagline: "ISO 11064 consoles, sit-stand desks, video walls, ESD flooring & acoustics",
    href: "/products/control-room-interior-and-console/",
    iconKey: "monitor",
    matchPaths: ["/products/control-room-interior-and-console"],
    subgroups: ["XLAT Consoles", "Sit-Stand & INFI", "Interiors & Flooring"],
  },
];

export function normalizePathKey(p?: string): string {
  if (!p) return "";
  return p.trim().replace(/\/+$/, "");
}

export function matchesMethod2Category(
  item: ProductPreviewItem,
  cat: Method2CategoryTile
): boolean {
  const norm = normalizePathKey(item.parentPath);
  if (!cat.matchPaths.includes(norm)) return false;
  if (cat.matchSlugs && !cat.matchSlugs.includes(item.slug)) return false;
  if (cat.excludeSlugs && cat.excludeSlugs.includes(item.slug)) return false;
  return true;
}

export function matchesIndustryBucket(
  item: ProductPreviewItem,
  industryId: string
): boolean {
  if (industryId === "all") return true;
  const bucket = INDUSTRY_FILTERS.find((f) => f.id === industryId);
  if (!bucket) return true;
  const hay = [
    ...item.industries,
    ...item.keyApplications,
    item.category,
    item.description ?? "",
  ]
    .join(" ")
    .toLowerCase();
  return bucket.keywords.some((kw) => hay.includes(kw));
}

export function matchesProductKeyword(
  item: ProductPreviewItem,
  query: string
): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  const hay = [
    item.name,
    item.slug,
    item.category,
    item.brand ?? "",
    item.series ?? "",
    item.tagline ?? "",
    item.description ?? "",
    item.measurementType ?? "",
    item.fluidPhase ?? "",
    ...item.standards,
    ...item.industries,
    ...item.keyApplications,
    ...item.highlights.map((h) => `${h.label} ${h.value}`),
  ]
    .join(" ")
    .toLowerCase();
  return hay.includes(q);
}
