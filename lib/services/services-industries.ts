import type { ServiceIndustryItem, ServicePageData } from "@/components/v3/service/types";

export type ServiceIndustryKey =
  | "oil-gas"
  | "refinery"
  | "lng"
  | "pipelines"
  | "terminals-depots"
  | "aviation-fuel"
  | "petrochemicals"
  | "chemicals"
  | "power-plant"
  | "water-treatment"
  | "cement"
  | "metal-steel"
  | "manufacturing"
  | "utilities"
  | "security-public-safety";

const INDUSTRY_CATALOG: Record<ServiceIndustryKey, ServiceIndustryItem> = {
  "oil-gas": {
    slug: "oil-gas",
    name: "Oil & Gas",
    description:
      "Upstream wellhead production, gathering centers, custody allocation skids, and pipeline integrity services.",
  },
  refinery: {
    slug: "refinery",
    name: "Refinery",
    description:
      "Downstream processing units, refined product blending, export headers, and turnaround QA/QC engineering.",
  },
  lng: {
    slug: "lng",
    name: "LNG",
    description:
      "Cryogenic custody transfer metering, boil-off monitoring, ship-to-shore fiscal verification, and plant safety.",
  },
  pipelines: {
    slug: "pipelines",
    name: "Pipelines",
    description:
      "Long-distance hydrocarbon transmission leak balance, fiscal meter proving, SCADA telemetry, and weld inspection.",
  },
  "terminals-depots": {
    slug: "terminals-depots",
    name: "Terminals & Depots",
    description:
      "Truck & marine loading gantries, batch controllers, tank gauging automation, and custody verification.",
  },
  "aviation-fuel": {
    slug: "aviation-fuel",
    name: "Aviation Fuel",
    description:
      "Jet A-1 hydrant refueling meters, OIML R117 / EI compliance proving, filtration integrity, and control systems.",
  },
  petrochemicals: {
    slug: "petrochemicals",
    name: "Petrochemicals",
    description:
      "High-precision chemical mass flow measurement, hazardous-area analyzer integration, and asset integrity.",
  },
  chemicals: {
    slug: "chemicals",
    name: "Chemicals",
    description:
      "Corrosive media metering, diaphragm seal capillary assemblies, batching automation, and alloy verification.",
  },
  "power-plant": {
    slug: "power-plant",
    name: "Power Plant",
    description:
      "Fuel gas custody measurement, turbine/boiler controls, CEMS monitoring, and pressure part NDT.",
  },
  "water-treatment": {
    slug: "water-treatment",
    name: "Water Treatment",
    description:
      "Desalination SWRO automation, pumping station SCADA, magnetic flow calibration, and chemical dosing.",
  },
  cement: {
    slug: "cement",
    name: "Cement",
    description:
      "Kiln automation, continuous dust/gas compliance, heavy structural inspection, and E&I field engineering.",
  },
  "metal-steel": {
    slug: "metal-steel",
    name: "Metal & Steel",
    description:
      "High-temperature automation, PMI alloy validation, mechanical lab testing, and crane lifting certification.",
  },
  manufacturing: {
    slug: "manufacturing",
    name: "Manufacturing",
    description:
      "High-availability PLC/SCADA cell automation, MIS production reporting, and preventive lifecycle support.",
  },
  utilities: {
    slug: "utilities",
    name: "Utilities",
    description:
      "Distributed utility SCADA networks, control room consoles, district water/power telemetry, and compliance.",
  },
  "security-public-safety": {
    slug: "security-public-safety",
    name: "Security & Public Safety",
    description:
      "ISO 11064 24/7 command-center ergonomic consoles, video walls, and mission-critical lifecycle availability.",
  },
};

export function pickIndustries(
  keys: ServiceIndustryKey[],
  customTitle = "Industries We Serve",
  customDesc = "Field-proven engineering delivery across mission-critical energy, process, and infrastructure sectors in Kuwait, UAE, and the GCC."
): NonNullable<ServicePageData["industriesServed"]> {
  return {
    eyebrow: "Application Sectors",
    title: customTitle,
    description: customDesc,
    items: keys.map((k) => INDUSTRY_CATALOG[k]),
  };
}

export const CUSTODY_FLOW_INDUSTRIES: ServiceIndustryKey[] = [
  "oil-gas",
  "refinery",
  "lng",
  "pipelines",
  "terminals-depots",
  "aviation-fuel",
];

export const EIGHT_CORE_INDUSTRIES: ServiceIndustryKey[] = [
  "oil-gas",
  "refinery",
  "petrochemicals",
  "lng",
  "power-plant",
  "water-treatment",
  "cement",
  "metal-steel",
];
