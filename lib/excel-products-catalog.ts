import type { ProductIconKey } from "./product-hierarchy";

export interface ExcelProductFamily {
  no: number;
  excelCategory: string;
  disciplineId: string;
  name: string;
  variants: string;
  applications: string;
  industries: string[];
  href: string;
}

export interface KrohneDisciplineSubLink {
  label: string;
  href: string;
}

export interface KrohneDisciplineCard {
  id: string;
  num: string;
  eyebrow: string;
  title: string;
  shortLabel: string;
  description: string;
  highlightHtml: string;
  href: string;
  image: string;
  iconKey: ProductIconKey;
  excelRange: string;
  subLinks: KrohneDisciplineSubLink[];
}

export const KROHNE_DISCIPLINES: KrohneDisciplineCard[] = [
  {
    id: "flow-measurement",
    num: "01",
    eyebrow: "Flow Measurement",
    title: "Flow Measurement",
    shortLabel: "Flow",
    description:
      "Custody transfer and process meters for crude, refined fuels, natural gas, steam, water, and flare stacks.",
    highlightHtml:
      "<b>Liquid, gas &amp; flare</b> meters for <b>custody transfer</b> and process lines.",
    href: "/products/flow-meters/",
    image: "/images/liquid_flow_meters/fh_sonic/1.png",
    iconKey: "gauge",
    excelRange: "Excel #1–17",
    subLinks: [
      { label: "Liquid Flow Meters", href: "/products/flow-meters/liquid-flow-meters/" },
      { label: "Gas Flow Meters", href: "/products/flow-meters/gas-flow-meters/" },
      { label: "Flare Gas Meters", href: "/products/flow-meters/flare-meters/" },
      { label: "Coriolis, DP & Volumetric", href: "/products/flow-meters/" },
    ],
  },
  {
    id: "custody-provers-sampling",
    num: "02",
    eyebrow: "Metering · Provers · Sampling",
    title: "Custody Skids, Provers & Sampling",
    shortLabel: "Custody & Provers",
    description:
      "Turnkey fiscal metering skids, flow computers, TEXAFLOW supervisory SCADA, API provers, and ISO 3171 samplers.",
    highlightHtml:
      "<b>Fiscal metering skids</b>, flow computers, <b>provers &amp; auto samplers</b>.",
    href: "/products/custody-metering-solutions/",
    image: "/flow_metering_skid.jpg",
    iconKey: "boxes",
    excelRange: "Excel #18–38",
    subLinks: [
      { label: "Custody Metering Skids", href: "/products/custody-metering-solutions/" },
      { label: "Flow Computers & TEXAFLOW", href: "/portfolio/flow-computer/" },
      { label: "Meter Provers & Calibration", href: "/products/provers/" },
      { label: "Auto Sampling & Blending", href: "/products/sampling-systems/" },
    ],
  },
  {
    id: "field-instrumentation-sensors",
    num: "03",
    eyebrow: "Pressure · Temp · Level · Sensors",
    title: "Field Instrumentation & Sensors",
    shortLabel: "Field & Sensors",
    description:
      "Hazardous-area pressure, DP, temperature, radar/GWR level transmitters, manifolds, Ex boxes, and industrial sensors.",
    highlightHtml:
      "<b>Pressure, temperature &amp; radar level</b> transmitters plus <b>safety sensors</b>.",
    href: "/products/field-instruments/",
    image: "/images/field_instruments/pressure_sensors/1.png",
    iconKey: "wrench",
    excelRange: "Excel #39–49, #56–57",
    subLinks: [
      { label: "Pressure & Diaphragm Seals", href: "/portfolio/pressure-sensors/" },
      { label: "Temperature & Thermowells", href: "/portfolio/temperature-sensors/" },
      { label: "Radar, GWR & Level Gauges", href: "/portfolio/level-sensors/" },
      { label: "Industrial Sensors & Ex Boxes", href: "/products/sensors/" },
    ],
  },
  {
    id: "analytical-cems",
    num: "04",
    eyebrow: "Process & Stack Analytics",
    title: "Analytical Measurement & CEMS",
    shortLabel: "Analyzers & CEMS",
    description:
      "QAL1/EPA emissions CEMS, process gas chromatographs, TDLAS laser analyzers, dust monitors, and turnkey shelters.",
    highlightHtml:
      "<b>Stack CEMS</b>, process gas chromatographs, <b>laser &amp; dust</b> analyzers.",
    href: "/products/analyzers/",
    image: "/cems.webp",
    iconKey: "activity",
    excelRange: "Excel #50–55",
    subLinks: [
      { label: "CEMS & Emission Analyzers", href: "/products/analyzers/cems/" },
      { label: "Process GCs & Laser Gas", href: "/products/analyzers/gas-analyzers/" },
      { label: "Dust & Particulate Monitors", href: "/products/analyzers/dust-analyzers/" },
      { label: "SWAS & Analyzer Shelters", href: "/portfolio/special-shelter/" },
    ],
  },
  {
    id: "automation-drives-software",
    num: "05",
    eyebrow: "PLC · SCADA · Drives · AI",
    title: "Automation, Drives & Software",
    shortLabel: "Automation & AI",
    description:
      "MELSEC PLCs, GOT HMIs, GENESIS64 SCADA, VFDs, AC servos, industrial connectivity, historian, and Space AI.",
    highlightHtml:
      "<b>PLCs, SCADA, HMIs</b>, VFDs, servos &amp; <b>predictive Space AI</b>.",
    href: "/products/industrial-automation/",
    image: "/images/plc/MELSEC-iQ-R-Series.png",
    iconKey: "cpu",
    excelRange: "Excel #58–67",
    subLinks: [
      { label: "PLC & I/O Systems", href: "/products/plc/" },
      { label: "SCADA & Operator HMIs", href: "/products/iconics/" },
      { label: "VFDs, AC Servos & Robotics", href: "/products/frequency-inverter-vfd/" },
      { label: "Historian, Connectivity & AI", href: "/portfolio/industrial-ai/" },
    ],
  },
  {
    id: "control-room-solutions",
    num: "06",
    eyebrow: "ISO 11064 Command Centers",
    title: "Control Room Solutions",
    shortLabel: "Control Room",
    description:
      "24/7 ergonomic operator consoles, motorized sit-stand desks, video walls, ESD raised floors, and acoustic fit-outs.",
    highlightHtml:
      "<b>ISO 11064 consoles</b>, sit-stand desks, video walls &amp; <b>ESD interiors</b>.",
    href: "/products/control-room-interior-and-console/",
    image: "/images/control_room_interior_and_console/xlat/2.jpg",
    iconKey: "monitor",
    excelRange: "Excel #68–75",
    subLinks: [
      { label: "ISO 11064 Operator Consoles", href: "/portfolio/xlat/" },
      { label: "Sit-Stand & Video Walls", href: "/portfolio/sit-stand-workstations/" },
      { label: "ESD Raised Access Flooring", href: "/portfolio/raised-access-flooring/" },
      { label: "Interiors, Ceilings & Lighting", href: "/products/control-room-interior-and-console/" },
    ],
  },
];

