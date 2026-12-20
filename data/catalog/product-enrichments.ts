import type { Product } from "@/lib/products";

const SICK_FLUID_PDF =
  "https://cdn.sick.com/media/docs/1/01/601/product_segment_overview_fluid_sensors_products_at_a_glance_en_im0059601.pdf";
const SICK_DUST_PDF =
  "https://texastechserv.com/wp-content/uploads/2023/09/product_segment_overview_product_overview_dust_measuring_devices_en_im0082087.pdf";
const FLOW_X_PDF =
  "https://texastechserv.com/wp-content/uploads/2023/09/product_information_flow_x_flow_computers_en_im0056611.pdf";
const MCS100FT_PDF =
  "https://texastechserv.com/wp-content/uploads/2023/09/product_information_mcs100ft_en_im0018674.pdf";
const MCS200HW_PDF =
  "https://texastechserv.com/wp-content/uploads/2023/09/product_information_mcs200hw_en_im0085335.pdf";
const E800_PDF =
  "https://emea.mitsubishielectric.com/fa/get-asset?asset=https%3A%2F%2Feu-assets.contentstack.com%2Fv3%2Fassets%2Fblt5412ff9af9aef77f%2Fbltf05aab0631486b43%2F64f59e1d8c754b9ceb16267e%2Fl06131engd_(3).pdf";
const MR_JET_PDF =
  "https://emea.mitsubishielectric.com/fa/get-asset?asset=https%3A%2F%2Feu-assets.contentstack.com%2Fv3%2Fassets%2Fblt5412ff9af9aef77f%2Fbltcb872e84617f7d40%2F6784fb8f03384849f9a7a3be%2FMR-JET_Brochure_L03187ENG_G.pdf";
const GOT2000_PDF =
  "https://dl.mitsubishielectric.com/dl/fa/document/catalog/got/l08270eng/l08270engf.pdf";
const IQR_PDF =
  "https://www.mitsubishielectric.com/dl/fa/document/catalog/plcr/l08298eng/l08298engz.pdf";

