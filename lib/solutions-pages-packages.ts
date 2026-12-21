import type { SolutionDataMap } from "./solutions-types";

export const PACKAGE_SOLUTIONS_DATA: SolutionDataMap = {
  "chemical-injection": {
    slug: "chemical-injection",
    category: "Packages, Control Rooms & QA · Dosing Skids",
    title: "Chemical Injection Packages",
    subtitle:
      "Skid-mounted chemical dosing systems engineered for micro-accuracy corrosion inhibitor, scale, demulsifier, and water-treatment chemical injection — combining low-flow meters, dosing pumps, and PLC ratio control.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Solutions", href: "/solutions/" },
      { label: "Chemical Injection Packages" },
    ],
    primaryCta: { label: "Request Dosing Skid Quote", href: "/contacts/" },
    secondaryCta: { label: "Explore Flow Meters", href: "/products/flow-meters/liquid-flow-meters/" },
    heroImage: {
      src: "/images/solutions/cutouts/15-chemical-injection-packages.png",
      alt: "Precision skid-mounted chemical injection and low-flow metering package",
      objectPosition: "center center",
    },
    stats: [
      { value: "API 675", label: "Pump Accuracy", note: "±1% Steady-State Flow" },
      { value: "Micro-Flow", label: "Dosing Feedback", note: "PD / Coriolis Verification" },
      { value: "316L / Exotic", label: "Wetted Metallurgy", note: "Hastelloy & PVDF Options" },
      { value: "Plug & Play", label: "Skid Integration", note: "Tanks, Pumps & PLC Panel" },
    ],
    industries: ["Oil & Gas", "Petrochemicals", "Water Treatment"],
    overview: {
      eyebrow: "Precision Dosing Packages",
      heading: "Automated Chemical Dosing With Closed-Loop Flow Confirmation",
      paragraphs: [
        "Under-dosing chemical inhibitors leaves wells, pipelines, and desalination membranes exposed to severe scaling, pitting, and emulsion upsets; over-dosing wastes expensive specialty chemicals and contaminates refined feedstocks.",
        "Texas Technical Services engineers complete chemical injection packages built as self-contained stainless or epoxy-coated structural skids — uniting duty/standby API 675 diaphragm/plunger dosing pumps, chemical storage tanks with level monitoring, calibration pots, high-repeatability low-flow meters, injection quills, and PLC stroke/VFD ratio control.",
        "Closed-loop flow verification confirms real chemical mass actually enters the high-pressure process header rather than relying blindly on open-loop pump speed estimates.",
      ],
      checklist: [
        "High-turndown low-flow positive displacement & micro-Coriolis flow meters",
        "Duty/standby API 675 metering pumps with pulsation dampeners & relief valves",
        "SS316L, Duplex, Hastelloy C-276, or GRP/HDPE chemical storage & bunds",
        "Integrated calibration cylinders, duplex Y-strainers & spring check valves",
        "Explosion-proof local VFD / PLC dosing panel with flow-proportional SCADA tracking",
        "Turnkey hydrotesting, PMI alloy checking, flushing & Witnessed FAT",
      ],
      image: {
        src: "/images/solutions/16x9/15-chemical-injection-packages.png",
        alt: "Precision metered dosing manifold and instrument control assembly",
        fit: "cover",
      },
      badge: {
        title: "ENGINEERED SKIDS",
        subtitle: "API 675 · Low-Flow Control",
      },
    },
    capabilities: {
      eyebrow: "Package Components",
      title: "Engineered Dosing Accuracy Under High Backpressure",
      columns: 2,
      items: [
        {
          title: "Low-Flow Precision Metering",
          category: "Flow Verification",
          description:
            "High-resolution micro-oval gear, helical, and micro-Coriolis sensors confirming injection rates down to milliliters per hour.",
          iconName: "Gauge",
          href: "/products/flow-meters/liquid-flow-meters/",
          linkLabel: "Liquid Flow Meters",
        },
        {
          title: "API 675 Dosing Pump Skids",
          category: "Pumping Hardware",
          description:
            "Hydraulically actuated diaphragm pumps rated up to high pipeline pressures with safety relief loops and pulsation dampeners.",
          iconName: "Pipette",
          href: "/products/field-instruments/",
          linkLabel: "Field Instrumentation",
        },
        {
          title: "PLC Flow-Proportional Control",
          category: "Automation",
          description:
            "Closed-loop PID/ratio dosing paced automatically against main process line flow or online H2S / pH / Cl2 analyzers.",
          iconName: "Cpu",
          href: "/solutions/process-automation/",
          linkLabel: "Process Plant Automation",
        },
        {
          title: "Skid Fabrication, PMI & FAT",
          category: "Quality Assurance",
          description:
            "Structural drip-tray skids with certified exotic-alloy welding, PMI metallurgy verification, and wet functional FAT prior to delivery.",
          iconName: "ShieldCheck",
          href: "/service/inspection-testing/",
          linkLabel: "Inspection & QA",
        },
      ],
    },
    specifications: {
      eyebrow: "Dosing Envelope",
      title: "Chemical Injection Package Baseline",
      headers: { parameter: "Specification", value: "Standard Engineering Range", notes: "Design Code" },
      rows: [
        { parameter: "Dosing Pump Spec", value: "API 675 Controlled Volume Pumps (±1% linearity)", notes: "Auto stroke actuator or VFD turndown" },
        { parameter: "Flow Verification", value: "Positive displacement or micro-Coriolis (0.5 to 500+ L/h)", notes: "Eliminates vapor-lock dosing blind spots" },
        { parameter: "Pressure Rating", value: "Up to 400+ bar injection headers (ANSI 150# to 2500#)", notes: "Retractable injection quills available" },
        { parameter: "Wetted Metallurgy", value: "SS316L, Super Duplex, Hastelloy C-276, Alloy 20, PTFE", notes: "Selected to chemical compatibility table" },
      ],
    },
    process: {
      eyebrow: "Skid Build Steps",
      title: "From Chemical Compatibility to Wet FAT",
      steps: [
        { stepNumber: 1, title: "Chemical & Pressure Sizing", description: "Verify fluid viscosity, vapor pressure, elastomer compatibility, and peak injection head." },
        { stepNumber: 2, title: "Tank & Manifold Fabrication", description: "Weld chemical reservoirs, pump stools, calibration pots, and high-pressure tubing." },
        { stepNumber: 3, title: "Wet Calibration FAT", description: "Circulate test fluid across full turndown verifying pump stroke, low-flow alarm, and relief pressure." },
        { stepNumber: 4, title: "Commissioning & Loop Set", description: "Hook up chemical header, set proportional PLC dosage constants, and verify injector check valves." },
      ],
    },
    industriesServed: {
      eyebrow: "Dosing Applications",
      title: "Process Plants Served With Chemical Injection Skids",
      items: [
        { name: "Oil & Gas", slug: "oil-gas", description: "Corrosion inhibitor, demulsifier, oxygen scavenger, and methanol hydrate injection." },
        { name: "Petrochemicals", slug: "petrochemicals", description: "Catalyst carrier dosing, polymerization inhibitors, and antioxidant feeds." },
        { name: "Water Treatment", slug: "water-treatment", description: "Antiscalant, sodium hypochlorite, coagulant, and RO remineralization skids." },
      ],
    },
    faq: [
      {
        q: "Why include a dedicated low-flow meter on a chemical injection skid?",
        a: "Dosing pumps can lose prime due to vapor lock or worn check valves while motor speed remains normal. An inline low-flow meter provides direct proof of actual chemical mass entering the process header and triggers an immediate low-flow alarm.",
      },
      {
        q: "Can you engineer single-skid packages with both bulk tank and local PLC panel?",
        a: "Yes. Every skid can be delivered self-contained with chemical storage tank, radar/ultrasonic level monitoring, dual duty/standby pumps, containment bund, and a Zone-rated control panel.",
      },
    ],
    ctaBanner: {
      eyebrow: "Chemical Dosing Skids",
      title: "Size Your Custom Chemical Injection Package",
      description: "Share target chemical, injection rate, line pressure, and electrical classification to receive a custom P&ID and skid quote.",
      primaryCta: { label: "Request Skid Quotation", href: "/contacts/" },
      secondaryCta: { label: "Process Plant Automation", href: "/solutions/process-automation/" },
    },
    meta: {
      title: "Chemical Injection Packages | Low-Flow Meters, Pumps & Skids",
      description: "Precision skid-mounted chemical dosing packages combining API 675 pumps, low-flow meters, tanks, and PLC ratio controls across GCC plants.",
    },
    jsonLd: {
      serviceType: "Chemical Injection Packages",
      description: "Precise chemical dosing skids integrating low-flow meters, dosing pumps, storage tanks, and automated PLC controls.",
    },
  },

  "engineered-packages": {
    slug: "engineered-packages",
    category: "Packages, Control Rooms & QA · Up to SIL 3",
    title: "Engineered Packages (WHCP, HIPPS & HPU)",
    subtitle:
      "Custom-built electro-hydraulic, pneumatic, and instrumented safety packages spanning single- and multi-well Wellhead Control Panels (WHCP), High Integrity Pressure Protection Systems (HIPPS), and Hydraulic Power Units (HPU).",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Solutions", href: "/solutions/" },
      { label: "WHCP, HIPPS & HPU" },
    ],
    primaryCta: { label: "Discuss Custom Package Scope", href: "/contacts/" },
    secondaryCta: { label: "Process Automation Solutions", href: "/solutions/process-automation/" },
    heroImage: {
      src: "/images/solutions/cutouts/16-engineered-packages.png",
      alt: "Engineered wellhead control panels, HIPPS, and hydraulic power unit assemblies",
      objectPosition: "center center",
    },
    stats: [
      { value: "WHCP", label: "Wellhead Panels", note: "Single & Multi-Well" },
      { value: "HIPPS", label: "Overpressure Logic", note: "Fast-Acting Shutdown" },
      { value: "HPU Skids", label: "Hydraulic Power", note: "High-Pressure Actuation" },
      { value: "Up to SIL 3*", label: "Safety Architecture", note: "IEC 61508 / 61511 Scope" },
    ],
    industries: ["Oil & Gas", "Refinery", "Petrochemicals", "LNG"],
    engineeringNote:
      "Safety Architecture Notice: Engineered packages designed for up to SIL 3 loops are configured using TÜV-certified safety logic solvers, valves, and instrumentation, subject to project-specific HAZOP/LOPA verification and independent third-party functional safety assessment per client engineering specification.",
    overview: {
      eyebrow: "Custom Wellhead & Safety Skids",
      heading: "Turnkey Mechanical, Hydraulic & Safety Control Enclosures",
      paragraphs: [
        "Upstream production pads, offshore platforms, sour gas gathering headers, and high-pressure transmission tie-ins rely on dependable hydraulic, pneumatic, and emergency shutdown packages to actuate surface and subsurface safety valves cleanly under extreme ambient conditions.",
        "Texas Technical Services custom-engineers Wellhead Control Panels (WHCP) in SS316L desert-rated enclosures, compact Hydraulic Power Units (HPU) with redundant bladder accumulators, and instrumented emergency shutoff logic designed for project architectures including HIPPS and SIS shutdown loops up to SIL 3.",
        "Each custom package undergoes hydrostatic proof testing, pneumatic logic sequencing, stainless tubing inspection, and witnessed Functional Acceptance Testing (FAT) prior to field deployment.",
      ],
      checklist: [
        "Single- & multi-well pneumatic / hydraulic Wellhead Control Panels (WHCP)",
        "Hydraulic Power Units (HPU) with redundant pumps & nitrogen accumulators",
        "SSSV, SSV & choke valve sequential startup, ESD & fusible-loop logic",
        "High Integrity Pressure Protection Systems (HIPPS) integration packages",
        "Engineered using IEC 61508 / 61511 SIL 2 / SIL 3 certified field hardware*",
        "SS316L weatherproof sun-shield cabinets with full pneumatic/hydro proof test",
      ],
      image: {
        src: "/images/solutions/16x9/16-engineered-packages.png",
        alt: "Engineered industrial hydraulic and safety instrumentation assembly",
        fit: "cover",
      },
      badge: {
        title: "CUSTOM PACKAGES",
        subtitle: "WHCP · HIPPS · HPU",
      },
    },
    capabilities: {
      eyebrow: "Package Portfolio",
      title: "Mission-Critical Wellhead, Hydraulic & Pressure Protection Modules",
      columns: 2,
      items: [
        {
          title: "Wellhead Control Panels (WHCP)",
          category: "Upstream Wellhead",
          description:
            "Pneumatic, hydraulic, and solar-assisted SS316L cabinets safely controlling SSSV, SSV, wing, and kill valves via fail-safe spring return.",
          iconName: "SlidersHorizontal",
          href: "/service/industrial-automation/",
          linkLabel: "Industrial Automation Scope",
        },
        {
          title: "Hydraulic Power Units (HPU)",
          category: "Actuation Power",
          description:
            "SS316 reservoirs, redundant electric/air-driven high-pressure pumps, filtration manifolds, and accumulator racks storing emergency closure energy.",
          iconName: "Zap",
          href: "/solutions/process-automation/",
          linkLabel: "Control Integration",
        },
        {
          title: "HIPPS & Fast-Acting Shutdown",
          category: "Overpressure Protection",
          description:
            "2oo3 voting safety pressure transmitters coupled to dual fast-closing ESD actuators protecting downstream lower-rated piping sections.",
          iconName: "ShieldAlert",
          href: "/contacts/",
          linkLabel: "Consult Safety Engineers",
        },
        {
          title: "Hydrostatic Proof & NDT Witnessing",
          category: "Compliance & QA",
          description:
            "100% tube hydrostatic testing, helium leak checking, weld NDT, and witnessed cause-and-effect FAT verification.",
          iconName: "ClipboardCheck",
          href: "/solutions/inspection-qa/",
          linkLabel: "Inspection & QA Scope",
        },
      ],
    },
    specifications: {
      eyebrow: "Engineering Profile",
      title: "WHCP, HIPPS & HPU Package Specifications",
      headers: { parameter: "Package Dimension", value: "Design Capability", notes: "Verification & Note" },
      rows: [
        { parameter: "Cabinet & Tubing Materials", value: "SS316 / SS316L / Monel 400 (NACE MR0175 option)", notes: "Sand-tight NEMA 4X / IP66 with sun canopy" },
        { parameter: "Hydraulic Working Pressure", value: "Up to 10,000+ psi (690 bar) SSSV / actuation headers", notes: "Tested at 1.5x working pressure during FAT" },
        { parameter: "Safety Integrity Scope", value: "Up to SIL 2 / SIL 3 architecture per IEC 61508 / 61511", notes: "Subject to project PFDavg & third-party audit" },
        { parameter: "Power & Control Modes", value: "AC electric, pneumatic gas/instrument air, or solar DC", notes: "Local manual bypass & remote RTU telemetry" },
      ],
    },
    process: {
      eyebrow: "Verification Rigor",
      title: "Engineered Package Delivery Process",
      steps: [
        { stepNumber: 1, title: "Cause-and-Effect & Hydraulic Calc", description: "Validate accumulator stroke volumes, valve closing times, and voting logic requirements." },
        { stepNumber: 2, title: "Precision SS316 Tubing & Build", description: "Assemble manifolds, zero-leakage compression fittings, and safety transmitters inside cabinet." },
        { stepNumber: 3, title: "1.5x Proof Test & Witness FAT", description: "Execute hydrostatic hold tests, ESD trip timing checks, and client witness review." },
        { stepNumber: 4, title: "Commissioning & Lifecycle Support", description: "Site tie-in, pre-charge nitrogen accumulator setup, and periodic relief calibration." },
      ],
    },
    industriesServed: {
      eyebrow: "Safety-Critical Sites",
      title: "Industries Deploying Engineered Packages",
      items: [
        { name: "Oil & Gas", slug: "oil-gas", description: "Remote desert well pads, offshore topsides, and sour gas manifold stations." },
        { name: "Refinery", slug: "refinery", description: "High-pressure hydrocracker feed isolation and actuator power units." },
        { name: "Petrochemicals", slug: "petrochemicals", description: "Critical reactor isolation HIPPS skids and emergency valve packages." },
        { name: "LNG", slug: "lng", description: "Pipeline receipt tie-ins and cryogenic emergency ESD hydraulic packages." },
      ],
    },
    faq: [
      {
        q: "How are SIL 3 claims supported for HIPPS and safety packages?",
        a: "Safety loops targeting SIL 2 or SIL 3 must undergo formal LOPA/PFDavg calculations and use individually certified 2oo3 voting transmitters, logic solvers, and final elements. Our engineering scope coordinates certified component integration, FAT timing verification, and third-party functional safety witnessing per your project specification.",
      },
      {
        q: "Do you build Wellhead Control Panels suited for unpowered remote desert well sites?",
        a: "Yes. We engineer off-grid WHCP assemblies powered by solar PV banks or regulated process instrument gas, packaged in sun-shaded IP66 SS316L enclosures with RTU telemetry.",
      },
    ],
    ctaBanner: {
      eyebrow: "Custom Wellhead & Safety Skids",
      title: "Submit Project Cause-and-Effect & Hydraulic Specs",
      description: "Consult our engineering team to confirm exact WHCP, HPU, or HIPPS project requirements and qualification documentation.",
      primaryCta: { label: "Consult Package Team", href: "/contacts/" },
      secondaryCta: { label: "Inspection & QA Assurance", href: "/solutions/inspection-qa/" },
    },
    meta: {
      title: "Engineered Packages | WHCP, HIPPS & HPU Systems",
      description: "Custom Wellhead Control Panels (WHCP), High Integrity Pressure Protection Systems (HIPPS), and Hydraulic Power Units (HPU) up to SIL 3 scope across GCC.",
    },
    jsonLd: {
      serviceType: "Engineered Packages (WHCP, HIPPS & HPU)",
      description: "Custom-built wellhead control panels, HIPPS/HPU systems, and safety control packages engineered up to SIL 3 project specifications.",
    },
  },

  "turnkey-control-rooms": {
    slug: "turnkey-control-rooms",
    category: "Packages, Control Rooms & QA · ISO 11064",
    title: "Turnkey Control Rooms & Command Centers",
    subtitle:
      "Design, build, and lifecycle maintenance of 24/7 mission-critical control rooms and command centers — integrating ISO 11064 ergonomic studies, heavy-duty consoles, raised flooring, false ceilings, wall paneling, task lighting, video walls, AV/KVM, and precision HVAC.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Solutions", href: "/solutions/" },
      { label: "Turnkey Control Rooms" },
    ],
    primaryCta: { label: "Start Control Room Study", href: "/contacts/" },
    secondaryCta: { label: "Explore Console Lineup", href: "/products/control-room-interior-and-console/" },
    heroImage: {
      src: "/images/solutions/cutouts/13-turnkey-control-rooms.png",
      alt: "Turnkey ISO 11064 industrial control room interior, consoles, and video wall",
      objectPosition: "center center",
    },
    stats: [
      { value: "ISO 11064", label: "Ergonomic Study", note: "Sightline & Human Factors" },
      { value: "360° Fit-Out", label: "Interior & Systems", note: "Floors, Ceilings, Walls & AV" },
      { value: "24/7 Consoles", label: "Operator Desks", note: "Sit-Stand & Cable Management" },
      { value: "10-Year*", label: "Lifecycle Support", note: "MAC & Technology Refresh" },
    ],
    industries: ["Oil & Gas", "Power Plant", "Utilities", "Aviation Fuel", "Security & Public Safety", "Data Centers"],
    overview: {
      eyebrow: "ISO 11064 Command Environments",
      heading: "Every Element Engineered Around Operator Alertness, Sightlines & Uptime",
      paragraphs: [
        "Central Control Rooms (CCRs), Refinery Dispatch Hubs, Security Operation Centers (SOCs), and Utility NOCs operate continuously 24 hours a day. Designing a true mission-critical center demands far more than standard office desks — operator eye strain, console glare, cable overheating, or cluttered sightlines directly impair emergency response.",
        "Texas Technical Services executes complete Turnkey Control Rooms from concept through commissioning — beginning with formal ISO 11064 human-factors studies (sightline geometry, reach envelopes, traffic zoning, and VR 3D walkthroughs) before building the full room envelope.",
        "Our turnkey scope integrates motorized 24/7 operator consoles, anti-static calcium sulphate raised access flooring, acoustic false ceilings, perforated wall paneling, glare-free circadian lighting, seamless LED/LCD video walls, AV/KVM matrix routing, and low-noise precision HVAC.",
      ],
      checklist: [
        "ISO 11064 ergonomic engineering: sightlines, reach envelopes & 3D VR walkthroughs",
        "Motorized sit-stand 24/7 operator consoles with concealed ventilated PC bays",
        "Heavy-duty anti-static calcium sulphate raised access floors & underfloor plenums",
        "Acoustic false ceilings & sound-absorbing wall paneling lowering reverberation time",
        "Circadian, dimmable anti-glare LED lighting engineered for zero screen reflection",
        "Large-format LED/LCD command video walls, multi-PC AV/KVM switching & precision HVAC",
      ],
      image: {
        src: "/images/solutions/16x9/13-turnkey-control-rooms.png",
        alt: "Command center console ergonomics and video wall array",
        fit: "cover",
      },
      badge: {
        title: "ISO 11064 TURNKEY",
        subtitle: "Design · Build · Maintain",
      },
    },
    capabilities: {
      eyebrow: "Complete Room Scope",
      title: "Nine Disciplines Integrated Into One Seamless Command Suite",
      columns: 3,
      items: [
        {
          title: "ISO 11064 Ergonomic Study",
          category: "Human Factors",
          description:
            "Formal viewing angle verification, operator reach envelopes, acoustic simulation, and full 3D mockups validating comfort before build.",
          iconName: "ClipboardCheck",
          href: "/contacts/",
          linkLabel: "Request Ergonomic Study",
        },
        {
          title: "Heavy-Duty 24/7 Consoles",
          category: "Workstations",
          description:
            "Motorized sit-stand steel consoles with articulating multi-monitor arms, concealed power distribution, and task air-flow.",
          iconName: "Monitor",
          href: "/products/control-room-interior-and-console/",
          linkLabel: "Explore Console Catalog",
        },
        {
          title: "Raised Access Flooring",
          category: "Substructure & Plenum",
          description:
            "GREENGUARD Gold high-density calcium sulphate tiles creating tidy concealed underfloor power/data routing and cold-aisle airflow.",
          iconName: "Layers",
          href: "/solutions/pws-floor-solutions/",
          linkLabel: "View PWS Raised Flooring",
        },
        {
          title: "Acoustic Ceiling, Walls & Lighting",
          category: "Room Envelope",
          description:
            "Sound-damping baffles, perforated architectural panels, and UGR<16 glare-free dimmable lighting engineered against monitor reflections.",
          iconName: "Building2",
          href: "/products/control-room-interior-and-console/",
          linkLabel: "Interior Architecture",
        },
        {
          title: "Video Walls & AV / KVM Matrix",
          category: "Visualization",
          description:
            "Seamless multi-source video walls paired with secure fiber KVM switching so operators control multiple remote networks from one mouse.",
          iconName: "Server",
          href: "/solutions/system-integration/",
          linkLabel: "SCADA & OT Networking",
        },
        {
          title: "Precision HVAC & Lifecycle MAC",
          category: "Support & Refresh",
          description:
            "Ultra-quiet precision cooling for continuous console/video-wall heat dissipation plus ongoing Moves, Adds & Changes (MAC) support.",
          iconName: "Wind",
          href: "/service/inspection-testing/",
          linkLabel: "Facility Support",
        },
      ],
    },
    partnerBanner: {
      badge: "Authorized Flooring & Console Ecosystem",
      title: "Explore Our Dedicated Raised Access Flooring Solution",
      description:
        "See EN 12825 load ratings, perforated airflow tiles, and GREENGUARD Gold specifications on our dedicated PWS Floor Solutions page — or inspect all console models in our catalog.",
      href: "/solutions/pws-floor-solutions/",
      ctaLabel: "Explore PWS Floor Solutions",
    },
    specifications: {
      eyebrow: "Design Standards",
      title: "Turnkey Control Room Specifications",
      headers: { parameter: "Room Discipline", value: "International Standard", notes: "Performance Outcome" },
      rows: [
        { parameter: "Ergonomic Architecture", value: "ISO 11064 Parts 1–7 (Center Layout, Workstations, Sightlines)", notes: "Eliminates blind spots & shift neck fatigue" },
        { parameter: "Raised Floor Core", value: "Calcium Sulphate EN 12825 (3,000–6,000 N concentrated load)", notes: "Anti-static HPL/PVC & GREENGUARD Gold" },
        { parameter: "Interior Lighting & Acoustics", value: "UGR < 16 anti-glare luminaires; NRC >= 0.75 acoustic absorption", notes: "Zero screen glare across 24/7 lighting cycles" },
        { parameter: "KVM & Video Wall Matrix", value: "Zero-latency fiber/IP KVM + redundancy hot-swap processors", notes: "Air-gapped multi-network operator control" },
      ],
    },
    process: {
      eyebrow: "Design to Maintenance",
      title: "Structured Turnkey Control Room Execution",
      steps: [
        { stepNumber: 1, title: "Site Survey & ISO 11064 Study", description: "Audit room dimensions, operator headcount, workflow traffic, and create 3D sightline studies." },
        { stepNumber: 2, title: "Environmental & Interior Design", description: "Finalize acoustic treatment, false ceiling plans, glare-free lighting, HVAC, and ESD raised flooring." },
        { stepNumber: 3, title: "Console Build, AV & Video Wall Fit-Out", description: "Install substructure floors, assemble consoles, integrate KVM cabling, and calibrate large walls." },
        { stepNumber: 4, title: "SAT, Acoustic Audit & Lifecycle MAC", description: "Validate lighting lux/UGR, thermal balance, train staff, and support future Moves/Adds/Changes." },
      ],
    },
    industriesServed: {
      eyebrow: "Command Environments",
      title: "Critical Facilities Using Our Control Rooms",
      items: [
        { name: "Oil & Gas", slug: "oil-gas", description: "Refinery & gathering central control rooms (CCRs) and blast-resistant suites." },
        { name: "Power Plant", slug: "power-plant", description: "Combined-cycle generation control desks & national grid dispatch centers." },
        { name: "Utilities", slug: "utilities", description: "Regional water distribution SCADA NOCs and desalination command rooms." },
        { name: "Aviation Fuel", slug: "aviation-fuel", description: "Airport fuel farm dispatch and hydrant pressure supervision rooms." },
        { name: "Security & Public Safety", slug: "security-public-safety", description: "Municipal CCTV surveillance walls and emergency dispatch consoles." },
        { name: "Data Centers", slug: "data-centers", description: "Network Operations Centers (NOCs) with cold-aisle raised access floors." },
      ],
    },
    faq: [
      {
        q: "Does your turnkey control room scope cover civil interiors as well as consoles?",
        a: "Yes. Beyond console furniture and raised access flooring, we coordinate false ceilings, acoustic wall panels, glare-free lighting, video walls, AV/KVM switching, and precision HVAC under a single turnkey responsibility.",
      },
      {
        q: "Why does ISO 11064 ergonomics matter when refurbishing an existing control room?",
        a: "ISO 11064 governs operator viewing distances to shared video walls, alarm line-of-sight, desk surface heights, lighting glare (UGR), and ambient noise — directly reducing shift fatigue and human operational errors.",
      },
    ],
    ctaBanner: {
      eyebrow: "New Build or Control Room Retrofit",
      title: "Request a 3D Concept & ISO 11064 Layout Study",
      description: "Share room floor plans and operator desk count to receive a concept render, flooring spec, and complete turnkey budget.",
      primaryCta: { label: "Consult Control Room Team", href: "/contacts/" },
      secondaryCta: { label: "View Raised Access Flooring", href: "/solutions/pws-floor-solutions/" },
    },
    meta: {
      title: "Turnkey Control Rooms | ISO 11064 Consoles, Floors, Walls & AV/KVM",
      description: "Design, build, and maintenance of ISO 11064 control rooms — consoles, raised floors, false ceilings, acoustic walls, lighting, video walls, AV/KVM & HVAC.",
    },
    jsonLd: {
      serviceType: "Turnkey Control Rooms",
      description: "Design, build and maintenance of mission-critical control rooms including ISO 11064 ergonomic studies, consoles, raised flooring, interiors, AV/KVM and HVAC.",
    },
  },

  "inspection-qa": {
    slug: "inspection-qa",
    category: "Packages, Control Rooms & QA · NDT · Certification",
    title: "Third-Party Inspection & Quality Assurance",
    subtitle:
      "Independent Inspection Test Plans (ITP), conventional and advanced Non-Destructive Testing (NDT), accredited mechanical testing laboratories, and equipment conformity certification.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Solutions", href: "/solutions/" },
      { label: "Third-Party Inspection & QA" },
    ],
    primaryCta: { label: "Schedule QA Inspection", href: "/contacts/" },
    secondaryCta: { label: "Explore Testing Services", href: "/service/inspection-testing/" },
    heroImage: {
      src: "/images/solutions/cutouts/14-third-party-inspection-quality-assurance.png",
      alt: "Independent third-party industrial NDT inspection and QA testing",
      objectPosition: "center center",
    },
    stats: [
      { value: "ISO / ASNT", label: "Accredited Staff", note: "Level II & III Certified" },
      { value: "PAUT / TOFD", label: "Advanced NDT", note: "Full Spectrum Testing" },
      { value: "Mech Lab", label: "Destructive Lab", note: "Tensile, Charpy, Hardness" },
      { value: "ITP Sign-Off", label: "Impartial Witness", note: "Audit-Ready Certificates" },
    ],
    industries: ["Oil & Gas", "Refinery", "Petrochemicals", "LNG", "Power Plant", "Water Treatment", "Cement", "Metal & Steel"],
    overview: {
      eyebrow: "Independent Asset Assurance",
      heading: "Unbiased Verification From Mill Test Reports to Site Welds & Turnarounds",
      paragraphs: [
        "Pressure vessels, process pipelines, custody skids, structural erection frameworks, and heavy lifting gear carry zero margin for undetected weld defects or sub-specification alloy substitutions.",
        "Texas Technical Services provides independent Third-Party Inspection & Quality Assurance programs spanning project ITP witnessing, full conventional NDT (UT, RT, MT, PT, VI), advanced diagnostics (PAUT, TOFD, Eddy Current, MFL tank scans, PMI metallurgy, PWHT), and destructive mechanical material verification.",
        "Backed by ISO 9001, ISO 14001, ISO 45001, and accredited testing protocols, every deliverable is documented with auditable inspection packages ready for client and regulatory acceptance.",
      ],
      checklist: [
        "Independent Inspection Test Plan (ITP) surveillance & witness hold-points",
        "Conventional NDT: Ultrasonic (UT), Radiographic (RT), MT, PT & Visual (VI)",
        "Advanced NDT: PAUT weld imaging, TOFD sizing, ECT tubes & MFL tank floors",
        "Mechanical testing: Tensile, Charpy V-notch impact, bend, hardness & macro/micro",
        "Positive Material Identification (PMI), heat treatment (PWHT) & bolt torqueing",
        "Lifting equipment statutory load certification & curtain-wall facade testing",
      ],
      image: {
        src: "/images/solutions/16x9/14-third-party-inspection-quality-assurance.png",
        alt: "Precision material specimen inspection and QA laboratory setup",
        fit: "cover",
      },
      badge: {
        title: "INDEPENDENT QA",
        subtitle: "NDT · Lab · Certification",
      },
    },
    capabilities: {
      eyebrow: "Verification Disciplines",
      title: "Full Conventional, Advanced NDT & Material Testing Coverage",
      columns: 2,
      items: [
        {
          title: "Inspection Test Plans & Vendor Audits",
          category: "Quality Surveillance",
          description:
            "Third-party source witnessing across fabrication yards covering dimensional QC, hydrotest hold-points, and dossier audit.",
          iconName: "FileCheck2",
          href: "/service/inspection-testing/",
          linkLabel: "Inspection Overview",
        },
        {
          title: "Conventional NDT (UT, RT, MT, PT, VI)",
          category: "Standard Examinations",
          description:
            "ASNT Level II & III certified technicians inspecting pipeline, structural, and vessel welds with full film/digital traceability.",
          iconName: "Shield",
          href: "/service/non-destructive-testing-ndt/",
          linkLabel: "Explore Conventional NDT",
        },
        {
          title: "Specialized NDT (PAUT, TOFD, ECT, MFL)",
          category: "Advanced Diagnostics",
          description:
            "Encoded phased-array imaging, heat exchanger tube eddy current inspection, tank bottom MFL scans, and remote crawler gamma testing.",
          iconName: "Activity",
          href: "/service/specialized-inspection-service/",
          linkLabel: "Explore Specialized NDT",
        },
        {
          title: "Destructive Mechanical Lab & Certification",
          category: "Laboratory Testing",
          description:
            "Destructive weld coupon tensile, fracture, impact, bend, hardness, and macro/micro tests supporting WPQR & welder qualification.",
          iconName: "Wrench",
          href: "/service/mechanical-testing/",
          linkLabel: "Explore Mechanical Lab",
        },
      ],
    },
    specifications: {
      eyebrow: "Standards & Codes",
      title: "Inspection & QA Regulatory Standards",
      headers: { parameter: "Inspection Scope", value: "Governing Codes", notes: "Certification Deliverable" },
      rows: [
        { parameter: "Welding & Pressure Vessels", value: "ASME Sec. V / VIII / IX, API 1104, AWS D1.1", notes: "WPQR / PQR & Welder Qualification Reports" },
        { parameter: "Technician Qualification", value: "ASNT SNT-TC-1A / ISO 9712 Level II & Level III", notes: "Reviewed by Senior QA Inspection Lead" },
        { parameter: "Mechanical Specimen Testing", value: "ASTM A370, E8, E23, E92, E384", notes: "Traceable laboratory calibration certificates" },
        { parameter: "Management Accreditations", value: "ISO 9001, ISO 14001, ISO 45001, UASL Accredited", notes: "Verified quality & safety audit compliance" },
      ],
    },
    process: {
      eyebrow: "QA Workflow",
      title: "Independent Inspection Execution Sequence",
      steps: [
        { stepNumber: 1, title: "ITP & Procedure Review", description: "Audit fabricator welding procedures (WPS), NDT methods, and hold-point schedules." },
        { stepNumber: 2, title: "In-Process NDT & Witnessing", description: "Deploy certified inspectors for RT/UT/PAUT checks, PMI verification, and hydrotest witness." },
        { stepNumber: 3, title: "Lab Coupon & Conformity Checks", description: "Execute mechanical tensile/impact testing and verify raw mill certificates." },
        { stepNumber: 4, title: "Dossier Sign-Off & Release Note", description: "Issue stamped inspection release certificates and compiled digital quality dossiers." },
      ],
    },
    industriesServed: {
      eyebrow: "Verified Assets",
      title: "Sectors Releasing Assets Under Our Third-Party QA",
      items: [
        { name: "Oil & Gas", slug: "oil-gas", description: "Gathering pipelines, wellhead tie-ins, and skid pressure-vessel inspections." },
        { name: "Refinery", slug: "refinery", description: "Turnaround heat-exchanger ECT, storage tank MFL scans, and PWHT." },
        { name: "Petrochemicals", slug: "petrochemicals", description: "High-alloy piping PMI verification, PAUT weld audits, and flange torqueing." },
        { name: "LNG", slug: "lng", description: "Cryogenic stainless piping integrity and zero-defect weld validation." },
        { name: "Power Plant", slug: "power-plant", description: "Boiler tube thickness mapping, turbine bolt inspection, and structural checks." },
        { name: "Water Treatment", slug: "water-treatment", description: "Desalination duplex pipework NDT and coated tank holiday testing." },
        { name: "Cement", slug: "cement", description: "Kiln shell alignment inspection, structural cranes, and weld repair testing." },
        { name: "Metal & Steel", slug: "metal-steel", description: "Mechanical billet lab tests, heavy fabrication UT, and lifting gear certification." },
      ],
    },
    faq: [
      {
        q: "Can your third-party QA team witness third-party fabricators or vendor yards before equipment ships?",
        a: "Yes. We provide impartial vendor surveillance, ITP hold-point witnessing, weld NDT verification, hydrotest witnessing, and formal Release Notes before fabricated skids or steel structures leave the shop.",
      },
      {
        q: "Do you handle both on-site NDT and destructive mechanical laboratory testing?",
        a: "Yes. Our inspection teams execute conventional and specialized NDT on-site while our mechanical testing lab performs tensile, bend, impact, hardness, fracture, and macro/micro evaluations.",
      },
    ],
    ctaBanner: {
      eyebrow: "Quality & Compliance Release",
      title: "Engage Independent Inspection & QA Verification",
      description: "Send your Inspection Test Plan (ITP), fabrication schedule, or turnaround NDT scope to dispatch certified inspectors.",
      primaryCta: { label: "Request QA Proposal", href: "/contacts/" },
      secondaryCta: { label: "View Certifications", href: "/certifications/" },
    },
    meta: {
      title: "Third-Party Inspection & Quality Assurance | NDT, Lab & Certification",
      description: "Independent inspection plans (ITP), conventional & advanced NDT, accredited mechanical testing lab, and third-party certification across Kuwait & GCC.",
    },
    jsonLd: {
      serviceType: "Third-Party Inspection & Quality Assurance",
      description: "Independent inspection and testing covering ITPs, NDT, mechanical laboratory testing, equipment inspection, and certification.",
    },
  },
};
