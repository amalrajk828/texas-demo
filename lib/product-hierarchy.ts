/**
 * Centralized 3-Tier Products Hierarchy (KROHNE-modeled):
 *   Tier 1: Main Category (Engineering Discipline Pillar)
 *   Tier 2: Sub-category (Product Line / Measurement Technology / Series Group)
 *   Tier 3: Product Detail (/portfolio/[slug]/ or nested equipment items)
 *
 * URL INVARIANT:
 *   Zero existing URLs are changed. All Tier 1 anchors, Tier 2 routes (/products/.../),
 *   and Tier 3 detail pages (/portfolio/[slug]/) point strictly to existing routes.
 */

export type ProductIconKey =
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

export interface Tier3ProductLink {
  label: string;
  href: string;
  specHint?: string;
}

export interface ProductSubcategoryNode {
  id: string;
  label: string;
  href: string;
  desc: string;
  iconKey: ProductIconKey;
  countLabel?: string;
  /** Paths under /products/... that belong to this sub-category node */
  matchPaths: string[];
  featuredProducts: Tier3ProductLink[];
}

export interface ProductPillar {
  id: string;
  title: string;
  shortTitle: string;
  badge: string;
  description: string;
  iconKey: ProductIconKey;
  /** Top-level category paths (/products/[category]/) shown on /products/ directory */
  topLevelCategoryPaths: string[];
  subcategories: ProductSubcategoryNode[];
}

export interface LeafSubGroupFilter {
  id: string;
  label: string;
  slugs: string[];
}

export interface BreadcrumbCrumb {
  name: string;
  href: string;
}

export function normalizeProductPath(path?: string | null): string {
  if (!path) return "/products/";
  const trimmed = path.trim();
  if (!trimmed.startsWith("/")) return "/products/";
  return trimmed.endsWith("/") ? trimmed : `${trimmed}/`;
}

/**
 * 4 Main Categories (Tier 1) -> 16 Sub-categories (Tier 2) -> Direct Product Links (Tier 3)
 */
