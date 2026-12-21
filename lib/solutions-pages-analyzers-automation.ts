import type { SolutionDataMap } from "./solutions-types";

export const ANALYZER_AUTOMATION_SOLUTIONS_DATA: SolutionDataMap = {
  cems: {
    slug: "cems",
    category: "Analyzers & Environment · Compliance",
    title: "Continuous Emission Monitoring Systems (CEMS)",
    subtitle:
      "Turnkey regulatory stack emissions compliance — uniting extractive and in-situ gas analyzers, optical dust monitors, air-conditioned shelters, and automated Data Acquisition Systems (DAS).",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Solutions", href: "/solutions/" },
      { label: "Emission Monitoring (CEMS)" },
    ],
    primaryCta: { label: "Discuss CEMS Compliance", href: "/contacts/" },
    secondaryCta: { label: "Explore CEMS Hardware", href: "/products/analyzers/cems/" },
    heroImage: {
      src: "/images/solutions/cutouts/08-continuous-emission-monitoring-cems.png",
      alt: "Continuous Emission Monitoring System (CEMS) analyzer cabinet and stack probe",
      objectPosition: "center center",
    },
    stats: [
      { value: "EPA / EN 14181", label: "Regulatory Alignment", note: "QAL1 · QAL2 · QAL3 Ready" },
      { value: "Multi-Gas", label: "Full Pollutant Spec", note: "NOx, SO2, CO, CO2, O2, NH3" },
      { value: "Optical Dust", label: "Particulate Monitoring", note: "Opacity & Scatter Meters" },
      { value: "DAS Software", label: "Automated Reporting", note: "EPA / Municipal Data Push" },
    ],
    industries: ["Power Plant", "Refinery", "Petrochemicals", "Cement", "Metal & Steel"],
    overview: {
      eyebrow: "Regulatory Stack Compliance",
      heading: "Complete Stack-to-Control-Room Emissions Accountability",
      paragraphs: [
        "Thermal power stations, petrochemical crackers, cement kilns, and refinery fired heaters face continuous regulatory limits across NOx, SO2, CO, CO2, HCl, HF, NH3, VOCs, and particulate dust.",
        "Texas Technical Services engineers complete Continuous Emission Monitoring Systems (CEMS) from flange to report — integrating extractive FTIR/NDIR/UV analyzers or rugged in-situ cross-duct probes, scattered-light dust monitors, heated sample umbilical lines, air-conditioned cabins, and compliant Data Acquisition Systems (CEMS DAS).",
        "Every package is engineered with automatic zero/span verification valves, EPA/EN 14181 QAL3 drift charting, and remote Modbus/OPC connectivity directly to the plant DCS and environmental authority portals.",
      ],
      checklist: [
        "Hot-wet FTIR and cold-dry NDIR / UV extractive multi-component analyzers",
        "In-situ optical transmission & forward-scatter dust/particulate monitors",
        "Turnkey heated probes, pneumatic blowback & heated sample umbilicals",
        "Climate-controlled CEMS analyzer shelters rated for 55°C ambient operation",
        "Automated zero/span calibration switching & EN 14181 QAL3 control charting",
        "EPA/GCC environmental authority CEMS DAS servers & automated reporting",
      ],
      image: {
        src: "/images/solutions/16x9/08-continuous-emission-monitoring-cems.png",
        alt: "Optical stack particulate and dust analyzer hardware",
        fit: "cover",
      },
      badge: {
        title: "EMISSIONS COMPLIANCE",
        subtitle: "Analyzers, Dust & DAS",
      },
    },
    capabilities: {
      eyebrow: "CEMS Architecture",
      title: "Integrated Analytical Hardware, Cabins & Reporting",
      columns: 3,
      items: [
        {
          title: "Turnkey CEMS Analyzers",
          category: "Gas Analysis",
          description:
            "Extractive multi-component FTIR/NDIR systems measuring NOx, SO2, CO, HCl, HF, NH3, and O2 across corrosive flue gas streams.",
          iconName: "Activity",
          href: "/products/analyzers/cems/",
          linkLabel: "View CEMS Hardware",
        },
        {
          title: "Stack Dust & Particulate Monitors",
          category: "Particulates",
          description:
            "High-sensitivity optical scattered-light and transmission monitors built for wet scrubber stacks and cement kiln baghouses.",
          iconName: "Wind",
          href: "/products/analyzers/dust-analyzers/",
          linkLabel: "View Dust Analyzers",
        },
        {
          title: "CEMS Shelters & Conditioning",
          category: "Integration",
          description:
            "Custom insulated steel analyzer houses with dual-redundant HVAC, sample chillers, manifold distribution, and fire/gas interlocks.",
          iconName: "Building2",
          href: "/solutions/analyzer-shelters/",
          linkLabel: "Explore Analyzer Shelters",
        },
        {
          title: "Environmental DAS & Reporting",
          category: "Software",
          description:
            "EN 14181 / EPA-compliant CEMS Data Acquisition System performing hourly averages, QAL2 linear normalization, and regulator logs.",
          iconName: "BarChart3",
          href: "/portfolio/cems-das/",
          linkLabel: "View CEMS DAS",
        },
        {
          title: "FTIR Multi-Component Bench",
          category: "High Precision",
          description:
            "Hot-wet FTIR spectroscopy handling ammonia slip, acid gases, and moisture simultaneously without cold-trap absorption loss.",
          iconName: "Sparkles",
          href: "/portfolio/mcs100ft/",
          linkLabel: "Explore FTIR CEMS",
        },
        {
          title: "Lifecycle Calibration & Spares",
          category: "Support",
          description:
            "Periodic RATA/QAL2 verification support, genuine calibration cells, peristaltic pump kits, and 24/7 GCC analyzer field technicians.",
          iconName: "Wrench",
          href: "/service/genuine-spare-parts/",
          linkLabel: "Calibration & Spares",
        },
      ],
    },
    specifications: {
      eyebrow: "Regulatory Envelope",
      title: "CEMS Solution Specifications",
      headers: { parameter: "System Scope", value: "Standard Capability", notes: "Regulatory Basis" },
      rows: [
        { parameter: "Monitored Pollutants", value: "NO, NO2, SO2, CO, CO2, O2, HCl, HF, NH3, TOC, Dust", notes: "Extractive + In-situ configurations" },
        { parameter: "Certification Basis", value: "EN 14181 (QAL1–QAL3), US EPA 40 CFR 60 / 75", notes: "GCC environmental agency compatible" },
        { parameter: "Umbilical Run Distances", value: "Up to 80–120m self-regulating heated trace", notes: "Maintains >180°C preventing acid condensation" },
        { parameter: "Cabin Environment", value: "IP55/IP65 insulated steel, Zone 2 / Safe Area HVAC", notes: "55°C desert ambient rated cooling" },
      ],
    },
    process: {
      eyebrow: "Compliance Delivery",
      title: "Four-Step Stack Compliance Execution",
      steps: [
        { stepNumber: 1, title: "Stack Survey & Sample Spec", description: "Assess flue gas temperature, dust load, dew point, and probe platform access." },
        { stepNumber: 2, title: "Analyzer & Shelter Integration", description: "Mount analyzers, conditioning racks, calibration manifolds, and DAS server inside shelter." },
        { stepNumber: 3, title: "Heated Line FAT & Linearity Test", description: "Verify multi-point cylinder gas linearity, drift check sequence, and DAS tag mapping." },
        { stepNumber: 4, title: "SAT & QAL2 Calibration Support", description: "Site installation, hot loop check, operator training, and regulatory authority handshake." },
      ],
    },
    industriesServed: {
      eyebrow: "Compliant Sectors",
      title: "Heavy Industries Monitored With Our CEMS",
      items: [
        { name: "Power Plant", slug: "power-plant", description: "Combined-cycle turbine stacks and steam utility boiler emissions compliance." },
        { name: "Refinery", slug: "refinery", description: "FCC regenerator stacks, sulfur recovery tail gas, and process furnaces." },
        { name: "Petrochemicals", slug: "petrochemicals", description: "Ethylene cracking furnaces and thermal oxidizer environmental tracking." },
        { name: "Cement", slug: "cement", description: "High-dust rotary kiln exhaust gas & baghouse particulate monitoring." },
        { name: "Metal & Steel", slug: "metal-steel", description: "Smelter off-gas analysis, rolling mill reheating furnaces, and dust compliance." },
      ],
    },
    faq: [
      {
        q: "Can you deliver both the stack CEMS hardware and the environmental compliance reporting software?",
        a: "Yes. Every turnkey CEMS package unites the stack probes, heated lines, gas/dust analyzers, shelter HVAC, and regulatory Data Acquisition System (DAS) into one audited platform.",
      },
      {
        q: "How do your CEMS cabins handle extreme GCC summer temperatures?",
        a: "Our CEMS shelters are built with insulated sandwich panels and dual-redundant industrial air conditioning units engineered to maintain 20–24°C internally even under 55°C external desert exposure.",
      },
    ],
    ctaBanner: {
      eyebrow: "Stack Emissions Audit",
      title: "Design Your Turnkey CEMS Package",
      description: "Send your stack flue gas parameters and permit pollutants for a complete extractive or in-situ CEMS proposal.",
      primaryCta: { label: "Request CEMS Proposal", href: "/contacts/" },
      secondaryCta: { label: "Explore Analyzer Houses", href: "/solutions/analyzer-shelters/" },
    },
    meta: {
      title: "Continuous Emission Monitoring (CEMS) Solutions | Gas, Dust & DAS",
      description: "Complete CEMS packages combining gas analyzers, optical dust monitors, air-conditioned shelters, and EPA/EN 14181 DAS reporting across GCC.",
    },
    jsonLd: {
      serviceType: "Continuous Emission Monitoring (CEMS)",
      description: "Emission monitoring solutions integrating gas analyzers, dust monitors, CEMS cabins, data acquisition, and compliance reporting.",
    },
  },

  "gas-quality-energy": {
    slug: "gas-quality-energy",
    category: "Analyzers & Environment · GC · Laser Analysis",
    title: "Natural Gas Quality & Energy Measurement",
    subtitle:
      "Determine true hydrocarbon calorific value, Wobbe Index, and trace pipeline contaminants (H2S, H2O, CO2) via online Gas Chromatographs, TDLAS laser analyzers, and sample conditioning systems.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Solutions", href: "/solutions/" },
      { label: "Gas Quality & Energy" },
    ],
    primaryCta: { label: "Consult Gas Analytical Team", href: "/contacts/" },
    secondaryCta: { label: "Custody Metering Skids", href: "/solutions/custody-fiscal-metering/" },
    heroImage: {
      src: "/images/solutions/cutouts/09-natural-gas-quality-energy-measurement.png",
      alt: "Natural gas quality chromatography and laser analysis system",
      objectPosition: "center center",
    },
    stats: [
      { value: "C6+ / C9+", label: "GC Composition", note: "BTU & Wobbe Index" },
      { value: "TDLAS / OA-ICOS", label: "Trace Laser", note: "H2S, H2O & CO2" },
      { value: "ISO 6976", label: "Energy Standards", note: "GPA 2172 Compliant" },
      { value: "Fast-Loop", label: "Sample lag < 15s", note: "Pressure & Joule-Thomson" },
    ],
    industries: ["Oil & Gas", "LNG", "Pipelines", "Power Plant"],
    overview: {
      eyebrow: "Energy & Purity Integrity",
      heading: "Beyond Volume: Fiscal Energy Billing & Pipeline Integrity Verification",
      paragraphs: [
        "Custody transfer of natural gas, LNG, and pipeline fuel streams is billed by total thermal energy delivered (MMBTU / MJ), not volumetric flow alone. Simultaneously, trace H2S, moisture (H2O), and CO2 threaten pipeline corrosion compliance, hydrate formation, and cryogenic liquefaction stability.",
        "Texas Technical Services engineers complete natural gas quality and energy measurement packages uniting high-repeatability Process Gas Chromatographs (C1–C6+ / C9+, N2, CO2), solid-state Tunable Diode Laser (TDLAS / OA-ICOS) moisture and H2S analyzers, and Joule-Thomson heated sample pressure-reduction skids.",
        "Real-time composition streams feed directly into custody flow computers (AGA-8 / ISO 6976) to eliminate billing lag while guaranteeing grid-specification gas purity.",
      ],
      checklist: [
        "Online Gas Chromatographs determining C1–C6+/C9+, specific gravity, BTU & Wobbe Index",
        "Non-contact TDLAS / laser analyzers for fast trace H2S, H2O dewpoint, and CO2",
        "Heated pressure-letdown regulators preventing hydrocarbon Joule-Thomson condensation",
        "Automated calibration gas manifolds & daily GPA/ISO repeatability validation",
        "Seamless Modbus TCP / OPC integration into custody flow computers & TEXAFLOW",
        "Turnkey Zone 1 / Zone 2 Ex-certified analyzer cabinets and houses",
      ],
      image: {
        src: "/images/solutions/16x9/09-natural-gas-quality-energy-measurement.png",
        alt: "Extractive laser and process gas quality analysis rack",
        fit: "cover",
      },
      badge: {
        title: "ENERGY & PURITY",
        subtitle: "GC · H2S · H2O · CO2",
      },
    },
    capabilities: {
      eyebrow: "Analytical Modules",
      title: "Engineered for Pipeline Tariff & LNG Boil-Off Accuracy",
      columns: 2,
      items: [
        {
          title: "Online Gas Chromatographs (BTU / C9+)",
          category: "Calorimetry",
          description:
            "Continuous cycle separation (2–4 minute analysis) delivering compositional mole fractions to flow computers under ISO 6976 & GPA 2172.",
          iconName: "Flame",
          href: "/products/analyzers/gas-analyzers/",
          linkLabel: "Explore Gas Analyzers",
        },
        {
          title: "Laser H2S / H2O / CO2 Analyzers",
          category: "Contaminant Control",
          description:
            "TDLAS laser absorption spectrometers measuring trace moisture (ppmv), hydrogen sulfide, and carbon dioxide with zero consumable wet chemicals.",
          iconName: "Activity",
          href: "/portfolio/extractive-gas-analyzers/",
          linkLabel: "View Laser Analyzers",
        },
        {
          title: "Joule-Thomson Sample Conditioning",
          category: "Sample Handling",
          description:
            "Membrane coalescers, phase separators, and electrically heated pressure-reduction panels eliminating heavy-end condensation errors.",
          iconName: "Filter",
          href: "/solutions/analyzer-shelters/",
          linkLabel: "Analyzer Shelters",
        },
        {
          title: "Flow Computer Fiscal Link",
          category: "Integration",
          description:
            "Direct composition feed updating AGA-8 compressibility (Z) and gross heating values inside OMNI/Flow-X fiscal systems.",
          iconName: "Cpu",
          href: "/portfolio/flow-computer/",
          linkLabel: "View Flow Computers",
        },
      ],
    },
    specifications: {
      eyebrow: "Analytical Standards",
      title: "Gas Quality & Energy System Envelope",
      headers: { parameter: "Measurement", value: "Typical Range / Standard", notes: "Duty Context" },
      rows: [
        { parameter: "Gas Composition & BTU", value: "C1–C6+ / C9+, N2, CO2 (ISO 6976 / GPA 2172)", notes: "Feeds AGA-8 & AGA-10 compressibility" },
        { parameter: "Trace Moisture (H2O) & H2S", value: "0–500 ppmv TDLAS / OA-ICOS laser spectroscopy", notes: "Zero sensor poisoning vs electrochemical cells" },
        { parameter: "Sample Conditioning Pressure", value: "Up to 150–250 bar pipeline tap pressure letdown", notes: "Heated regulator with membrane safety cut-off" },
        { parameter: "Hazardous Area Certification", value: "ATEX / IECEx Zone 1 Ex d / Ex px purged", notes: "Integrated within sheltered or cabinet builds" },
      ],
    },
    process: {
      eyebrow: "Execution Steps",
      title: "From Tap Probe to Flow Computer Energy Update",
      steps: [
        { stepNumber: 1, title: "Dewpoint & Tap Engineering", description: "Model hydrocarbon phase envelope to size probe depth and heated letdown regulators." },
        { stepNumber: 2, title: "GC & Laser Rack Assembly", description: "Assemble analyzer bay, carrier/calibration gas bottles, and automatic solenoid headers." },
        { stepNumber: 3, title: "Cal-Gas Linearity FAT", description: "Confirm GC precision repeatability across certified primary standard gas blends." },
        { stepNumber: 4, title: "Site Handshake & Commissioning", description: "Commission fast-loop, bind Modbus registers into flow computers, and verify energy logs." },
      ],
    },
    industriesServed: {
      eyebrow: "Gas Chains",
      title: "Sectors Depending on Gas Composition & BTU Tracking",
      items: [
        { name: "Oil & Gas", slug: "oil-gas", description: "Wellhead associated gas processing, acid gas sweetening & sales gas tariff monitoring." },
        { name: "LNG", slug: "lng", description: "Feed-gas CO2/H2O removal verification and LNG Wobbe Index loading integrity." },
        { name: "Pipelines", slug: "pipelines", description: "Transmission fiscal energy boundaries & sulfur/moisture tariff compliance." },
        { name: "Power Plant", slug: "power-plant", description: "Turbine fuel gas Wobbe Index stability and heating value intake billing." },
      ],
    },
    faq: [
      {
        q: "How do Gas Chromatographs integrate with fiscal gas flow computers?",
        a: "The GC streams live molar composition (N2, CO2, C1 through C6+/C9+) directly into custody flow computers over Modbus/Ethernet, continuously recalculating compressibility factors (AGA-8), standard density, and total energy (MMBTU).",
      },
      {
        q: "Why specify TDLAS laser analyzers for H2S and moisture over electrochemical sensors?",
        a: "TDLAS laser cells use non-contact optical absorption with zero physical contact with the corrosive process gas — eliminating sensor poisoning, drift, and frequent cartridge replacements in sour pipeline streams.",
      },
    ],
    ctaBanner: {
      eyebrow: "Gas Quality & BTU Systems",
      title: "Configure Your GC & Laser Analytical System",
      description: "Provide gas composition tables, tap pressure, and custody boundaries to size an integrated GC and sample conditioning package.",
      primaryCta: { label: "Request Gas Analytical Spec", href: "/contacts/" },
      secondaryCta: { label: "Custody Metering Systems", href: "/solutions/custody-fiscal-metering/" },
    },
    meta: {
      title: "Natural Gas Quality & Energy Measurement | GC & Laser H2S/H2O/CO2",
      description: "Turnkey Process Gas Chromatographs (BTU/Wobbe Index), TDLAS laser analyzers for H2S/H2O/CO2, and sample conditioning skids across GCC.",
    },
    jsonLd: {
      serviceType: "Natural Gas Quality & Energy Measurement",
      description: "Measurement of natural gas composition and energy content via gas chromatographs, H2S/H2O/CO2 laser analyzers, and sample systems.",
    },
  },

  "analyzer-shelters": {
    slug: "analyzer-shelters",
    category: "Analyzers & Environment · SWAS · GC Shelters",
    title: "Analyzer Systems & Shelters",
    subtitle:
      "Turnkey Ex-certified analyzer houses integrating GC racks, sample conditioning panels, Steam & Water Analysis Systems (SWAS), continuous water quality panels, HVAC, and fire & gas interlocks.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Solutions", href: "/solutions/" },
      { label: "Analyzer Systems & Shelters" },
    ],
    primaryCta: { label: "Consult Shelter Engineers", href: "/contacts/" },
    secondaryCta: { label: "View Shelter Hardware", href: "/portfolio/special-shelter/" },
    heroImage: {
      src: "/images/solutions/cutouts/07-analyzer-systems-shelters.png",
      alt: "Turnkey climate-controlled process analyzer shelter and SWAS integration",
      objectPosition: "center center",
    },
    stats: [
      { value: "Zone 1 / Zone 2", label: "Shelter Classification", note: "Positive Pressure Purged" },
      { value: "SWAS & Water", label: "Boiler Purity", note: "pH, Conductivity, Silica, DO" },
      { value: "GC Houses", label: "Sample Conditioning", note: "Fast-Loop & Valving" },
      { value: "125 km/h+", label: "Desert Rated", note: "Redundant Industrial HVAC" },
    ],
    industries: ["Oil & Gas", "Refinery", "Petrochemicals", "LNG", "Power Plant"],
    overview: {
      eyebrow: "Turnkey Analyzer Houses",
      heading: "Protect Sensitive Analytical Instrumentation Under Extreme Field Conditions",
      paragraphs: [
        "Process analyzers, gas chromatographs, and boiler Steam & Water Analysis Systems (SWAS) require clean temperature stability, rapid lag-time sample delivery, and certified hazardous-area protection to hold long-term accuracy under 50–55°C Gulf plant conditions.",
        "Texas Technical Services engineers, fabricates, wires, and tests turnkey walk-in analyzer shelters and outdoor racks — uniting sample conditioning and fast-loop panels, carrier gas racks, GC shelters, SWAS and water quality wet-panels, redundant HVAC, automatic purging systems, and Fire & Gas shutdown logic.",
        "Every shelter arrives at site as a single-lift tested module needing only process sample lines, utility headers, and power/network tie-in.",
      ],
      checklist: [
        "Walk-in Gas Chromatograph (GC) shelters with external bottled-gas racks",
        "Fast-loop sample conditioning, coalescing filters & pressure-letdown panels",
        "Steam & Water Analysis Systems (SWAS) with high-pressure coolers & backpressure valves",
        "Industrial water quality panels (pH, ORP, conductivity, silica, dissolved O2, turbidity)",
        "Certified Zone 1 / Zone 2 HVAC pressurization, LEL/toxic gas detection & deluge interfaces",
        "Complete internal marshalling, DCS signal integration & witnessed shelter FAT",
      ],
      image: {
        src: "/images/solutions/16x9/07-analyzer-systems-shelters.png",
        alt: "Integrated analyzer house interior and conditioning panels",
        fit: "cover",
      },
      badge: {
        title: "EX-CERTIFIED CABINS",
        subtitle: "GC Shelters · SWAS · HVAC",
      },
    },
    capabilities: {
      eyebrow: "Integrated Analyzer Packages",
      title: "Custom-Engineered Shelters, Conditioning & Water Analysis",
      columns: 2,
      items: [
        {
          title: "GC Shelters & Fast-Loop Panels",
          category: "Hydrocarbon Shelters",
          description:
            "Insulated Zone 1/2 walk-in houses bundling sample letdown panels, solenoid calibration headers, carrier manifolds, and GCs.",
          iconName: "Building2",
          href: "/portfolio/special-shelter/",
          linkLabel: "View Special Shelters",
        },
        {
          title: "SWAS & Water Quality Systems",
          category: "Power & Steam",
          description:
            "Steam & Water Analysis racks featuring sample coolers, cation resin columns, rotameters, and online silica/conductivity/DO sensors.",
          iconName: "Droplets",
          href: "/products/analyzers/",
          linkLabel: "Explore Analyzers",
        },
        {
          title: "Hazardous HVAC, F&G & Purging",
          category: "Safety Systems",
          description:
            "Redundant explosion-proof HVAC units, pressurized air locks, H2S/LEL detectors, and automatic Zone 2 shutoff interlocking.",
          iconName: "ShieldCheck",
          href: "/solutions/cems/",
          linkLabel: "View CEMS Cabins",
        },
        {
          title: "Sample Probe & Conditioning Design",
          category: "Integrity",
          description:
            "Turnkey engineering calculations for lag time (< 30s), phase separation, vent recovery headers, and freeze/heat protection.",
          iconName: "SlidersHorizontal",
          href: "/solutions/gas-quality-energy/",
          linkLabel: "Gas Quality Analysis",
        },
      ],
    },
    specifications: {
      eyebrow: "Shelter Architecture",
      title: "Analyzer Shelter & SWAS Engineering Baseline",
      headers: { parameter: "Specification Area", value: "Standard Engineering Scope", notes: "Certification & Notes" },
      rows: [
        { parameter: "Structural Design", value: "Heavy-duty welded skid base, insulated galvanized/SS316 panels", notes: "Single-point lifting lugs & wind-load rated" },
        { parameter: "SWAS Cooling Duty", value: "High-temp superheated steam up to 540°C / 250 bar down to 25°C", notes: "Stainless 316L double-coil sample coolers" },
        { parameter: "Area Classification", value: "IECEx / ATEX Zone 1, Zone 2 (pressurized) or Safe Area", notes: "IEC 60079-13 pressurized room compliance" },
        { parameter: "Cooling Redundancy", value: "100% + 100% Duty/Standby tropicalized industrial HVAC", notes: "Auto-changeover on temperature or compressor trip" },
      ],
    },
    process: {
      eyebrow: "Single-Lift Execution",
      title: "Shelter Build & Integration Stages",
      steps: [
        { stepNumber: 1, title: "Area Class & Load Sizing", description: "Calculate internal heat dissipation, analyzer utility demand, and purge air loss." },
        { stepNumber: 2, title: "Shell, HVAC & Wet-Panel Build", description: "Fabricate shelter frame, install coolers, SS316/Monel tubing, and dual HVAC units." },
        { stepNumber: 3, title: "Pressurization, Leak & FAT Checks", description: "Conduct pneumatic pressure tests on all sample lines, F&G interlocks, and DCS I/O." },
        { stepNumber: 4, title: "Field Hook-up & Commissioning", description: "Lift onto pad, tie in sample headers, energize purge systems, and validate signals." },
      ],
    },
    industriesServed: {
      eyebrow: "Process Units Served",
      title: "Plants Utilizing Turnkey Analyzer Houses & SWAS",
      items: [
        { name: "Oil & Gas", slug: "oil-gas", description: "Field stabilization, sour gas dehydration, and compressor stations." },
        { name: "Refinery", slug: "refinery", description: "Reformer, FCC, sulfur plant & product blending analyzer houses." },
        { name: "Petrochemicals", slug: "petrochemicals", description: "Olefins polymerization trace-impurity and process GC shelters." },
        { name: "LNG", slug: "lng", description: "Liquefaction train moisture/CO2/mercury analyzer shelters." },
        { name: "Power Plant", slug: "power-plant", description: "Boiler water & superheated turbine steam SWAS analysis racks." },
      ],
    },
    faq: [
      {
        q: "What is included inside a typical Steam & Water Analysis System (SWAS) shelter?",
        a: "A SWAS shelter combines high-pressure primary sample shutoffs, coiled stainless sample coolers, temperature/pressure regulators, cation resin columns, and continuous analyzers for pH, specific/cation conductivity, dissolved oxygen, sodium, and silica to protect boiler tubes and steam turbines.",
      },
      {
        q: "Do you supply Zone 1 or Zone 2 pressurized shelters ready for installation?",
        a: "Yes. Every shelter leaves our facility fully piped, wired, HVAC-balanced, and equipped with automated pressure-purge interlocks and gas detectors, requiring minimal field installation hours.",
      },
    ],
    ctaBanner: {
      eyebrow: "Turnkey Analyzer Houses",
      title: "Request a Custom Shelter or SWAS Layout",
      description: "Send your analyzer tag list and hazardous area classification for a complete walk-in cabin or SWAS rack quotation.",
      primaryCta: { label: "Consult Shelter Engineers", href: "/contacts/" },
      secondaryCta: { label: "Explore Analyzers", href: "/products/analyzers/" },
    },
    meta: {
      title: "Analyzer Systems & Shelters | GC Houses, SWAS & Conditioning",
      description: "Turnkey process analyzer shelters with GC sample conditioning, SWAS, water quality systems, Zone 1/2 HVAC, and F&G integration across Kuwait & GCC.",
    },
    jsonLd: {
      serviceType: "Analyzer Systems & Shelters",
      description: "Turnkey analyzer houses integrating GC shelters, sample conditioning, SWAS, water quality panels, and Ex-certified HVAC.",
    },
  },

  "process-automation": {
    slug: "process-automation",
    category: "Automation & Digital · PLC · SCADA · VFD",
    title: "Process Plant Automation",
    subtitle:
      "Vendor-neutral control system architecture that streamlines plant operations, boosts throughput, and lowers lifecycle cost — spanning PLC/DCS engineering, HMIs, VFDs, SCADA, and custom enterprise reporting.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Solutions", href: "/solutions/" },
      { label: "Process Plant Automation" },
    ],
    primaryCta: { label: "Consult Automation Engineers", href: "/contacts/" },
    secondaryCta: { label: "Automation Service Scope", href: "/service/industrial-automation/" },
    heroImage: {
      src: "/images/solutions/cutouts/10-process-plant-automation.png",
      alt: "Process plant automation PLC, SCADA, and control panel architecture",
      objectPosition: "center center",
    },
    stats: [
      { value: "Multi-Platform", label: "Vendor Neutrality", note: "PLC, DCS & Open SCADA" },
      { value: "IEC 61439", label: "Control Enclosures", note: "Built & Tested In-House" },
      { value: "Motor & VFD", label: "Energy Tuning", note: "Precision Drive Control" },
      { value: "Custom UI", label: "Enterprise Reports", note: "Batch, OEE & KPI Logs" },
    ],
    industries: ["Oil & Gas", "Refinery", "Petrochemicals", "LNG", "Power Plant", "Water Treatment", "Cement", "Metal & Steel", "Manufacturing"],
    overview: {
      eyebrow: "Turnkey Control Engineering",
      heading: "Platform-Independent Control Systems Built Around Your Plant Philosophy",
      paragraphs: [
        "Every processing plant, pumping station, and discrete production facility demands dependable automation tailored to existing plant standards rather than rigid single-vendor constraints.",
        "Texas Technical Services delivers vendor-neutral process plant automation from initial control philosophy and P&ID markups through panel fabrication, PLC/SCADA programming, HMI ergonomics, variable frequency drives (VFD), and bespoke production reporting.",
        "We also serve as an authorized integration partner for flagship industrial platforms (such as Mitsubishi Electric) while comfortably supporting all major international PLC, DCS, and SCADA ecosystems.",
      ],
      checklist: [
        "Redundant PLC & Safety Instrumented System (SIS) logic engineering",
        "High-performance SCADA visualization, alarm management & trending",
        "Industrial HMI touch-panel layout, recipe control & batch sequencing",
        "VFD & servo motor drive engineering for pump/fan energy savings",
        "IEC 61439 / UL control cabinet design, marshalling, fabrication & FAT",
        "Custom SQL/ERP reporting engines for shift KPIs, OEE, and quality logs",
      ],
      image: {
        src: "/images/solutions/16x9/10-process-plant-automation.png",
        alt: "Plant automation engineering and SCADA control workstation",
        fit: "cover",
      },
      badge: {
        title: "TURNKEY AUTOMATION",
        subtitle: "PLC · HMI · VFD · SCADA",
      },
    },
    capabilities: {
      eyebrow: "Core Engineering Capabilities",
      title: "Full-Stack Plant Control From Field Loops to Executive Dashboards",
      columns: 3,
      items: [
        {
          title: "PLC & Redundant Controller Logic",
          category: "Control Core",
          description:
            "Modular IEC 61131-3 structured text, function block, and ladder engineering across hot-standby process controllers.",
          iconName: "Cpu",
          href: "/service/plant-automation/",
          linkLabel: "Plant Automation Service",
        },
        {
          title: "High-Availability SCADA & HMIs",
          category: "Visualization",
          description:
            "ISA-101 high-performance HMI graphics reducing operator cognitive load with clear alarm prioritization and multi-screen views.",
          iconName: "Monitor",
          href: "/plc-scada-systems-integration/",
          linkLabel: "PLC & SCADA Integration",
        },
        {
          title: "Motor Drives, VFDs & Motion",
          category: "Power & Drives",
          description:
            "Harmonic-mitigated variable frequency drives and closed-loop servo control slashing pumping and fan electrical draw.",
          iconName: "Zap",
          href: "/products/frequency-inverter-vfd/",
          linkLabel: "Explore VFD Hardware",
        },
        {
          title: "Custom Software & Batch Reporting",
          category: "Data Layer",
          description:
            "Automated PDF/CSV shift reports, recipe managers, OEE trackers, and audit logs engineered around plant workflows.",
          iconName: "FileText",
          href: "/service/industrial-automation/",
          linkLabel: "Automation Scope",
        },
        {
          title: "Control Cabinet Design & FAT",
          category: "Panel Shop",
          description:
            "Turnkey electrical schematics, thermal derating for 50°C+ GCC rooms, MCC interfaces, and full witnessed signal testing.",
          iconName: "Boxes",
          href: "/images/industrial_automation/industrial_control_panels/1.jpg",
          linkLabel: undefined,
        },
        {
          title: "Commissioning & Hot Cutover",
          category: "Field Lifecycle",
          description:
            "Structured cold/hot commissioning, loop tuning (PID optimization), SAT sign-off, and 24/7 GCC maintenance callout.",
          iconName: "Wrench",
          href: "/service/commissioning-and-start-up-support/",
          linkLabel: "Commissioning Service",
        },
      ],
    },
    partnerBanner: {
      badge: "Authorized Integration Ecosystem",
      title: "Looking for Dedicated Mitsubishi Electric Hardware & SCADA?",
      description:
        "Alongside our vendor-neutral automation practice, explore our authorized Mitsubishi Electric MELSEC PLC, GOT HMI, MR-J Servo, FREQROL VFD, and ICONICS portfolio.",
      href: "/solutions/mitsubishi-electric/",
      ctaLabel: "View Mitsubishi Electric Solutions",
    },
    specifications: {
      eyebrow: "Automation Standards",
      title: "Process Automation Engineering Baseline",
      headers: { parameter: "Engineering Domain", value: "Supported Standards & Scope", notes: "Delivery Assurance" },
      rows: [
        { parameter: "Control Architecture", value: "IEC 61131-3 PLC / DCS / SIS (hot-standby)", notes: "Sub-second failover redundancy" },
        { parameter: "HMI Design Standard", value: "ISA-101 / EEMUA 191 Alarm Management", notes: "Situation-awareness operator screens" },
        { parameter: "Industrial Networks", value: "PROFINET, EtherNet/IP, Modbus TCP, OPC UA, CC-Link IE", notes: "Fiber-ring & VLAN cyber segmentation" },
        { parameter: "Enclosures & Fabrication", value: "IEC 61439, IP54/IP65 steel / stainless SS316L", notes: "Full point-to-point FAT witnessed" },
      ],
    },
    process: {
      eyebrow: "Execution Phases",
      title: "How We Deliver Plant Automation Projects",
      steps: [
        { stepNumber: 1, title: "Functional Design (FDS)", description: "Establish control narratives, cause-and-effect matrices, and network architectures." },
        { stepNumber: 2, title: "Application & Panel Build", description: "Develop PLC/SCADA logic alongside electrical panel assembly and internal I/O testing." },
        { stepNumber: 3, title: "Simulation FAT", description: "Validate every interlock, PID loop, and custom report under live witness simulation." },
        { stepNumber: 4, title: "SAT & Loop Tuning", description: "Install at site, run cold/hot commissioning, tune control loops, and train operators." },
      ],
    },
    industriesServed: {
      eyebrow: "Sectors Automated",
      title: "Automation Deployed Across Heavy & Discrete Industries",
      items: [
        { name: "Oil & Gas", slug: "oil-gas", description: "Gathering station control, wellhead monitoring, and compressor stations." },
        { name: "Refinery", slug: "refinery", description: "Offsites utility automation, tank farm gauging, and pump stations." },
        { name: "Petrochemicals", slug: "petrochemicals", description: "Batch reactors, dosing lines, and safety interlocking." },
        { name: "Power Plant", slug: "power-plant", description: "Balance-of-plant (BOP) water, fuel, and cooling loop controls." },
        { name: "Water Treatment", slug: "water-treatment", description: "RO desalination sequencing, dosing skids, and lift pumping." },
        { name: "Cement", slug: "cement", description: "Raw mill weighing, kiln drives, and baghouse damper control." },
        { name: "Metal & Steel", slug: "metal-steel", description: "Rolling mill speed synchronization and furnace air-fuel ratio loops." },
        { name: "Manufacturing", slug: "manufacturing", description: "Discrete assembly cells, conveyor drives, and OEE line reporting." },
      ],
    },
    faq: [
      {
        q: "Are you locked into a single PLC or SCADA hardware vendor?",
        a: "No. Our automation team is platform-agnostic and engineers across major PLC, SCADA, and drive brands based on your facility preference — while also maintaining authorized partner integration for Mitsubishi Electric and ICONICS.",
      },
      {
        q: "Can you fabricate and test the electrical control panels before shipping to site?",
        a: "Yes. We build control panels in-house to IEC 61439 standards, complete full thermal and electrical safety tests, and host witnessed FAT simulations prior to mobilization.",
      },
    ],
    ctaBanner: {
      eyebrow: "Upgrade or Automate Your Plant",
      title: "Consult Our Multi-Vendor Automation Team",
      description: "Share your I/O count, P&IDs, or automation specification to get an engineering scope and panel budget.",
      primaryCta: { label: "Consult Automation Engineers", href: "/contacts/" },
      secondaryCta: { label: "Mitsubishi Electric Partner Page", href: "/solutions/mitsubishi-electric/" },
    },
    meta: {
      title: "Process Plant Automation | Vendor-Neutral PLC, SCADA, HMI & VFD",
      description: "Vendor-neutral process plant automation: PLC, HMI, VFD, SCADA engineering, control panels, and custom reporting across Kuwait, UAE & GCC.",
    },
    jsonLd: {
      serviceType: "Process Plant Automation",
      description: "Vendor-neutral PLC, HMI, VFD and SCADA engineering, control system design and custom reporting across heavy process and manufacturing.",
    },
  },

  "system-integration": {
    slug: "system-integration",
    category: "Automation & Digital · Multi-Vendor",
    title: "Control System Integration & Legacy Upgrades",
    subtitle:
      "Seamless modernization and multi-vendor unification of disparate PLC and SCADA platforms — executing legacy migrations, Plant Historians, and ISA-95 enterprise connectivity layers.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Solutions", href: "/solutions/" },
      { label: "Integration & Legacy Upgrades" },
    ],
    primaryCta: { label: "Request Integration Audit", href: "/contacts/" },
    secondaryCta: { label: "Software Upgrade Service", href: "/service/system-software-upgrade/" },
    heroImage: {
      src: "/images/solutions/cutouts/11-control-system-integration-legacy-upgrades.png",
      alt: "Multi-vendor legacy PLC SCADA migration and ISA-95 integration",
      objectPosition: "center center",
    },
    stats: [
      { value: "Multi-Vendor", label: "Protocol Bridges", note: "Unified OT Architecture" },
      { value: "Zero Loss", label: "Code Conversion", note: "Audited Logic Migration" },
      { value: "Historians", label: "Time-Series Data", note: "Long-Term Plant Recall" },
      { value: "ISA-95", label: "IT / OT Layer", note: "ERP & Cloud Handshake" },
    ],
    industries: ["Oil & Gas", "Refinery", "Petrochemicals", "LNG", "Power Plant", "Water Treatment", "Cement", "Metal & Steel", "Utilities"],
    overview: {
      eyebrow: "Modernize Without Rebuilding",
      heading: "Bridge Multi-Vendor Control Islands Into One Resilent ISA-95 Backbone",
      paragraphs: [
        "Brownfield utilities and industrial complexes frequently accumulate fragmented islands of legacy PLCs, end-of-life Windows SCADA nodes, and incompatible fieldbus networks that complicate spare-parts stocking and block digital visibility.",
        "Texas Technical Services executes structured Control System Integration & Legacy Upgrades — translating discontinued controller programs onto modern hardware families, unifying multi-vendor OEM skids under one cohesive SCADA HMI, deploying enterprise Plant Historians, and establishing secure ISA-95 interfaces toward ERP, MES, and AI analytics layers.",
        "Through careful wiring adapters and pre-staged I/O simulators, we dramatically shrink turnaround outage windows during critical control cutovers.",
      ],
      checklist: [
        "Legacy PLC & discontinued HMI/SCADA logic conversion & modernization",
        "Multi-vendor OEM package integration over OPC UA, Modbus, Profinet & DNP3",
        "High-speed Plant Historian deployment for compressed multi-year telemetry",
        "ISA-95 / Purdue Model DMZ segmentation between OT plant floor and enterprise IT",
        "Hot-cutover planning & field termination adapters saving wiring downtime",
        "Synchronized alarm rationalization across previously isolated unit HMIs",
      ],
      image: {
        src: "/images/solutions/16x9/11-control-system-integration-legacy-upgrades.png",
        alt: "Integrated control system workstation and PLC migration bay",
        fit: "cover",
      },
      badge: {
        title: "MULTI-VENDOR OT",
        subtitle: "Migration · Historian · ISA-95",
      },
    },
    capabilities: {
      eyebrow: "Integration Pillars",
      title: "Cohesive Migration, Telemetry Bridging & Historian Connectivity",
      columns: 2,
      items: [
        {
          title: "Legacy PLC & SCADA Migration",
          category: "Obsolescence Elimination",
          description:
            "Full functional conversion of aging ladder/SFC code, tag databases, and operator graphics with side-by-side witness testing.",
          iconName: "Workflow",
          href: "/service/system-software-upgrade/",
          linkLabel: "Control Upgrade Service",
        },
        {
          title: "Multi-Vendor Protocol Unification",
          category: "Interoperability",
          description:
            "Bring chillers, compressors, metering skids, and power switchgear from mixed OEMs cleanly into one central plant SCADA.",
          iconName: "Server",
          href: "/solutions/process-automation/",
          linkLabel: "Process Plant Automation",
        },
        {
          title: "Plant Historians & Time-Series DB",
          category: "Operational Data",
          description:
            "Store millisecond-resolution analog tags, alarms, and batch histories for audit replay, root-cause failure analysis, and AI training.",
          iconName: "Database",
          href: "/solutions/industrial-ai/",
          linkLabel: "Explore Industrial AI",
        },
        {
          title: "ISA-95 & ERP Connectivity Layers",
          category: "Enterprise Bridge",
          description:
            "Purdue-segmented OPC UA / MQTT Sparkplug B data diodes and REST bridges delivering live shift yields straight into SAP/ERP.",
          iconName: "GitBranch",
          href: "/service/commissioning-and-start-up-support/",
          linkLabel: "Commissioning Scope",
        },
      ],
    },
    specifications: {
      eyebrow: "Architecture Scope",
      title: "Multi-Vendor Integration & Migration Specifications",
      headers: { parameter: "Layer", value: "Supported Protocols & Scope", notes: "Security & Handshake" },
      rows: [
        { parameter: "Field & OEM Telemetry", value: "Modbus TCP/RTU, PROFIBUS/NET, EtherNet/IP, HART, IEC 61850, DNP3", notes: "Bridged cleanly via redundant gateways" },
        { parameter: "SCADA & Historian Layer", value: "OPC UA, MQTT Sparkplug B, SQL, Compressed Historian Stores", notes: "Store-and-forward buffering prevents data holes" },
        { parameter: "Enterprise Level (ISA-95)", value: "Levels 0–3 OT Control bridged to Level 4 ERP/MES via DMZ", notes: "IEC 62443 firewall & read-only data diode options" },
        { parameter: "Cutover Assurance", value: "Pre-wired swing-arm / plug-in terminal conversion plates", notes: "Cuts physical loop downtime by >60%" },
      ],
    },
    process: {
      eyebrow: "Low-Risk Migration",
      title: "Zero-Blind-Spot System Integration Roadmap",
      steps: [
        { stepNumber: 1, title: "Asset Inventory & Protocol Audit", description: "Document legacy PLC types, firmware revisions, communication buses, and undocumented patches." },
        { stepNumber: 2, title: "Code Translation & OT DMZ Build", description: "Convert logic, unify SCADA graphics, and configure segmented historian/ISA-95 nodes." },
        { stepNumber: 3, title: "Emulated Dry-Run FAT", description: "Exercise every alarm, interlock, and historian buffer continuously prior to mobilization." },
        { stepNumber: 4, title: "Phased Turnaround Swap", description: "Execute rapid unit-by-unit swap with live rollback readiness and full SAT sign-off." },
      ],
    },
    industriesServed: {
      eyebrow: "Modernized Facilities",
      title: "Sectors Unified Across Multi-Vendor Platforms",
      items: [
        { name: "Oil & Gas", slug: "oil-gas", description: "Telemetry aggregation across geographically distributed well pads and stations." },
        { name: "Refinery", slug: "refinery", description: "Integrating isolated offsite utility units into central refinery DCS/Historians." },
        { name: "Petrochemicals", slug: "petrochemicals", description: "Upgrading legacy reactors and packaging PLCs without changing field instruments." },
        { name: "Utilities", slug: "utilities", description: "Municipal pumping networks, substations, and regional SCADA telemetry consolidation." },
        { name: "Power Plant", slug: "power-plant", description: "Turbine-generator auxiliary and substation IEC 61850 synchronization." },
        { name: "Water Treatment", slug: "water-treatment", description: "Centralizing multi-plant desalination & distribution data into one NOC." },
      ],
    },
    faq: [
      {
        q: "Can you integrate packaged OEM skids from different brands into our plant SCADA?",
        a: "Yes. We specialize in bridging incompatible OEM PLC controllers (chiller, compressor, boiler, or metering skids) into unified plant SCADA and Plant Historians using industrial protocol converters and standardized tag naming.",
      },
      {
        q: "Do legacy PLC upgrades require rewiring all field instruments?",
        a: "Not necessarily. We often preserve existing marshalling frames and field loops using custom-engineered DIN conversion harnesses, keeping physical downtime minimal during turnaround windows.",
      },
    ],
    ctaBanner: {
      eyebrow: "Eliminate Control Obsolescence",
      title: "Schedule a Legacy Migration & Integration Review",
      description: "Share your current PLC/SCADA inventory to design a phased, risk-free modernization strategy.",
      primaryCta: { label: "Plan System Upgrade", href: "/contacts/" },
      secondaryCta: { label: "Software Upgrade Scope", href: "/service/system-software-upgrade/" },
    },
    meta: {
      title: "Control System Integration & Legacy Upgrades | Multi-Vendor & ISA-95",
      description: "Legacy PLC and SCADA migration, multi-vendor system integration, Plant Historians, and ISA-95 connectivity layers across GCC utilities and plants.",
    },
    jsonLd: {
      serviceType: "Control System Integration & Legacy Upgrades",
      description: "Integration and modernization of multi-vendor PLC/SCADA systems, legacy migrations, Plant Historians, and ISA-95 connectivity.",
    },
  },

  "industrial-ai": {
    slug: "industrial-ai",
    category: "Automation & Digital · Asset Health",
    title: "Industrial AI & Predictive Maintenance",
    subtitle:
      "Turn plant telemetry into early failure warnings, remaining-useful-life (RUL) forecasts, digital-twin process tuning, and real-time energy & Scope 1/2 ESG carbon intelligence.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Solutions", href: "/solutions/" },
      { label: "AI & Predictive Maintenance" },
    ],
    primaryCta: { label: "Launch 90-Day AI Pilot", href: "/contacts/" },
    secondaryCta: { label: "Explore Space AI Platform", href: "/solutions/space-ai/" },
    heroImage: {
      src: "/images/solutions/cutouts/12-industrial-ai-predictive-maintenance.png",
      alt: "Industrial AI anomaly detection, RUL prediction, and edge analytics hardware",
      objectPosition: "center center",
    },
    stats: [
      { value: "Up to 50%", label: "Downtime Cut", note: "Early Anomaly Alerts" },
      { value: "RUL Engine", label: "Bearing & Turbine Life", note: "Remaining-Useful-Life" },
      { value: "Edge & Cloud", label: "Air-Gapped Support", note: "< 50ms Local Inference" },
      { value: "ESG / Scope 1-2", label: "Carbon & Energy", note: "Live Sustainability KPIs" },
    ],
    industries: ["Oil & Gas", "Refinery", "Petrochemicals", "Power Plant", "Cement", "Metal & Steel", "Manufacturing"],
    overview: {
      eyebrow: "Predictive Reliability & ESG Intelligence",
      heading: "Catch Asset Degradation Weeks Earlier — Without Changing Control Hardware",
      paragraphs: [
        "Conventional SCADA alarms only fire after temperatures, bearing vibrations, or differential pressures cross fixed emergency thresholds — leaving operations with minutes rather than weeks to prevent forced shutdowns or secondary equipment damage.",
        "Texas Technical Services deploys Industrial AI and Predictive Maintenance solutions directly atop your existing SCADA, PLC, and Plant Historian tags. Multivariate deep-learning and physics-informed models learn normal relationships across pressure, flow, temperature, current, and vibration spectra to pinpoint subtle anomalies long before alarm thresholds trip.",
        "Alongside Remaining Useful Life (RUL) failure forecasts, our analytics platform delivers live energy intensity profiling and automated Scope 1 & 2 ESG carbon accounting.",
      ],
      checklist: [
        "Multivariate anomaly detection across rotating & static critical plant assets",
        "Remaining-Useful-Life (RUL) prediction for pumps, compressors, turbines & gearboxes",
        "Virtual metrology & digital-twin setpoint optimization for yield maximization",
        "Real-time plant energy analytics & Scope 1 / Scope 2 ESG carbon dashboards",
        "Read-only OPC UA, MQTT, PI & ICONICS ingestion — zero intrusion into safety PLCs",
        "On-premise air-gapped edge appliances or private enterprise fleet deployment",
      ],
      image: {
        src: "/images/solutions/16x9/12-industrial-ai-predictive-maintenance.png",
        alt: "Real-time predictive analytics and energy dashboard suite",
        fit: "cover",
      },
      badge: {
        title: "INDUSTRIAL AI",
        subtitle: "Anomaly · RUL · ESG",
      },
    },
    capabilities: {
      eyebrow: "AI Capabilities",
      title: "Actionable Reliability, Optimization & Sustainability Modules",
      columns: 3,
      items: [
        {
          title: "Multivariate Anomaly Detection",
          category: "Early Warning",
          description:
            "Continuous comparison of live correlated process tags against learned healthy baselines to flag fouling, cavitation, and bearing wear early.",
          iconName: "Activity",
          href: "/predictive-maintenance-condition-monitoring-gcc/",
          linkLabel: "Condition Monitoring GCC",
        },
        {
          title: "Remaining Useful Life (RUL)",
          category: "Asset Forecasting",
          description:
            "Probabilistic time-to-maintenance curves allowing reliability engineers to align repairs inside planned shutdowns.",
          iconName: "TrendingUp",
          href: "/solutions/space-ai/",
          linkLabel: "Explore Space AI",
        },
        {
          title: "Energy & ESG Carbon Dashboards",
          category: "Sustainability",
          description:
            "Automated plant-wide kWh/ton tracking, furnace efficiency indexes, and Scope 1/2 emissions reporting per shift and unit.",
          iconName: "BarChart3",
          href: "/solutions/cems/",
          linkLabel: "Emissions & CEMS Link",
        },
        {
          title: "Digital Twin & Virtual Metrology",
          category: "Yield Optimization",
          description:
            "Predict downstream lab properties (viscosity, octane, purity) continuously between manual lab draws for tighter quality control.",
          iconName: "Brain",
          href: "/solutions/space-ai/",
          linkLabel: "Digital Twin Details",
        },
        {
          title: "Deterministic Edge Computing",
          category: "On-Premises AI",
          description:
            "Rugged industrial edge servers execute neural inference cleanly inside your facility firewall without requiring internet cloud access.",
          iconName: "Cpu",
          href: "/solutions/system-integration/",
          linkLabel: "ISA-95 & Historian Link",
        },
        {
          title: "Historian & SCADA Connectors",
          category: "Zero Rip-and-Replace",
          description:
            "Read-only adapters for OSIsoft PI, Hyper Historian, AVEVA, Honeywell, Siemens, and Mitsubishi PLC telemetry tags.",
          iconName: "Database",
          href: "/solutions/system-integration/",
          linkLabel: "Historian Integration",
        },
      ],
    },
    partnerBanner: {
      badge: "Technology Platform Alliance",
      title: "Powered Through Our Strategic Space AI Partnership",
      description:
        "See full deep-learning model benchmarks, virtual metrology case parameters, and deployment workflows on our dedicated Space AI platform page.",
      href: "/solutions/space-ai/",
      ctaLabel: "Visit Space AI Solution Page",
    },
    specifications: {
      eyebrow: "AI Stack Profile",
      title: "Industrial AI Platform Specifications",
      headers: { parameter: "System Dimension", value: "Engineering Specification", notes: "Security & Integration" },
      rows: [
        { parameter: "Supported Asset Classes", value: "Centrifugal compressors, pumps, turbines, heat exchangers, fans, kilns", notes: "Pre-trained & custom physics-informed models" },
        { parameter: "Inference Execution", value: "< 50ms sub-second edge; batch/fleet cloud or private datacenter", notes: "Zero PLC write access required (read-only DMZ)" },
        { parameter: "Telemetry Sources", value: "OPC UA, Modbus TCP, MQTT Sparkplug B, OSIsoft PI, SQL/CSV", notes: "Combines process SCADA + vibration/lab data" },
        { parameter: "Pilot ROI Window", value: "Focused single-unit pilot commissioned inside 90 days", notes: "Demonstrates measurable MTBF & energy impact" },
      ],
    },
    process: {
      eyebrow: "90-Day Pilot Path",
      title: "Structured AI Rollout With Proven ROI",
      steps: [
        { stepNumber: 1, title: "Target Asset & Tag Audit", description: "Select critical downtime bottlenecks and validate historian/sensor tag resolution." },
        { stepNumber: 2, title: "Historical Training & Baseline", description: "Ingest past normal and fault episodes to calibrate anomaly and RUL thresholds." },
        { stepNumber: 3, title: "Shadow Mode & Alert Verification", description: "Run models silently alongside plant teams, tuning zero-false-positive advisory warnings." },
        { stepNumber: 4, title: "Fleet Scale & ESG Dashboards", description: "Expand across sister rotating equipment and activate plant-wide energy/ESG reporting." },
      ],
    },
    industriesServed: {
      eyebrow: "High-Consequence Assets",
      title: "Industries Cut Downtime With Industrial AI",
      items: [
        { name: "Oil & Gas", slug: "oil-gas", description: "Pipeline export pumps, ESPs, and multi-stage gas compressor health." },
        { name: "Refinery", slug: "refinery", description: "Charge pump anomaly detection, furnace optimization & exchanger fouling." },
        { name: "Petrochemicals", slug: "petrochemicals", description: "Cracked gas compressors, extruder drives & quality virtual metrology." },
        { name: "Power Plant", slug: "power-plant", description: "Turbine bearing RUL tracking, heat-rate tuning, and HRSG efficiency." },
        { name: "Cement", slug: "cement", description: "Kiln drive torque monitoring, ball mill vibration, and specific power savings." },
        { name: "Metal & Steel", slug: "metal-steel", description: "Rolling mill stand vibration surveillance and furnace fuel intensity." },
      ],
    },
    faq: [
      {
        q: "Does deploying Industrial AI require modifying our safety PLCs or sending sensitive plant data off-site?",
        a: "No. Models ingest read-only telemetry over OPC UA or Historian exports and run entirely on local industrial edge hardware inside your plant network if air-gapped sovereignty is required.",
      },
      {
        q: "How does Remaining Useful Life (RUL) help maintenance planners?",
        a: "Instead of simply flagging an active threshold alarm, RUL models extrapolate degradation trajectories (e.g., bearing vibration trend vs speed/load) to estimate safe remaining operating days so repairs fall cleanly into planned turnarounds.",
      },
    ],
    ctaBanner: {
      eyebrow: "Zero Unplanned Outages",
      title: "Scope a 90-Day Pilot on Your Highest-Value Asset",
      description: "Send us a representative asset tag list to evaluate anomaly prediction, RUL modeling, and ESG energy savings.",
      primaryCta: { label: "Start AI Pilot Inquiry", href: "/contacts/" },
      secondaryCta: { label: "Explore Space AI Details", href: "/solutions/space-ai/" },
    },
    meta: {
      title: "Industrial AI & Predictive Maintenance | RUL & ESG Dashboards",
      description: "AI and machine learning for asset health, anomaly detection, remaining-useful-life (RUL) prediction, and ESG energy dashboards across GCC plants.",
    },
    jsonLd: {
      serviceType: "Industrial AI & Predictive Maintenance",
      description: "Anomaly detection, remaining-useful-life (RUL) forecasting, digital twin optimization, and energy/ESG dashboards for industrial assets.",
    },
  },
};