export const EXCEL_PRODUCT_FAMILIES: ExcelProductFamily[] = [
  // 1. Flow Measurement (1–17)
  {
    no: 1,
    excelCategory: "Flow Measurement",
    disciplineId: "flow-measurement",
    name: "Turbine Flowmeters",
    variants: "Conventional liquid turbine meters for low-viscosity fluids; gas turbine meters; skid-mounted versions",
    applications: "Product metering, loading terminals, gas distribution, process control",
    industries: ["Oil & Gas", "Refinery", "Petrochemicals", "Terminals & Depots", "Pipelines", "Aviation Fuel"],
    href: "/portfolio/turbine-flowmeters/",
  },
  {
    no: 2,
    excelCategory: "Flow Measurement",
    disciplineId: "flow-measurement",
    name: "Helical Turbine Flowmeters",
    variants: "Helical-rotor turbine meters with viscosity compensation; master meter versions",
    applications: "Custody transfer, crude & refined products, master metering, aviation fuel",
    industries: ["Oil & Gas", "Refinery", "Pipelines", "Terminals & Depots", "Aviation Fuel"],
    href: "/portfolio/helical-tzn/",
  },
  {
    no: 3,
    excelCategory: "Flow Measurement",
    disciplineId: "flow-measurement",
    name: "Coriolis Mass Flowmeters",
    variants: "Direct mass, density and temperature measurement; high-accuracy and high-pressure designs",
    applications: "Custody transfer, blending, chemical dosing, LPG / LNG",
    industries: ["Oil & Gas", "Refinery", "Petrochemicals", "LNG", "Chemicals", "Food & Beverage", "Pharmaceuticals"],
    href: "/portfolio/coriolis-mass-flowmeters/",
  },
  {
    no: 4,
    excelCategory: "Flow Measurement",
    disciplineId: "flow-measurement",
    name: "Ultrasonic Flowmeters (USM) - Gas",
    variants: "Multipath fiscal gas meters, compact process gas meters",
    applications: "Gas transmission, city gate stations, fuel gas, allocation metering",
    industries: ["Oil & Gas", "LNG", "Pipelines", "Power Plant", "Utilities"],
    href: "/portfolio/flowsic600-xt/",
  },
  {
    no: 5,
    excelCategory: "Flow Measurement",
    disciplineId: "flow-measurement",
    name: "Ultrasonic Flowmeters (USM) - Liquid",
    variants: "Multipath inline meters, insertion and wetted probes",
    applications: "Custody transfer, crude and product pipelines, leak detection",
    industries: ["Oil & Gas", "Refinery", "Petrochemicals", "Pipelines", "Terminals & Depots"],
    href: "/portfolio/fh-sonic/",
  },
  {
    no: 6,
    excelCategory: "Flow Measurement",
    disciplineId: "flow-measurement",
    name: "Clamp-On Ultrasonic Flowmeters",
    variants: "Fixed and portable clamp-on meters for liquids and gases; no pipe cutting or process shutdown",
    applications: "Retrofit metering, check metering, temporary flow surveys",
    industries: ["Oil & Gas", "Refinery", "Petrochemicals", "Power Plant", "Water Treatment", "Utilities"],
    href: "/portfolio/minisonic-ii/",
  },
  {
    no: 7,
    excelCategory: "Flow Measurement",
    disciplineId: "flow-measurement",
    name: "Orifice Flowmeters",
    variants: "Orifice plates, orifice assemblies, meter runs, single and dual chamber orifice fittings",
    applications: "Gas, steam and liquid flow; fiscal gas metering",
    industries: ["Oil & Gas", "Refinery", "Petrochemicals", "LNG", "Power Plant", "Chemicals"],
    href: "/portfolio/orifice-flowmeters/",
  },
  {
    no: 8,
    excelCategory: "Flow Measurement",
    disciplineId: "flow-measurement",
    name: "Venturi Flowmeters",
    variants: "Classical venturi tubes, flow nozzles, venturi meters",
    applications: "Large lines, low pressure loss applications, water and gas",
    industries: ["Oil & Gas", "Power Plant", "Water Treatment", "Utilities", "Chemicals"],
    href: "/portfolio/venturi-flowmeters/",
  },
  {
    no: 9,
    excelCategory: "Flow Measurement",
    disciplineId: "flow-measurement",
    name: "Electromagnetic Flowmeters",
    variants: "Process magnetic flowmeters with PTFE / rubber liners; sanitary and slurry versions",
    applications: "Chemicals, slurries, conductive liquids, process water",
    industries: ["Water Treatment", "Chemicals", "Petrochemicals", "Power Plant", "Metal & Steel", "Cement", "Food & Beverage"],
    href: "/portfolio/electromagnetic-flowmeters/",
  },
  {
    no: 10,
    excelCategory: "Flow Measurement",
    disciplineId: "flow-measurement",
    name: "Cone Flowmeters (DP Cone)",
    variants: "Cone-type differential pressure meters with short straight-run requirements",
    applications: "Wet gas, dirty fluids, limited installation space",
    industries: ["Oil & Gas", "Refinery", "Petrochemicals", "Power Plant"],
    href: "/portfolio/cone-flowmeters/",
  },
  {
    no: 11,
    excelCategory: "Flow Measurement",
    disciplineId: "flow-measurement",
    name: "Positive Displacement (PD) Flowmeters",
    variants: "Oval gear, gear, rotary vane and piston meters",
    applications: "Viscous fluids, oils, fuel dispensing, additive dosing",
    industries: ["Oil & Gas", "Refinery", "Terminals & Depots", "Aviation Fuel", "Chemicals", "Food & Beverage"],
    href: "/portfolio/positive-displacement-flowmeters/",
  },
  {
    no: 12,
    excelCategory: "Flow Measurement",
    disciplineId: "flow-measurement",
    name: "Rotameters / Variable Area Flowmeters",
    variants: "Metal tube and glass tube rotameters, local and transmitter versions; no power required",
    applications: "Purge flows, utilities, local indication",
    industries: ["Oil & Gas", "Refinery", "Petrochemicals", "Chemicals", "Water Treatment", "Power Plant"],
    href: "/portfolio/rotameters-variable-area/",
  },
  {
    no: 13,
    excelCategory: "Flow Measurement",
    disciplineId: "flow-measurement",
    name: "Water Flowmeters",
    variants: "Electromagnetic water meters, battery-powered and bulk water meters, insertion meters",
    applications: "Water distribution, irrigation, wastewater, district metering",
    industries: ["Water Treatment", "Utilities", "Power Plant", "Commercial Buildings"],
    href: "/portfolio/water-flowmeters/",
  },
  {
    no: 14,
    excelCategory: "Flow Measurement",
    disciplineId: "flow-measurement",
    name: "Flare Gas Flowmeters",
    variants: "Ultrasonic and thermal flare gas meters",
    applications: "Flare stacks, vent and leakage monitoring, emissions reporting",
    industries: ["Oil & Gas", "Refinery", "Petrochemicals", "LNG"],
    href: "/portfolio/flowsic100-flare-xt/",
  },
  {
    no: 15,
    excelCategory: "Flow Measurement",
    disciplineId: "flow-measurement",
    name: "Thermal Mass Flowmeters",
    variants: "Inline and insertion thermal dispersion meters",
    applications: "Compressed air, natural gas, biogas, combustion air",
    industries: ["Oil & Gas", "Refinery", "Petrochemicals", "Power Plant", "Cement", "Metal & Steel", "Water Treatment", "Manufacturing"],
    href: "/portfolio/thermal-mass-flowmeters/",
  },
  {
    no: 16,
    excelCategory: "Flow Measurement",
    disciplineId: "flow-measurement",
    name: "Vortex & Swirl Flowmeters",
    variants: "Vortex shedding and swirl meters",
    applications: "Steam, gases and liquids in utilities and process plants",
    industries: ["Oil & Gas", "Refinery", "Petrochemicals", "Power Plant", "Chemicals", "Utilities"],
    href: "/portfolio/vortex-swirl-flowmeters/",
  },
  {
    no: 17,
    excelCategory: "Flow Measurement",
    disciplineId: "flow-measurement",
    name: "Chemical Injection Flowmeters",
    variants: "Low-flow precision meters for injection lines",
    applications: "Corrosion inhibitor, methanol and chemical injection",
    industries: ["Oil & Gas", "Petrochemicals", "Water Treatment"],
    href: "/portfolio/chemical-injection-flowmeters/",
  },

  // 2. Flow Computers & Metering Control (18–19)
  {
    no: 18,
    excelCategory: "Flow Computers & Metering Control",
    disciplineId: "custody-provers-sampling",
    name: "Flow Computers",
    variants: "Liquid and gas flow computers for single and multi-stream metering; configuration software",
    applications: "Fiscal metering, custody transfer, meter proving control",
    industries: ["Oil & Gas", "Refinery", "LNG", "Pipelines", "Terminals & Depots", "Power Plant"],
    href: "/portfolio/flow-computer/",
  },
  {
    no: 19,
    excelCategory: "Flow Computers & Metering Control",
    disciplineId: "custody-provers-sampling",
    name: "Metering Supervisory Control System (TEXAFLOW)",
    variants: "Integrated custody metering control system with SCADA, proving control and reporting (API / OIML)",
    applications: "Oil & gas terminals, refineries, pipeline stations, loading facilities, airports",
    industries: ["Oil & Gas", "Refinery", "Pipelines", "Terminals & Depots", "Power Plant", "Aviation Fuel"],
    href: "/portfolio/flow-metering-control-system/",
  },

  // 3. Provers & Accessories (20–24)
  {
    no: 20,
    excelCategory: "Provers & Accessories",
    disciplineId: "custody-provers-sampling",
    name: "Bidirectional Sphere Provers",
    variants: "High-volume pipe provers",
    applications: "Large-volume liquid meter verification",
    industries: ["Oil & Gas", "Refinery", "Pipelines", "Terminals & Depots"],
    href: "/portfolio/bidirectional-sphere-provers/",
  },
  {
    no: 21,
    excelCategory: "Provers & Accessories",
    disciplineId: "custody-provers-sampling",
    name: "Unidirectional Sphere Provers",
    variants: "Continuous-flow pipe provers",
    applications: "Proving without flow interruption",
    industries: ["Oil & Gas", "Refinery", "Pipelines", "Terminals & Depots"],
    href: "/portfolio/unidirectional-sphere-provers/",
  },
  {
    no: 22,
    excelCategory: "Provers & Accessories",
    disciplineId: "custody-provers-sampling",
    name: "Small-Volume / Compact Piston Provers",
    variants: "Compact high-precision piston provers",
    applications: "Space-constrained sites, skid-mounted proving",
    industries: ["Oil & Gas", "Refinery", "Terminals & Depots", "Aviation Fuel"],
    href: "/portfolio/small-volume-compact-piston-provers/",
  },
  {
    no: 23,
    excelCategory: "Provers & Accessories",
    disciplineId: "custody-provers-sampling",
    name: "Mobile Provers",
    variants: "Truck-mounted prover units",
    applications: "Multi-site calibration",
    industries: ["Oil & Gas", "Refinery", "Terminals & Depots", "Aviation Fuel"],
    href: "/portfolio/mobile-provers/",
  },
  {
    no: 24,
    excelCategory: "Provers & Accessories",
    disciplineId: "custody-provers-sampling",
    name: "Prover Accessories",
    variants: "Detector switches, spheres, seals, 4-way diverter valves, drive retrofits",
    applications: "Prover maintenance and upgrades",
    industries: ["Oil & Gas", "Refinery", "Pipelines", "Terminals & Depots"],
    href: "/portfolio/prover-accessories/",
  },

  // 4. Automatic Sampling Systems (25–33)
  {
    no: 25,
    excelCategory: "Automatic Sampling Systems",
    disciplineId: "custody-provers-sampling",
    name: "Jet-Mix Auto Sampling Systems",
    variants: "Zero-pressure-drop jet-mix homogenization with grab sampler; 0.4 to 8,000 cSt",
    applications: "Crude oil custody transfer, stratified or low-velocity flows",
    industries: ["Oil & Gas", "Refinery", "Pipelines", "Terminals & Depots"],
    href: "/portfolio/jet-mix-auto-sampling-systems/",
  },
  {
    no: 26,
    excelCategory: "Automatic Sampling Systems",
    disciplineId: "custody-provers-sampling",
    name: "In-Line Auto Sampling Systems",
    variants: "Pipeline-mounted grab samplers, withdrawable nozzle and pigging-compatible options",
    applications: "Naturally turbulent pipelines, product custody transfer",
    industries: ["Oil & Gas", "Refinery", "Petrochemicals", "Pipelines", "Terminals & Depots"],
    href: "/portfolio/in-line-auto-sampling-systems/",
  },
  {
    no: 27,
    excelCategory: "Automatic Sampling Systems",
    disciplineId: "custody-provers-sampling",
    name: "Fast-Loop Auto Sampling Systems",
    variants: "Side-stream circulation loop with sampler, pump and mixing",
    applications: "Representative sampling in large pipelines and terminals",
    industries: ["Oil & Gas", "Refinery", "Pipelines", "Terminals & Depots"],
    href: "/portfolio/fast-loop-auto-sampling-systems/",
  },
  {
    no: 28,
    excelCategory: "Automatic Sampling Systems",
    disciplineId: "custody-provers-sampling",
    name: "LNG & Condensate Auto Sampling",
    variants: "Sampling systems for LNG and light hydrocarbon streams",
    applications: "LNG terminals, condensate export",
    industries: ["LNG", "Oil & Gas"],
    href: "/portfolio/lng-condensate-auto-sampling/",
  },
  {
    no: 29,
    excelCategory: "Automatic Sampling Systems",
    disciplineId: "custody-provers-sampling",
    name: "LACT Sampling Systems",
    variants: "Sampling for Lease Automatic Custody Transfer units",
    applications: "Wellsite and field custody transfer",
    industries: ["Oil & Gas"],
    href: "/portfolio/lact-sampling-systems/",
  },
  {
    no: 30,
    excelCategory: "Automatic Sampling Systems",
    disciplineId: "custody-provers-sampling",
    name: "Sample Receivers",
    variants: "Sealed, emission-free fixed and portable sample receiver cans",
    applications: "Composite sample collection and transport to laboratory",
    industries: ["Oil & Gas", "Refinery", "Petrochemicals", "LNG", "Terminals & Depots"],
    href: "/portfolio/sample-receivers/",
  },
  {
    no: 31,
    excelCategory: "Automatic Sampling Systems",
    disciplineId: "custody-provers-sampling",
    name: "Sampler Controllers",
    variants: "PLC-based controllers for flow- or time-proportional sampling; local or remote DCS operation",
    applications: "Sampling control and integration with flow computers",
    industries: ["Oil & Gas", "Refinery", "Pipelines", "Terminals & Depots"],
    href: "/portfolio/sampler-controllers/",
  },
  {
    no: 32,
    excelCategory: "Automatic Sampling Systems",
    disciplineId: "custody-provers-sampling",
    name: "Online Quality Analyzers",
    variants: "BS&W, water-in-oil monitors and densitometers",
    applications: "Real-time crude and product quality monitoring",
    industries: ["Oil & Gas", "Refinery", "Pipelines", "Terminals & Depots"],
    href: "/portfolio/online-quality-analyzers/",
  },
  {
    no: 33,
    excelCategory: "Automatic Sampling Systems",
    disciplineId: "custody-provers-sampling",
    name: "Blending Packages",
    variants: "Integrated mixing and sampling packages",
    applications: "Crude oil blending",
    industries: ["Oil & Gas", "Refinery", "Terminals & Depots"],
    href: "/portfolio/blending-packages/",
  },

  // 5. Metering Skids (34–38)
  {
    no: 34,
    excelCategory: "Metering Skids",
    disciplineId: "custody-provers-sampling",
    name: "Custody Transfer Metering Skids",
    variants: "Multi-stream liquid and gas metering skids built to API / OIML",
    applications: "Fiscal metering stations, terminals",
    industries: ["Oil & Gas", "Refinery", "LNG", "Pipelines", "Terminals & Depots"],
    href: "/portfolio/flow-metering-skid/",
  },
  {
    no: 35,
    excelCategory: "Metering Skids",
    disciplineId: "custody-provers-sampling",
    name: "Loading & Unloading Skids",
    variants: "Truck, rail and marine loading / unloading skids",
    applications: "Terminal loading, depots, jetties",
    industries: ["Oil & Gas", "Refinery", "Petrochemicals", "Terminals & Depots", "Aviation Fuel"],
    href: "/portfolio/loading-unloading-skids/",
  },
  {
    no: 36,
    excelCategory: "Metering Skids",
    disciplineId: "custody-provers-sampling",
    name: "LPG Bottling Skids",
    variants: "LPG metering and bottling skids",
    applications: "LPG plants and distribution",
    industries: ["Oil & Gas", "Refinery"],
    href: "/portfolio/lpg-bottling-skids/",
  },
  {
    no: 37,
    excelCategory: "Metering Skids",
    disciplineId: "custody-provers-sampling",
    name: "Chemical Injection Skids",
    variants: "Engineered chemical injection packages",
    applications: "Oilfield and process chemical dosing",
    industries: ["Oil & Gas", "Petrochemicals", "Water Treatment"],
    href: "/portfolio/chemical-injection-skids/",
  },
  {
    no: 38,
    excelCategory: "Metering Skids",
    disciplineId: "custody-provers-sampling",
    name: "Skid Components",
    variants: "Air eliminators, strainers, filters",
    applications: "Metering skid protection",
    industries: ["Oil & Gas", "Refinery", "Terminals & Depots"],
    href: "/portfolio/skid-components/",
  },

  // 6. Pressure Measurement (39–42)
  {
    no: 39,
    excelCategory: "Pressure Measurement",
    disciplineId: "field-instrumentation-sensors",
    name: "Pressure & DP Transmitters",
    variants: "Gauge, absolute and differential pressure transmitters; remote seal versions",
    applications: "Process pressure, level and flow measurement",
    industries: ["Oil & Gas", "Refinery", "Petrochemicals", "LNG", "Power Plant", "Water Treatment", "Cement", "Metal & Steel"],
    href: "/portfolio/pressure-sensors/",
  },
  {
    no: 40,
    excelCategory: "Pressure Measurement",
    disciplineId: "field-instrumentation-sensors",
    name: "Pressure Gauges & Switches",
    variants: "Bourdon, DP and diaphragm gauges; pressure and DP switches",
    applications: "Local indication, alarms and trips",
    industries: ["Oil & Gas", "Refinery", "Petrochemicals", "LNG", "Power Plant", "Water Treatment", "Cement", "Metal & Steel"],
    href: "/portfolio/pressure-gauges-switches/",
  },
  {
    no: 41,
    excelCategory: "Pressure Measurement",
    disciplineId: "field-instrumentation-sensors",
    name: "Diaphragm Seals",
    variants: "Direct-mount and capillary remote seals, SIL-2",
    applications: "Corrosive, viscous or hot media",
    industries: ["Oil & Gas", "Refinery", "Petrochemicals", "Chemicals", "Food & Beverage"],
    href: "/portfolio/diaphragm-seals/",
  },
  {
    no: 42,
    excelCategory: "Pressure Measurement",
    disciplineId: "field-instrumentation-sensors",
    name: "Instrument Valves & Manifolds",
    variants: "2-, 3- and 5-way manifolds, needle and isolation valves",
    applications: "Transmitter and gauge isolation",
    industries: ["Oil & Gas", "Refinery", "Petrochemicals", "LNG", "Power Plant"],
    href: "/portfolio/instrument-valves-manifolds/",
  },

  // 7. Temperature Measurement (43–45)
  {
    no: 43,
    excelCategory: "Temperature Measurement",
    disciplineId: "field-instrumentation-sensors",
    name: "Temperature Transmitters & Sensors",
    variants: "Head-mount and field-mount transmitters, RTDs, thermocouples",
    applications: "Process temperature measurement",
    industries: ["Oil & Gas", "Refinery", "Petrochemicals", "LNG", "Power Plant", "Cement", "Metal & Steel"],
    href: "/portfolio/temperature-sensors/",
  },
  {
    no: 44,
    excelCategory: "Temperature Measurement",
    disciplineId: "field-instrumentation-sensors",
    name: "Temperature Gauges & Thermowells",
    variants: "Bimetal and gas-filled gauges, machined and fabricated thermowells",
    applications: "Local indication, sensor protection",
    industries: ["Oil & Gas", "Refinery", "Petrochemicals", "LNG", "Power Plant", "Cement", "Metal & Steel"],
    href: "/portfolio/temperature-gauges-thermowells/",
  },
  {
    no: 45,
    excelCategory: "Temperature Measurement",
    disciplineId: "field-instrumentation-sensors",
    name: "Signal Conditioners, Controllers & Data Loggers",
    variants: "Signal and temperature transmitters, process controllers, data loggers",
    applications: "Panels, utilities, cold chain, BMS",
    industries: ["Power Plant", "Water Treatment", "Manufacturing", "Food & Beverage", "Commercial Buildings", "Utilities"],
    href: "/portfolio/signal-conditioners-data-loggers/",
  },

  // 8. Level Measurement (46–49)
  {
    no: 46,
    excelCategory: "Level Measurement",
    disciplineId: "field-instrumentation-sensors",
    name: "Radar & Guided-Wave Radar Transmitters",
    variants: "Non-contact and guided-wave radar",
    applications: "Tanks, vessels, interface measurement",
    industries: ["Oil & Gas", "Refinery", "Petrochemicals", "LNG", "Water Treatment", "Cement", "Chemicals"],
    href: "/portfolio/level-sensors/",
  },
  {
    no: 47,
    excelCategory: "Level Measurement",
    disciplineId: "field-instrumentation-sensors",
    name: "Magnetostrictive, Laser & Magnetic Level Gauges",
    variants: "Magnetic level gauges, magnetostrictive and laser transmitters",
    applications: "Storage tanks, separators, bulk solids",
    industries: ["Oil & Gas", "Refinery", "Petrochemicals", "Cement", "Metal & Steel"],
    href: "/portfolio/magnetostrictive-laser-magnetic-level/",
  },
  {
    no: 48,
    excelCategory: "Level Measurement",
    disciplineId: "field-instrumentation-sensors",
    name: "Level Switches",
    variants: "Vibrating fork, float and magnetic switches",
    applications: "High / low alarms, overfill protection",
    industries: ["Oil & Gas", "Refinery", "Petrochemicals", "Water Treatment", "Cement", "Food & Beverage"],
    href: "/portfolio/level-switches/",
  },
  {
    no: 49,
    excelCategory: "Level Measurement",
    disciplineId: "field-instrumentation-sensors",
    name: "Level Gauges",
    variants: "Reflex, transparent and tubular gauges",
    applications: "Local level indication on tanks and vessels",
    industries: ["Oil & Gas", "Refinery", "Petrochemicals", "Power Plant"],
    href: "/portfolio/level-gauges/",
  },

  // 9. Analytical Measurement (50–55)
  {
    no: 50,
    excelCategory: "Analytical Measurement",
    disciplineId: "analytical-cems",
    name: "Process Gas Chromatographs",
    variants: "Process GCs, natural gas chromatographs, compact GCs",
    applications: "Natural gas BTU / heating value, refinery and petrochemical streams, LNG",
    industries: ["Oil & Gas", "Refinery", "Petrochemicals", "LNG", "Pipelines"],
    href: "/portfolio/process-gas-chromatographs/",
  },
  {
    no: 51,
    excelCategory: "Analytical Measurement",
    disciplineId: "analytical-cems",
    name: "Laser Gas Analyzers",
    variants: "TDLAS and OA-ICOS laser analyzers for trace and multi-gas measurement",
    applications: "H2S, H2O, CO2 in natural gas; trace contaminants; process control",
    industries: ["Oil & Gas", "Refinery", "Petrochemicals", "LNG", "Pipelines"],
    href: "/portfolio/laser-gas-analyzers/",
  },
  {
    no: 52,
    excelCategory: "Analytical Measurement",
    disciplineId: "analytical-cems",
    name: "CEMS & Emission Analyzers",
    variants: "FTIR CEMS, NDIR, paramagnetic O2, UV analyzers, multi-component gas analyzers",
    applications: "Stack emissions (NOx, SO2, CO, O2), combustion and flare monitoring",
    industries: ["Power Plant", "Refinery", "Petrochemicals", "Cement", "Metal & Steel"],
    href: "/portfolio/cems/",
  },
  {
    no: 53,
    excelCategory: "Analytical Measurement",
    disciplineId: "analytical-cems",
    name: "Dust & Particulate Monitors",
    variants: "In-situ dust concentration monitors",
    applications: "Stack particulate emissions",
    industries: ["Cement", "Metal & Steel", "Power Plant"],
    href: "/portfolio/dusthunter-t100/",
  },
  {
    no: 54,
    excelCategory: "Analytical Measurement",
    disciplineId: "analytical-cems",
    name: "Liquid & Water Analysis",
    variants: "pH, ORP, conductivity, dissolved oxygen, chlorine analyzers",
    applications: "Water & wastewater, boiler feedwater, process liquids",
    industries: ["Water Treatment", "Power Plant", "Petrochemicals", "Food & Beverage", "Utilities"],
    href: "/portfolio/liquid-water-analysis/",
  },
  {
    no: 55,
    excelCategory: "Analytical Measurement",
    disciplineId: "analytical-cems",
    name: "Analyzer Packages & Shelters",
    variants: "GC shelters, CEMS cabins, sample conditioning systems, Ex / IECEx versions",
    applications: "Turnkey analyzer installations",
    industries: ["Oil & Gas", "Refinery", "Petrochemicals", "LNG", "Power Plant"],
    href: "/portfolio/special-shelter/",
  },

  // 10. Industrial Sensors & Accessories (56–57)
  {
    no: 56,
    excelCategory: "Industrial Sensors & Accessories",
    disciplineId: "field-instrumentation-sensors",
    name: "Industrial Sensors",
    variants: "Photoelectric, proximity, safety sensors and encoders",
    applications: "Machine automation, safety, positioning",
    industries: ["Manufacturing", "Food & Beverage", "Cement", "Metal & Steel", "Oil & Gas"],
    href: "/products/sensors/",
  },
  {
    no: 57,
    excelCategory: "Industrial Sensors & Accessories",
    disciplineId: "field-instrumentation-sensors",
    name: "Enclosures & Junction Boxes",
    variants: "Field junction boxes and instrument enclosures",
    applications: "Field instrumentation",
    industries: ["Oil & Gas", "Refinery", "Petrochemicals", "Power Plant", "Water Treatment"],
    href: "/portfolio/enclosures-junction-boxes/",
  },

  // 11. Industrial Automation (58–64)
  {
    no: 58,
    excelCategory: "Industrial Automation",
    disciplineId: "automation-drives-software",
    name: "PLC (Programmable Logic Controllers)",
    variants: "Modular high-performance and compact PLCs, remote I/O",
    applications: "Machine and process control",
    industries: ["Oil & Gas", "Power Plant", "Water Treatment", "Cement", "Metal & Steel", "Manufacturing", "Food & Beverage"],
    href: "/products/plc/",
  },
  {
    no: 59,
    excelCategory: "Industrial Automation",
    disciplineId: "automation-drives-software",
    name: "HMI (Operator Terminals)",
    variants: "Graphic operation terminals, panel PCs",
    applications: "Machine and process operator interface",
    industries: ["Oil & Gas", "Power Plant", "Water Treatment", "Cement", "Metal & Steel", "Manufacturing", "Food & Beverage"],
    href: "/products/got/",
  },
  {
    no: 60,
    excelCategory: "Industrial Automation",
    disciplineId: "automation-drives-software",
    name: "SCADA Software",
    variants: "HMI/SCADA platforms with alarming, trending, reporting, web and mobile clients",
    applications: "Plant-wide monitoring and control",
    industries: ["Oil & Gas", "Pipelines", "Power Plant", "Water Treatment", "Utilities", "Manufacturing"],
    href: "/products/iconics/",
  },
  {
    no: 61,
    excelCategory: "Industrial Automation",
    disciplineId: "automation-drives-software",
    name: "Variable Frequency Drives (VFD)",
    variants: "General-purpose, fan/pump and high-performance inverters",
    applications: "Motor speed control, energy saving",
    industries: ["Water Treatment", "Cement", "Metal & Steel", "Power Plant", "Manufacturing", "Commercial Buildings"],
    href: "/products/frequency-inverter-vfd/",
  },
  {
    no: 62,
    excelCategory: "Industrial Automation",
    disciplineId: "automation-drives-software",
    name: "AC Servos & Motion Control",
    variants: "Servo amplifiers, servo motors, motion controllers",
    applications: "High-speed, high-accuracy positioning",
    industries: ["Manufacturing", "Food & Beverage", "Metal & Steel"],
    href: "/products/acservos/",
  },
  {
    no: 63,
    excelCategory: "Industrial Automation",
    disciplineId: "automation-drives-software",
    name: "Industrial Robots",
    variants: "Articulated and SCARA robots",
    applications: "Assembly, handling, packaging",
    industries: ["Manufacturing", "Food & Beverage", "Metal & Steel"],
    href: "/portfolio/industrial-robots/",
  },
  {
    no: 64,
    excelCategory: "Industrial Automation",
    disciplineId: "automation-drives-software",
    name: "BMS & Building Automation Devices",
    variants: "Controllers, transmitters, IoT and remote monitoring devices",
    applications: "Building management, utilities",
    industries: ["Commercial Buildings", "Data Centers", "Utilities"],
    href: "/portfolio/bms-building-automation-devices/",
  },

  // 12. Industrial Software (65–67)
  {
    no: 65,
    excelCategory: "Industrial Software",
    disciplineId: "automation-drives-software",
    name: "Plant Historian & Analytics",
    variants: "High-speed historian, dashboards, KPI and energy analytics",
    applications: "Data logging, reporting, performance analysis",
    industries: ["Oil & Gas", "Refinery", "Power Plant", "Water Treatment", "Manufacturing"],
    href: "/portfolio/plant-historian-analytics/",
  },
  {
    no: 66,
    excelCategory: "Industrial Software",
    disciplineId: "automation-drives-software",
    name: "Industrial Connectivity",
    variants: "OPC UA / DA servers, IoT gateways, 150+ protocol drivers (Modbus, DNP3, BACnet, EtherNet/IP)",
    applications: "Connecting PLCs, RTUs and meters to SCADA, MES and cloud",
    industries: ["Oil & Gas", "Power Plant", "Water Treatment", "Utilities", "Manufacturing"],
    href: "/portfolio/industrial-connectivity/",
  },
  {
    no: 67,
    excelCategory: "Industrial Software",
    disciplineId: "automation-drives-software",
    name: "Industrial AI",
    variants: "Predictive maintenance, anomaly detection, process optimization, energy monitoring",
    applications: "Reducing downtime, improving yield and energy efficiency",
    industries: ["Oil & Gas", "Refinery", "Petrochemicals", "Power Plant", "Cement", "Metal & Steel", "Manufacturing"],
    href: "/portfolio/industrial-ai/",
  },

  // 13. Control Room Solutions (68–75)
  {
    no: 68,
    excelCategory: "Control Room Solutions",
    disciplineId: "control-room-solutions",
    name: "Operator Consoles",
    variants: "Control room, CCTV / security, broadcast and air-traffic consoles (ISO 11064)",
    applications: "24/7 control and monitoring rooms",
    industries: ["Oil & Gas", "Power Plant", "Utilities", "Aviation Fuel", "Security & Public Safety"],
    href: "/portfolio/xlat/",
  },
  {
    no: 69,
    excelCategory: "Control Room Solutions",
    disciplineId: "control-room-solutions",
    name: "Sit-Stand & Multi-Monitor Workstations",
    variants: "Motorized height adjustment, heavy-duty monitor arms",
    applications: "Operator ergonomics",
    industries: ["Oil & Gas", "Power Plant", "Utilities", "Security & Public Safety", "Data Centers"],
    href: "/portfolio/sit-stand-workstations/",
  },
  {
    no: 70,
    excelCategory: "Control Room Solutions",
    disciplineId: "control-room-solutions",
    name: "Video Wall Mounts & Technical Furniture",
    variants: "Video wall structures, technical cabinets",
    applications: "Control room visualization",
    industries: ["Oil & Gas", "Power Plant", "Utilities", "Security & Public Safety"],
    href: "/portfolio/video-wall-mounts-furniture/",
  },
  {
    no: 71,
    excelCategory: "Control Room Solutions",
    disciplineId: "control-room-solutions",
    name: "Raised Access Flooring",
    variants: "Anti-static / ESD raised floor panels and pedestals with under-floor cable management",
    applications: "Control rooms, server and equipment rooms",
    industries: ["Oil & Gas", "Power Plant", "Utilities", "Data Centers", "Security & Public Safety"],
    href: "/portfolio/raised-access-flooring/",
  },
  {
    no: 72,
    excelCategory: "Control Room Solutions",
    disciplineId: "control-room-solutions",
    name: "Control Room Interiors",
    variants: "Complete interior fit-out: layout, partitions, glazing, doors, finishes and furniture",
    applications: "New and revamped control rooms",
    industries: ["Oil & Gas", "Power Plant", "Utilities", "Security & Public Safety", "Aviation Fuel"],
    href: "/portfolio/control-room-interiors/",
  },
  {
    no: 73,
    excelCategory: "Control Room Solutions",
    disciplineId: "control-room-solutions",
    name: "False Ceiling Systems",
    variants: "Acoustic and metal ceiling tiles, access panels, integrated HVAC and lighting cut-outs",
    applications: "Noise reduction, clean services routing",
    industries: ["Oil & Gas", "Power Plant", "Utilities", "Data Centers", "Security & Public Safety"],
    href: "/portfolio/false-ceiling-systems/",
  },
  {
    no: 74,
    excelCategory: "Control Room Solutions",
    disciplineId: "control-room-solutions",
    name: "Wall Paneling",
    variants: "Acoustic, fire-rated and decorative wall panels",
    applications: "Acoustic control and aesthetics in control rooms",
    industries: ["Oil & Gas", "Power Plant", "Utilities", "Security & Public Safety"],
    href: "/portfolio/wall-paneling/",
  },
  {
    no: 75,
    excelCategory: "Control Room Solutions",
    disciplineId: "control-room-solutions",
    name: "Lighting Solutions",
    variants: "Glare-free, dimmable LED lighting designed to ISO 11064 lux levels; task lighting",
    applications: "24/7 operator visual comfort",
    industries: ["Oil & Gas", "Power Plant", "Utilities", "Security & Public Safety", "Data Centers"],
    href: "/portfolio/lighting-solutions/",
  },
];