export const PRODUCT_PILLARS: ProductPillar[] = [
  {
    id: "flow-field-instrumentation",
    title: "Flow & Field Instrumentation",
    shortTitle: "Flow & Field",
    badge: "01 · Process & Custody Flow",
    description:
      "Custody transfer metering skids, ultrasonic liquid/gas/flare flow meters, and hazardous-area process field transmitters.",
    iconKey: "gauge",
    topLevelCategoryPaths: [
      "/products/custody-metering-solutions/",
      "/products/flow-meters/",
      "/products/field-instruments/",
    ],
    subcategories: [
      {
        id: "custody-metering-solutions",
        label: "Custody Metering Skids",
        href: "/products/custody-metering-solutions/",
        desc: "Fiscal metering skids, custody flow computers & supervisory control",
        iconKey: "boxes",
        countLabel: "3 Systems",
        matchPaths: ["/products/custody-metering-solutions/"],
        featuredProducts: [
          {
            label: "Flow Metering Skid",
            href: "/portfolio/flow-metering-skid/",
            specHint: "API MPMS · TURNKEY SKID",
          },
          {
            label: "Custody Flow Computer (4000/7000 Series)",
            href: "/portfolio/flow-computer/",
            specHint: "FISCAL COMPUTATION",
          },
          {
            label: "Flow Metering Control System",
            href: "/portfolio/flow-metering-control-system/",
            specHint: "SUPERVISORY PLC/SCADA",
          },
        ],
      },
      {
        id: "flow-meters-overview",
        label: "Flow Meters (All Technologies)",
        href: "/products/flow-meters/",
        desc: "Ultrasonic, helical turbine & flare mass metering branches",
        iconKey: "gauge",
        countLabel: "3 Branches",
        matchPaths: ["/products/flow-meters/"],
        featuredProducts: [
          {
            label: "Liquid Flow Meters (13 Models)",
            href: "/products/flow-meters/liquid-flow-meters/",
            specHint: "SUB-CATEGORY · HELICAL & ULTRASONIC",
          },
          {
            label: "Gas Flow Meters (5 Models)",
            href: "/products/flow-meters/gas-flow-meters/",
            specHint: "SUB-CATEGORY · MULTIPATH ULTRASONIC",
          },
          {
            label: "Flare Gas Meters (2 Models)",
            href: "/products/flow-meters/flare-meters/",
            specHint: "SUB-CATEGORY · FLARE GAS",
          },
          {
            label: "HELICAL TZN Liquid Turbine",
            href: "/portfolio/helical-tzn/",
            specHint: "HELICAL TURBINE · CUSTODY",
          },
          {
            label: "FLOWSIC600 XT Ultrasonic Gas",
            href: "/portfolio/flowsic600-xt/",
            specHint: "4/8-PATH FISCAL ULTRASONIC",
          },
        ],
      },
      {
        id: "liquid-flow-meters",
        label: "Liquid Flow Meters",
        href: "/products/flow-meters/liquid-flow-meters/",
        desc: "Helical turbine, inline & clamp-on ultrasonic liquid meters",
        iconKey: "droplets",
        countLabel: "13 Models",
        matchPaths: ["/products/flow-meters/liquid-flow-meters/"],
        featuredProducts: [
          {
            label: "HELICAL TZN",
            href: "/portfolio/helical-tzn/",
            specHint: "CUSTODY HELICAL TURBINE",
          },
          {
            label: "HELICAL TLM",
            href: "/portfolio/helical-tlm/",
            specHint: "LOW-VISCOSITY TURBINE",
          },
          {
            label: "HELIFLU CTA",
            href: "/portfolio/heliflu-cta/",
            specHint: "BI-DIRECTIONAL TURBINE",
          },
          {
            label: "FH SONIC",
            href: "/portfolio/fh-sonic/",
            specHint: "MULTI-PATH ULTRASONIC",
          },
          {
            label: "FH83 NEO",
            href: "/portfolio/fh83-neo/",
            specHint: "INLINE ULTRASONIC LIQUID",
          },
          {
            label: "MINISONIC",
            href: "/portfolio/minisonic/",
            specHint: "INLINE / CLAMP-ON",
          },
          {
            label: "MINISONIC II",
            href: "/portfolio/miniosonic-ii/",
            specHint: "COMPACT CLAMP-ON",
          },
          {
            label: "MINISONIC II PORTABLE",
            href: "/portfolio/minisonic-ii-portable/",
            specHint: "PORTABLE ULTRASONIC",
          },
          {
            label: "UF 801P Portable",
            href: "/portfolio/uf-801p/",
            specHint: "PORTABLE CLAMP-ON",
          },
          {
            label: "UF 811 Ultrasonic",
            href: "/portfolio/uf-811/",
            specHint: "INDUSTRIAL CLAMP-ON",
          },
          {
            label: "UF 821 Ultrasonic",
            href: "/portfolio/uf-821/",
            specHint: "FIXED CLAMP-ON",
          },
          {
            label: "UF 831 Multi-Channel",
            href: "/portfolio/uf-831/",
            specHint: "MULTI-CHANNEL CLAMP-ON",
          },
          {
            label: "UF 841 Quad-Path",
            href: "/portfolio/uf-841/",
            specHint: "MULTI-PATH CLAMP-ON",
          },
        ],
      },
      {
        id: "gas-flow-meters",
        label: "Gas Flow Meters",
        href: "/products/flow-meters/gas-flow-meters/",
        desc: "Multi-path fiscal ultrasonic & process gas flow transmitters",
        iconKey: "wind",
        countLabel: "5 Models",
        matchPaths: ["/products/flow-meters/gas-flow-meters/"],
        featuredProducts: [
          {
            label: "FLOWSIC600 XT",
            href: "/portfolio/flowsic600-xt/",
            specHint: "FISCAL GAS ULTRASONIC",
          },
          {
            label: "FLOWSIC600",
            href: "/portfolio/flowsic600/",
            specHint: "MULTI-PATH ULTRASONIC",
          },
          {
            label: "FLOWSIC500",
            href: "/portfolio/flowsic500/",
            specHint: "DISTRIBUTION METER",
          },
          {
            label: "FLOWSIC600 DRU",
            href: "/portfolio/flowsic600-dru/",
            specHint: "DUAL-UNIT FISCAL",
          },
          {
            label: "FLOWSIC30",
            href: "/portfolio/flowsic30/",
            specHint: "NATURAL GAS",
          },
        ],
      },
      {
        id: "flare-meters",
        label: "Flare Gas Meters",
        href: "/products/flow-meters/flare-meters/",
        desc: "High-velocity ultrasonic flare & vent gas measurement",
        iconKey: "flame",
        countLabel: "2 Models",
        matchPaths: ["/products/flow-meters/flare-meters/"],
        featuredProducts: [
          {
            label: "FLOWSIC100-Flare-XT",
            href: "/portfolio/flowsic100-flare-xt/",
            specHint: "EXTREME FLARE RANGE",
          },
          {
            label: "FLOWSIC100 Flare",
            href: "/portfolio/flowsic100-flare/",
            specHint: "ULTRASONIC FLARE GAS",
          },
        ],
      },
      {
        id: "field-instruments",
        label: "Field Instruments",
        href: "/products/field-instruments/",
        desc: "Pressure, temperature, level, flow & asset condition sensors",
        iconKey: "wrench",
        countLabel: "5 Families",
        matchPaths: ["/products/field-instruments/"],
        featuredProducts: [
          {
            label: "Pressure Sensors",
            href: "/portfolio/pressure-sensors/",
            specHint: "TRANSMITTERS & SWITCHES",
          },
          {
            label: "Level Sensors",
            href: "/portfolio/level-sensors/",
            specHint: "CONTINUOUS & POINT",
          },
          {
            label: "Temperature Sensors",
            href: "/portfolio/temperature-sensors/",
            specHint: "RTD & THERMOCOUPLES",
          },
          {
            label: "Flow Sensor",
            href: "/portfolio/pressure-sensors-2/",
            specHint: "CALORIMETRIC FLOW",
          },
          {
            label: "Condition Monitoring Sensors",
            href: "/portfolio/condition-monitoring-sensors/",
            specHint: "MULTI-PHYSICS ASSET HEALTH",
          },
        ],
      },
    ],
  },
  {
    id: "analyzers-industrial-sensors",
    title: "Analyzers & Industrial Sensors",
    shortTitle: "Analyzers & Sensors",
    badge: "02 · Emissions, Safety & Detection",
    description:
      "Extractive & in-situ stack emission CEMS analyzers, particulate monitors, and industrial optical, RFID & machine safety sensors.",
    iconKey: "activity",
    topLevelCategoryPaths: ["/products/analyzers/", "/products/sensors/"],
    subcategories: [
      {
        id: "analyzers-overview",
        label: "Analyzers & CEMS Overview",
        href: "/products/analyzers/",
        desc: "Environmental emissions, gas spectroscopy & dust monitors",
        iconKey: "activity",
        countLabel: "3 Branches",
        matchPaths: ["/products/analyzers/"],
        featuredProducts: [
          {
            label: "CEMS Monitoring Systems",
            href: "/products/analyzers/cems/",
            specHint: "SUB-CATEGORY · MCS & DAS",
          },
          {
            label: "In-Situ Gas Analyzers",
            href: "/products/analyzers/gas-analyzers/",
            specHint: "SUB-CATEGORY · GM32 & GM35",
          },
          {
            label: "Dust & Particulate Analyzers",
            href: "/products/analyzers/dust-analyzers/",
            specHint: "SUB-CATEGORY · DUSTHUNTER",
          },
          {
            label: "MCS100FT FTIR Analyzer",
            href: "/portfolio/mcs100ft/",
            specHint: "MULTI-COMPONENT FTIR",
          },
          {
            label: "GM32 UV Gas Analyzer",
            href: "/portfolio/gm32/",
            specHint: "IN-SITU STACK MONITOR",
          },
        ],
      },
      {
        id: "analyzers-cems",
        label: "CEMS Systems & Shelters",
        href: "/products/analyzers/cems/",
        desc: "MCS100FT, MCS200HW, CEMS DAS & turnkey analyzer shelters",
        iconKey: "shield",
        countLabel: "4 Systems",
        matchPaths: ["/products/analyzers/cems/"],
        featuredProducts: [
          {
            label: "MCS100FT",
            href: "/portfolio/mcs100ft/",
            specHint: "FTIR MULTI-COMPONENT CEMS",
          },
          {
            label: "MCS200HW",
            href: "/portfolio/mcs200hw/",
            specHint: "HOT-WET EXTRACTIVE CEMS",
          },
          {
            label: "CEMS DAS",
            href: "/portfolio/cems-das/",
            specHint: "DATA ACQUISITION & REPORTING",
          },
          {
            label: "Special Shelter",
            href: "/portfolio/special-shelter/",
            specHint: "TURNKEY ANALYZER HOUSE",
          },
        ],
      },
      {
        id: "analyzers-gas",
        label: "In-Situ Gas Analyzers",
        href: "/products/analyzers/gas-analyzers/",
        desc: "Cross-duct UV/IR in-situ stack gas monitoring",
        iconKey: "wind",
        countLabel: "2 Models",
        matchPaths: ["/products/analyzers/gas-analyzers/"],
        featuredProducts: [
          {
            label: "GM32",
            href: "/portfolio/gm32/",
            specHint: "UV-RAS SPECTROSCOPY",
          },
          {
            label: "GM35",
            href: "/portfolio/gm35/",
            specHint: "IR IN-SITU GAS",
          },
        ],
      },
      {
        id: "analyzers-dust",
        label: "Dust & Particulate Analyzers",
        href: "/products/analyzers/dust-analyzers/",
        desc: "Scattered-light optical particulate emission monitors",
        iconKey: "layers",
        countLabel: "2 Models",
        matchPaths: ["/products/analyzers/dust-analyzers/"],
        featuredProducts: [
          {
            label: "DUSTHUNTER T100",
            href: "/portfolio/dusthunder-t100/",
            specHint: "TRANSMITTANCE DUST MONITOR",
          },
          {
            label: "DUSTHUNTER T200",
            href: "/portfolio/dusthunter-t200/",
            specHint: "HIGH-PRECISION TRANSMISSOMETER",
          },
        ],
      },
      {
        id: "sensors-optical",
        label: "Optical & Contrast Sensors",
        href: "/products/sensors/#sub=optical-contrast",
        desc: "Photoelectric, fiber-optic, fork, contrast & glare detection",
        iconKey: "radio",
        countLabel: "5 Families",
        matchPaths: ["/products/sensors/"],
        featuredProducts: [
          {
            label: "Photoelectric Sensors",
            href: "/portfolio/photoelectric-sensors/",
            specHint: "OPTICAL DETECTION",
          },
          {
            label: "Fiber-Optic Sensors & Fibers",
            href: "/portfolio/fiber-optic-sensors-and-fibers/",
            specHint: "HIGH-TEMP / TIGHT SPACE",
          },
          {
            label: "Contrast Sensors",
            href: "/portfolio/contrast-sensors/",
            specHint: "PRINT & MARK DETECTION",
          },
          {
            label: "Fork Sensors",
            href: "/portfolio/fork-sensors/",
            specHint: "LABEL & EDGE SENSING",
          },
          {
            label: "Glare Sensors",
            href: "/portfolio/glare-sensors/",
            specHint: "GLOSS & SURFACE CONTROL",
          },
        ],
      },
      {
        id: "sensors-safety-motion",
        label: "Safety, Radar, Auto-ID & Encoders",
        href: "/products/sensors/#sub=machine-safety",
        desc: "Safety light curtains, laser scanners, distance, RFID & encoders",
        iconKey: "shield",
        countLabel: "17 Families",
        matchPaths: [],
        featuredProducts: [
          {
            label: "Safety Light Curtains",
            href: "/portfolio/safety-light-curtains/",
            specHint: "MACHINE SAFETY",
          },
          {
            label: "Safety Laser Scanners",
            href: "/portfolio/safety-laser-scanners/",
            specHint: "AREA PROTECTION",
          },
          {
            label: "Safety Camera Sensors",
            href: "/portfolio/safety-camera-sensors/",
            specHint: "3D VISION SAFETY",
          },
          {
            label: "Safety Light-Beam Sensors",
            href: "/portfolio/safety-light-beam-sensors/",
            specHint: "SINGLE-BEAM GUARDING",
          },
          {
            label: "Safety Distance Sensors",
            href: "/portfolio/safety-distance-sensors/",
            specHint: "SAFE POSITIONING",
          },
          {
            label: "Radar Sensors",
            href: "/portfolio/radar-sensors/",
            specHint: "HARSH ENVIRONMENT",
          },
          {
            label: "Distance Sensors",
            href: "/portfolio/distance-sensors/",
            specHint: "LASER MEASUREMENT",
          },
          {
            label: "Encoders",
            href: "/portfolio/encoders/",
            specHint: "ROTARY & LINEAR",
          },
          {
            label: "Motor Feedback Systems",
            href: "/portfolio/motor-feedback-systems/",
            specHint: "SERVO POSITION FEEDBACK",
          },
          {
            label: "Inductive Proximity Sensors",
            href: "/portfolio/inductive-proximity-sensors/",
            specHint: "NON-CONTACT METAL",
          },
          {
            label: "Magnetic Sensors",
            href: "/portfolio/magnetic-sensors/",
            specHint: "PISTON & FIELD SENSING",
          },
          {
            label: "Cylinder Sensors",
            href: "/portfolio/cylinder-sensors/",
            specHint: "PNEUMATIC POSITION",
          },
          {
            label: "Non-Contact Motion Sensors",
            href: "/portfolio/non-contact-motion-sensors/",
            specHint: "SPEED & LENGTH",
          },
          {
            label: "RFID Systems",
            href: "/portfolio/rfid/",
            specHint: "INDUSTRIAL AUTO-ID",
          },
          {
            label: "Image-Based Code Readers",
            href: "/portfolio/image-based-code-readers/",
            specHint: "1D / 2D VISION CODE",
          },
          {
            label: "Fixed Mount Barcode Scanners",
            href: "/portfolio/fixed-mount-barcode-scanners/",
            specHint: "CONVEYOR TRACK & TRACE",
          },
          {
            label: "Mobile Handheld Scanners",
            href: "/portfolio/mobile-handheld-scanners/",
            specHint: "RUGGED PORTABLE ID",
          },
        ],
      },
    ],
  },
  {
    id: "automation-scada-control",
    title: "Automation, SCADA & Control Rooms",
    shortTitle: "Automation & SCADA",
    badge: "03 · PLC, HMI, SCADA & Consoles",
    description:
      "Modular & compact PLCs, enterprise SCADA platforms, graphic HMI terminals, turnkey DCS panels, and ISO 11064 control consoles.",
    iconKey: "cpu",
    topLevelCategoryPaths: [
      "/products/industrial-automation/",
      "/products/plc/",
      "/products/iconics/",
      "/products/got/",
      "/products/control-room-interior-and-console/",
    ],
    subcategories: [
      {
        id: "plc-systems",
        label: "PLC & Controller Systems",
        href: "/products/plc/",
        desc: "Modular high-performance iQ-R / Q Series & compact FX5 micro PLCs",
        iconKey: "cpu",
        countLabel: "5 Series",
        matchPaths: ["/products/plc/"],
        featuredProducts: [
          {
            label: "MELSEC iQ-R Series",
            href: "/portfolio/melsec-iq-r-series/",
            specHint: "NEXT-GEN MODULAR PAC",
          },
          {
            label: "MELSEC-Q Series",
            href: "/portfolio/melsec-q-series/",
            specHint: "HIGH-SPEED AUTOMATION",
          },
          {
            label: "FX5U PLC",
            href: "/portfolio/fx5u-plc/",
            specHint: "ALL-IN-ONE COMPACT",
          },
          {
            label: "FX5UJ PLC",
            href: "/portfolio/fx5uj-plc-2/",
            specHint: "IOT MICRO CONTROLLER",
          },
          {
            label: "FX5S PLC",
            href: "/portfolio/fx5s-plc/",
            specHint: "COMPACT ECONOMY PLC",
          },
        ],
      },
      {
        id: "iconics-scada",
        label: "SCADA & IIoT Supervision",
        href: "/products/iconics/",
        desc: "GENESIS64 enterprise visualization, alarm & OPC UA telemetry",
        iconKey: "monitor",
        countLabel: "Enterprise Platform",
        matchPaths: ["/products/iconics/"],
        featuredProducts: [
          {
            label: "GENESIS64 SCADA Suite",
            href: "/portfolio/genesis64/",
            specHint: "64-BIT OPC UA & 3D SCADA",
          },
        ],
      },
      {
        id: "got-hmi",
        label: "Graphic Operator Panels (HMI)",
        href: "/products/got/",
        desc: "GOT2000 industrial touch terminals for panel & plant floor",
        iconKey: "tablet",
        countLabel: "HMI Family",
        matchPaths: ["/products/got/"],
        featuredProducts: [
          {
            label: "GOT2000 Series",
            href: "/portfolio/got2000series/",
            specHint: "INDUSTRIAL GRAPHIC HMI",
          },
        ],
      },
      {
        id: "industrial-automation",
        label: "Industrial Automation Systems",
        href: "/products/industrial-automation/",
        desc: "Turnkey DCS/SIS panels, PLC I/O, servers & industrial switches",
        iconKey: "workflow",
        countLabel: "7 Solutions",
        matchPaths: ["/products/industrial-automation/"],
        featuredProducts: [
          {
            label: "Industrial Control Panels",
            href: "/portfolio/industrial-control-panels/",
            specHint: "CUSTOM UL/IEC PANELS",
          },
          {
            label: "PLC & I/O Module",
            href: "/portfolio/plc-i-o-module/",
            specHint: "DISTRIBUTED FIELD I/O",
          },
          {
            label: "Controller",
            href: "/portfolio/controller/",
            specHint: "PROCESS CONTROLLERS",
          },
          {
            label: "Converters",
            href: "/portfolio/converters/",
            specHint: "SIGNAL & PROTOCOL",
          },
          {
            label: "Industrial Ethernet Network Switch",
            href: "/portfolio/industrial-ethernet-network-switch/",
            specHint: "MANAGED OT SWITCHING",
          },
          {
            label: "Industrial Workstation & Server",
            href: "/portfolio/industrial-workstation-server-desktop-pc/",
            specHint: "RUGGEDIZED COMPUTING",
          },
          {
            label: "Industrial Consoles",
            href: "/portfolio/industrial-consoles/",
            specHint: "OPERATOR WORKSTATIONS",
          },
        ],
      },
      {
        id: "control-room-consoles",
        label: "Control Room Consoles",
        href: "/products/control-room-interior-and-console/",
        desc: "ISO 11064 ergonomic control desks & mission-critical consoles",
        iconKey: "monitor",
        countLabel: "9 Models",
        matchPaths: ["/products/control-room-interior-and-console/"],
        featuredProducts: [
          {
            label: "XLAT Modular Console",
            href: "/portfolio/xlat/",
            specHint: "MODULAR · ERGONOMIC",
          },
          {
            label: "XLAT CYBER",
            href: "/portfolio/xlat-cyber/",
            specHint: "COMMAND & CONTROL",
          },
          {
            label: "XLAT SE",
            href: "/portfolio/xlat-se/",
            specHint: "SPECIALIZED OPERATOR",
          },
          {
            label: "XLAT XE",
            href: "/portfolio/xlat-xe/",
            specHint: "MULTI-MONITOR CONSOLE",
          },
          {
            label: "XLAT ZE",
            href: "/portfolio/xlat-ze/",
            specHint: "COMMAND DESK SERIES",
          },
          {
            label: "DYNAMIC M",
            href: "/portfolio/dynamic-m/",
            specHint: "SIT-STAND CONSOLE",
          },
          {
            label: "DYNAMIC XE",
            href: "/portfolio/dynamic-xe/",
            specHint: "DUAL-LEVEL DESK",
          },
          {
            label: "INFI XE",
            href: "/portfolio/infi-xe/",
            specHint: "HEAVY-DUTY CONTROL",
          },
          {
            label: "XTRON",
            href: "/portfolio/xtron/",
            specHint: "EXECUTIVE OPERATOR STATION",
          },
        ],
      },
    ],
  },
  {
    id: "drives-servo-motion",
    title: "Drives, Inverters & Motion",
    shortTitle: "Drives & Motion",
    badge: "04 · Variable Frequency & Servos",
    description:
      "Variable frequency motor drives (VFDs) and high-precision AC servo amplifiers and motors for continuous process and machine control.",
    iconKey: "zap",
    topLevelCategoryPaths: [
      "/products/frequency-inverter-vfd/",
      "/products/acservos/",
    ],
    subcategories: [
      {
        id: "vfd-inverters",
        label: "Frequency Inverters (VFD)",
        href: "/products/frequency-inverter-vfd/",
        desc: "FR-A800, F800, E800, D700 & CS80 variable frequency drives",
        iconKey: "zap",
        countLabel: "10 Series",
        matchPaths: ["/products/frequency-inverter-vfd/"],
        featuredProducts: [
          {
            label: "FR-A800-E Series",
            href: "/portfolio/fra800e/",
            specHint: "HIGH-PERFORMANCE VECTOR",
          },
          {
            label: "FR-F800 Series",
            href: "/portfolio/frf800/",
            specHint: "HVAC / PUMP & FAN",
          },
          {
            label: "FR-F800-E Series",
            href: "/portfolio/f800e/",
            specHint: "ETHERNET PUMP & FAN",
          },
          {
            label: "FR-F846-E Series",
            href: "/portfolio/f846e/",
            specHint: "HIGH-POWER IP55",
          },
          {
            label: "E800-E Ethernet Series",
            href: "/portfolio/e800e/",
            specHint: "DUAL ETHERNET VFD",
          },
          {
            label: "FR-E800 Series",
            href: "/portfolio/fre800/",
            specHint: "COMPACT GENERAL VFD",
          },
          {
            label: "E800-SCE Safety Series",
            href: "/portfolio/e800sce/",
            specHint: "STO / INTEGRATED SAFETY",
          },
          {
            label: "FR-CS80 Series",
            href: "/portfolio/cs80/",
            specHint: "COMPACT MAGNETIC FLUX",
          },
          {
            label: "FR-D700 Series",
            href: "/portfolio/frd700/",
            specHint: "COMPACT MICRO DRIVE",
          },
          {
            label: "FR-A741 Regenerative",
            href: "/portfolio/a741/",
            specHint: "POWER REGENERATION",
          },
        ],
      },
      {
        id: "ac-servos-motion",
        label: "AC Servos & Motion",
        href: "/products/acservos/",
        desc: "MELSERVO MR-JE & MR-JET amplifiers with HG servomotors",
        iconKey: "sliders",
        countLabel: "6 Systems",
        matchPaths: ["/products/acservos/"],
        featuredProducts: [
          {
            label: "MR-JE Series Servo Drive",
            href: "/portfolio/melservo-je-servo-drive/",
            specHint: "STANDARD MOTION CONTROL",
          },
          {
            label: "HG-KN Servo Motors",
            href: "/portfolio/melservo-je-hg-kn-servo-motor/",
            specHint: "LOW-INERTIA COMPACT",
          },
          {
            label: "HG-SN Servo Motors",
            href: "/portfolio/melservo-je-hg-sn-servo-motor/",
            specHint: "MEDIUM-INERTIA TORQUE",
          },
          {
            label: "MR-JET Series Servo Drive",
            href: "/portfolio/melservo-jet-servo-drive/",
            specHint: "ETHERCAT SERVO DRIVE",
          },
          {
            label: "HG-KNS Servo Motors",
            href: "/portfolio/melservo-jet-hg-kns-servo-motor/",
            specHint: "COMPACT ETHERCAT MOTOR",
          },
          {
            label: "HG-SNS Servo Motors",
            href: "/portfolio/melservo-jet-hg-sns-servo-motor/",
            specHint: "HIGH-CAPACITY ETHERCAT",
          },
        ],
      },
    ],
  },
];

