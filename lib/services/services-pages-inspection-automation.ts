import {
  Activity,
  Award,
  Boxes,
  CheckCircle2,
  ClipboardCheck,
  Cpu,
  FileCheck,
  Gauge,
  Layers,
  Monitor,
  Settings,
  ShieldCheck,
  Sliders,
  Wrench,
} from "lucide-react";
import type { ServicePageData } from "@/components/v3/service/types";
import { EIGHT_CORE_INDUSTRIES, pickIndustries } from "./services-industries";

export const INSPECTION_AUTOMATION_NEW_PAGES: Record<string, ServicePageData> = {
  "third-party-inspection": {
    slug: "third-party-inspection",
    category: "Inspection & Testing",
    title: "Third-Party Inspection",
    subtitle:
      "Independent, objective vendor surveillance, FAT witness, material verification, and equipment inspection across oil & gas, power, LNG, water, cement, and steel assets.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Services", href: "/services/" },
      { label: "Inspection & Testing", href: "/service/inspection-testing/" },
      { label: "Third-Party Inspection" },
    ],
    primaryCta: { label: "Book Independent Inspector", href: "/contacts/" },
    secondaryCta: { label: "All Inspection Services", href: "/service/inspection-testing/" },
    heroImage: {
      src: "/images/services/inspection-testing.jpg",
      alt: "Independent third-party industrial equipment inspection",
    },
    stats: [
      { value: "UASL / ISO", label: "Accredited Body", note: "ISO 9001, 14001 & 45001" },
      { value: "Vendor FAT", label: "Source Inspection", note: "Pre-Shipment Release" },
      { value: "ASME / API", label: "Code Surveillance", note: "Vessels, Skids & Piping" },
      { value: "Impartial", label: "Independent QA", note: "Unbiased Compliance Reports" },
    ],
    overview: {
      eyebrow: "Independent Assurance",
      heading: "Unbiased Source & Field Verification Safeguarding Project Quality",
      paragraphs: [
        "Equipment deviations discovered only after site delivery derail turnaround schedules and inflate remedial fabrication costs. Our certified third-party inspectors act as your independent technical eyes at vendor shops, fabrication yards, and project sites across the GCC.",
        "From raw material mill certificate review and NDE witnessing to hydrotests, dimensional checks, and final release notes, TTS delivers rigorous compliance documentation aligned with project ITPs and international engineering codes.",
      ],
      checklist: [
        "Vendor surveillance and pre-dispatch Factory Acceptance Testing (FAT) witness",
        "Pressure vessel, heat exchanger, and piping spool code inspection (ASME Sec. VIII/IX)",
        "Rotating equipment, valve, control panel, and metering skid witness testing",
        "Material traceability, PMI verification, coating/painting & packaging inspection",
      ],
      image: {
        src: "/images/services/Non-Destructive-Testing-NDT.jpg.webp",
        alt: "Third-party inspector verifying industrial weld quality",
      },
      badge: { title: "INDEPENDENT QA", subtitle: "ISO 9001 / 14001 / 45001" },
    },
    capabilities: {
      eyebrow: "Surveillance Scope",
      title: "Third-Party Inspection Disciplines",
      columns: 3,
      items: [
        { title: "Vendor Shop Surveillance", category: "Hold & Witness Points", description: "Monitors in-process machining, fit-up, PWHT, and hydrotesting against client ITPs.", icon: ClipboardCheck },
        { title: "Pre-Shipment & Export Release", category: "Dispatch QA", description: "Verifies quantity, preservation, packing lists, and MTR dossier completeness prior to release.", icon: FileCheck },
        { title: "In-Service Statutory Checks", category: "Plant Integrity", description: "Periodic fitness-for-service and statutory lifting/pressure equipment inspections.", icon: ShieldCheck },
      ],
    },
    industriesServed: pickIndustries(EIGHT_CORE_INDUSTRIES),
    relatedServices: {
      eyebrow: "Related Inspection",
      title: "Complementary QA & NDT Services",
      items: [
        { slug: "quality-consultancy", label: "Quality Consultancy", description: "ITP, WPS, PQR, and WQT engineering documentation." },
        { slug: "non-destructive-testing-ndt", label: "Non-Destructive Testing (NDT)", description: "VI, PT, MT, RT, and UT inspection methods." },
        { slug: "mechanical-testing", label: "Mechanical Testing", description: "Tensile, hardness, impact, and bend testing." },
      ],
    },
    meta: {
      title: "Third-Party Inspection Services | Texas Technical Services",
      description: "Independent third-party equipment, vendor surveillance, FAT witness, and statutory inspection across Kuwait, UAE, and GCC.",
      alternates: { canonical: "/service/third-party-inspection/" },
    },
    jsonLd: {
      serviceType: "Third-Party Inspection",
      description: "Independent inspection of industrial equipment and materials for product quality, compliance, and safety.",
      areaServed: ["Kuwait", "UAE", "Saudi Arabia", "Qatar", "Oman", "Bahrain"],
    },
  },

  "quality-consultancy": {
    slug: "quality-consultancy",
    category: "Inspection & Testing",
    title: "Quality Consultancy",
    subtitle:
      "Preparation, auditing, and qualification of Quality Control procedures, Inspection & Test Plans (ITP), Method Statements, WPS, PQR, and Welder Qualification Certificates (WQT).",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Services", href: "/services/" },
      { label: "Inspection & Testing", href: "/service/inspection-testing/" },
      { label: "Quality Consultancy" },
    ],
    primaryCta: { label: "Consult QA/QC Engineers", href: "/contacts/" },
    heroImage: {
      src: "/images/services/Usinage-2.jpg",
      alt: "Quality assurance documentation, ITP, WPS and PQR consultancy",
    },
    stats: [
      { value: "ITP & QC", label: "Quality Plans", note: "Hold & Witness Matrices" },
      { value: "WPS / PQR", label: "Welding Codes", note: "ASME Sec. IX / AWS D1.1" },
      { value: "WQT", label: "Welder Testing", note: "Witnessed Certification" },
      { value: "ISO 9001", label: "Audit Ready", note: "Subcontractor Audits" },
    ],
    overview: {
      eyebrow: "QA/QC Engineering",
      heading: "Structuring Defensible Quality Governance Across Fabrication & EPC",
      paragraphs: [
        "EPC contractors and fabricators entering stringent oil & gas or power utility tenders require complete, audit-ready welding and quality dossiers before first arc strike.",
        "Our QA/QC consultancy team authors tailored Project Quality Plans (PQP), Inspection & Test Plans (ITP), construction Method Statements, Welding Procedure Specifications (WPS), and witnesses Procedure Qualification Records (PQR) alongside Welder Qualification Testing (WQT).",
      ],
      checklist: [
        "Inspection & Test Plans (ITP) with defined hold, witness, and review milestones",
        "Detailed engineering Method Statements and QC verification checklists",
        "Welding Procedure Specifications (WPS) & Procedure Qualification Records (PQR)",
        "Welder Qualification Testing (WQT) witnessing & certification issuance",
      ],
    },
    capabilities: {
      eyebrow: "Documentation & Testing",
      title: "Quality Consultancy Deliverables",
      columns: 3,
      items: [
        { title: "ITP & Method Statements", category: "Project QA", description: "Defines inspection criteria, acceptance tolerances, and reference codes per discipline.", icon: ClipboardCheck },
        { title: "WPS & PQR Engineering", category: "ASME IX / AWS D1.1", description: "Drafts welding parameters and coordinates witnessed NDT and mechanical coupon testing.", icon: FileCheck },
        { title: "Welder Qualification (WQT)", category: "Personnel Testing", description: "Certifies welders across SMAW, GTAW, GMAW, and SAW processes in carbon and exotic alloys.", icon: Award },
      ],
    },
    industriesServed: pickIndustries(EIGHT_CORE_INDUSTRIES),
    relatedServices: {
      eyebrow: "Qualification Partners",
      title: "Lab & NDT Qualification Backing",
      items: [
        { slug: "third-party-inspection", label: "Third-Party Inspection", description: "Independent witness and source surveillance." },
        { slug: "mechanical-testing", label: "Mechanical Testing", description: "Destructive coupon testing for PQR & WQT." },
        { slug: "non-destructive-testing-ndt", label: "Non-Destructive Testing (NDT)", description: "Volumetric and surface weld qualification testing." },
      ],
    },
    meta: {
      title: "Quality Consultancy (ITP, WPS, PQR, WQT) | Texas Technical Services",
      description: "Quality control procedures, Inspection & Test Plans (ITP), method statements, WPS, PQR, and welder qualification (WQT) consultancy across Kuwait & GCC.",
      alternates: { canonical: "/service/quality-consultancy/" },
    },
    jsonLd: {
      serviceType: "Quality Consultancy",
      description: "Quality control procedures, ITP, method statements, WPS, PQR, and welder qualification (WQT) services.",
      areaServed: ["Kuwait", "UAE", "Saudi Arabia", "Qatar", "Oman", "Bahrain"],
    },
  },

  "plc-programming": {
    slug: "plc-programming",
    category: "Industrial Automation Services",
    title: "PLC Programming",
    subtitle:
      "Standards-driven IEC 61131-3 multi-brand PLC software engineering across Mitsubishi Electric, Siemens SIMATIC, Rockwell Allen-Bradley, and Schneider Modicon platforms.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Services", href: "/services/" },
      { label: "Industrial Automation", href: "/service/industrial-automation/" },
      { label: "PLC Programming" },
    ],
    primaryCta: { label: "Discuss PLC Engineering", href: "/contacts/" },
    heroImage: {
      src: "/images/services/automation.jpg",
      alt: "Multi-brand industrial PLC programming and logic verification",
    },
    stats: [
      { value: "IEC 61131-3", label: "Structured Logic", note: "ST, FBD, Ladder, SFC" },
      { value: "Multi-Brand", label: "Platform Fluent", note: "Mitsubishi, Siemens, Rockwell, Schneider" },
      { value: "SIL 2 / 3", label: "Safety Capable", note: "Redundant Fail-Safe CPUs" },
      { value: "FAT Tested", label: "Simulated I/O", note: "Zero-Surprise Startup" },
    ],
    overview: {
      eyebrow: "Controller Engineering",
      heading: "Modular, Traceable Control Logic Built for 24/7 Industrial Reliability",
      paragraphs: [
        "Every plant process — from oil & gas custody skids and turbine auxiliaries to water desalination RO trains and discrete factory lines — relies on deterministic, cleanly documented PLC execution.",
        "We engineer clean Function Blocks, Add-On Instructions (AOIs), hot-standby redundant failover routines, and fieldbus drivers across all major automation ecosystems while strictly matching client cause-and-effect matrices and Functional Design Specifications (FDS).",
      ],
      checklist: [
        "Mitsubishi Electric MELSEC iQ-R & iQ-F (GX Works3)",
        "Siemens SIMATIC S7-1500, S7-1200 & S7-400H (TIA Portal)",
        "Rockwell Automation ControlLogix / CompactLogix (Studio 5000)",
        "Schneider Electric Modicon M580 / M340 (Control Expert)",
      ],
    },
    capabilities: {
      eyebrow: "Logic & Integration",
      title: "PLC Engineering Capabilities",
      columns: 3,
      items: [
        { title: "Process & Sequence Control", category: "PID & Batching", description: "Cascade PID loops, equipment duty/standby sequencing, and automated prover logic.", icon: Cpu },
        { title: "Redundant Safety & ESD", category: "IEC 61511", description: "Hot-standby CPUs, line diagnostics, and hardwired/safetybus interlock handling.", icon: ShieldCheck },
        { title: "Fieldbus & Telemetry", category: "Industrial Networks", description: "PROFINET, Modbus TCP/RTU, EtherNet/IP, HART, and IEC 60870 communication mapping.", icon: Activity },
      ],
    },
    industriesServed: pickIndustries([...EIGHT_CORE_INDUSTRIES, "manufacturing"]),
    relatedServices: {
      eyebrow: "Automation Stack",
      title: "Connected Automation Services",
      items: [
        { slug: "scada-hmi-development", label: "SCADA & HMI Development", description: "Pair PLC code with ISA-101 graphics and alarms." },
        { slug: "panel-building", label: "Panel Building & Integration", description: "Turnkey wired PLC enclosures and witnessed FAT." },
        { slug: "system-software-upgrade", label: "Legacy System & SCADA Upgrades", description: "Migrate obsolete PLCs to current architectures." },
      ],
    },
    meta: {
      title: "Multi-Brand PLC Programming Services | Texas Technical Services",
      description: "IEC 61131-3 multi-vendor PLC programming across Mitsubishi, Siemens, Rockwell Allen-Bradley, and Schneider Electric for Kuwait & GCC industries.",
      alternates: { canonical: "/service/plc-programming/" },
    },
    jsonLd: {
      serviceType: "PLC Programming",
      description: "Multi-brand industrial PLC programming services across Kuwait and the GCC.",
      areaServed: ["Kuwait", "UAE", "Saudi Arabia", "Qatar", "Oman", "Bahrain"],
    },
  },

  "scada-hmi-development": {
    slug: "scada-hmi-development",
    category: "Industrial Automation Services",
    title: "SCADA Integration & HMI Development",
    subtitle:
      "Supervisory SCADA integration, ISA-101 high-performance HMI operator screens, rationalized alarm management, and historical trend configuration.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Services", href: "/services/" },
      { label: "Industrial Automation", href: "/service/industrial-automation/" },
      { label: "SCADA Integration & HMI Development" },
    ],
    primaryCta: { label: "Plan SCADA / HMI Project", href: "/contacts/" },
    heroImage: {
      src: "/images/services/Blank-Funky-Collage-Template.webp",
      alt: "High-performance SCADA and HMI control room operator screens",
    },
    stats: [
      { value: "ISA-101", label: "Situation Awareness", note: "Low-Fatigue Operator UI" },
      { value: "ISA-18.2", label: "Alarm Rationalization", note: "Priority & Flood Suppression" },
      { value: "High-Speed", label: "Historian Trends", note: "Millisecond Event Recording" },
      { value: "Redundant", label: "Client / Server", note: "Hot Failover Telemetry" },
    ],
    overview: {
      eyebrow: "Supervisory Control",
      heading: "Operator-Centric Visibility From Local Panel HMIs to Enterprise SCADA",
      paragraphs: [
        "Poorly designed SCADA screens overwhelm operators with rainbow clutter and nuisance alarms during critical plant upsets. We apply ISA-101 high-performance HMI philosophy and ISA-18.2 alarm rationalization so operators diagnose deviations in seconds.",
        "From local 7–15 inch operator touchpanels (Mitsubishi GOT, Siemens Comfort/Unified, PanelView) to multi-node distributed SCADA servers (ICONICS GENESIS64, WinCC, FactoryTalk SE, Wonderware, TEXAFLOW), we deliver responsive, cybersecurity-hardened visualization.",
      ],
      checklist: [
        "ISA-101 grayscale-base HMI graphics with intuitive abnormal-situation color highlighting",
        "ISA-18.2 alarm rationalization, deadbanding, shelving & severity prioritization",
        "High-resolution real-time and historical trend logging with SQL/historian archiving",
        "Role-based operator access control, audit trails & redundant SCADA failover",
      ],
    },
    capabilities: {
      eyebrow: "SCADA & HMI Deliverables",
      title: "Visualization, Alarms & Telemetry Engineering",
      columns: 3,
      items: [
        { title: "SCADA Server Integration", category: "Distributed Sites", description: "Connects remote RTUs, flow computers, and plant PLCs over fiber, radio, or cellular VPN.", icon: Monitor },
        { title: "Alarm & Trend Architecture", category: "ISA-18.2", description: "Eliminates alarm floods while preserving millisecond SOE trip diagnostics.", icon: Activity },
        { title: "Panel HMI Engineering", category: "Local Skids", description: "Custom local touchscreens for chemical skids, provers, compressors, and MCCs.", icon: Cpu },
      ],
    },
    industriesServed: pickIndustries([...EIGHT_CORE_INDUSTRIES, "utilities"]),
    relatedServices: {
      eyebrow: "Related Solutions",
      title: "Integrated Software & Control Services",
      items: [
        { slug: "custom-software-reporting", label: "Custom Software & Reporting", description: "Turn SCADA historian data into automated batch reports." },
        { slug: "plc-programming", label: "PLC Programming", description: "Seamless tag-level coupling with multi-vendor PLCs." },
        { slug: "remote-monitoring", label: "Remote Monitoring", description: "Multi-site SCADA & metering health supervision." },
      ],
    },
    meta: {
      title: "SCADA Integration & HMI Development | Texas Technical Services",
      description: "Supervisory SCADA integration, ISA-101 HMI screen design, alarm rationalization, and trend configuration across GCC utilities and oil & gas.",
      alternates: { canonical: "/service/scada-hmi-development/" },
    },
    jsonLd: {
      serviceType: "SCADA Integration & HMI Development",
      description: "SCADA integration, HMI screen development, alarm management, and historical trend engineering.",
      areaServed: ["Kuwait", "UAE", "Saudi Arabia", "Qatar", "Oman", "Bahrain"],
    },
  },

  "custom-software-reporting": {
    slug: "custom-software-reporting",
    category: "Industrial Automation Services",
    title: "Custom Software & Reporting",
    subtitle:
      "Bespoke industrial MIS portals, automated fiscal batch & shift reporting engines, OEE dashboards, and secure SQL / ERP data connectors.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Services", href: "/services/" },
      { label: "Industrial Automation", href: "/service/industrial-automation/" },
      { label: "Custom Software & Reporting" },
    ],
    primaryCta: { label: "Discuss Custom Reporting", href: "/contacts/" },
    heroImage: {
      src: "/images/services/DigitalOilAndGas-1 (1).webp",
      alt: "Custom industrial MIS software and automated batch reporting dashboard",
    },
    stats: [
      { value: "PDF / CSV / SQL", label: "Automated Exports", note: "Scheduled & Event-Triggered" },
      { value: "Audit Trail", label: "Fiscal Tickets", note: "API MPMS Ch. 21 Data" },
      { value: "OPC UA / MQTT", label: "Open Connectors", note: "ERP / MES / Historian Sync" },
      { value: "Role-Locked", label: "Enterprise Ready", note: "Active Directory Support" },
    ],
    overview: {
      eyebrow: "Industrial Information Systems",
      heading: "Bridging Plant-Floor Telemetry With Corporate Decision & Billing Systems",
      paragraphs: [
        "Standard PLC and HMI platforms rarely produce the exact shift summaries, customs batch tickets, KPI aggregations, or compliance spreadsheets required by plant management and finance teams.",
        "We engineer custom industrial reporting applications, web-based MIS portals, and ETL data bridges that reliably aggregate real-time process tags, laboratory assay results, and custody flow totals into formatted, tamper-evident reports.",
      ],
      checklist: [
        "Automated daily, shift, and end-of-batch PDF/Excel/CSV custody reports",
        "OPC UA, Modbus, REST, and SQL Server / PostgreSQL historian pipelines",
        "Truck & marine loading gantry ticketing & electronic bill-of-lading integration",
        "OEE, energy consumption & downtime Pareto analytics dashboards",
      ],
    },
    capabilities: {
      eyebrow: "Software Engineering",
      title: "Custom Industrial Software Scope",
      columns: 3,
      items: [
        { title: "Automated Reporting Engines", category: "MIS & Billing", description: "Scheduled generation and email/network routing of shift, daily, and fiscal batch logs.", icon: FileCheck },
        { title: "Recipe & Batch Management", category: "Production Control", description: "Database-backed recipe downloads, lot tracking, and material reconciliation.", icon: Layers },
        { title: "IT / OT Data Integration", category: "OPC UA / ERP", description: "Secure DMZ data diodes and API middleware connecting plant SCADA to SAP/ERP.", icon: Cpu },
      ],
    },
    industriesServed: pickIndustries(EIGHT_CORE_INDUSTRIES),
    relatedServices: {
      eyebrow: "Related Engineering",
      title: "Control, SCADA & Software Support",
      items: [
        { slug: "scada-hmi-development", label: "SCADA & HMI Development", description: "Source SCADA screens and historian databases." },
        { slug: "metering-control-system-integration", label: "Metering Control Integration", description: "TEXAFLOW batching and fiscal reporting." },
        { slug: "software-support-upgrades", label: "Software Support & Upgrades", description: "Long-term software patches and OS compatibility." },
      ],
    },
    meta: {
      title: "Custom Industrial Software & Reporting | Texas Technical Services",
      description: "Custom MIS software, automated batch/shift reporting, OPC UA integration, and plant analytics dashboards for GCC industrial operations.",
      alternates: { canonical: "/service/custom-software-reporting/" },
    },
    jsonLd: {
      serviceType: "Custom Software & Reporting",
      description: "Customized industrial software solutions and automated reporting applications.",
      areaServed: ["Kuwait", "UAE", "Saudi Arabia", "Qatar", "Oman", "Bahrain"],
    },
  },

  "panel-building": {
    slug: "panel-building",
    category: "Industrial Automation Services",
    title: "Panel Building & System Integration",
    subtitle:
      "Design, fabrication, wiring, and witnessed FAT of custom PLC control cabinets, custody flow computer panels, marshalling racks, and IEC 61439 low-voltage assemblies.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Services", href: "/services/" },
      { label: "Industrial Automation", href: "/service/industrial-automation/" },
      { label: "Panel Building & System Integration" },
    ],
    primaryCta: { label: "Request Panel Quotation", href: "/contacts/" },
    heroImage: {
      src: "/images/services/electrical-inst.png",
      alt: "Custom industrial PLC and flow computer control panel fabrication",
    },
    stats: [
      { value: "IEC 61439", label: "Panel Compliance", note: "UL 508A Design Standards" },
      { value: "50°C+ GCC", label: "Thermal Derating", note: "Tropicalized Enclosures" },
      { value: "Flow Panels", label: "Fiscal Metering", note: "Dual-Stream & Prover Racks" },
      { value: "100% FAT", label: "Witness Tested", note: "Full Point-to-Point Check" },
    ],
    overview: {
      eyebrow: "Cabinet Engineering & Assembly",
      heading: "Tropicalized Control & Flow Computer Panels Tested Under Simulated Load",
      paragraphs: [
        "High ambient temperatures, corrosive coastal humidity, and fine desert dust across Kuwait and UAE industrial zones demand disciplined thermal derating, IP54–IP66 sealing, and clean segregate-wiring layout.",
        "In our dedicated panel assembly shop, we design and build PLC control cabinets, redundant custody flow computer panels (Omni, Emerson, Krohne, Spirit), IS barrier marshalling cabinets, and telemetry panels — every cabinet undergoes 100% continuity, megger, power-up, and witnessed FAT simulation prior to dispatch.",
      ],
      checklist: [
        "Custom PLC, RIO, Marshalling, and Custody Flow Computer Panels",
        "AutoCAD / EPLAN electrical schematics, BOM, GA & heat dissipation calculations",
        "Intrinsic Safety (Ex ia / IS barriers) segregation and earthing busbars",
        "Color-coded ferruled wiring and full witnessed Factory Acceptance Testing (FAT)",
      ],
    },
    capabilities: {
      eyebrow: "Panel Portfolio",
      title: "Engineered Enclosures & System Integration",
      columns: 3,
      items: [
        { title: "PLC & RIO Control Cabinets", category: "IEC 61439", description: "Redundant power supplies, UPS backup, cooling fans/AC units, and structured patch panels.", icon: Boxes },
        { title: "Flow Computer & Metering Panels", category: "Custody Transfer", description: "Pre-wired fiscal computers, prover interface relays, barrier racks, and front HMI displays.", icon: Gauge },
        { title: "Witnessed Signal FAT", category: "Quality Verification", description: "Injected 4–20mA / pulse / HART tests validating every terminal block prior to shipping.", icon: CheckCircle2 },
      ],
    },
    industriesServed: pickIndustries(EIGHT_CORE_INDUSTRIES),
    relatedServices: {
      eyebrow: "Related Engineering",
      title: "Panel-to-Site Execution",
      items: [
        { slug: "flow-computer-configuration", label: "Flow Computer Configuration", description: "Configure computers inside fiscal metering panels." },
        { slug: "pre-commissioning-loop-checking", label: "Pre-Commissioning & Loop Checks", description: "Field termination and I/O testing on site." },
        { slug: "new-installation-design-and-commissioning", label: "Engineering & Design", description: "SLD, GA, and wiring schematics." },
      ],
    },
    meta: {
      title: "Control Panel Building & System Integration (IEC 61439) | Texas Technical Services",
      description: "Custom PLC control panels, flow computer panels, marshalling racks, and witnessed FAT integrated to IEC 61439 across Kuwait and UAE.",
      alternates: { canonical: "/service/panel-building/" },
    },
    jsonLd: {
      serviceType: "Panel Building & System Integration",
      description: "Fabrication and witnessed FAT of custom PLC control panels, flow computer panels, and integrated automation systems.",
      areaServed: ["Kuwait", "UAE", "Saudi Arabia", "Qatar", "Oman", "Bahrain"],
    },
  },

  "pre-commissioning-loop-checking": {
    slug: "pre-commissioning-loop-checking",
    category: "Site & Commissioning Services",
    title: "Pre-Commissioning & Loop Checking",
    subtitle:
      "Structured cold and hot loop checks, complete DCS/PLC I/O point verification, interlock cause-and-effect execution, alarm validation, and Emergency Shutdown (ESD) testing.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Services", href: "/services/" },
      { label: "Industrial Automation", href: "/service/industrial-automation/" },
      { label: "Pre-Commissioning & Loop Checking" },
    ],
    primaryCta: { label: "Mobilize Loop Team", href: "/contacts/" },
    heroImage: {
      src: "/images/services/electrical.jpg",
      alt: "Field instrumentation pre-commissioning and loop checking engineers",
    },
    stats: [
      { value: "Cold & Hot", label: "Dual Verification", note: "Continuity to Powered Signal" },
      { value: "100% I/O", label: "DCS / PLC Matrix", note: "End-to-End Tag Sign-Off" },
      { value: "ESD / Trips", label: "Safety Interlocks", note: "Cause & Effect Proof" },
      { value: "Signed ITR", label: "Digital Dossiers", note: "MC-1 & IC-1 Completions" },
    ],
    overview: {
      eyebrow: "Mechanical Completion Readiness",
      heading: "De-Risking Plant Start-Up With Zero-Defect Loop Verification",
      paragraphs: [
        "Swapped two-wire leads, reversed thermocouple polarity, unscaled transmitter ranges, or missed ESD interlock contacts stall plant start-up during critical turnaround windows.",
        "Our multi-discipline pre-commissioning engineers work methodically from field junction box to central DCS/PLC console — executing insulation resistance tests (cold checks) and live 4–20mA / HART / pulse injection (hot loop checks) across every tag, alarm threshold, trip setpoint, and ESD final element.",
      ],
      checklist: [
        "Cold loop checks: point-to-point bell-out, shield continuity, megger & gland inspection",
        "Hot loop checks: powered signal injection verifying zero/50%/100% scaling on HMI",
        "DCS & PLC I/O matrix verification including digital input status & output stroking",
        "Interlock, shutdown trip, alarm priority & Safety/ESD cause-and-effect testing",
      ],
    },
    capabilities: {
      eyebrow: "Testing Matrix",
      title: "Pre-Commissioning & Loop Disciplines",
      columns: 3,
      items: [
        { title: "Cold & Hot Loop Checking", category: "Field-to-HMI", description: "Verifies cable tagging, marshalling cross-wiring, and transmitter engineering units.", icon: Activity },
        { title: "Interlock, Trip & Alarm Tests", category: "Logic Validation", description: "Confirms every high/low alarm, voting gate (2oo3), and trip action matches Cause & Effect.", icon: ClipboardCheck },
        { title: "ESD & Valve Stroke Checks", category: "Safety Verification", description: "Times fail-safe shutdown solenoid actuation and limit-switch feedback end-to-end.", icon: ShieldCheck },
      ],
    },
    industriesServed: pickIndustries(EIGHT_CORE_INDUSTRIES),
    relatedServices: {
      eyebrow: "Turnkey Sequence",
      title: "From Installation to Live Start-Up",
      items: [
        { slug: "electrical-instrumentation-works", label: "Installation & Supervision", description: "Field E&I hook-up, cabling & tubing." },
        { slug: "commissioning-and-start-up-support", label: "Commissioning & Start-Up", description: "SAT, PID tuning & live production handover." },
        { slug: "instrument-calibration", label: "Instrument Calibration", description: "Pre-install bench calibration of field transmitters." },
      ],
    },
    meta: {
      title: "Pre-Commissioning & Loop Checking Services | Texas Technical Services",
      description: "Cold and hot loop checking, DCS/PLC I/O verification, interlock/trip testing, alarm validation, and ESD cause-and-effect testing across the GCC.",
      alternates: { canonical: "/service/pre-commissioning-loop-checking/" },
    },
    jsonLd: {
      serviceType: "Pre-Commissioning & Loop Checking",
      description: "Cold and hot loop checking, DCS/PLC I/O verification, and ESD safety interlock testing.",
      areaServed: ["Kuwait", "UAE", "Saudi Arabia", "Qatar", "Oman", "Bahrain"],
    },
  },

  "instrument-calibration": {
    slug: "instrument-calibration",
    category: "Site & Commissioning Services",
    title: "Instrument Calibration",
    subtitle:
      "Accredited bench and in-situ field calibration for process pressure, temperature, level, and online analytical instruments.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Services", href: "/services/" },
      { label: "Industrial Automation", href: "/service/industrial-automation/" },
      { label: "Instrument Calibration" },
    ],
    primaryCta: { label: "Schedule Instrument Calibration", href: "/contacts/" },
    heroImage: {
      src: "/images/services/calibration.jpg",
      alt: "Process pressure, temperature, level and analyzer calibration",
    },
    stats: [
      { value: "P · T · L · A", label: "Multi-Variable", note: "Pressure, Temp, Level, Analytical" },
      { value: "HART / FF", label: "Smart Transmitters", note: "Digital Trim & Scaling" },
      { value: "Bench / Site", label: "Flexible Execution", note: "Turnaround & Routine" },
      { value: "Traceable", label: "NIST / ISO", note: "Certified Reference Calibrators" },
    ],
    overview: {
      eyebrow: "Process Instrumentation Metrology",
      heading: "Ensuring Fiscal & Safety Transmitter Accuracy Across Every Process Variable",
      paragraphs: [
        "Accurate mass, density, and energy accounting — along with tight process safety margins — relies on more than flowmeters alone. Even a 0.5°C temperature error or 0.2 bar pressure drift introduces measurable compensation error in gas and LNG custody calculations.",
        "Our field calibration technicians test, trim, and certify differential/gauge pressure transmitters, RTDs, thermocouples, radar/guided-wave level instruments, switches, and continuous gas/liquid analyzers using certified deadweight testers, dry-well blocks, and precision multi-function calibrators.",
      ],
      checklist: [
        "Pressure & DP transmitter calibration (deadweight & pneumatic/hydraulic pumps)",
        "Temperature sensors (Pt100 RTDs, thermocouples & thermowell transmitters)",
        "Level transmitters (radar, ultrasonic, displacer, DP tank gauging)",
        "Analytical sensors (pH, conductivity, DO, H2S, moisture & gas analyzers)",
      ],
    },
    capabilities: {
      eyebrow: "Calibration Scope",
      title: "Four Core Process Variables Covered",
      columns: 4,
      items: [
        { title: "Pressure & DP", category: "Bar / PSI", description: "Deadweight and digital reference testing from vacuum to high-pressure wellheads.", icon: Gauge },
        { title: "Temperature", category: "RTD & T/C", description: "Dry-block & bath verification eliminating fiscal density compensation offset.", icon: Activity },
        { title: "Level", category: "Radar & DP", description: "Zero/span calibration for separators, surge drums, and tank farms.", icon: Sliders },
        { title: "Analytical", category: "Span & Zero Gas", description: "Certified calibration gases and buffer solutions for online CEMS and analyzers.", icon: Settings },
      ],
    },
    industriesServed: pickIndustries(EIGHT_CORE_INDUSTRIES),
    relatedServices: {
      eyebrow: "Related Calibration",
      title: "Complete Plant Calibration Services",
      items: [
        { slug: "flow-meter-calibration", label: "Accredited Flow Meter Calibration", description: "ISO 17025 calibration for liquid flowmeters." },
        { slug: "diaphragm-seal-filling", label: "Diaphragm Seal Filling", description: "Capillary seal filling for pressure transmitters." },
        { slug: "pre-commissioning-loop-checking", label: "Pre-Commissioning & Loop Checks", description: "Verify calibrated signals through to DCS/SCADA." },
      ],
    },
    meta: {
      title: "Process Instrument Calibration (Pressure, Temp, Level, Analytical) | TTS",
      description: "Field and bench calibration for pressure, temperature, level, and analytical process instrumentation across Kuwait and GCC industrial facilities.",
      alternates: { canonical: "/service/instrument-calibration/" },
    },
    jsonLd: {
      serviceType: "Instrument Calibration",
      description: "Calibration of pressure, temperature, level, and analytical process instruments.",
      areaServed: ["Kuwait", "UAE", "Saudi Arabia", "Qatar", "Oman", "Bahrain"],
    },
  },

  "ergonomic-study-iso-11064": {
    slug: "ergonomic-study-iso-11064",
    category: "Site & Commissioning Services",
    title: "Ergonomic Study (ISO 11064)",
    subtitle:
      "Comprehensive human-factors control room engineering: spatial layout, video-wall sightlines, reach envelopes, ambient lighting, acoustics, and operator workload assessment.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Services", href: "/services/" },
      { label: "Turnkey Control Rooms", href: "/solutions/turnkey-control-rooms/" },
      { label: "Ergonomic Study (ISO 11064)" },
    ],
    primaryCta: { label: "Commission ISO 11064 Study", href: "/contacts/" },
    secondaryCta: { label: "Turnkey Control Rooms", href: "/solutions/turnkey-control-rooms/" },
    heroImage: {
      src: "/about/overview-control-room.jpg",
      alt: "ISO 11064 ergonomic control room layout and operator sightline study",
    },
    stats: [
      { value: "ISO 11064", label: "Parts 1–7 Aligned", note: "Control Center Design" },
      { value: "Sightlines", label: "2D / 3D Verification", note: "Zero Video-Wall Glare" },
      { value: "5th–95th %", label: "Anthropometric Fit", note: "Sit-Stand Reach Envelopes" },
      { value: "IEQ Audited", label: "Lux & dBA Control", note: "Lighting & Acoustics Study" },
    ],
    overview: {
      eyebrow: "Human Factors Engineering",
      heading: "Designing 24/7 Control Environments That Reduce Fatigue & Human Error",
      paragraphs: [
        "High-consequence central control rooms (CCRs), aviation fuel dispatch centers, and power load control centers fail their operators when screens wash out under overhead glare, HVAC noise elevates cognitive stress, or console geometry strains the neck across 12-hour shifts.",
        "Our ISO 11064 specialists evaluate and certify architectural layouts, 3D viewing-cone sightlines, anthropometric reach envelopes, indirect anti-glare lighting curves, reverberation acoustics, and operator alarm/task workload distribution.",
      ],
      checklist: [
        "ISO 11064 functional adjacency & control room zoning layout studies",
        "Primary/secondary operator sightline cones to multi-screen video walls",
        "5th–95th percentile anthropometric reach envelopes & sit-stand clearances",
        "Controlled indirect lighting (lux/glare), NC/dBA acoustics & workload balancing",
      ],
      image: {
        src: "/about/control-room.jpg",
        alt: "24/7 ergonomic console arrangement in central control room",
      },
      badge: { title: "ISO 11064", subtitle: "Human Factors Certified" },
    },
    capabilities: {
      eyebrow: "Six Study Pillars",
      title: "Human-Factors Verification Parameters",
      columns: 3,
      items: [
        { title: "Layout & Adjacency Analysis", category: "ISO 11064 Pt. 3", description: "Optimizes shift handover flow, crisis collaboration zones, and acoustic isolation.", icon: Layers },
        { title: "Sightlines & Reach Envelopes", category: "ISO 11064 Pt. 4", description: "3D CAD checks confirming crisp vertical/horizontal viewing angles without neck strain.", icon: Monitor },
        { title: "Lighting, Acoustics & Workload", category: "ISO 11064 Pt. 6", description: "Eliminates screen reflections, reduces reverberation, and balances alarm/task load.", icon: ShieldCheck },
      ],
    },
    industriesServed: pickIndustries(["oil-gas", "power-plant", "utilities", "security-public-safety", "aviation-fuel"]),
    relatedServices: {
      eyebrow: "Turnkey Continuation",
      title: "From Ergonomic Study to Lifecycle Care",
      items: [
        { slug: "control-room-lifecycle-services", label: "Control Room Lifecycle Services", description: "Ongoing MAC, tech refresh & 10-year warranty." },
        { slug: "scada-hmi-development", label: "SCADA & HMI Development", description: "Align operator UI graphics with ergonomic room lighting." },
        { slug: "panel-building", label: "Panel Building & Integration", description: "Auxiliary marshalling & console power racks." },
      ],
    },
    meta: {
      title: "ISO 11064 Control Room Ergonomic Study | Texas Technical Services",
      description: "ISO 11064 control room human-factors engineering covering room layout, sightlines, reach envelopes, lighting, acoustics, and operator workload across GCC.",
      alternates: { canonical: "/service/ergonomic-study-iso-11064/" },
    },
    jsonLd: {
      serviceType: "Control Room Ergonomic Study (ISO 11064)",
      description: "ISO 11064 control room human-factors engineering study covering layout, sightlines, reach, lighting, acoustics, and workload.",
      areaServed: ["Kuwait", "UAE", "Saudi Arabia", "Qatar", "Oman", "Bahrain"],
    },
  },
};