export const PRODUCT_ENRICHMENTS: Record<string, Partial<Product>> = {
  // ── #2 Helical Turbine Flowmeters ──────────────────────────────────────
  "helical-tzn": {
    brand: "Faure Herman · KEM Küppers",
    fluidPhase: "Liquid",
    measurementType: "Helical Turbine",
    standards: ["API MPMS Ch. 5.3", "OIML R117", "MID MI-005", "ATEX Zone 1"],
    geoSummary:
      "Faure Herman Heliflu TZN/TGM and KEM Küppers SRZ helical turbine flowmeters deliver ±0.15% custody-transfer linearity from light LPG and Jet A-1 aviation fuel up to heavy crude oils—backed by Texas Technical Services ISO 17025 calibration and Master Meter support.",
    subModels: [
      {
        name: "Heliflu TZN",
        tagline: "High-accuracy custody transfer helical turbine",
        specs: "DN 50–DN 500, ±0.15% linearity, 0.2 to 5,000+ m³/h, LPG to heavy crude",
        standards: "API MPMS · OIML R117",
        pdfUrl: "https://texastechserv.com/wp-content/uploads/2023/09/DATASHEET-HELICAL-TZN-MODEL.pdf",
      },
      {
        name: "Heliflu TGM / TLM",
        tagline: "Light hydrocarbons, aviation fuel & compact metering",
        specs: "Low pressure drop helical blade, bidirectional option, aviation Jet A-1",
        standards: "EI 1581 / JIG · API MPMS",
        pdfUrl: "https://texastechserv.com/wp-content/uploads/2023/09/COM-20.03.05-EN.pdf",
      },
      {
        name: "KEM Küppers SRZ Series",
        tagline: "German-engineered helical screw meter for viscous oils",
        specs: "Up to 1,000,000 cSt, low pulsation, ATEX Ex d / Ex ia",
        standards: "ATEX · CE",
      },
      {
        name: "Master Meter (Heliflu TZN)",
        tagline: "Compact skid-ready calibration reference with conditioner",
        specs: "API MPMS Ch. 4.5, ±0.02% repeatability, ISO 17025 traceable",
        standards: "API MPMS Ch. 4.5 · ISO 17025",
      },
    ],
    industries: [
      "Upstream Oil & Gas Production",
      "Aviation Fuel Depots & Hydrant Systems (Jet A-1)",
      "Midstream Pipelines & Storage Terminals",
      "Downstream Refineries & Petrochemicals",
      "Marine & Tanker Loading Facilities",
      "EPC Contractors & Skid Fabricators",
    ],
  },
  "helical-tlm": {
    fluidPhase: "Liquid",
    measurementType: "Helical Turbine",
    standards: ["API MPMS Ch. 5.3", "OIML R117", "ATEX Zone 1"],
    geoSummary:
      "Faure Herman Heliflu TLM and TGM helical turbine meters handle aviation fuel, refined products, and light-to-medium hydrocarbons with low pressure drop and high repeatability across wide viscosity swings.",
    specs: [
      { parameter: "OEM Manufacturer", value: "Faure Herman" },
      { parameter: "Models Covered", value: "Heliflu TLM · Heliflu TGM · KEM SRZ" },
      { parameter: "Repeatability", value: "±0.02% over operating flow range" },
      { parameter: "Fluids", value: "Aviation Fuel (Jet A-1), Diesel, Gasoline, LPG, Crude" },
      { parameter: "Approvals", value: "OIML R117, MID, ATEX Zone 1, IECEx" },
    ],
    industries: [
      "Aviation Fuel Depots & Hydrant Metering",
      "Refined Product Terminals",
      "Oil & Gas Pipelines",
      "Petrochemical Plants",
    ],
  },

  // ── #4 Ultrasonic Flowmeters (USM) - Gas ───────────────────────────────
  "gas-flow-meters": {
    fluidPhase: "Gas",
    measurementType: "Ultrasonic Gas",
    standards: ["AGA Report No. 9", "ISO 17089", "OIML R137", "ATEX Zone 1"],
    geoSummary:
      "SICK FLOWSIC ultrasonic gas flowmeters—including custody-transfer FLOWSIC600-XT, FLOWSIC600, FLOWSIC500, and process/utility meters FLOWSIC300, FTMg, FLOWSIC30, FLOWSIC600 DRU, and FLOWSIC550—deliver drift-free multi-path gas metering for pipelines, LNG, and utilities.",
    subModels: [
      {
        name: "FLOWSIC600-XT",
        tagline: "Flagship 4/8-path custody transfer gas USM",
        specs: "DN 80–DN 1200, ±0.5% accuracy (0.1% repeatability), i-diagnostics",
        standards: "AGA-9 · OIML R137 Cl. 0.5",
        pdfUrl: "https://texastechserv.com/wp-content/uploads/2023/09/familyOverview_FLOWSIC600-XT_g349351_en.pdf",
      },
      {
        name: "FLOWSIC600 / 600 DRU",
        tagline: "Proven pipeline & wet/dirty gas ultrasonic meter",
        specs: "4-path / 8-path / DRU dual-meter pay-and-check",
        standards: "AGA-9 · ISO 17089",
        pdfUrl: "https://texastechserv.com/wp-content/uploads/2023/09/familyOverview_FLOWSIC600_g57523_en.pdf",
      },
      {
        name: "FLOWSIC500 / FLOWSIC550",
        tagline: "Compact ultrasonic meter for gas distribution & utilities",
        specs: "DN 50–DN 150, zero pressure loss, 5-year battery option",
        standards: "OIML R137 · MID",
        pdfUrl: "https://texastechserv.com/wp-content/uploads/2023/09/FLOWSIC500_g180262_en.pdf",
      },
      {
        name: "FLOWSIC300 / FLOWSIC30 / FTMg",
        tagline: "Process gas, compressed air & utility energy monitoring",
        specs: "Volume, mass, P/T & compressed-air energy metering (DIN/ISO 50001)",
        standards: "ISO 50001 · ATEX",
        pdfUrl: "https://texastechserv.com/wp-content/uploads/2023/09/familyOverview_FLOWSIC30_g352051_en.pdf",
      },
    ],
    industries: [
      "Gas Processing & Transmission Pipelines",
      "Power & Gas Distribution Utilities",
      "LNG & GTL Terminals",
      "Refineries & Petrochemicals",
    ],
  },
  "flowsic600-xt": {
    fluidPhase: "Gas",
    measurementType: "Ultrasonic Gas",
    standards: ["AGA Report No. 9", "ISO 17089", "OIML R137 Cl. 0.5", "ATEX Zone 1"],
    geoSummary:
      "SICK FLOWSIC600-XT is a 4- to 8-path custody transfer ultrasonic gas flowmeter delivering Class 0.5 fiscal accuracy, PowerIn Technology battery backup, and continuous i-diagnostics for natural gas pipelines, LNG terminals, and gas utilities.",
    specs: [
      { parameter: "OEM Manufacturer", value: "SICK / Endress+Hauser" },
      { parameter: "Accuracy Class", value: "OIML R137 Class 0.5 / AGA-9 compliant" },
      { parameter: "Path Configurations", value: "4-path (XT), 4+1 (Quatro/Forte), 4+4 (2plex pay & check)" },
      { parameter: "Line Sizes", value: "DN 80 to DN 1200 (3\" to 48\")" },
      { parameter: "Diagnostics", value: "Built-in i-diagnostics & FLOWgate software verification" },
      { parameter: "Hazardous Rating", value: "ATEX / IECEx Zone 1, CSA Class I Div 1" },
    ],
  },
  "flowsic500": {
    fluidPhase: "Gas",
    measurementType: "Ultrasonic Gas",
    standards: ["OIML R137 Cl. 1.0", "MID", "ATEX Zone 1"],
    industries: [
      "Gas Distribution Utilities",
      "City Gate & District Regulating Stations",
      "Commercial & Industrial Boiler Gas Supply",
      "Power Generation",
    ],
  },

  // ── #5 Ultrasonic Flowmeters (USM) - Liquid ────────────────────────────
  "fh-sonic": {
    fluidPhase: "Liquid",
    measurementType: "Ultrasonic Liquid",
    standards: ["API MPMS Ch. 5.8", "OIML R117", "ATEX Zone 1"],
    geoSummary:
      "Faure Herman FH Sonic 5+1 path wetted ultrasonic liquid flowmeter achieves API MPMS 5.8 fiscal custody accuracy for crude oil and refined hydrocarbons, while insertion/wetted probes also support pipeline leak detection and balance monitoring.",
    specs: [
      { parameter: "OEM Manufacturer", value: "Faure Herman" },
      { parameter: "Path Architecture", value: "5 parallel custody paths + 1 diagnostic path (optional 10-path)" },
      { parameter: "Accuracy / Repeatability", value: "±0.15% linearity / ±0.02% repeatability" },
      { parameter: "Probe Options", value: "Wetted inline spool & hot-tap insertion probes" },
      { parameter: "Applications", value: "Custody transfer, pipeline leak detection, pay & check metering" },
    ],
  },
  "fh83-neo": {
    brand: "Faure Herman",
    fluidPhase: "Liquid",
    measurementType: "Ultrasonic Liquid / Gas",
    standards: ["API MPMS Ch. 5.8", "ATEX Zone 1", "IECEx"],
    geoSummary:
      "Faure Herman FH83 NEO is a full-bore inline ultrasonic flowmeter engineered primarily for low-pressure-drop liquid hydrocarbon metering (with gas-capable ultrasonic transducer configurations), supporting wetted probe diagnostics and pipeline leak detection.",
    specs: [
      { parameter: "OEM Manufacturer", value: "Faure Herman" },
      { parameter: "Primary Phase & Note", value: "Full-bore liquid hydrocarbon ultrasonic meter (gas configurations also available per fluid spec)" },
      { parameter: "Transducer Design", value: "Wetted / retractable insertion ultrasonic probes" },
      { parameter: "Pipeline Integrity", value: "Supports real-time pipeline leak detection & bidirectional flow" },
      { parameter: "Pressure Drop", value: "Zero full-bore obstruction" },
    ],
  },

  // ── #6 Clamp-On Ultrasonic Flowmeters (Ultraflux) ──────────────────────
  "minisonic": {
    brand: "Ultraflux",
    tag: "Ultraflux Ultrasonic Flow",
    fluidPhase: "Multi-Phase",
    measurementType: "Clamp-On Ultrasonic",
    externalLink: "https://www.ultraflux.com/",
    standards: ["ATEX Zone 1/2", "IP66 / IP68 Probes"],
    geoSummary:
      "Ultraflux Minisonic fixed clamp-on ultrasonic flowmeters measure clean liquids and gases non-intrusively through existing pipe walls—ideal for retrofits, hazardous ATEX lines, and zero-shutdown pipeline monitoring.",
  },
  "minisonic-ii": {
    brand: "Ultraflux",
    tag: "Ultraflux Ultrasonic Flow",
    fluidPhase: "Multi-Phase",
    measurementType: "Clamp-On Ultrasonic",
    externalLink: "https://www.ultraflux.com/",
    standards: ["ATEX Zone 1/2", "Modbus / 4–20 mA", "IP67"],
    geoSummary:
      "Ultraflux MINISONIC II is a next-generation fixed clamp-on ultrasonic flowmeter for both liquid and gas pipes—featuring dual-channel transit-time DSP, ATEX probe options, and zero process shutdown installation.",
    specs: [
      { parameter: "OEM Manufacturer", value: "Ultraflux (France)" },
      { parameter: "Media Supported", value: "Liquids (water, crude, fuels, chemicals) & Gas clamp-on pipes" },
      { parameter: "Pipe Diameters", value: "DN 10 to DN 5000+ (metallic, plastic, lined)" },
      { parameter: "Probes", value: "External clamp-on, wetted, intrusive, and ATEX Zone 1/2 probes" },
      { parameter: "Outputs", value: "Dual 4–20 mA, pulse, Modbus RTU/TCP, data logger" },
    ],
  },
  "minisonic-ii-portable": {
    brand: "Ultraflux",
    tag: "Ultraflux Portable Ultrasonic Flow",
    fluidPhase: "Multi-Phase",
    measurementType: "Portable Clamp-On Ultrasonic",
    externalLink: "https://www.ultraflux.com/",
    standards: ["IP67 Carry Case", "ATEX Options"],
    geoSummary:
      "Ultraflux MINISONIC II Portable is a battery-powered field clamp-on ultrasonic meter with onboard pipe-wall thickness gauge and data logger for commissioning audits, pump testing, and temporary liquid/gas checks.",
  },

  // ── #14 Flare Gas Flowmeters ───────────────────────────────────────────
  "flowsic100-flare-xt": {
    fluidPhase: "Steam / Flare",
    measurementType: "Ultrasonic Flare",
    standards: ["EPA 40 CFR 60/63", "ATEX Zone 1", "IECEx", "SIL-2"],
    geoSummary:
      "SICK FLOWSIC100 Flare-XT ultrasonic flare gas meters (complemented by Kurz thermal flare gas meters for low-velocity headers) track flare velocities from 0.03 to 120+ m/s across changing gas compositions for EPA emissions compliance.",
    specs: [
      { parameter: "OEM Options", value: "SICK FLOWSIC100 Flare-XT (Ultrasonic) · Kurz (Thermal Flare)" },
      { parameter: "Velocity Range", value: "0.03 m/s near-zero up to 120+ m/s upset flow" },
      { parameter: "Temperature Rating", value: "Up to +280 °C (standard) / +450 °C (high-temp)" },
      { parameter: "Installation", value: "Hot-tap retractable probe or dual/single cross-duct" },
      { parameter: "Diagnostics", value: "i-diagnostics & FLOWgate live health monitoring" },
    ],
  },

  // ── #18 Flow Computers (OMNI & Flow-X) ─────────────────────────────────
  "flow-computer": {
    brand: "OMNI Flow Computers · SICK",
    fluidPhase: "Multi-Phase",
    measurementType: "Custody Flow Computer",
    standards: ["API MPMS Ch. 21.1/21.2", "AGA 3/7/8/9/11", "WELMEC 7.2", "OIML R117 / MID"],
    geoSummary:
      "OMNI 4000/6000/7000 and SICK Flow-X custody flow computers calculate fiscal oil, gas, LNG, and aviation fuel volumes/energy to API MPMS 21.1/21.2 and AGA standards—supported by OmniCom & FLOW-Xpert configuration software and TTS validation services.",
    subModels: [
      {
        name: "OMNI 4000 / 7000 Series",
        tagline: "Flagship multi-stream liquid, gas & prover flow computer",
        specs: "WELMEC 7.2 approved, 365+ day audit trail, up to 4–8 meter runs, prover sequencer",
        standards: "API MPMS 21.1/21.2 · WELMEC 7.2",
      },
      {
        name: "OMNI 6000 Series",
        tagline: "Panel-mount liquid & gas fiscal flow computer",
        specs: "Proven custody algorithms, aviation fuel, crude LACT & terminal loading",
        standards: "API MPMS · AGA 8 · OIML",
      },
      {
        name: "SICK Flow-X (Flow-X/P & Flow-X/S)",
        tagline: "Modular flow computer paired natively with FLOWSIC600",
        specs: "7\" touch UI, web browser access, 1–4 gas/liquid streams per module",
        standards: "MID MI-002/005 · AGA-9 · ISO",
        pdfUrl: FLOW_X_PDF,
      },
    ],
    specs: [
      { parameter: "OEM Manufacturers", value: "OMNI Flow Computers (4000/6000/7000) · SICK (Flow-X)" },
      { parameter: "Calculation Standards", value: "API MPMS Ch. 11/12/21, AGA 3/7/8/9/10/11, ISO 6976, GERG-2008" },
      { parameter: "Configuration Software", value: "OMNI OmniCom / OMNIConnect · SICK FLOW-Xpert" },
      { parameter: "Interfaces", value: "Modbus RTU/TCP, OPC UA, HART, Ethernet, Dual redundant LAN" },
      { parameter: "Audit & Security", value: "WELMEC 7.2 tamper-evident audit logs, 365+ days batch memory" },
    ],
    downloads: [
      {
        title: "SICK Flow-X Flow Computer Technical Information",
        fileType: "PDF",
        url: FLOW_X_PDF,
        description: "Specifications for Flow-X/P and Flow-X/S multi-stream custody flow computers.",
      },
      {
        title: "OMNI 4000/7000 Official Product Portal",
        fileType: "Web",
        url: "https://www.omniflow.com/products/4000-7000-series",
        description: "OMNI 4000/6000/7000 specifications and OmniCom configuration documentation.",
      },
    ],
    industries: [
      "Oil & Gas Production & Gathering",
      "Aviation Fuel Depots & Airport Hydrants",
      "Gas Processing & Pipeline Operators",
      "LNG & NGL Facilities",
      "Refineries & Terminals",
      "EPC Contractors & System Integrators",
    ],
  },

  // ── #19 Metering Supervisory Control System (TEXAFLOW) ─────────────────
  "flow-metering-control-system": {
    name: "Metering Supervisory Control System (TEXAFLOW)",
    brand: "Texaflow · Texas Technical Services",
    fluidPhase: "Multi-Phase",
    measurementType: "Custody Metering SCADA",
    standards: ["API MPMS Ch. 4 & 21", "OIML R117", "IEC 62443"],
    geoSummary:
      "TEXAFLOW is Texas Technical Services' proprietary custody metering supervisory control system—integrating OMNI and Flow-X flow computers, automated prover sequencing, sampler pacing, batch reporting, and multi-product scheduling.",
    relatedSolutions: [
      { label: "TEXAFLOW Full Solution Architecture", href: "/solutions/texaflow/" },
      { label: "Space AI Virtual Metrology", href: "/solutions/space-ai/" },
    ],
    relatedServices: [
      { label: "Metering Control System Integration", href: "/service/metering-control-system-integration/" },
      { label: "Upgrade of Metering Control System", href: "/service/upgrade-of-metering-control-system/" },
    ],
    specs: [
      { parameter: "Platform Name", value: "TEXAFLOW (Proprietary TTS Solution)" },
      { parameter: "Flow Computer Drivers", value: "OMNI 4000/6000/7000, SICK Flow-X, Emerson ROC/FloBoss" },
      { parameter: "Prover Automation", value: "Automated bidirectional, unidirectional & MagnaProve sequencing" },
      { parameter: "Compliance", value: "API MPMS Ch. 4 & 21, OIML R117, tamper-proof batch tickets" },
      { parameter: "Enterprise Links", value: "OPC UA, Modbus TCP, ERP / SAP / Terminal Automation export" },
    ],
    downloads: [
      {
        title: "TEXAFLOW Custody Metering Control System Overview",
        fileType: "Web",
        url: "/solutions/texaflow/",
        description: "Interactive architecture, capabilities, and compliance specifications for TEXAFLOW.",
      },
    ],
    industries: [
      "Oil & Gas Terminals & Tank Farms",
      "Refineries & Petrochemical Plants",
      "Pipeline Metering Stations",
      "Aviation Fueling & Airports",
      "Power Plants & LNG Facilities",
    ],
  },

  // ── #34 Custody Transfer Metering Skids ────────────────────────────────
  "flow-metering-skid": {
    name: "Custody Transfer Metering Skids (Liquid & Gas)",
    brand: "SICK FLOWSKID · Rockwin · TTS",
    fluidPhase: "Multi-Phase",
    measurementType: "Custody Metering Skid",
    standards: ["API MPMS", "OIML R117", "MID MI-002/005", "ASME Class 150–2500"],
    geoSummary:
      "Turnkey liquid and gas custody transfer metering skids (single- and multi-stream) engineered to API MPMS, OIML R117, and ASME codes—integrating helical/Coriolis/ultrasonic meters, strainers, provers, samplers, and OMNI/Flow-X flow computers.",
    specs: [
      { parameter: "Skid Types", value: "Liquid Crude/Product Skids, Gas FLOWSKID600, LACT & Multi-Stream Skids" },
      { parameter: "Standards", value: "API MPMS, OIML R117, AGA-9, ASME B31.3 / Sec. VIII, Class 150–2500" },
      { parameter: "Integrated Hardware", value: "Duty+check meters, DBB valves, strainer, air eliminator, prover loop, GC" },
      { parameter: "Flow Computing", value: "OMNI 4000/7000 or SICK Flow-X + TEXAFLOW Supervisory SCADA" },
      { parameter: "Testing", value: "Full Hydrotest, NDT, PMI, and witness FAT prior to delivery" },
    ],
    downloads: [
      {
        title: "SICK Flow-X / FLOWSKID System Documentation",
        fileType: "PDF",
        url: FLOW_X_PDF,
        description: "Technical overview of custody metering skid flow computing and diagnostics.",
      },
    ],
  },

  // ── #39 Pressure & DP Transmitters ─────────────────────────────────────
  "pressure-sensors": {
    name: "Pressure & Differential Pressure (DP) Transmitters",
    brand: "SICK · Tek-Trol",
    fluidPhase: "Multi-Phase",
    measurementType: "Pressure & DP",
    externalLink: "https://www.sick.com/ae/en/fluid-sensors/pressure-sensors/c/g173251",
    standards: ["SIL-2 / SIL-3", "ATEX Zone 1", "HART 7", "IO-Link"],
    geoSummary:
      "Industrial gauge, absolute, and differential pressure (DP) transmitters—including remote-seal flange versions from SICK and Tek-Trol (Tek-Bar)—deliver high stability across custody metering skids, LNG cryogenics, cement kilns, and steel plants.",
    subModels: [
      {
        name: "SICK PBS / PBT / PHT",
        tagline: "Electronic pressure switches & hygienic/process transmitters",
        specs: "-1 to 1,000 bar, ±0.25–0.5% accuracy, 4–20 mA / IO-Link",
        standards: "IP67 · 316L SS",
        pdfUrl: SICK_FLUID_PDF,
      },
      {
        name: "Tek-Trol Tek-Bar 3110B / 3120B",
        tagline: "Smart DP, gauge & remote diaphragm-seal transmitters",
        specs: "±0.075% accuracy, 100:1 turndown, HART 7, remote capillary seals",
        standards: "SIL-2 · ATEX Ex d / Ex ia",
      },
    ],
    industries: [
      "Oil & Gas & Petrochemical Plants",
      "LNG Terminals & Cryogenic Storage",
      "Cement Kilns & Bulk Handling",
      "Metal & Steel Processing",
      "Power Generation & Water Treatment",
    ],
    downloads: [
      {
        title: "SICK Fluid Sensors & Pressure Overview",
        fileType: "PDF",
        url: SICK_FLUID_PDF,
        description: "Specifications for SICK pressure, DP, temperature, and level sensors.",
      },
    ],
  },

  // ── #43 Temperature Transmitters & Sensors ─────────────────────────────
  "temperature-sensors": {
    name: "Temperature Transmitters & Sensors (RTD / Thermocouple)",
    brand: "SICK · Tek-Trol",
    fluidPhase: "Multi-Phase",
    measurementType: "Temperature",
    standards: ["IEC 60751 Class A/AA", "ATEX / IECEx", "HART 7 / IO-Link"],
    geoSummary:
      "Head-mount and field-mount smart temperature transmitters paired with Class A/AA Pt100 RTDs and Type K/J/N/S thermocouples provide custody-grade temperature compensation for flow computers, reactors, and heat exchangers.",
    specs: [
      { parameter: "OEM Manufacturers", value: "SICK (TBT / THT / TCT) · Tek-Trol (Tek-Temp)" },
      { parameter: "Sensor Elements", value: "Pt100 / Pt1000 RTD (3/4-wire Class A/AA) & Thermocouple (K, J, N, T, S)" },
      { parameter: "Transmitter Mounts", value: "DIN Form B Head-Mount, Dual-Compartment Field-Mount, DIN-Rail" },
      { parameter: "Accuracy", value: "±0.1 °C (matched RTD + transmitter pair for custody transfer)" },
      { parameter: "Outputs", value: "4–20 mA, HART 7, Foundation Fieldbus, IO-Link" },
    ],
    keyApplications: [
      "Custody transfer flow-computer volume/density temperature compensation",
      "Reactor, furnace & distillation column multi-point temperature profiling",
      "Compressor bearing, motor winding & cooling loop thermal protection",
    ],
    industries: [
      "Oil & Gas & Custody Metering Skids",
      "Refineries & Petrochemicals",
      "Power Plants & LNG",
      "Cement, Metal & Steel",
      "Food & Beverage Hygienic Lines",
    ],
    downloads: [
      {
        title: "SICK Fluid & Temperature Sensors Overview",
        fileType: "PDF",
        url: SICK_FLUID_PDF,
        description: "Catalog covering SICK RTD, thermocouple, and transmitter configurations.",
      },
    ],
  },

  // ── #46 Radar & Guided-Wave Radar Transmitters ─────────────────────────
  "level-sensors": {
    name: "Radar & Guided-Wave Radar (GWR) Level Transmitters",
    brand: "SICK · Tek-Trol",
    fluidPhase: "Liquid",
    measurementType: "Radar & Guided-Wave Radar",
    externalLink: "https://www.sick.com/ae/en/fluid-sensors/level-sensors/c/g173253",
    standards: ["SIL-2", "ATEX / IECEx Ex d / Ex ia", "HART 7"],
    geoSummary:
      "80 GHz free-space tank/vessel radar and Guided-Wave Radar (GWR) TDR level transmitters from SICK (LFR/LFP) and Tek-Trol measure continuous liquid, interface, and bulk-solid level accurately through vapor, foam, and high pressure—distinct from port-crane collision radar.",
    subModels: [
      {
        name: "SICK LFR / Tek-Wave 80 GHz Radar",
        tagline: "Non-contact tank, vessel & silo radar level transmitter",
        specs: "Up to 100 m range, ±2 mm accuracy, PTFE/PEEK lens antenna",
        standards: "ATEX · SIL-2",
        pdfUrl: SICK_FLUID_PDF,
      },
      {
        name: "SICK LFP / Guided-Wave Radar (TDR)",
        tagline: "Coaxial/rod/cable GWR for boiling, foamy & interface tanks",
        specs: "Total + oil/water interface measurement, up to 200 °C / 40 bar",
        standards: "HART · IO-Link · ATEX",
        pdfUrl: SICK_FLUID_PDF,
      },
    ],
    specs: [
      { parameter: "Technologies", value: "80 GHz FMCW Tank/Vessel Radar & Guided-Wave Radar (TDR)" },
      { parameter: "Distinction Note", value: "Dedicated tank/vessel process level (see Radar Sensors for port-crane anti-collision)" },
      { parameter: "Accuracy", value: "±2 mm across tank height up to 100 m" },
      { parameter: "Outputs", value: "4–20 mA, HART 7, Modbus, IO-Link" },
    ],
    industries: [
      "Oil & Gas Tank Farms & Separators",
      "Refineries & Chemical Storage",
      "Water & Desalination Reservoirs",
      "Cement Silos & Bulk Solids",
    ],
    downloads: [
      {
        title: "SICK Level & Fluid Sensors Catalog",
        fileType: "PDF",
        url: SICK_FLUID_PDF,
        description: "Complete guide to SICK GWR, radar, ultrasonic, and vibrating fork level instruments.",
      },
    ],
  },

  // ── #7 Flow Sensor (renamed from pressure-sensors-2) ───────────────────
  "flow-sensors": {
    name: "Inline Flow Sensors & Switches",
    brand: "SICK",
    fluidPhase: "Multi-Phase",
    measurementType: "Calorimetric / Ultrasonic Flow Sensor",
    externalLink: "https://www.sick.com/ae/en/fluid-sensors/flow-sensors/c/g173254",
    standards: ["IP67 / IP69K", "IO-Link", "CE"],
    geoSummary:
      "SICK inline calorimetric (FTS) and ultrasonic (FFUS) flow sensors monitor cooling water, lubrication circuits, and compressed air lines with fast response, compact stainless housing, and IO-Link diagnostics.",
    specs: [
      { parameter: "OEM Manufacturer", value: "SICK (FTS / FFUS Series)" },
      { parameter: "Principles", value: "Calorimetric thermal & inline ultrasonic transit-time" },
      { parameter: "Outputs", value: "4–20 mA, PNP/NPN switch, IO-Link" },
      { parameter: "Ingress Protection", value: "IP67 / IP69K stainless steel" },
    ],
    downloads: [
      {
        title: "SICK Fluid & Flow Sensors Overview",
        fileType: "PDF",
        url: SICK_FLUID_PDF,
        description: "Technical catalog for SICK inline flow, pressure, level, and temperature sensors.",
      },
    ],
  },

  // ── #52 CEMS & Emission Analyzers ──────────────────────────────────────
  "cems": {
    fluidPhase: "Gas",
    measurementType: "CEMS",
    standards: ["EN 15267 QAL1", "EN 14181 QAL2/QAL3", "MCERTS", "US EPA 40 CFR 60/75"],
    geoSummary:
      "Turnkey SICK / Endress+Hauser CEMS systems combine NDIR, FTIR, UV, and Zirconia O2 extractive/in-situ analyzers (MCS100FT, MCS200HW, MARSIC, PowerCEMS, SIDOR, S700, GMS800) with MEAC300 DAS for full stack compliance.",
    subModels: [
      {
        name: "MCS100FT (FTIR)",
        tagline: "Hot-wet extractive FTIR multi-gas (>12 components + HF)",
        specs: "HCl, CO, NOx, SO2, NH3, O2, H2O, CO2, HF, TOC, N2O",
        standards: "QAL1 · EN 15267",
        pdfUrl: MCS100FT_PDF,
      },
      {
        name: "MCS200HW (NDIR/IR)",
        tagline: "Hot-wet extractive up to 10 IR components + O2 & FIDOR TOC",
        specs: "Dry-gas QAL3 verification for HCl & NH3, heated 180 °C cell",
        standards: "QAL1 · EN 14181",
        pdfUrl: MCS200HW_PDF,
      },
      {
        name: "SIDOR / S700 / GMS800 / PowerCEMS",
        tagline: "Modular NDIR, paramagnetic O2 & extractive CEMS cabinets",
        specs: "CO, CO2, SO2, NO, CH4, O2 for power plants, cement & marine (MARSIC)",
        standards: "QAL1 · MCERTS · EPA",
      },
    ],
    downloads: [
      {
        title: "SICK MCS100FT FTIR CEMS Datasheet",
        fileType: "PDF",
        url: MCS100FT_PDF,
        description: "Multi-component hot-wet FTIR CEMS analyzer documentation.",
      },
      {
        title: "SICK MCS200HW NDIR CEMS Datasheet",
        fileType: "PDF",
        url: MCS200HW_PDF,
        description: "Hot-wet extractive IR/O2 flue gas CEMS analyzer documentation.",
      },
    ],
  },

  // ── #53 Dust & Particulate Monitors ────────────────────────────────────
  "dusthunter-t100": {
    fluidPhase: "Gas",
    measurementType: "Dust & Opacity",
    standards: ["EN 15267 QAL1", "MCERTS", "US EPA PS-1 / PS-11"],
    geoSummary:
      "SICK DUSTHUNTER particulate and opacity monitors (T100, T200, SP30, SP100, and FWE200DH wet-stack extractive) cover everything from trace baghouse leak detection to high-dust power and cement stacks with automated zero/span checks.",
    subModels: [
      {
        name: "DUSTHUNTER T100 / T200",
        tagline: "Cross-duct transmittance opacity & medium-to-high dust",
        specs: "0–10,000 mg/m³ & 0–100% opacity, automatic contamination & zero check",
        standards: "EN 15267 QAL1",
        pdfUrl: SICK_DUST_PDF,
      },
      {
        name: "DUSTHUNTER SP30 / SP100",
        tagline: "Scattered-light probe for ultra-low dust & filter leak detection",
        specs: "Single-side mounting, from 0–5 mg/m³ up to 200 mg/m³, ATEX options",
        standards: "EN 15267 · ATEX",
        pdfUrl: SICK_DUST_PDF,
      },
      {
        name: "FWE200DH",
        tagline: "Extractive scattered-light monitor for wet/droplet flue gas",
        specs: "Heated thermocyclone vaporizes droplets downstream of wet scrubbers",
        standards: "QAL1 · MCERTS",
        pdfUrl: SICK_DUST_PDF,
      },
    ],
    specs: [
      { parameter: "OEM Manufacturer", value: "SICK" },
      { parameter: "Models Unified", value: "DUSTHUNTER T100, T200, SP30, SP100, FWE200DH" },
      { parameter: "Principles", value: "Cross-duct transmittance, forward/backward scatter, heated extractive" },
      { parameter: "Certification", value: "EN 15267 QAL1, MCERTS, ATEX Zone 1/2/22" },
    ],
  },
  "dust-analyzers": {
    fluidPhase: "Gas",
    measurementType: "Dust & Opacity",
    standards: ["EN 15267 QAL1", "MCERTS", "ATEX"],
    subModels: [
      { name: "DUSTHUNTER T100 / T200", tagline: "Cross-duct opacity & dust", specs: "0.5 to 12 m duct width, auto-check", standards: "QAL1", pdfUrl: SICK_DUST_PDF },
      { name: "DUSTHUNTER SP30 / SP100", tagline: "Low-dust scattered-light probe", specs: "Single-side probe, baghouse leak detection", standards: "QAL1 · ATEX", pdfUrl: SICK_DUST_PDF },
      { name: "FWE200DH", tagline: "Wet-scrubber extractive dust monitor", specs: "Heated bypass eliminates water-droplet false readings", standards: "QAL1", pdfUrl: SICK_DUST_PDF },
    ],
    downloads: [
      {
        title: "SICK Dust Measuring Devices Product Overview",
        fileType: "PDF",
        url: SICK_DUST_PDF,
        description: "Complete specifications for DUSTHUNTER T100, T200, SP30, SP100, and FWE200DH.",
      },
    ],
  },

  // ── #55 Analyzer Packages & Shelters ───────────────────────────────────
  "special-shelter": {
    name: "Analyzer Packages & Shelters (CEMS & GC)",
    brand: "SICK · Texas Technical Services",
    fluidPhase: "Gas",
    measurementType: "Analyzer Shelter Package",
    standards: ["ATEX / IECEx Zone 1/2", "IEC 61439", "EN 14181", "IP55 / NEMA 4X"],
    geoSummary:
      "Turnkey CEMS and Process Gas Chromatograph (GC) analyzer shelters engineered for 50°C+ GCC ambient conditions—complete with HVAC redundancy, sample conditioning panels, carrier-gas racks, and ATEX/IECEx purge-and-pressurization safety.",
    description:
      "Custom-engineered air-conditioned analyzer houses and walk-in shelters for CEMS, Process Gas Chromatographs (GC), TDLAS, and water-quality SWAS panels. Designed for harsh desert, coastal, and hazardous Zone 1/Zone 2 environments with full sample conditioning, toxic-gas detection, and Factory Acceptance Testing.",
    specs: [
      { parameter: "Applications", value: "CEMS Shelters, Natural Gas GC Houses, SWAS & Liquid Analyzer Cabinets" },
      { parameter: "Ambient Rating", value: "Up to +55 °C desert solar load with dual redundant HVAC" },
      { parameter: "Hazardous Approvals", value: "ATEX / IECEx Zone 1 & Zone 2 (Exp pressurized or safe-area)" },
      { parameter: "Sample Conditioning", value: "Heated sample lines, chillers, coalescers, pressure regulators, fast-loop" },
      { parameter: "Safety Systems", value: "H2S/LEL/O2 shelter gas detection, beacons, auto-shutdown interlocks" },
    ],
  },

  // ── #58 PLC & I/O ──────────────────────────────────────────────────────
  "melsec-q-series": {
    specs: [
      { parameter: "OEM Manufacturer", value: "Mitsubishi Electric" },
      { parameter: "Architecture", value: "Universal model QnUDV / Redundant Process CPU" },
      { parameter: "Processing Speed", value: "1.9 ns basic instruction" },
      { parameter: "I/O Capacity", value: "Up to 4,096 local / 8,192 remote I/O points" },
      { parameter: "Networks", value: "CC-Link IE, Ethernet, Modbus TCP, PROFIBUS, MELSECNET/H" },
    ],
    downloads: [{ title: "Mitsubishi MELSEC PLC Platform Catalog", fileType: "PDF", url: IQR_PDF, description: "MELSEC modular automation architecture and I/O specifications." }],
  },
  "fx5u-plc": {
    specs: [
      { parameter: "OEM Manufacturer", value: "Mitsubishi Electric" },
      { parameter: "CPU Series", value: "MELSEC iQ-F FX5U (32/64/80 I/O base units)" },
      { parameter: "Built-In Interfaces", value: "Ethernet, RS-485 (Modbus RTU), 2ch analog in / 1ch out, 200 kHz high-speed" },
      { parameter: "Max Expansion", value: "Up to 512 I/O points via intelligent/extension modules" },
    ],
    downloads: [{ title: "Mitsubishi MELSEC PLC Platform Catalog", fileType: "PDF", url: IQR_PDF, description: "MELSEC controller and FX5 expansion specifications." }],
  },
  "fx5uj-plc-2": {
    specs: [
      { parameter: "OEM Manufacturer", value: "Mitsubishi Electric" },
      { parameter: "CPU Series", value: "MELSEC iQ-F FX5UJ compact controller" },
      { parameter: "Built-In Ports", value: "Ethernet, USB, 3-axis 200 kHz positioning, SD card" },
      { parameter: "Max I/O", value: "Up to 256 I/O points" },
    ],
    downloads: [{ title: "Mitsubishi MELSEC PLC Platform Catalog", fileType: "PDF", url: IQR_PDF, description: "MELSEC iQ-F controller datasheet." }],
  },
  "fx5s-plc": {
    specs: [
      { parameter: "OEM Manufacturer", value: "Mitsubishi Electric" },
      { parameter: "CPU Series", value: "MELSEC iQ-F FX5S entry-level compact PLC" },
      { parameter: "Built-In Ports", value: "Ethernet (Modbus/TCP, SLMP), USB, SD card" },
      { parameter: "Program Memory", value: "48k steps" },
    ],
    downloads: [{ title: "Mitsubishi MELSEC PLC Platform Catalog", fileType: "PDF", url: IQR_PDF, description: "MELSEC iQ-F controller specifications." }],
  },
  "plc-i-o-module": {
    brand: "Mitsubishi Electric",
    standards: ["IEC 61131-3", "SIL-2 / SIL-3 Options", "UL / CE / Marine"],
    geoSummary:
      "Modular PLC rack CPUs, safety/redundant controllers, and remote fieldbus I/O stations (Ethernet/IP, PROFINET, CC-Link IE, Modbus TCP, HART) engineered for metering skids, pump stations, and factory control panels.",
    specs: [
      { parameter: "OEM Manufacturer", value: "Mitsubishi Electric (MELSEC iQ-R / Q / iQ-F)" },
      { parameter: "I/O Types", value: "DI/DO, Isolated AI/AO (HART), RTD/TC, High-Speed Counter, SIL-2/3" },
      { parameter: "Redundancy", value: "Hot-standby dual CPU, dual power supply & dual network ring" },
    ],
    industries: ["Oil & Gas & Metering Skids", "Water & Power Utilities", "Refineries & Petrochemicals", "Manufacturing"],
    downloads: [{ title: "Mitsubishi MELSEC iQ-R System & I/O Catalog", fileType: "PDF", url: IQR_PDF, description: "Detailed I/O module part numbers and wiring specifications." }],
  },

  // ── #59 HMI (GOT2000 + Panel PC + Cement/Steel) ────────────────────────
  "got2000series": {
    standards: ["IP67F / NEMA 4X", "CE / UL / cUL", "VNC & GOT Mobile"],
    geoSummary:
      "Mitsubishi Electric GOT2000 (GT27/GT25/GT21) industrial touch HMIs and rugged panel PCs deliver high-visibility plant visualization, built-in PLC ladder diagnostics, and remote tablet access for oil & gas skids, cement plants, and steel mills.",
    subModels: [
      { name: "GT27 Multi-Touch", tagline: "Flagship 8.4\"–15\" gesture multi-touch HMI", specs: "Dual Ethernet, GOT Mobile web/tablet, video/RGB input", standards: "IP67F · NEMA 4X", pdfUrl: GOT2000_PDF },
      { name: "GT25 High-Performance", tagline: "Cost-effective mid-range 5.7\"–12.1\" HMI", specs: "PLC ladder monitor, multi-vendor drivers, SD logging", standards: "IP67F", pdfUrl: GOT2000_PDF },
      { name: "GT21 / Industrial Panel PC", tagline: "Compact 3.8\"–7\" & Windows IPC panel PC options", specs: "Skid local panels & SCADA thin-client panel PCs", standards: "IP65/67", pdfUrl: GOT2000_PDF },
    ],
    downloads: [
      { title: "Mitsubishi Electric GOT2000 Series Catalog (L08270ENG)", fileType: "PDF", url: GOT2000_PDF, description: "Official catalog covering GT27, GT25, GT21 models and panel dimensions." },
    ],
    industries: ["Oil & Gas & Petrochemicals", "Water & Desalination", "Power Generation", "Cement & Building Materials", "Metal & Steel Processing"],
  },

  // ── #60 SCADA Software (GENESIS64 Web/Mobile + Pipelines/Utilities) ────
  "genesis64": {
    standards: ["OPC UA / Classic", "ISA-18.2 Alarms", "IEC 62443", "HTML5 WebHMI / MobileHMI"],
    geoSummary:
      "ICONICS GENESIS64 is a 64-bit enterprise SCADA platform featuring HTML5 WebHMI and iOS/Android MobileHMI clients, Hyper Historian, and IEC 62443 cybersecurity—built for pipelines, water/power utilities, and smart refineries.",
    industries: [
      "Midstream Pipelines & Tank Terminals",
      "Power & Water Utilities (MEW / MPW / DEWA)",
      "Oil & Gas (Upstream & Downstream)",
      "Smart Cities & District Cooling",
      "Manufacturing & Life Sciences",
    ],
  },

  // ── #61 Variable Frequency Drives (9 of 10 missing specs/PDFs) ─────────
  "cs80": {
    specs: [{ parameter: "Series", value: "FR-CS80 Micro Inverter" }, { parameter: "Capacity", value: "0.4 to 15 kW (3-phase 400V)" }, { parameter: "Control", value: "General-purpose magnetic flux vector" }, { parameter: "Footprint", value: "Ultra-compact side-by-side mounting" }],
    downloads: [{ title: "Mitsubishi FR-E800 / Compact Drives Reference", fileType: "PDF", url: E800_PDF, description: "Mitsubishi Electric compact drive family technical documentation." }],
  },
  "frd700": {
    specs: [{ parameter: "Series", value: "FR-D700 Compact Drive" }, { parameter: "Capacity", value: "0.1 to 15 kW (200V / 400V)" }, { parameter: "Safety", value: "Integrated Safe Torque Off (STO)" }, { parameter: "Ambient Rating", value: "Up to 50 °C operation" }],
    downloads: [{ title: "Mitsubishi Compact Drives Technical Catalog", fileType: "PDF", url: E800_PDF, description: "Compact VFD specifications and wiring." }],
  },
  "fre800": {
    specs: [{ parameter: "Series", value: "FR-E800 Compact Intelligent Drive" }, { parameter: "Capacity", value: "0.1 to 30 kW" }, { parameter: "Motor Types", value: "IM + PM (Permanent Magnet) sensorless" }, { parameter: "Safety", value: "SIL 3 / PLe STO built-in" }],
    downloads: [{ title: "Mitsubishi Electric FR-E800 Technical Catalog", fileType: "PDF", url: E800_PDF, description: "Complete specifications and dimensions for FR-E800." }],
  },
  "e800sce": {
    specs: [{ parameter: "Series", value: "FR-E800-SCE Ethernet Safety Drive" }, { parameter: "Safety", value: "SIL 3 / PLe functional safety over network (SS1, SLS, STO)" }, { parameter: "Capacity", value: "0.1 to 30 kW" }, { parameter: "Protocols", value: "CC-Link IE TSN, PROFINET, EtherNet/IP, Modbus/TCP" }],
    downloads: [{ title: "Mitsubishi Electric FR-E800-SCE Catalog", fileType: "PDF", url: E800_PDF, description: "FR-E800 functional safety and Ethernet specifications." }],
  },
  "frf800": {
    specs: [{ parameter: "Series", value: "FR-F800 Pump, Fan & HVAC Drive" }, { parameter: "Capacity", value: "0.75 to 630 kW (400V class)" }, { parameter: "Energy Saving", value: "Optimum excitation control + multi-pump cascade PID" }, { parameter: "GCC Climate", value: "3C2/3C3 conformal coating options, 50 °C derating" }],
  },
  "f800e": {
    specs: [{ parameter: "Series", value: "FR-F800-E Ethernet Pump & Fan VFD" }, { parameter: "Capacity", value: "0.75 to 630 kW" }, { parameter: "Protocols", value: "Native Ethernet, BACnet/IP, Modbus/TCP, CC-Link IE" }, { parameter: "Diagnostics", value: "Web server & pump cavitation/load curve monitoring" }],
  },
  "f846e": {
    specs: [{ parameter: "Series", value: "FR-F846-E IP55 Enclosed HVAC/Pump VFD" }, { parameter: "Protection", value: "IP55 dust-tight & water-jet protected cabinet" }, { parameter: "Capacity", value: "0.75 to 160 kW" }, { parameter: "Built-In EMC/Choke", value: "Integrated EMC filter & DC reactor" }],
  },
  "fra800e": {
    specs: [{ parameter: "Series", value: "FR-A800-E High-Performance Vector VFD" }, { parameter: "Capacity", value: "0.4 to 500+ kW" }, { parameter: "Control", value: "Real Sensorless Vector & Full Closed-Loop Vector" }, { parameter: "Built-In PLC", value: "IEC 61131-3 onboard PLC + dual Ethernet" }],
  },
  "a741": {
    specs: [{ parameter: "Series", value: "FR-A741 Power-Regenerative Drive" }, { parameter: "Capacity", value: "5.5 to 55 kW (400V)" }, { parameter: "Regeneration", value: "Built-in sinusoidal power regeneration unit (no external brake resistor)" }, { parameter: "Harmonics", value: "Low THD < 5% (IEEE 519 friendly)" }],
  },

  // ── #62 AC Servos & Motion Control (All 6) ─────────────────────────────
  "melservo-je-servo-drive": {
    specs: [{ parameter: "Series", value: "MELSERVO-JE (MR-JE-A / B / C)" }, { parameter: "Capacity", value: "0.1 to 3 kW" }, { parameter: "Frequency Response", value: "2.0 kHz speed loop response" }, { parameter: "Interfaces", value: "Pulse/Analog, SSCNET III/H, CC-Link IE Field Basic / Modbus" }],
  },
  "melservo-je-hg-kn-servo-motor": {
    specs: [{ parameter: "Series", value: "HG-KN Low-Inertia Servo Motor" }, { parameter: "Capacity", value: "50 W to 750 W" }, { parameter: "Encoder", value: "17-bit (131,072 p/rev) absolute/incremental" }, { parameter: "Protection", value: "IP65 shaft seal option" }],
  },
  "melservo-je-hg-sn-servo-motor": {
    specs: [{ parameter: "Series", value: "HG-SN Medium-Inertia Servo Motor" }, { parameter: "Capacity", value: "0.5 to 3 kW" }, { parameter: "Encoder", value: "17-bit absolute/incremental" }, { parameter: "Rated Speed", value: "2,000 rpm (max 3,000 rpm)" }],
  },
  "melservo-jet-servo-drive": {
    specs: [{ parameter: "Series", value: "MELSERVO-JET (MR-JET) Motion Amplifier" }, { parameter: "Capacity", value: "0.1 to 3 kW" }, { parameter: "Network", value: "CC-Link IE TSN (1 Gbps) & EtherCAT" }, { parameter: "Safety", value: "STO (SIL 3 / PLe) built-in" }],
    downloads: [{ title: "Mitsubishi MELSERVO-JET Brochure (L03187ENG)", fileType: "PDF", url: MR_JET_PDF, description: "Specifications and CC-Link IE TSN motion architecture for MR-JET." }],
  },
  "melservo-jet-hg-kns-servo-motor": {
    specs: [{ parameter: "Series", value: "HG-KNS Battery-less Low-Inertia Motor" }, { parameter: "Capacity", value: "50 W to 750 W" }, { parameter: "Encoder", value: "22-bit (4,194,304 p/rev) battery-less absolute" }, { parameter: "Ingress", value: "IP65 (excl. shaft-through)" }],
    downloads: [{ title: "Mitsubishi MELSERVO-JET & HG-KNS Catalog", fileType: "PDF", url: MR_JET_PDF, description: "HG-KNS motor torque curves and dimensions." }],
  },
  "melservo-jet-hg-sns-servo-motor": {
    specs: [{ parameter: "Series", value: "HG-SNS Battery-less Medium-Inertia Motor" }, { parameter: "Capacity", value: "0.5 to 3 kW" }, { parameter: "Encoder", value: "22-bit battery-less absolute" }, { parameter: "Peak Torque", value: "300% to 350% rated torque" }],
    downloads: [{ title: "Mitsubishi MELSERVO-JET & HG-SNS Catalog", fileType: "PDF", url: MR_JET_PDF, description: "HG-SNS motor technical brochure." }],
  },

  // ── #66 Industrial Connectivity (existing converters & switches) ───────
  "converters": {
    brand: "HMS Networks · NOVUS",
    specs: [
      { parameter: "OEM Manufacturers", value: "HMS Networks (Anybus) · NOVUS" },
      { parameter: "Protocols Bridged", value: "Modbus RTU/TCP, Profibus, PROFINET, EtherNet/IP, CANopen, OPC UA" },
      { parameter: "Signal Isolation", value: "2.5 kV galvanic isolation across ports" },
    ],
    industries: ["Oil & Gas", "Water & Power Utilities", "Factory Automation"],
  },
  "industrial-ethernet-network-switch": {
    brand: "HMS Networks (Red Lion) · Industrial Networking",
    specs: [
      { parameter: "Switch Types", value: "Managed & Unmanaged Layer 2/3 DIN-rail Ring Switches" },
      { parameter: "Redundancy", value: "RSTP / MRP / Ring (< 20 ms recovery)" },
      { parameter: "Operating Temp", value: "-40 °C to +75 °C (fanless industrial rated)" },
      { parameter: "Approvals", value: "ATEX Zone 2 / UL Class I Div 2 / IEC 61850-3 substation" },
    ],
    industries: ["Oil & Gas & Metering Skids", "Power Substations", "Water Utilities", "Manufacturing"],
  },

  // ── #68 Operator Consoles (ISO 11064 + specs/apps/industries) ──────────
  "dynamic-m": {
    brand: "Pyrotech Workspace",
    standards: ["ISO 11064", "BIFMA", "GREENGUARD Gold", "ISO 9001"],
    specs: [{ parameter: "OEM", value: "Pyrotech Workspace Solutions" }, { parameter: "Standard", value: "ISO 11064-1/3/4 Control Center Ergonomics" }, { parameter: "Frame", value: "Modular extruded aluminum & cold-rolled steel" }, { parameter: "Warranty", value: "10-year structural console warranty" }],
    keyApplications: ["24/7 Refinery & Petrochemical CCRs", "Power Grid & Utility Dispatch", "Oilfield & Pipeline Control Rooms"],
    industries: ["Oil & Gas", "Refineries & Petrochemicals", "Power & Water Utilities", "Security & Transport NOCs"],
  },
  "xlat-cyber": {
    brand: "Pyrotech Workspace",
    standards: ["ISO 11064", "GREENGUARD Gold", "BIFMA / SEFA"],
    specs: [{ parameter: "OEM", value: "Pyrotech Workspace Solutions" }, { parameter: "Design", value: "Curved cybersecurity & SCADA command console" }, { parameter: "Monitor Array", value: "Dual-tier ergonomic slatwall with integrated acoustic back" }, { parameter: "Cable Routing", value: "Segregated power/KVM/fiber raceways" }],
    keyApplications: ["SCADA & OT Cybersecurity Operations Centers", "Airport & Smart-City Command Centers", "Refinery Central Control Rooms"],
    industries: ["Oil & Gas", "Utilities", "Defense & Security", "Aviation & Infrastructure"],
  },
  "xtron": {
    brand: "Pyrotech Workspace",
    standards: ["ISO 11064", "GREENGUARD Gold", "ISO 9001"],
    specs: [{ parameter: "OEM", value: "Pyrotech Workspace Solutions" }, { parameter: "Architecture", value: "Heavy-duty modular 24/7 operator console" }, { parameter: "Features", value: "Ventilated CPU bays, task lighting, multi-monitor rail" }],
    keyApplications: ["Plant Control Rooms", "Substation & Desalination Control", "Industrial Monitoring Centers"],
    industries: ["Oil & Gas", "Power & Water", "Cement & Steel Plants"],
  },
};