/**
 * Sub-category technology/series filter groups for dense leaf catalog pages.
 * Keys are normalized trailing-slash category paths.
 */
export const LEAF_SUBGROUP_FILTERS: Record<string, LeafSubGroupFilter[]> = {
  "/products/sensors/": [
    {
      id: "optical-contrast",
      label: "Optical & Contrast",
      slugs: [
        "photoelectric-sensors",
        "fiber-optic-sensors-and-fibers",
        "fork-sensors",
        "contrast-sensors",
        "glare-sensors",
      ],
    },
    {
      id: "distance-radar-autoid",
      label: "Distance, Radar & Auto-ID",
      slugs: [
        "distance-sensors",
        "radar-sensors",
        "fixed-mount-barcode-scanners",
        "image-based-code-readers",
        "mobile-handheld-scanners",
        "rfid",
      ],
    },
    {
      id: "machine-safety",
      label: "Machine Safety",
      slugs: [
        "safety-light-curtains",
        "safety-laser-scanners",
        "safety-camera-sensors",
        "safety-light-beam-sensors",
        "safety-distance-sensors",
      ],
    },
    {
      id: "position-encoders",
      label: "Position & Encoders",
      slugs: [
        "inductive-proximity-sensors",
        "magnetic-sensors",
        "cylinder-sensors",
        "encoders",
        "motor-feedback-systems",
        "non-contact-motion-sensors",
      ],
    },
  ],
  "/products/frequency-inverter-vfd/": [
    {
      id: "compact-general-vfd",
      label: "Compact & General Purpose",
      slugs: ["cs80", "frd700", "fre800", "e800e", "e800sce"],
    },
    {
      id: "vector-regen-vfd",
      label: "High-Performance & Regen",
      slugs: ["fra800e", "a741"],
    },
    {
      id: "hvac-pump-vfd",
      label: "Fan, Pump & Process",
      slugs: ["frf800", "f800e", "f846e"],
    },
  ],
  "/products/acservos/": [
    {
      id: "mr-je-series",
      label: "MR-JE Servo System",
      slugs: [
        "melservo-je-servo-drive",
        "melservo-je-hg-kn-servo-motor",
        "melservo-je-hg-sn-servo-motor",
      ],
    },
    {
      id: "mr-jet-series",
      label: "MR-JET Servo System",
      slugs: [
        "melservo-jet-servo-drive",
        "melservo-jet-hg-kns-servo-motor",
        "melservo-jet-hg-sns-servo-motor",
      ],
    },
  ],
  "/products/plc/": [
    {
      id: "modular-plc",
      label: "Modular iQ-R & Q Series",
      slugs: ["melsec-iq-r-series", "melsec-q-series"],
    },
    {
      id: "compact-plc",
      label: "Compact FX5 Micro PLCs",
      slugs: ["fx5u-plc", "fx5uj-plc-2", "fx5s-plc"],
    },
  ],
  "/products/control-room-interior-and-console/": [
    {
      id: "xlat-consoles",
      label: "XLAT Modular Series",
      slugs: ["xlat", "xlat-cyber", "xlat-se", "xlat-xe", "xlat-ze"],
    },
    {
      id: "dynamic-infi-xtron",
      label: "DYNAMIC, INFI & XTRON",
      slugs: ["dynamic-m", "dynamic-xe", "infi-xe", "xtron"],
    },
  ],
  "/products/industrial-automation/": [
    {
      id: "controllers-io",
      label: "Controllers & I/O",
      slugs: ["controller", "plc-i-o-module", "converters"],
    },
    {
      id: "panels-networking",
      label: "Panels, Computing & Networking",
      slugs: [
        "industrial-control-panels",
        "industrial-workstation-server-desktop-pc",
        "industrial-ethernet-network-switch",
        "industrial-consoles",
      ],
    },
  ],
  "/products/field-instruments/": [
    {
      id: "process-variables",
      label: "Pressure, Temp, Level & Flow",
      slugs: [
        "pressure-sensors",
        "temperature-sensors",
        "level-sensors",
        "pressure-sensors-2",
      ],
    },
    {
      id: "condition-monitoring",
      label: "Condition Monitoring",
      slugs: ["condition-monitoring-sensors"],
    },
  ],
  "/products/flow-meters/gas-flow-meters/": [
    {
      id: "custody-gas",
      label: "Custody & Fiscal Ultrasonic",
      slugs: ["flowsic600-xt", "flowsic600", "flowsic600-dru"],
    },
    {
      id: "process-distribution-gas",
      label: "Process & Commercial Metering",
      slugs: ["flowsic500", "flowsic30"],
    },
  ],
};