export const EXCEL_CATEGORIES_ORDERED = Array.from(
  new Set(EXCEL_PRODUCT_FAMILIES.map((f) => f.excelCategory))
);

export const EXCEL_INDUSTRIES_ORDERED = Array.from(
  new Set(EXCEL_PRODUCT_FAMILIES.flatMap((f) => f.industries))
).sort();

export const EXCEL_CATEGORY_ICONS: Record<string, ProductIconKey> = {
  "Flow Measurement": "gauge",
  "Flow Computers & Metering Control": "cpu",
  "Provers & Accessories": "sliders",
  "Automatic Sampling Systems": "droplets",
  "Metering Skids": "boxes",
  "Pressure Measurement": "wrench",
  "Temperature Measurement": "flame",
  "Level Measurement": "activity",
  "Analytical Measurement": "wind",
  "Industrial Sensors & Accessories": "shield",
  "Industrial Automation": "cpu",
  "Industrial Software": "monitor",
  "Control Room Solutions": "layers",
  "Drives & Servo Motion": "zap",
};

export const EXCEL_SUBCATEGORY_DESCRIPTIONS: Record<string, string> = {
  "Flow Measurement":
    "Turbine, Coriolis, ultrasonic, DP, electromagnetic, vortex, rotameter & flare flowmeters",
  "Flow Computers & Metering Control":
    "API/AGA fiscal flow computers and TEXAFLOW custody metering supervisory panels",
  "Provers & Accessories":
    "Bidirectional, unidirectional, MagnaProve compact piston & mobile meter provers",
  "Automatic Sampling Systems":
    "ISO 3171 / API 8.2 jet-mix, in-line, fast-loop, LNG, LACT & online BS&W analyzers",
  "Metering Skids":
    "Turnkey liquid/gas custody skids, truck/rail/marine loading & LPG bottling skids",
  "Pressure Measurement":
    "HART pressure & DP transmitters, gauges, diaphragm seals & instrument manifolds",
  "Temperature Measurement":
    "RTD/thermocouple transmitters, barstock thermowells & signal conditioners",
  "Level Measurement":
    "Radar, guided-wave radar, magnetostrictive, laser & magnetic level gauges",
  "Analytical Measurement":
    "CEMS emissions systems, process gas/dust analyzers, GCs & sample shelters",
  "Industrial Sensors & Accessories":
    "Optical, inductive, radar & safety sensors plus Ex field junction boxes",
  "Industrial Automation":
    "Modular/compact PLCs, GOT HMI terminals, SCADA software, robots & BMS devices",
  "Industrial Software":
    "High-speed plant historians, OPC UA connectivity gateways & predictive Industrial AI",
  "Control Room Solutions":
    "ISO 11064 operator consoles, sit-stand desks, raised floors & turnkey interiors",
  "Drives & Servo Motion":
    "Energy-saving variable frequency drives (VFDs) and high-precision AC servo systems",
};

