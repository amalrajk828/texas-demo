import type { SolutionDataMap } from "./solutions-types";

export const METERING_SOLUTIONS_DATA: SolutionDataMap = {
  "custody-fiscal-metering": {
    slug: "custody-fiscal-metering",
    category: "Metering & Custody · Turnkey Systems",
    title: "Custody Transfer & Fiscal Metering Systems",
    subtitle:
      "Complete liquid and gas metering packages engineered for fiscal accuracy, auditable hydrocarbon allocation, and full lifecycle compliance — integrating skids, meters, flow computers, provers, automatic sampling, and supervisory control.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Solutions", href: "/solutions/" },
      { label: "Custody & Fiscal Metering" },
    ],
    primaryCta: { label: "Consult Metering Engineers", href: "/contacts/" },
    secondaryCta: { label: "Explore TEXAFLOW SCADA", href: "/solutions/texaflow/" },
    heroImage: {
      src: "/images/solutions/cutouts/01-custody-transfer-fiscal-metering-systems.png",
      alt: "Custody transfer liquid and gas fiscal metering skid package",
      objectPosition: "center center",
    },
    stats: [
      { value: "API MPMS", label: "Fiscal Standards", note: "Ch. 4, 5, 11, 12 & 21" },
      { value: "OIML R117", label: "Liquid & Gas Scope", note: "AGA & ISO Compliant" },
      { value: "Turnkey", label: "Delivery Lifecycle", note: "Design, FAT, SAT & Proving" },
      { value: "100%", label: "Auditable Batching", note: "Uncorrupted Fiscal Trails" },
    ],
    industries: ["Oil & Gas", "Refinery", "LNG", "Pipelines", "Terminals & Depots", "Aviation Fuel"],
    overview: {
      eyebrow: "Turnkey Fiscal Engineering",
      heading: "Integrated Liquid & Gas Custody Metering Skids Built for Audit Integrity",
      paragraphs: [
        "Texas Technical Services designs, fabricates, integrates, and commissions turnkey custody transfer and fiscal metering systems for upstream gathering centers, export pipelines, refineries, LNG terminals, and aviation fuel depots across the GCC.",
        "Rather than sourcing fragmented instrumentation across disconnected contractors, our metering engineers unify primary flow elements, flow computers, proving loops, automatic sampling skids, structural skid piping, and supervisory SCADA into a factory-tested package verified prior to shipment.",
        "Every skid is sized for tight measurement uncertainty budgets, bidirectional or multi-stream redundancy, and rapid maintenance turnaround with zero revenue leakage at fiscal boundaries.",
      ],
      checklist: [
        "Liquid & gas fiscal metering skids built to API MPMS, AGA & ISO standards",
        "Ultrasonic, Coriolis, helical turbine & DP flow meter selection",
        "Dual-redundant fiscal flow computer panels with tamper-proof audit logs",
        "Integrated bidirectional, unidirectional & compact proving interfaces",
        "Flow-proportional automatic sampling, BS&W & online density loops",
        "Supervisory control via TEXAFLOW SCADA & enterprise ERP export",
        "Complete hydrotest, NDT, PMI, NDE, and witnessed Factory Acceptance Testing (FAT)",
        "On-site erection, hot commissioning, live proving (SAT) & handover",
      ],
      image: {
        src: "/images/solutions/16x9/01-custody-transfer-fiscal-metering-systems.png",
        alt: "Multi-run fiscal metering skid assembly",
        fit: "cover",
      },
      badge: {
        title: "TURNKEY SKIDS",
        subtitle: "Liquid & Gas Fiscal Systems",
      },
    },
    capabilities: {
      eyebrow: "System Building Blocks",
      title: "Every Sub-System Inside Our Fiscal Metering Architecture",
      description:
        "Modular, standards-compliant hardware and supervisory components seamlessly engineered into one single-source package.",
      columns: 3,
      items: [
        {
          title: "Flow Metering Skids & Pipework",
          category: "Skid Hardware",
          description:
            "Structural steel skids, DBB isolation valves, strainers, air eliminators, flow conditioners, and NDT-verified high-pressure manifolds.",
          iconName: "Boxes",
          href: "/portfolio/flow-metering-skid/",
          linkLabel: "View Metering Skid",
        },
        {
          title: "Custody Flow Meters",
          category: "Primary Elements",
          description:
            "Multi-path ultrasonic liquid/gas meters, helical turbine meters, and Coriolis mass meters selected to process viscosity and turndown.",
          iconName: "Gauge",
          href: "/products/flow-meters/",
          linkLabel: "Explore Flow Meters",
        },
        {
          title: "Fiscal Flow Computers",
          category: "Computation",
          description:
            "API MPMS Ch. 11/21 & AGA volume/mass computation, density correction, batch ticketing, and Modbus/OPC telemetry panels.",
          iconName: "Cpu",
          href: "/portfolio/flow-computer/",
          linkLabel: "View Flow Computer",
        },
        {
          title: "TEXAFLOW Supervisory Control",
          category: "SCADA Layer",
          description:
            "Proprietary fiscal HMI/SCADA uniting multi-stream batching, automated prover sequences, and customs/ERP reconciliation.",
          iconName: "Server",
          href: "/solutions/texaflow/",
          linkLabel: "Explore TEXAFLOW",
        },
        {
          title: "Provers & Master Meters",
          category: "Verification",
          description:
            "Integrated sphere, compact piston, and mobile proving connections maintaining traceable K-factor repeatability.",
          iconName: "ClipboardCheck",
          href: "/solutions/proving-calibration/",
          linkLabel: "Proving Systems",
        },
        {
          title: "Sampling & Quality Analysis",
          category: "Property Determination",
          description:
            "Flow-proportional automatic samplers, online density/BS&W analyzers, and gas chromatograph interfaces.",
          iconName: "Droplets",
          href: "/solutions/sampling-blending/",
          linkLabel: "Sampling & Blending",
        },
      ],
    },
    specifications: {
      eyebrow: "Engineering Matrix",
      title: "Custody Metering System Specifications",
      description: "Representative performance envelope across liquid and gas fiscal transfer skids.",
      headers: {
        parameter: "Engineering Parameter",
        value: "Specification / Standard",
        notes: "Project Applicability",
      },
      rows: [
        { parameter: "Applicable Standards", value: "API MPMS, AGA 3/7/8/9/10, OIML R117, ISO 5167", notes: "Auditable for NOC & customs boundaries" },
        { parameter: "Process Media", value: "Crude oil, diesel, Jet-A1, naphtha, LPG, natural gas", notes: "Low to high viscosity & sour service" },
        { parameter: "Pipe Sizes & Classes", value: "DN50 to DN900 (ANSI 150# to 1500# / 2500#)", notes: "ASME B31.3 / B31.4 / B31.8 compliant" },
        { parameter: "Typical Skid Uncertainty", value: "Up to ±0.15% to ±0.25% overall system budget", notes: "Verified via formal uncertainty study" },
        { parameter: "Hazardous Area Design", value: "ATEX / IECEx Zone 1 & Zone 2 (Ex d / Ex ia)", notes: "Full tropicalized enclosures up to 55°C" },
        { parameter: "Testing & Inspection", value: "Hydrotest, PWHT, RT/UT/PMI, dynamic signal FAT", notes: "Witnessed by client / third-party inspector" },
      ],
    },
    process: {
      eyebrow: "Execution Workflow",
      title: "End-to-End Custody Skid Delivery",
      description: "Structured engineering from uncertainty modeling to live commissioning.",
      steps: [
        { stepNumber: 1, title: "Sizing & Uncertainty Study", description: "Process stream review, meter selection, proving philosophy, and formal uncertainty calculations." },
        { stepNumber: 2, title: "Mechanical & Panel Fabrication", description: "Skid structural welding, manifold assembly, I&E wiring, and flow computer cabinet integration." },
        { stepNumber: 3, title: "Witnessed FAT & Simulation", description: "Pulse simulation, communications verification, batch ticket audits, and complete dimensional QC." },
        { stepNumber: 4, title: "Site Proving & Handover", description: "Erection tie-in, loop checking, live hydrocarbon proving (SAT), and operator certification." },
      ],
    },
    industriesServed: {
      eyebrow: "Sector Coverage",
      title: "Where Custody & Fiscal Metering Is Deployed",
      items: [
        { name: "Oil & Gas", slug: "oil-gas", description: "Production battery limits, LACT units, and gathering center allocation skids." },
        { name: "Refinery", slug: "refinery", description: "Refinery feed receipt, product rundown, and inter-unit fiscal transfers." },
        { name: "LNG", slug: "lng", description: "Cryogenic custody metering and flare/fuel gas accountability." },
        { name: "Pipelines", slug: "pipelines", description: "Cross-border and trunkline custody stations with leak balance telemetry." },
        { name: "Terminals & Depots", slug: "terminals-depots", description: "Marine export jetties, tank farms, and high-throughput depot racks." },
        { name: "Aviation Fuel", slug: "aviation-fuel", description: "Jet-A1 hydrant custody skids with strict filtration and temperature compensation." },
      ],
    },
    faq: [
      {
        q: "What is included in a turnkey custody transfer metering system?",
        a: "A complete turnkey package integrates primary flow meters, flow straighteners, isolation and control valves, pressure/temperature transmitters, automatic sampling, flow computers, proving tie-ins, structural steel skids, and supervisory SCADA (such as TEXAFLOW), tested together before site delivery.",
      },
      {
        q: "Can you engineer both liquid and gas fiscal skids?",
        a: "Yes. We engineer liquid custody skids for crude oil, condensate, diesel, gasoline, and aviation fuel (API MPMS / OIML R117) as well as natural gas and fuel gas skids (AGA / ISO standards) with online gas chromatograph integration.",
      },
      {
        q: "How do you ensure fiscal compliance prior to site installation?",
        a: "Every skid undergoes complete mechanical NDT/PMI verification, hydrotesting, instrumentation calibration traceability, and a witnessed Factory Acceptance Test (FAT) simulating live pulse inputs, proving sequences, and batch reports.",
      },
    ],
    ctaBanner: {
      eyebrow: "Fiscal Metering Inquiry",
      title: "Scope Your Liquid or Gas Custody Metering Skid",
      description: "Share process conditions, line sizes, and fiscal standards for a tailored engineering & commercial proposal.",
      primaryCta: { label: "Request Skid Proposal", href: "/contacts/" },
      secondaryCta: { label: "Flow Measurement Services", href: "/service/flow-measurement-solutions/" },
    },
    meta: {
      title: "Custody Transfer & Fiscal Metering Systems | Texas Technical Services",
      description: "Turnkey liquid and gas custody transfer metering systems — skids, flow meters, flow computers, provers, automatic sampling, FAT & commissioning across GCC.",
    },
    jsonLd: {
      serviceType: "Custody Transfer & Fiscal Metering Systems",
      description: "Complete liquid and gas metering packages engineered for accurate fiscal measurement across Oil & Gas, Refinery, LNG, Pipelines, Terminals, and Aviation Fuel.",
    },
  },

  "metering-control-upgrades": {
    slug: "metering-control-upgrades",
    category: "Metering & Custody · Migration",
    title: "Metering Control System Upgrades",
    subtitle:
      "Modernize aging custody transfer control cabinets, obsolete PLCs, and legacy flow computers to current API MPMS, AGA, and cybersecurity standards without disrupting active hydrocarbon transfers.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Solutions", href: "/solutions/" },
      { label: "Metering Control Upgrades" },
    ],
    primaryCta: { label: "Book Upgrade Assessment", href: "/contacts/" },
    secondaryCta: { label: "Upgrade Service Scope", href: "/service/upgrade-of-metering-control-system/" },
    heroImage: {
      src: "/images/solutions/cutouts/03-metering-control-system-upgrades.png",
      alt: "Modernized metering control system panels and flow computer upgrade",
      objectPosition: "center center",
    },
    stats: [
      { value: "Minimal", label: "Cutover Downtime", note: "Parallel Hot-Swap Plans" },
      { value: "API Ch. 21", label: "Audit Trail", note: "Electronic Custody Standards" },
      { value: "100%", label: "Spares Support", note: "Obsolescence Elimination" },
      { value: "RBAC", label: "Cyber Security", note: "IEC 62443 Aligned" },
    ],
    industries: ["Oil & Gas", "Refinery", "LNG", "Pipelines", "Terminals & Depots", "Aviation Fuel"],
    overview: {
      eyebrow: "Lifecycle Modernization",
      heading: "Eliminate Obsolescence Across Legacy Fiscal Metering Control Panels",
      paragraphs: [
        "Many active pipelines, refinery headers, and loading terminals rely on discontinued PLCs, end-of-life flow computers, and unsupported SCADA workstations that expose fiscal operations to unplanned outages and compliance audit findings.",
        "Texas Technical Services executes structured metering control system upgrades — replacing obsolete hardware, migrating flow computer calculations and batch logic, deploying modern SCADA/HMI reporting (including TEXAFLOW), and validating full compliance with current API, OIML, and AGA editions.",
        "Every migration is pre-staged, loop-simulated in our integration facility, and cut over cleanly inside scheduled turnaround or short maintenance windows.",
      ],
      checklist: [
        "Obsolete PLC, RTU, and barrier hardware replacement",
        "Legacy flow computer migration to current multi-stream platforms",
        "SCADA / HMI graphics modernization & automated batch ticketing",
        "Full fiscal calculation audit & standards compliance review",
        "Prover logic verification & automated repeatability reporting",
        "Preservation of existing field cabling and primary flow elements",
      ],
      image: {
        src: "/images/solutions/16x9/03-metering-control-system-upgrades.png",
        alt: "Modern fiscal flow computer migration cabinet",
        fit: "cover",
      },
      badge: {
        title: "BROWNFIELD UPGRADE",
        subtitle: "Fiscal Migration Specialists",
      },
    },
    capabilities: {
      eyebrow: "Upgrade Scope",
      title: "Targeted Modernization Without Full Skid Replacement",
      columns: 2,
      items: [
        {
          title: "Obsolete Hardware Replacement",
          category: "Hardware",
          description:
            "Drop-in cabinet retrofits replacing unsupported CPUs, I/O cards, power supplies, and galvanic barriers with UL/IEC-certified assemblies.",
          iconName: "Cpu",
          href: "/service/upgrade-of-metering-control-system/",
          linkLabel: "View Upgrade Service",
        },
        {
          title: "Flow Computer Migration",
          category: "Computation",
          description:
            "Structured database extraction, formula verification (API MPMS Ch. 11/12/21), and migration onto modern custody flow computers.",
          iconName: "Gauge",
          href: "/portfolio/flow-computer/",
          linkLabel: "View Flow Computer",
        },
        {
          title: "TEXAFLOW HMI & Reporting",
          category: "Supervisory",
          description:
            "Modernize dated operator terminals with TEXAFLOW high-visibility mimics, alarm prioritization, and SAP/ERP batch exports.",
          iconName: "Monitor",
          href: "/solutions/texaflow/",
          linkLabel: "Explore TEXAFLOW",
        },
        {
          title: "Standards & Uncertainty Audit",
          category: "Compliance",
          description:
            "Comprehensive metering health audit validating calibration intervals, K-factor linearity, and regulatory audit readiness.",
          iconName: "FileCheck2",
          href: "/service/audits-and-specialized-consultancy/",
          linkLabel: "View Audit Service",
        },
      ],
    },
    specifications: {
      eyebrow: "Migration Baseline",
      title: "Metering Control Upgrade Benchmarks",
      headers: { parameter: "Upgrade Area", value: "Legacy Challenge", notes: "Upgraded Capability" },
      rows: [
        { parameter: "Control Hardware", value: "End-of-life PLCs / proprietary boards", notes: "Redundant modern PLC & DIN-rail I/O with spares" },
        { parameter: "Flow Computers", value: "Outdated firmware / single-stream limits", notes: "Multi-stream API MPMS Ch. 21 compliant computation" },
        { parameter: "HMI & Reporting", value: "Unmaintained OS / manual spreadsheets", notes: "Web/thin-client SCADA, automated customs PDF/CSV tickets" },
        { parameter: "Security & Access", value: "Shared passwords / unlogged changes", notes: "Active Directory / RBAC, tamper-evident audit trails" },
      ],
    },
    process: {
      eyebrow: "Zero-Surprise Cutover",
      title: "Four-Stage Brownfield Migration",
      steps: [
        { stepNumber: 1, title: "Site Audit & Reverse Engineering", description: "Capture existing wiring, loop drawings, flow computer equations, and I/O tags." },
        { stepNumber: 2, title: "Offline Panel Build & Logic Match", description: "Assemble new cabinets and replicate/improve control and proving sequences off-site." },
        { stepNumber: 3, title: "Witnessed Simulation FAT", description: "Inject live simulated pulse, PT, TT, and analyzer signals to verify exact calculations." },
        { stepNumber: 4, title: "Turnaround Cutover & Proving", description: "Rapid physical swap, loop checks, live proving verification, and signed audit dossier." },
      ],
    },
    industriesServed: {
      eyebrow: "Sectors Upgraded",
      title: "Industries Relying on Our Metering Upgrades",
      items: [
        { name: "Oil & Gas", slug: "oil-gas", description: "Upstream gathering & LACT control cabinet modernization." },
        { name: "Refinery", slug: "refinery", description: "Refinery battery-limit metering and blending supervisory upgrades." },
        { name: "LNG", slug: "lng", description: "Terminal export & boil-off custody computer migrations." },
        { name: "Pipelines", slug: "pipelines", description: "Pipeline booster & receipt station SCADA/flow computer retrofits." },
        { name: "Terminals & Depots", slug: "terminals-depots", description: "Tank farm & gantry preset batch controller upgrades." },
        { name: "Aviation Fuel", slug: "aviation-fuel", description: "Hydrant control & into-plane custody ticketing modernization." },
      ],
    },
    faq: [
      {
        q: "Can our metering control system be upgraded without replacing existing skids or flow meters?",
        a: "Yes. Most brownfield projects retain the mechanical pipework, valves, and primary flow meters while replacing only the obsolete control panel electronics, flow computers, and supervisory SCADA layer.",
      },
      {
        q: "How long does site cutover typically take?",
        a: "By pre-wiring modular sub-plates and validating 100% of logic via Factory Acceptance Testing before arrival, field cutover and loop verification are typically completed within a short scheduled shutdown window.",
      },
    ],
    ctaBanner: {
      eyebrow: "Modernize Legacy Metering",
      title: "Schedule a Fiscal Metering System Audit",
      description: "Send us your existing P&IDs or panel photos to receive a phased migration roadmap with minimal downtime.",
      primaryCta: { label: "Request Migration Plan", href: "/contacts/" },
      secondaryCta: { label: "Explore Service Details", href: "/service/upgrade-of-metering-control-system/" },
    },
    meta: {
      title: "Metering Control System Upgrades | Texas Technical Services",
      description: "Upgrade obsolete metering PLCs, flow computers, and custody SCADA/HMI to current API MPMS & OIML compliance across Oil & Gas, Refineries & Terminals.",
    },
    jsonLd: {
      serviceType: "Metering Control System Upgrades",
      description: "Modernization of obsolete fiscal metering control systems, flow computer migration, HMI reporting, and API/OIML compliance review.",
    },
  },

  "proving-calibration": {
    slug: "proving-calibration",
    category: "Metering & Custody · Provers · ISO 17025",
    title: "Meter Proving & Calibration Systems",
    subtitle:
      "Verify and sustain custody transfer accuracy with fixed, compact, and mobile prover systems, automated proving control software, and ISO 17025 accredited laboratory calibration.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Solutions", href: "/solutions/" },
      { label: "Meter Proving & Calibration" },
    ],
    primaryCta: { label: "Request Proving Support", href: "/contacts/" },
    secondaryCta: { label: "Flow Calibration Service", href: "/service/flow-meter-calibration/" },
    heroImage: {
      src: "/images/solutions/cutouts/04-meter-proving-calibration-systems.png",
      alt: "ISO 17025 flow meter proving and calibration unit",
      objectPosition: "center center",
    },
    stats: [
      { value: "±0.02%", label: "Prover Repeatability", note: "API MPMS Chapter 4" },
      { value: "ISO 17025", label: "Lab Traceability", note: "Accredited Calibration" },
      { value: "Fixed / Mobile", label: "Prover Formats", note: "Sphere, Piston & Compact" },
      { value: "On-Site", label: "Field Proving", note: "Live Hydrocarbon Loops" },
    ],
    industries: ["Oil & Gas", "Refinery", "LNG", "Pipelines", "Terminals & Depots", "Aviation Fuel"],
    overview: {
      eyebrow: "Custody Verification",
      heading: "Keep Meter Factors Audited Within Tight Fiscal Uncertainty Limits",
      paragraphs: [
        "Even the highest-precision flow meter experiences mechanical wear, fluid viscosity shifts, or deposit buildup that alters its K-factor over time. Meter proving and periodic accredited calibration provide the legally defensible reference required for custody transfer billing.",
        "Texas Technical Services supplies and integrates fixed bidirectional/unidirectional sphere provers, space-saving small-volume piston (compact) provers, truck-mounted mobile provers, and automated prover drive/control retrofits.",
        "For off-line verification, we coordinate ISO 17025 accredited laboratory flow calibrations alongside on-site prover mobilization across Kuwait, the UAE, and GCC terminals.",
      ],
      checklist: [
        "High-volume bidirectional and unidirectional sphere-type prover systems",
        "Compact small-volume piston provers for offshore & tight plot footprints",
        "Trailer & truck-mounted mobile provers for multi-terminal campaigns",
        "Automated prover control, detector switches & 4-way diverter valve health",
        "Prover water-draw volume certification & seal/sphere refurbishment",
        "ILAC / COFRAC ISO 17025 accredited hydrocarbon & multi-brand lab calibration",
      ],
      image: {
        src: "/images/solutions/16x9/04-meter-proving-calibration-systems.png",
        alt: "Precision flow meter calibration and master meter skid",
        fit: "cover",
      },
      badge: {
        title: "ISO 17025 & API Ch. 4",
        subtitle: "Proving & Calibration",
      },
    },
    capabilities: {
      eyebrow: "Proving Technologies",
      title: "Comprehensive Prover Hardware & Calibration Services",
      columns: 3,
      items: [
        {
          title: "Bidirectional & Unidirectional Sphere Provers",
          category: "Fixed Provers",
          description:
            "Full-bore prover loops with precision epoxy lining, high-repeatability detector switches, and zero-leakage 4-way diverter valves.",
          iconName: "Gauge",
          href: "/service/flow-meter-calibration/",
          linkLabel: "View Calibration Service",
        },
        {
          title: "Compact Small-Volume Piston Provers",
          category: "Compact Provers",
          description:
            "Optical-encoder piston provers utilizing double-chronometry pulse interpolation for rapid 5-run repeatability in small footprints.",
          iconName: "Boxes",
          href: "/flow-meter-calibration-services-kuwait/",
          linkLabel: "Kuwait Calibration & Proving",
        },
        {
          title: "Automated Proving Control",
          category: "Supervisory Logic",
          description:
            "TEXAFLOW & flow-computer proving sequences checking stability criteria, computing Meter Factor (MF), and rejecting out-of-band runs.",
          iconName: "Cpu",
          href: "/solutions/texaflow/",
          linkLabel: "Explore TEXAFLOW",
        },
        {
          title: "Mobile Prover Mobilization",
          category: "Field Campaigns",
          description:
            "Portable skid- and truck-mounted provers deployed across bulk plants, jetties, and remote gathering stations.",
          iconName: "Workflow",
          href: "/flow-meter-calibration-services-kuwait/",
          linkLabel: "Mobile Prover Options",
        },
        {
          title: "ISO 17025 Lab Calibration",
          category: "Accredited Lab",
          description:
            "Multi-point hydrocarbon test benches for helical turbine, PD, ultrasonic, and Coriolis meters across wide viscosity grades.",
          iconName: "ClipboardCheck",
          href: "/service/flow-meter-calibration/",
          linkLabel: "Lab Calibration Details",
        },
        {
          title: "Prover Maintenance & Water Draw",
          category: "Lifecycle Care",
          description:
            "Prover sphere sizing, valve seal overhaul, detector switch replacement, and NIST/ISO traceable base-volume water-draw certification.",
          iconName: "Wrench",
          href: "/service/validation-and-uncertainty-calculations/",
          linkLabel: "Uncertainty & Validation",
        },
      ],
    },
    specifications: {
      eyebrow: "Proving Parameters",
      title: "Prover & Calibration Technical Envelope",
      headers: { parameter: "Metric", value: "Standard Specification", notes: "Verification Basis" },
      rows: [
        { parameter: "Reference Standard", value: "API MPMS Chapter 4 (Sections 2, 3, 4, 8, 9)", notes: "Covers sphere, compact piston, master meters" },
        { parameter: "Repeatability Target", value: "0.05% range over 5 consecutive runs (<= 0.02% compact)", notes: "Automated statistical check in flow computer" },
        { parameter: "Water-Draw Base Volume Uncertainty", value: "Better than ±0.02%", notes: "Gravimetric or NIST/OIML volumetric cans" },
        { parameter: "Laboratory Accreditation", value: "ISO/IEC 17025 (ILAC / COFRAC traceable)", notes: "Multi-brand liquid & helical flow meter testing" },
      ],
    },
    process: {
      eyebrow: "Verification Cycle",
      title: "End-to-End Meter Factor Governance",
      steps: [
        { stepNumber: 1, title: "Prover Sizing & Integration", description: "Select compact piston, fixed sphere, or master-meter prover sized for max line velocity." },
        { stepNumber: 2, title: "Proving Loop & Valve Commissioning", description: "Integrate 4-way diverter interlocks, pulse fidelity wiring, and temperature stabilization." },
        { stepNumber: 3, title: "Witnessed Proving Campaign", description: "Execute 5-run repeatability tests across duty operating rates and verify Meter Factor limits." },
        { stepNumber: 4, title: "Traceable Certification & Logs", description: "Archive signed proving reports and trend K-factor shifts for predictive maintenance." },
      ],
    },
    industriesServed: {
      eyebrow: "Where Proving Runs",
      title: "Sectors Requiring Certified Meter Proving",
      items: [
        { name: "Oil & Gas", slug: "oil-gas", description: "Wellhead LACT units and crude pipeline custody proving." },
        { name: "Refinery", slug: "refinery", description: "Continuous proving across clean fuel transfer headers." },
        { name: "LNG", slug: "lng", description: "Liquefied gas and NGL master-meter & prover verification." },
        { name: "Pipelines", slug: "pipelines", description: "Station fixed provers for mainline custody integrity." },
        { name: "Terminals & Depots", slug: "terminals-depots", description: "Routine gantry & jetty meter factor audits." },
        { name: "Aviation Fuel", slug: "aviation-fuel", description: "Strict periodic Jet-A1 hydrant meter proving compliance." },
      ],
    },
    faq: [
      {
        q: "When should I choose a compact piston prover over a fixed sphere prover?",
        a: "Compact small-volume piston provers use high-resolution optical encoders and double-chronometry pulse interpolation to deliver API-compliant repeatability in a fraction of the weight and footprint — making them ideal for retrofits, truck-mounted mobile rigs, and space-constrained terminals.",
      },
      {
        q: "Do you handle both on-site proving and off-site laboratory calibration?",
        a: "Yes. We support field proving campaigns with mobile provers or integrated fixed loops across the GCC, alongside ISO 17025 accredited multi-viscosity bench calibrations at our partner OEM facility in France.",
      },
    ],
    ctaBanner: {
      eyebrow: "Schedule Proving or Calibration",
      title: "Maintain Tight Custody Repeatability Across Every Run",
      description: "Speak with our calibration engineers for prover sizing, water-draw certification, or accredited meter testing.",
      primaryCta: { label: "Request Proving Quote", href: "/contacts/" },
      secondaryCta: { label: "Kuwait Calibration Hub", href: "/flow-meter-calibration-services-kuwait/" },
    },
    meta: {
      title: "Meter Proving & Calibration Systems | Fixed, Compact & Mobile Provers",
      description: "Fixed, compact, and mobile meter provers, automated proving control, and ISO 17025 accredited calibration for custody transfer across Kuwait & GCC.",
    },
    jsonLd: {
      serviceType: "Meter Proving & Calibration Systems",
      description: "Fixed, compact and mobile provers, automated proving control, and ISO 17025 accredited laboratory calibration for oil, gas, and fuels.",
    },
  },

  "sampling-blending": {
    slug: "sampling-blending",
    category: "Metering & Custody · Crude & Products",
    title: "Automatic Sampling & Blending Systems",
    subtitle:
      "Representative flow-proportional crude oil and hydrocarbon sampling packages paired with BS&W, online density, and closed-loop inline ratio blending for accurate net standard volume accounting.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Solutions", href: "/solutions/" },
      { label: "Auto Sampling & Blending" },
    ],
    primaryCta: { label: "Request Sampling Proposal", href: "/contacts/" },
    secondaryCta: { label: "Custody Metering Skids", href: "/solutions/custody-fiscal-metering/" },
    heroImage: {
      src: "/images/solutions/cutouts/05-automatic-sampling-blending-systems.png",
      alt: "Automatic crude oil sampling and blending skid system",
      objectPosition: "center center",
    },
    stats: [
      { value: "ISO 3171", label: "Sampling Compliance", note: "API MPMS Ch. 8.2 / 8.3" },
      { value: "Jet-Mix", label: "Line Conditioning", note: "Homogeneous Dispersion" },
      { value: "Real-Time", label: "BS&W & Density", note: "Online Net Volume Cut" },
      { value: "Closed-Loop", label: "Inline Blending", note: "Ratio & Viscosity Control" },
    ],
    industries: ["Oil & Gas", "Refinery", "LNG", "Pipelines", "Terminals & Depots"],
    overview: {
      eyebrow: "Custody Quality Determination",
      heading: "Representative Grab Sampling & Precision Inline Ratio Blending",
      paragraphs: [
        "Volumetric metering alone cannot settle crude oil and condensate custody invoices when basic sediment & water (BS&W), API gravity, or sulfur content vary across a parcel. Obtaining a truly representative sample at the metering point is mandatory under ISO 3171 and API MPMS Chapter 8.2.",
        "Texas Technical Services engineers complete automatic sampling skids integrating static or power jet-mixers for vertical/horizontal stratification elimination, fixed-volume in-line and fast-loop probe samplers, weigh-scale or portable constant-pressure sample receivers, and dedicated microprocessor sampler controllers.",
        "Alongside fiscal sampling, we deliver automated inline blending packages combining mass/volumetric ratio control loops with continuous density and viscosity analyzers to eliminate off-spec tank re-blending.",
      ],
      checklist: [
        "Flow-proportional jet-mix, in-line isokinetic & fast-loop sampling systems",
        "Portable constant-pressure & stationary weigh-cell sample receivers",
        "Microprocessor sampler controllers synchronized with fiscal flow computers",
        "Continuous online BS&W (water-in-oil) & vibrating-element density analyzers",
        "Automated inline crude, fuel oil & gasoline ratio blending skids",
        "ISO 3171, API MPMS Chapter 8.2 / 8.3 & ASTM D4177 water-draw verifiable",
      ],
      image: {
        src: "/images/solutions/16x9/05-automatic-sampling-blending-systems.png",
        alt: "Fast-loop sampling and conditioning skid pipework",
        fit: "cover",
      },
      badge: {
        title: "ISO 3171 · API Ch. 8",
        subtitle: "Sampling & Blending Skids",
      },
    },
    capabilities: {
      eyebrow: "Sampling & Blending Scope",
      title: "Engineered Subsystems for Quality-Corrected Custody Transfer",
      columns: 3,
      items: [
        {
          title: "Jet-Mix & Line Conditioning",
          category: "Homogenization",
          description:
            "Engineered jet-mixing nozzles and swirl elements eliminating stratified free water prior to the sample extraction plane.",
          iconName: "Droplets",
          href: "/solutions/custody-fiscal-metering/",
          linkLabel: "View Custody Skids",
        },
        {
          title: "In-Line & Fast-Loop Samplers",
          category: "Extraction",
          description:
            "Fixed-volume pneumatic or electric grab samplers (1–5 cc/grab) mounted directly in line or on pumped fast-loop bypasses.",
          iconName: "Filter",
          href: "/portfolio/flow-metering-skid/",
          linkLabel: "Skid Integration",
        },
        {
          title: "Sample Receivers & Mixing Pots",
          category: "Containment",
          description:
            "Removable nitrogen-purged constant-pressure cylinders and load-cell monitored receivers with mechanical recirculation mixers.",
          iconName: "Boxes",
          href: "/contacts/",
          linkLabel: "Request Receiver Specs",
        },
        {
          title: "Sampler Controllers & Sync",
          category: "Automation",
          description:
            "PLC/microprocessor controllers pacing grab frequency dynamically to custody flow pulses and generating sample audit trails.",
          iconName: "Cpu",
          href: "/solutions/texaflow/",
          linkLabel: "TEXAFLOW Integration",
        },
        {
          title: "Online BS&W & Density Monitors",
          category: "Quality Analytics",
          description:
            "Microwave / capacitance water-cut transmitters and densitometers feeding continuous net standard volume (NSV) corrections.",
          iconName: "Activity",
          href: "/products/analyzers/",
          linkLabel: "Explore Analyzers",
        },
        {
          title: "Automated Inline Blending",
          category: "Process Control",
          description:
            "Multi-component ratio valves, control loops, and closed-loop viscosity/density trimming directly into headers or marine jetties.",
          iconName: "SlidersHorizontal",
          href: "/solutions/loading-automation/",
          linkLabel: "Loading & Blending",
        },
      ],
    },
    specifications: {
      eyebrow: "Technical Standard",
      title: "Automatic Sampling & Blending Specifications",
      headers: { parameter: "Design Parameter", value: "Engineering Specification", notes: "Compliance Basis" },
      rows: [
        { parameter: "Sampling Standards", value: "ISO 3171, API MPMS Ch. 8.2 / 8.3, ASTM D4177", notes: "Water-injection proving test compatible" },
        { parameter: "Grab Precision", value: "0.5 to 5.0 mL per actuation (±1% repeatability)", notes: "Timed against custody pulse rate" },
        { parameter: "Fast-Loop Velocity", value: "2 to 4 m/s non-settling turbulent velocity", notes: "Maintains uniform water droplet suspension" },
        { parameter: "Blending Ratio Accuracy", value: "±0.2% component ratio setpoint tolerance", notes: "Closed-loop trim on online analyzers" },
      ],
    },
    process: {
      eyebrow: "Project Execution",
      title: "How We Deliver Verified Sampling Packages",
      steps: [
        { stepNumber: 1, title: "Pipe Profile & Water-Dispersion Check", description: "Calculate minimum flow velocities, Reynolds criteria, and jet-mix energy requirements." },
        { stepNumber: 2, title: "Skid Fabrication & Loop Assembly", description: "Build fast-loop pumps, sampler valves, receivers, and PLC cabinet on a compact frame." },
        { stepNumber: 3, title: "Grab Volume & Performance Testing", description: "Verify grab volume stability, receiver agitation, and safety relief interlocks during FAT." },
        { stepNumber: 4, title: "Water-Injection Test & Handover", description: "Commission with controlled water-injection proving per API MPMS Annex guidelines." },
      ],
    },
    industriesServed: {
      eyebrow: "Target Sectors",
      title: "Hydrocarbon Assets Using Sampling & Blending",
      items: [
        { name: "Oil & Gas", slug: "oil-gas", description: "Fiscal crude oil export sampling and dry oil / BS&W reconciliation." },
        { name: "Refinery", slug: "refinery", description: "Inline gasoline, diesel & bunker fuel oil ratio blending." },
        { name: "LNG", slug: "lng", description: "Condensate stabilized streams and NGL sample recovery." },
        { name: "Pipelines", slug: "pipelines", description: "Interface detection and cross-border batch quality collection." },
        { name: "Terminals & Depots", slug: "terminals-depots", description: "Marine tanker parcel composite sampling & vessel outturn assurance." },
      ],
    },
    faq: [
      {
        q: "Why is a jet-mixer often needed with automatic crude oil samplers?",
        a: "Water and sediment naturally stratify toward the bottom of horizontal pipelines at lower velocities. Without proper upstream mixing via a static or power jet-mixer, the sampler will either miss free water completely or overestimate BS&W.",
      },
      {
        q: "Can your sampling controllers integrate directly into existing flow computers or TEXAFLOW?",
        a: "Yes. Sampler controllers synchronize cleanly with custody flow computers via pulse outputs and Modbus/OPC links, automatically logging grab counts, target fill volumes, and sample alarms inside the batch ticket.",
      },
    ],
    ctaBanner: {
      eyebrow: "Sampling & Blending Engineering",
      title: "Eliminate Invoice Disputes with ISO 3171 Compliant Sampling",
      description: "Share pipe diameter, flow range, crude viscosity, and pressure rating to scope an automatic sampling or inline blending skid.",
      primaryCta: { label: "Consult Sampling Team", href: "/contacts/" },
      secondaryCta: { label: "Custody Metering Systems", href: "/solutions/custody-fiscal-metering/" },
    },
    meta: {
      title: "Automatic Sampling & Blending Systems | ISO 3171 & API MPMS Ch. 8",
      description: "Representative jet-mix, in-line and fast-loop crude samplers, sample receivers, BS&W/density analyzers, and automated blending packages across GCC.",
    },
    jsonLd: {
      serviceType: "Automatic Sampling & Blending Systems",
      description: "Representative sampling and blending packages for custody transfer quality determination across Oil & Gas, Refinery, LNG, Pipelines & Terminals.",
    },
  },

  "loading-automation": {
    slug: "loading-automation",
    category: "Metering & Custody · Truck · Rail · Marine",
    title: "Loading & Unloading Automation",
    subtitle:
      "Automated batching, preset metering skids, safety interlocks, and Terminal Automation Systems (TAS) for road tanker gantries, railcar racks, and marine loading jetties.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Solutions", href: "/solutions/" },
      { label: "Loading & Unloading Automation" },
    ],
    primaryCta: { label: "Discuss Terminal Automation", href: "/contacts/" },
    secondaryCta: { label: "Explore TEXAFLOW SCADA", href: "/solutions/texaflow/" },
    heroImage: {
      src: "/images/solutions/cutouts/06-loading-unloading-automation.png",
      alt: "Automated terminal truck, rail, and marine loading metering skid",
      objectPosition: "center center",
    },
    stats: [
      { value: "Multi-Mode", label: "Transfer Platforms", note: "Truck, Rail & Marine Skids" },
      { value: "Digital Valve", label: "Batch Profiling", note: "Slow-Start / Anti-Hammer" },
      { value: "SIL-Ready", label: "Safety Interlocks", note: "Overfill, Ground & Deadman" },
      { value: "ERP Sync", label: "Driver & Ticket Flow", note: "Automated BOL Issuance" },
    ],
    industries: ["Oil & Gas", "Refinery", "Petrochemicals", "Terminals & Depots", "Aviation Fuel"],
    overview: {
      eyebrow: "Terminal Transfer Automation",
      heading: "High-Throughput Batch Loading & Unloading With Zero Spills or Mis-Batches",
      paragraphs: [
        "Product distribution terminals, refinery dispatch gantries, chemical loading bays, and aviation fuel depots require rapid turnaround times without sacrificing custody accuracy or rack safety.",
        "Texas Technical Services engineers complete loading and unloading automation solutions spanning packaged multi-arm metering skids, electronic preset batch controllers, digital slow-start/anti-waterhammer control valves, micro-motion additive injection, and full Terminal Automation System (TAS) software.",
        "Every bay enforces mandatory pre-transfer safety checks — truck/barge static grounding verification, overfill prevention, vapor recovery readiness, and card-reader driver authentication — before opening a single valve.",
      ],
      checklist: [
        "Bottom & top truck gantry, railcar, and marine jetty loading/unloading skids",
        "Weights & Measures certified electronic preset batch controllers (OIML R117)",
        "Electro-hydraulic two-stage slow-start & shutoff digital control valves",
        "Additive & dye injection control synchronized per gallon/liter dispensed",
        "Grounding & overfill hardware interlocks integrated directly with bay PLCs",
        "Automated driver check-in, bay allocation, BOL printing & ERP billing export",
      ],
      image: {
        src: "/images/solutions/16x9/06-loading-unloading-automation.png",
        alt: "Packaged industrial product loading control rack",
        fit: "cover",
      },
      badge: {
        title: "TERMINAL AUTOMATION",
        subtitle: "Truck · Rail · Marine",
      },
    },
    capabilities: {
      eyebrow: "Rack & Terminal Modules",
      title: "Engineered Loading Skids & Terminal Management Control",
      columns: 3,
      items: [
        {
          title: "Road Tanker Loading Skids",
          category: "Truck Gantries",
          description:
            "Top and bottom loading arm skids featuring helical/PD/Coriolis meters, air eliminators, strainers, and multi-arm preset displays.",
          iconName: "Truck",
          href: "/solutions/custody-fiscal-metering/",
          linkLabel: "View Metering Skids",
        },
        {
          title: "Rail & Marine Jetty Transfer",
          category: "High Capacity",
          description:
            "High-flow turbine and ultrasonic barge/tanker custody skids with bidirectional unloading totalization and surge relief.",
          iconName: "Workflow",
          href: "/portfolio/flow-metering-skid/",
          linkLabel: "View Skid Systems",
        },
        {
          title: "Preset Batch Controllers",
          category: "Bay Control",
          description:
            "Hazardous-area Ex d batch controllers driving multi-product ratios, temperature compensation to 15°C/60°F, and receipt storage.",
          iconName: "Cpu",
          href: "/portfolio/flow-computer/",
          linkLabel: "Flow & Batch Computers",
        },
        {
          title: "TEXAFLOW Terminal SCADA",
          category: "TAS Supervisory",
          description:
            "Central dispatch software controlling order queue validation, weighbridge interfaces, customs reporting, and tank inventory.",
          iconName: "Server",
          href: "/solutions/texaflow/",
          linkLabel: "Explore TEXAFLOW",
        },
        {
          title: "Safety & Overfill Interlocks",
          category: "Hazard Protection",
          description:
            "Scully-compatible optical/thermistor overfill and static earth grounding verification preventing catastrophic bay spills.",
          iconName: "ShieldCheck",
          href: "/solutions/engineered-packages/",
          linkLabel: "Safety Packages",
        },
        {
          title: "Inline Dye & Additive Dosing",
          category: "Blending",
          description:
            "Dedicated additive injectors tied proportionally to main-line batch pulses for Jet-A1 anti-icing, lubricity, and octane dyes.",
          iconName: "Droplets",
          href: "/solutions/sampling-blending/",
          linkLabel: "Sampling & Blending",
        },
      ],
    },
    specifications: {
      eyebrow: "Performance Spec",
      title: "Loading & Unloading Automation Envelope",
      headers: { parameter: "Parameter", value: "Design Range", notes: "Standard / Note" },
      rows: [
        { parameter: "Bay Flow Capacity", value: "400 LPM to 2,500+ LPM (truck); up to 10,000+ m³/h (marine)", notes: "Sized to loading arm velocity limits" },
        { parameter: "Fiscal Metering Compliance", value: "OIML R117-1 & MID / API MPMS", notes: "Temperature compensated to VCF 54B/6B" },
        { parameter: "Safety Classification", value: "ATEX / IECEx Zone 1 Ex d IIB/IIC T4", notes: "Interlocked grounding & overfill permissives" },
        { parameter: "Enterprise Connectivity", value: "SAP / Oracle / TAS SQL & OPC UA", notes: "Automated Bill of Lading (BOL) generation" },
      ],
    },
    process: {
      eyebrow: "Gantry Rollout",
      title: "From Conceptual Bay Layout to Live Dispatch",
      steps: [
        { stepNumber: 1, title: "Terminal Workflow & Safety Design", description: "Define truck/rail/marine throughput, arm configurations, and interlock philosophy." },
        { stepNumber: 2, title: "Skid Assembly & Panel Build", description: "Fabricate compact metered skids, additive loops, and preset control enclosures." },
        { stepNumber: 3, title: "TAS Simulation & FAT", description: "Test end-to-end driver authorization, recipe blending, and emergency ESD trip behavior." },
        { stepNumber: 4, title: "Rack Commissioning & Proving", description: "Perform bay calibration/proving runs, safety sign-off, and dispatcher training." },
      ],
    },
    industriesServed: {
      eyebrow: "Transfer Environments",
      title: "Facilities Automated With Loading Skids",
      items: [
        { name: "Oil & Gas", slug: "oil-gas", description: "Crude oil trucking terminals and barge loading stations." },
        { name: "Refinery", slug: "refinery", description: "Multi-bay clean fuels, LPG, and bitumen dispatch gantries." },
        { name: "Petrochemicals", slug: "petrochemicals", description: "Precision drum, ISO tank, and chemical road tanker batching." },
        { name: "Terminals & Depots", slug: "terminals-depots", description: "Automated tank farm import/export terminals and bulk storage." },
        { name: "Aviation Fuel", slug: "aviation-fuel", description: "Jet-A1 refueler loading racks & hydrant receipt metering." },
      ],
    },
    faq: [
      {
        q: "Can loading automation prevent a truck from loading without valid grounding or overfill permissives?",
        a: "Yes. Both the electronic preset batch controller and bay PLC continuously monitor hardwired grounding/overfill permissive relays; any fault immediately trips the digital control valve within milliseconds.",
      },
      {
        q: "Do you handle brownfield upgrades of single mechanical-counter gantries to electronic TAS?",
        a: "Yes. We routinely retrofit existing loading arms with digital pulse transmitters, smart presets, additive dosing manifolds, and central TAS software to eliminate paper tickets and manual reconciliations.",
      },
    ],
    ctaBanner: {
      eyebrow: "Automate Your Terminal Bays",
      title: "Consult Our Terminal & Loading Skid Specialists",
      description: "Share bay counts, products handled, and loading modes to configure a safe, fast-turnaround terminal automation solution.",
      primaryCta: { label: "Request Terminal Proposal", href: "/contacts/" },
      secondaryCta: { label: "View TEXAFLOW Platform", href: "/solutions/texaflow/" },
    },
    meta: {
      title: "Loading & Unloading Automation | Truck, Rail & Marine Skids",
      description: "Automated truck, rail, and marine loading/unloading metering skids, electronic preset batch controllers, and Terminal Automation Systems (TAS) across GCC.",
    },
    jsonLd: {
      serviceType: "Loading & Unloading Automation",
      description: "Automated batching and metering skids for truck, rail, and marine product transfer across Oil & Gas, Refineries, Petrochemicals & Aviation Depots.",
    },
  },
};