/**
 * Nested category branches mapped cleanly to their Tier-2 parent hub and Tier-1 Pillar.
 */
const NESTED_PARENT_HUB: Record<string, { name: string; href: string }> = {
  "/products/flow-meters/liquid-flow-meters/": {
    name: "Flow Meters",
    href: "/products/flow-meters/",
  },
  "/products/flow-meters/gas-flow-meters/": {
    name: "Flow Meters",
    href: "/products/flow-meters/",
  },
  "/products/flow-meters/flare-meters/": {
    name: "Flow Meters",
    href: "/products/flow-meters/",
  },
  "/products/analyzers/cems/": {
    name: "Analyzers & CEMS",
    href: "/products/analyzers/",
  },
  "/products/analyzers/gas-analyzers/": {
    name: "Analyzers & CEMS",
    href: "/products/analyzers/",
  },
  "/products/analyzers/dust-analyzers/": {
    name: "Analyzers & CEMS",
    href: "/products/analyzers/",
  },
};

/**
 * Legacy aliases used by older PRODUCTS entries or product-details.json paths
 * so every /portfolio/[slug]/ breadcrumb always resolves to a valid 200 route.
 */
const LEGACY_SUBCATEGORY_FALLBACKS: Record<string, { name: string; href: string }> = {
  "/products/cems/": { name: "CEMS Monitoring Systems", href: "/products/analyzers/cems/" },
  "/products/gas-analyzers/": { name: "Gas Analyzers", href: "/products/analyzers/gas-analyzers/" },
  "/products/dust-analyzers/": { name: "Dust Analyzers", href: "/products/analyzers/dust-analyzers/" },
  "/products/liquid-flow-meters/": {
    name: "Liquid Flow Meters",
    href: "/products/flow-meters/liquid-flow-meters/",
  },
  "/products/flare-meters/": {
    name: "Flare Gas Meters",
    href: "/products/flow-meters/flare-meters/",
  },
};