export function resolveProductPillarId(fam: ExcelProductFamily): string {
  if (
    fam.disciplineId === "automation-drives-software" &&
    (fam.no === 61 || fam.no === 62 || /VFD|Servo/i.test(fam.name))
  ) {
    return "drives-servo-motion";
  }
  if (
    fam.disciplineId === "automation-drives-software" ||
    fam.disciplineId === "control-room-solutions"
  ) {
    return "automation-scada-control";
  }
  if (
    fam.disciplineId === "analytical-cems" ||
    fam.excelCategory === "Industrial Sensors & Accessories"
  ) {
    return "analyzers-industrial-sensors";
  }
  return "flow-field-instrumentation";
}

export function resolveProductSubCategoryLabel(
  fam: ExcelProductFamily,
  pillarId: string
): string {
  if (pillarId === "drives-servo-motion") {
    return "Drives & Servo Motion";
  }
  return fam.excelCategory;
}

export function toProductSubFilterId(label: string): string {
  return `sub-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;
}

export function buildExcelProductDescription(fam: ExcelProductFamily): string {
  const app = fam.applications.trim().replace(/\.$/, "");
  const variants = fam.variants.trim().replace(/\.$/, "");
  if (!variants || variants.toLowerCase() === app.toLowerCase()) {
    return `${app}.`;
  }
  return `${variants} — for ${app.charAt(0).toLowerCase()}${app.slice(1)}.`;
}