const SLUG_SUBCATEGORY_OVERRIDES: Record<string, { name: string; href: string }> = {
  "flow-metering-skid": {
    name: "Custody Metering Solutions",
    href: "/products/custody-metering-solutions/",
  },
  "flow-computer": {
    name: "Custody Metering Solutions",
    href: "/products/custody-metering-solutions/",
  },
  "cems-solutions": { name: "CEMS Monitoring Systems", href: "/products/analyzers/cems/" },
  "ultrasonic-liquid-flow-meter": {
    name: "Liquid Flow Meters",
    href: "/products/flow-meters/liquid-flow-meters/",
  },
  "ultrasonic-gas-flow-meter": {
    name: "Gas Flow Meters",
    href: "/products/flow-meters/gas-flow-meters/",
  },
  "helical-turbine-meter": {
    name: "Liquid Flow Meters",
    href: "/products/flow-meters/liquid-flow-meters/",
  },
  "flare-meter": {
    name: "Flare Gas Meters",
    href: "/products/flow-meters/flare-meters/",
  },
  "custody-transfer-gas-flow-meter": {
    name: "Gas Flow Meters",
    href: "/products/flow-meters/gas-flow-meters/",
  },
  "non-custody-transfer-gas-flow-meter": {
    name: "Gas Flow Meters",
    href: "/products/flow-meters/gas-flow-meters/",
  },
  "clamp-on-meter": {
    name: "Liquid Flow Meters",
    href: "/products/flow-meters/liquid-flow-meters/",
  },
  "master-meter": {
    name: "Flow Meters",
    href: "/products/flow-meters/",
  },
  "gas-analyzers": {
    name: "Gas Analyzers",
    href: "/products/analyzers/gas-analyzers/",
  },
  "extractive-gas-analyzers": {
    name: "Gas Analyzers",
    href: "/products/analyzers/gas-analyzers/",
  },
  "dust-analyzer": {
    name: "Dust Analyzers",
    href: "/products/analyzers/dust-analyzers/",
  },
};

const SUBCATEGORY_DISPLAY_NAMES: Record<string, string> = {
  "/products/custody-metering-solutions/": "Custody Metering Solutions",
  "/products/flow-meters/": "Flow Meters",
  "/products/flow-meters/liquid-flow-meters/": "Liquid Flow Meters",
  "/products/flow-meters/gas-flow-meters/": "Gas Flow Meters",
  "/products/flow-meters/flare-meters/": "Flare Gas Meters",
  "/products/field-instruments/": "Field Instruments",
  "/products/analyzers/": "Analyzers & CEMS",
  "/products/analyzers/cems/": "CEMS Monitoring Systems",
  "/products/analyzers/gas-analyzers/": "Gas Analyzers",
  "/products/analyzers/dust-analyzers/": "Dust Analyzers",
  "/products/sensors/": "Industrial Sensors",
  "/products/industrial-automation/": "Industrial Automation Systems",
  "/products/plc/": "PLC Systems",
  "/products/iconics/": "SCADA & IIoT Software",
  "/products/got/": "Graphic HMI Panels",
  "/products/control-room-interior-and-console/": "Control Room Consoles",
  "/products/frequency-inverter-vfd/": "Frequency Inverters (VFD)",
  "/products/acservos/": "AC Servos & Motion",
};

export function findPillarForPath(path?: string | null): ProductPillar | undefined {
  const norm = normalizeProductPath(path);
  return PRODUCT_PILLARS.find(
    (pillar) =>
      pillar.topLevelCategoryPaths.includes(norm) ||
      pillar.subcategories.some((sub) => sub.matchPaths.includes(norm)) ||
      pillar.topLevelCategoryPaths.some((top) => norm.startsWith(top))
  );
}

export function getSubGroupFilters(categoryPath: string): LeafSubGroupFilter[] {
  const norm = normalizeProductPath(categoryPath);
  return LEAF_SUBGROUP_FILTERS[norm] || [];
}

/**
 * 3-Tier breadcrumb trail for category & sub-category pages (/products/[...slug]/):
 *   Home -> Products -> [Main Category Pillar] -> ([Parent Hub]) -> Current Category
 */
export function buildCategoryBreadcrumbs(
  categoryPath: string,
  categoryTitle: string
): BreadcrumbCrumb[] {
  const norm = normalizeProductPath(categoryPath);
  const pillar = findPillarForPath(norm);
  const parentHub = NESTED_PARENT_HUB[norm];

  const items: BreadcrumbCrumb[] = [
    { name: "Home", href: "/" },
    { name: "Products", href: "/products/" },
  ];

  if (pillar) {
    items.push({
      name: pillar.shortTitle,
      href: `/products/#${pillar.id}`,
    });
  }

  if (parentHub && parentHub.href !== norm) {
    items.push({
      name: parentHub.name,
      href: parentHub.href,
    });
  }

  items.push({
    name: categoryTitle,
    href: norm,
  });

  return items;
}

/**
 * 3-Tier breadcrumb trail for product detail pages (/portfolio/[slug]/):
 *   Home -> Products -> Main Category Pillar -> Sub-category -> Product Detail
 */
export function buildProductDetailBreadcrumbs(params: {
  slug: string;
  name: string;
  category?: string;
  parentPath?: string;
}): BreadcrumbCrumb[] {
  const override = SLUG_SUBCATEGORY_OVERRIDES[params.slug];
  const rawNorm = normalizeProductPath(params.parentPath);
  const fallback = LEGACY_SUBCATEGORY_FALLBACKS[rawNorm];

  let subHref = override?.href || fallback?.href || rawNorm;
  if (!SUBCATEGORY_DISPLAY_NAMES[subHref]) {
    const parentPrefix = findPillarForPath(subHref);
    if (!parentPrefix) {
      subHref = "/products/";
    }
  }

  const subName =
    override?.name ||
    fallback?.name ||
    SUBCATEGORY_DISPLAY_NAMES[subHref] ||
    params.category ||
    "Equipment";

  const pillar = findPillarForPath(subHref);
  const items: BreadcrumbCrumb[] = [
    { name: "Home", href: "/" },
    { name: "Products", href: "/products/" },
  ];

  if (pillar) {
    items.push({
      name: pillar.shortTitle,
      href: `/products/#${pillar.id}`,
    });
  }

  if (subHref && subHref !== "/products/") {
    items.push({
      name: subName,
      href: subHref,
    });
  }

  items.push({
    name: params.name,
    href: `/portfolio/${params.slug}/`,
  });

  return items;
}

/**
 * Find peer Sub-categories inside the same Main Category Pillar for cross-navigation.
 */
export function getPeerSubcategories(categoryPath: string): {
  pillar?: ProductPillar;
  peers: ProductSubcategoryNode[];
} {
  const norm = normalizeProductPath(categoryPath);
  const pillar = findPillarForPath(norm);
  if (!pillar) return { peers: [] };
  // Deduplicate by href so peer bar stays crisp
  const seen = new Set<string>();
  const peers = pillar.subcategories.filter((sub) => {
    const baseHref = sub.href.split("#")[0];
    if (seen.has(baseHref)) return false;
    seen.add(baseHref);
    return true;
  });
  return { pillar, peers };
}
