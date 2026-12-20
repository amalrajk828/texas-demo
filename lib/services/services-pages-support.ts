import {
  Activity,
  Award,
  Boxes,
  CheckCircle2,
  Clock,
  Cpu,
  Droplets,
  Gauge,
  Headphones,
  Layers,
  Radio,
  RefreshCw,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import type { ServicePageData } from "@/components/v3/service/types";
import { CUSTODY_FLOW_INDUSTRIES, EIGHT_CORE_INDUSTRIES, pickIndustries } from "./services-industries";

export const SUPPORT_LIFECYCLE_NEW_PAGES: Record<string, ServicePageData> = {
  "24-7-technical-support": {
    slug: "24-7-technical-support",
    category: "Support & Training",
    title: "24/7 Technical Support",
    subtitle:
      "Round-the-clock on-site and remote local engineering support stationed in Ahmadi (Kuwait) and Dubai (UAE) for metering, SCADA, analyzers, and control systems.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Services", href: "/services/" },
      { label: "Support & Training" },
      { label: "24/7 Technical Support" },
    ],
    primaryCta: { label: "Request Emergency Support", href: "/contacts/" },
    heroImage: {
      src: "/images/services/commissioning.png",
      alt: "24/7 field and remote technical support engineers in Kuwait and UAE",
    },
    stats: [
      { value: "24 / 7 / 365", label: "Helpdesk & Callout", note: "Continuous Coverage" },
      { value: "Kuwait & UAE", label: "Local Engineering Bases", note: "Ahmadi & Dubai Offices" },
      { value: "Direct Access", label: "Senior Specialists", note: "PLC, Flow & Analyzer Engineers" },
      { value: "SLA Backed", label: "Escalation Tiers", note: "Contract & On-Demand" },
    ],
    overview: {
      eyebrow: "Regional Field Presence",
      heading: "Fast In-Region Engineering Response Without Overseas Time-Zone Delays",
      paragraphs: [
        "When a custody transfer tanker loading batch stalls or a plant PLC rack faults at 02:00 AM, waiting on overseas vendor support shifts operational losses into thousands of barrels of delayed export.",
        "With local specialist engineering hubs in East Ahmadi, Kuwait and Al Garhoud, Dubai (UAE), Texas Technical Services delivers immediate phone/VPN troubleshooting backed by rapid physical site mobilization across the Gulf.",
      ],
      checklist: [
        "Resident flow metering, PLC/SCADA, and CEMS/analyzer troubleshooters in Kuwait & UAE",
        "Secure remote VPN / read-only diagnostics where permitted by plant OT policies",
        "Urgent spare part mobilization from local regional buffer stock",
        "Custom SLA response response-time commitments tailored per client site",
      ],
    },
    capabilities: {
      eyebrow: "Support Tiers",
      title: "Multi-Discipline Support Coverage",
      columns: 3,
      items: [
        { title: "Emergency Field Callout", category: "Kuwait & UAE", description: "On-site fault isolation, card swapping, transmitter zeroing, and restart recovery.", icon: Clock },
        { title: "Remote Diagnostic Desk", category: "Phone & VPN", description: "Live fault code interpretation for flow computers, PLCs, and analyzer loops.", icon: Headphones },
        { title: "Shut-Down & Turnaround Standby", category: "Planned Outages", description: "Dedicated site engineers standing by through restart and synchronization windows.", icon: Wrench },
      ],
    },
    industriesServed: pickIndustries(EIGHT_CORE_INDUSTRIES),
    relatedServices: {
      eyebrow: "Lifecycle Programs",
      title: "Proactive Maintenance & Contracts",
      items: [
        { slug: "annual-maintenance-contracts", label: "Annual Maintenance Contracts (AMC)", description: "Scheduled preventive maintenance with guaranteed response times." },
        { slug: "remote-monitoring", label: "Remote Monitoring", description: "Proactive health alerts before faults trigger shutdowns." },
        { slug: "genuine-spare-parts", label: "Genuine Spare Parts", description: "Regional OEM spares backing rapid emergency repair." },
      ],
    },
    meta: {
      title: "24/7 Local Technical Support in Kuwait & UAE | Texas Technical Services",
      description: "24/7 on-site and remote technical support across Kuwait and UAE for custody metering skids, PLC/SCADA control systems, and industrial analyzers.",
      alternates: { canonical: "/service/24-7-technical-support/" },
    },
    jsonLd: {
      serviceType: "24/7 Technical Support",
      description: "Local 24/7 engineering and emergency technical support in Kuwait and UAE.",
      areaServed: ["Kuwait", "UAE", "Saudi Arabia", "Qatar", "Oman", "Bahrain"],
    },
  },

  "software-support-upgrades": {
    slug: "software-support-upgrades",
    category: "Support & Training",
    title: "Software Support & Upgrades",
    subtitle:
      "Lifecycle software maintenance, cybersecurity firmware updates, OS migrations, and version upgrades for SCADA hosts, PLCs, HMIs, and fiscal flow computers.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Services", href: "/services/" },
      { label: "Support & Training" },
      { label: "Software Support & Upgrades" },
    ],
    primaryCta: { label: "Plan Software Upgrade", href: "/contacts/" },
    heroImage: {
      src: "/images/services/flow-computer.png",
      alt: "SCADA, PLC and fiscal flow computer firmware and software upgrade",
    },
    stats: [
      { value: "SCADA / PLC", label: "Control Software", note: "Patch & Version Updates" },
      { value: "Flow Comp.", label: "Metrological Firmware", note: "API / AGA Standard Sync" },
      { value: "Verified", label: "Regression Tested", note: "Zero Logic / Tag Loss" },
      { value: "IEC 62443", label: "Cyber Hardening", note: "Backup & Recovery Plans" },
    ],
    overview: {
      eyebrow: "Software Lifecycle",
      heading: "Keeping Critical Control & Metering Software Current, Secure & Auditable",
      paragraphs: [
        "Unsupported Windows workstations running legacy SCADA runtimes, unpatched flow computer firmware, or mismatched PLC engineering software versions create severe cybersecurity exposure and spare-part lock-ins.",
        "We manage controlled firmware upgrades and software migrations across TEXAFLOW, Omni/Emerson flow computers, ICONICS, Siemens, Rockwell, and Mitsubishi suites — with full pre-upgrade configuration backups and parallel sandbox verification.",
      ],
      checklist: [
        "Flow computer firmware upgrades, API table revisions & K-factor parameter migration",
        "SCADA runtime, historian database, and Windows OS modernization upgrades",
        "PLC firmware updates and multi-vendor project archive consolidation",
        "Automated golden-image backups & disaster-recovery documentation",
      ],
    },
    capabilities: {
      eyebrow: "Upgrade Scope",
      title: "Software & Firmware Maintenance Pillars",
      columns: 3,
      items: [
        { title: "Flow Computer Firmware", category: "Fiscal Compliance", description: "Updates calculation blocks, Modbus maps, and MID/OIML audit-log firmware.", icon: Gauge },
        { title: "SCADA & HMI Version Upgrades", category: "Visualization", description: "Clean migration of graphics, alarms, and SQL historians without runtime gaps.", icon: Cpu },
        { title: "PLC Firmware & Patching", category: "Controller Health", description: "Non-disruptive CPU/ethernet card firmware validation during maintenance windows.", icon: RefreshCw },
      ],
    },
    industriesServed: pickIndustries(EIGHT_CORE_INDUSTRIES),
    relatedServices: {
      eyebrow: "Related Upgrades",
      title: "Control & SCADA Modernization",
      items: [
        { slug: "system-software-upgrade", label: "Legacy System & SCADA Upgrades", description: "Full hardware and software legacy migrations." },
        { slug: "upgrade-of-metering-control-system", label: "Metering Control System Upgrade", description: "Upgrade custody metering computers and PLCs." },
        { slug: "24-7-technical-support", label: "24/7 Technical Support", description: "Continuous phone & on-site support." },
      ],
    },
    meta: {
      title: "SCADA, PLC & Flow Computer Software Support & Upgrades | TTS",
      description: "Software support, cybersecurity patching, firmware updates, and version upgrades for SCADA, PLC, and custody flow computers across Kuwait & GCC.",
      alternates: { canonical: "/service/software-support-upgrades/" },
    },
    jsonLd: {
      serviceType: "Software Support & Upgrades",
      description: "SCADA, PLC, and flow computer software support, firmware updates, and version upgrades.",
      areaServed: ["Kuwait", "UAE", "Saudi Arabia", "Qatar", "Oman", "Bahrain"],
    },
  },

  "prover-drive-retrofit": {
    slug: "prover-drive-retrofit",
    category: "Spare Parts & Repair",
    title: "Prover Drive Retrofit",
    subtitle:
      "Modernization of legacy small-volume piston and bidirectional sphere prover drives, optical detector switches, 4-way diverter actuators, and digital control consoles.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Services", href: "/services/" },
      { label: "Spare Parts & Repair" },
      { label: "Prover Drive Retrofit" },
    ],
    primaryCta: { label: "Evaluate Prover Retrofit", href: "/contacts/" },
    heroImage: {
      src: "/images/services/Banc-Calibr.jpg",
      alt: "Modernized small volume prover hydraulic drive and control retrofit",
    },
    stats: [
      { value: "Meter Eng.", label: "Authorized Partner", note: "Genuine Drive Systems" },
      { value: "50%+ Saved", label: "Vs Full Replacement", note: "Keep Existing Prover Barrel" },
      { value: "Optical", label: "Detector Upgrade", note: "Zero-Drift Repeatability" },
      { value: "ATEX / Ex", label: "Zone Rated", note: "Hazardous Area Controls" },
    ],
    overview: {
      eyebrow: "Prover Life Extension",
      heading: "Upgrade Legacy Prover Mechanics & Controls Without Cutting Main Pipework",
      paragraphs: [
        "Many terminal and pipeline provers sit on structurally sound, chrome-plated measurement barrels while suffering failures from obsolete hydraulic power units, proprietary servo amplifiers, leaking poppet actuators, or corroded detector switches.",
        "Through our authorized Meter Engineers partnership and control engineering team, we retrofit modern variable-speed drives, optical detector switches, seals, 4-way diverter valves, and modern PLC/HMI prover controllers directly onto existing frames — followed by fresh API MPMS Ch. 4 waterdraw certification.",
      ],
      checklist: [
        "Legacy hydraulic/pneumatic & electric drive assembly replacement",
        "High-precision optical piston / sphere detector switch retrofits",
        "4-way diverter valve actuators, sphere inflation pumps & piston seals",
        "Modern hazardous-area PLC prover control panel + TEXAFLOW / FC interface",
      ],
    },
    capabilities: {
      eyebrow: "Retrofit Components",
      title: "Mechanical, Drive & Control Modernization",
      columns: 3,
      items: [
        { title: "Drive & Hydraulic Unit Upgrade", category: "Motion Control", description: "Replaces discontinued drives with modern VFDs, HPU manifolds, and nitrogen accumulators.", icon: Wrench },
        { title: "Detector Switches & Seals", category: "Metering Precision", description: "Restores sub-millisecond timing edge stability across piston and sphere runs.", icon: Gauge },
        { title: "Controller & Flow Interface", category: "Automation Sync", description: "Modernizes pulse interpolation and double-chronometry to current flow computers.", icon: Cpu },
      ],
    },
    industriesServed: pickIndustries(CUSTODY_FLOW_INDUSTRIES),
    relatedServices: {
      eyebrow: "Proving Services",
      title: "Post-Retrofit Verification & Spares",
      items: [
        { slug: "prover-loop-calibration", label: "Prover Loop Calibration", description: "API MPMS Ch. 4 waterdraw recertification after retrofit." },
        { slug: "on-site-meter-proving", label: "On-Site Meter Proving", description: "Full prover loop run verification under operating flow." },
        { slug: "genuine-spare-parts", label: "Genuine Spare Parts", description: "Prover spheres, seals, poppet kits & switches." },
      ],
    },
    meta: {
      title: "Prover Drive System Retrofit | Texas Technical Services",
      description: "Retrofit legacy meter prover drives, optical switches, 4-way diverter valves, and controls while extending existing prover barrel life in the GCC.",
      alternates: { canonical: "/service/prover-drive-retrofit/" },
    },
    jsonLd: {
      serviceType: "Prover Drive Retrofit",
      description: "Upgrade of legacy prover drive systems, switches, valves, and control panels to modern standards.",
      areaServed: ["Kuwait", "UAE", "Saudi Arabia", "Qatar", "Oman", "Bahrain"],
    },
  },

  "diaphragm-seal-filling": {
    slug: "diaphragm-seal-filling",
    category: "Spare Parts & Repair",
    title: "Diaphragm Seal Filling",
    subtitle:
      "Precision vacuum evacuation, degassing, calibrated capillary fluid filling, and leak-integrity verification of diaphragm seal assemblies for corrosive and high-temperature service.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Services", href: "/services/" },
      { label: "Spare Parts & Repair" },
      { label: "Diaphragm Seal Filling" },
    ],
    primaryCta: { label: "Request Seal Assembly", href: "/contacts/" },
    heroImage: {
      src: "/images/services/calibration.jpg",
      alt: "Vacuum diaphragm seal filling and capillary transmitter assembly",
    },
    stats: [
      { value: "Vacuum", label: "Micro-Torr Evac", note: "Bubble-Free Capillary Fill" },
      { value: "Silicone / Halo", label: "Process Fluids", note: "High-Temp & Oxygen Safe" },
      { value: "DP & Gauge", label: "All Transmitter Types", note: "Flanged, Extended & Pancakes" },
      { value: "Zero Trim", label: "Post-Fill Test", note: "Pressure & Thermal Check" },
    ],
    overview: {
      eyebrow: "Capillary Seal Workshop",
      heading: "Bubble-Free Vacuum Filling Preventing Thermal Zero Shift & Transmitter Lag",
      paragraphs: [
        "Even microscopic air pockets trapped inside a diaphragm seal capillary introduce severe zero shift under desert afternoon ambient swings and cause sluggish differential pressure level response on sour or viscous vessels.",
        "Our workshop executes deep multi-stage vacuum degassing and precision fill fluid injection across silicone, high-temperature synthetic, and inert halocarbon (chlorotrifluoroethylene) fill oils — matching custom exotic metallurgy diaphragms to any OEM pressure or DP transmitter.",
      ],
      checklist: [
        "Custom welding, flushing ring integration, and remote capillary assembly",
        "High-vacuum moisture removal & degassed fill fluid injection",
        "Compatibility across SS316L, Hastelloy C-276, Monel, Tantalum & PTFE diaphragms",
        "End-to-end post-fill zero trim, temperature stability, and proof leak check",
      ],
    },
    capabilities: {
      eyebrow: "Fill Fluids & Execution",
      title: "Diaphragm Seal Filling & Assembly Scope",
      columns: 3,
      items: [
        { title: "Deep Vacuum Evacuation", category: "Zero Air Pockets", description: "Eliminates residual air and moisture vapor inside capillary tubes and seal chambers.", icon: Droplets },
        { title: "Application-Matched Fill Oils", category: "Thermal & Safety", description: "Standard silicone DC200, high-temp Syltherm/DC704, food-grade, and halocarbon oils.", icon: Layers },
        { title: "Rebuild & Calibration Verification", category: "QA Handover", description: "Matches filled transmitter + seal system with full 5-point bench calibration.", icon: CheckCircle2 },
      ],
    },
    industriesServed: pickIndustries(["oil-gas", "refinery", "petrochemicals", "chemicals"]),
    relatedServices: {
      eyebrow: "Connected Services",
      title: "Related Instrumentation Services",
      items: [
        { slug: "instrument-calibration", label: "Instrument Calibration", description: "Post-assembly calibration of filled DP/pressure transmitters." },
        { slug: "genuine-spare-parts", label: "Genuine Spare Parts", description: "Replacement capillary seals, gaskets, and flushing rings." },
        { slug: "electrical-instrumentation-works", label: "Installation & Supervision", description: "Field hook-up of sealed pressure instruments." },
      ],
    },
    meta: {
      title: "Diaphragm Seal Filling & Capillary Assembly | Texas Technical Services",
      description: "Vacuum diaphragm seal filling, capillary repair, and exotic-alloy transmitter assembly for oil & gas, refinery, petrochemical, and chemical plants.",
      alternates: { canonical: "/service/diaphragm-seal-filling/" },
    },
    jsonLd: {
      serviceType: "Diaphragm Seal Filling",
      description: "Vacuum filling, degassing, and assembly of diaphragm seal systems for industrial pressure transmitters.",
      areaServed: ["Kuwait", "UAE", "Saudi Arabia", "Qatar", "Oman", "Bahrain"],
    },
  },

  "annual-maintenance-contracts": {
    slug: "annual-maintenance-contracts",
    category: "Premium Options",
    title: "Annual Maintenance Contracts (AMC)",
    subtitle:
      "Multi-year preventive maintenance agreements guaranteeing scheduled meter proving, calibration health audits, spares readiness, and contracted SLA response times.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Services", href: "/services/" },
      { label: "Premium Options" },
      { label: "Annual Maintenance Contracts (AMC)" },
    ],
    primaryCta: { label: "Tailor an AMC Proposal", href: "/contacts/" },
    heroImage: {
      src: "/images/services/audits.png",
      alt: "Scheduled preventive maintenance contract inspection and calibration",
    },
    stats: [
      { value: "SLA Bound", label: "Guaranteed Response", note: "Agreed Callout Timelines" },
      { value: "Scheduled PM", label: "Planned Visits", note: "Monthly / Quarterly / Annual" },
      { value: "Priority", label: "Spare Reservation", note: "Zero Lead-Time Exposure" },
      { value: "OPEX Predictable", label: "Fixed Budgeting", note: "Consolidated Annual Care" },
    ],
    overview: {
      eyebrow: "Lifecycle Reliability Agreements",
      heading: "Prevent Unplanned Custody Outages With Structured Annual Asset Care",
      paragraphs: [
        "Reactive maintenance during emergency shutdowns costs exponentially more than planned preventive care — especially on fiscal metering skids, continuous emissions analyzers (CEMS), and safety PLCs.",
        "An Annual Maintenance Contract (AMC) with TTS schedules quarterly calibration verification, health audits, firmware hygiene, filter/sample-conditioning consumables replacement, and dedicated SLA-backed emergency callout response tailored to your operating plant criticality.",
      ],
      checklist: [
        "Custom preventive maintenance (PM) calendars for metering, PLC/SCADA & analyzers",
        "Scheduled meter factor audits, zero/span analyzer checks, and prover verifications",
        "Contractually agreed remote & on-site SLA emergency response windows",
        "Annual spare parts consumption forecasting and buffer stock management",
      ],
    },
    capabilities: {
      eyebrow: "Contract Coverage",
      title: "Included AMC Program Pillars",
      columns: 3,
      items: [
        { title: "Scheduled Preventive Visits", category: "Planned Care", description: "Routine physical inspections, signal health logs, and calibration trim checks.", icon: Clock },
        { title: "Priority Emergency SLAs", category: "Rapid Recovery", description: "Contracted escalation paths and guaranteed response commitments in Kuwait & UAE.", icon: ShieldCheck },
        { title: "Audit & Compliance Readiness", category: "Annual Reports", description: "Maintains unbroken calibration and maintenance histories for statutory audits.", icon: Award },
      ],
    },
    industriesServed: pickIndustries(EIGHT_CORE_INDUSTRIES),
    relatedServices: {
      eyebrow: "Complementary Support",
      title: "Pair AMC With Remote & On-Demand Care",
      items: [
        { slug: "24-7-technical-support", label: "24/7 Technical Support", description: "Round-the-clock regional helpdesk & field dispatch." },
        { slug: "remote-monitoring", label: "Remote Monitoring", description: "Continuous automated metering & SCADA anomaly detection." },
        { slug: "genuine-spare-parts", label: "Genuine Spare Parts", description: "Critical spares inventory backing AMC execution." },
      ],
    },
    meta: {
      title: "Annual Maintenance Contracts (AMC) | Texas Technical Services",
      description: "Preventive maintenance agreements (AMC) with defined SLA response times for flow metering skids, PLC/SCADA systems, and CEMS analyzers in Kuwait & GCC.",
      alternates: { canonical: "/service/annual-maintenance-contracts/" },
    },
    jsonLd: {
      serviceType: "Annual Maintenance Contracts (AMC)",
      description: "Planned preventive maintenance agreements with agreed SLA response times across GCC industries.",
      areaServed: ["Kuwait", "UAE", "Saudi Arabia", "Qatar", "Oman", "Bahrain"],
    },
  },

  "control-room-lifecycle-services": {
    slug: "control-room-lifecycle-services",
    category: "Premium Options",
    title: "Control Room Lifecycle Services",
    subtitle:
      "End-to-end 24/7 control center care: preventive console maintenance, technology refresh, Moves/Adds/Changes (MAC), expansion studies, and up to 10-year warranty support.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Services", href: "/services/" },
      { label: "Turnkey Control Rooms", href: "/solutions/turnkey-control-rooms/" },
      { label: "Control Room Lifecycle Services" },
    ],
    primaryCta: { label: "Plan Control Room Care", href: "/contacts/" },
    secondaryCta: { label: "ISO 11064 Ergonomic Study", href: "/service/ergonomic-study-iso-11064/" },
    heroImage: {
      src: "/about/control-room.jpg",
      alt: "Turnkey technical control room consoles, video walls and lifecycle support",
    },
    stats: [
      { value: "10 Years", label: "Warranty Support", note: "Console Structural Guarantee" },
      { value: "MAC Care", label: "Moves / Adds / Changes", note: "Reconfiguration Without Downtime" },
      { value: "Tech Refresh", label: "KVM & Video Walls", note: "Monitor Arm & Lift Updates" },
      { value: "Scalable", label: "Expansion Studies", note: "Future Operator Bays" },
    ],
    overview: {
      eyebrow: "Sustained Command Center Availability",
      heading: "Protecting Your Control Room Investment Across a 10+ Year Horizon",
      paragraphs: [
        "Control room consoles operate 24 hours a day, 365 days a year — far longer than a single generation of KVM extenders, video wall displays, or SCADA thin clients.",
        "Our Control Room Lifecycle program ensures your command center stays mechanically fault-free and technologically agile without disrupting active operations: covering console hardware upkeep under up to 10-year structural warranty, clean cable-tray KVM refreshes, seamless Moves/Adds/Changes (MAC), and expansion layouts for new plant units.",
      ],
      checklist: [
        "Preventive & on-request mechanical maintenance for heavy-duty sit-stand consoles",
        "Up to 10-year console warranty coverage & structural spare components",
        "Technology refresh: KVM matrices, ultra-wide monitors, wireless chargers & video walls",
        "MAC Services (Moves, Adds & Changes) plus control center expansion studies",
      ],
    },
    capabilities: {
      eyebrow: "Lifecycle Pillars",
      title: "Maintenance, Refresh, MAC & Expansion",
      columns: 4,
      items: [
        { title: "Maintenance Support", category: "On Request / Scheduled", description: "Checks motorized sit-stand columns, task lights, acoustic panels, and cooling fans.", icon: Wrench },
        { title: "Up to 10-Year Warranty", category: "Structural Security", description: "Backed warranty coverage for heavy steel frames, extruded rails, and work surfaces.", icon: Award },
        { title: "Technology Refresh", category: "AV / KVM Upgrades", description: "Integrates next-gen curved monitors and IP KVM over existing console power rails.", icon: RefreshCw },
        { title: "MAC & Expansion Studies", category: "Operational Agility", description: "Reconfigures operator bays cleanly as plant capacity or staffing models grow.", icon: Layers },
      ],
    },
    industriesServed: pickIndustries(["oil-gas", "power-plant", "utilities", "security-public-safety"]),
    relatedServices: {
      eyebrow: "Control Room Ecosystem",
      title: "Complete Control Room Engineering",
      items: [
        { slug: "ergonomic-study-iso-11064", label: "Ergonomic Study (ISO 11064)", description: "Sightlines, reach envelopes, lighting & acoustics." },
        { slug: "scada-hmi-development", label: "SCADA & HMI Development", description: "High-performance multi-screen operator displays." },
        { slug: "annual-maintenance-contracts", label: "Annual Maintenance Contracts", description: "Bundled SLA preventive maintenance coverage." },
      ],
    },
    meta: {
      title: "Control Room Lifecycle Services (10-Year Warranty & MAC) | TTS",
      description: "Control room lifecycle maintenance, technology refresh, Moves/Adds/Changes (MAC), expansion studies, and up to 10-year warranty support across GCC.",
      alternates: { canonical: "/service/control-room-lifecycle-services/" },
    },
    jsonLd: {
      serviceType: "Control Room Lifecycle Services",
      description: "Maintenance, technology refresh, MAC services, expansion studies, and up to 10-year warranty support for control rooms.",
      areaServed: ["Kuwait", "UAE", "Saudi Arabia", "Qatar", "Oman", "Bahrain"],
    },
  },

  "remote-monitoring": {
    slug: "remote-monitoring",
    category: "Premium Options",
    title: "Remote Monitoring",
    subtitle:
      "Uninterrupted remote diagnostics uniting TEXAFLOW metering supervision and Ewon / PLC industrial SCADA telemetry across unmanned skids, pipelines, and utility stations.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Services", href: "/services/" },
      { label: "Premium Options" },
      { label: "Remote Monitoring" },
    ],
    primaryCta: { label: "Deploy Remote Monitoring", href: "/contacts/" },
    secondaryCta: { label: "Explore TEXAFLOW Platform", href: "/solutions/texaflow/" },
    heroImage: {
      src: "/images/services/DigitalOilAndGas-1 (1).webp",
      alt: "Unified remote monitoring dashboard for custody metering and SCADA",
    },
    stats: [
      { value: "2-in-1 Scope", label: "Metering + SCADA", note: "TEXAFLOW & PLC Telemetry" },
      { value: "Secure VPN", label: "HMS Ewon Gateways", note: "OT Firewall Aligned" },
      { value: "Proactive", label: "Health Alerts", note: "Drift, SOS & Drive Alarms" },
      { value: "Multi-Site", label: "Unmanned Assets", note: "Pipelines & Booster Stations" },
    ],
    overview: {
      eyebrow: "Connected Operational Visibility",
      heading: "Unifying Custody Metering Diagnostics & Distributed SCADA Telemetry",
      paragraphs: [
        "Remote booster stations, unmanned pipeline block-valve skids, desalination outstations, and multi-site loading depots suffer costly delays when fault diagnostics wait until scheduled technician visits.",
        "We unite both our TEXAFLOW metering supervisory software and HMS Ewon / secure OT telemetry gateways into a single coherent remote monitoring architecture — enabling engineering leads to monitor flow computer K-factor drifts, ultrasonic path SNR warnings, PLC diagnostics, and alarm trends securely in real time.",
      ],
      checklist: [
        "Remote health & calibration drift visibility for custody flow meters and flow computers",
        "Encrypted industrial gateway integration (HMS Ewon VPN & cellular/fiber RTUs)",
        "Automated SMS/email exception alerts on path failure, differential pressure or trip",
        "Multi-station dashboard aggregation across pipeline, power, water, and utility networks",
      ],
    },
    capabilities: {
      eyebrow: "Monitoring Architecture",
      title: "Metering & Automation Remote Capabilities",
      columns: 3,
      items: [
        { title: "Custody Metering Telemetry", category: "TEXAFLOW Integration", description: "Tracks live meter factors, prover runs, chromatograph CV shifts, and Ch. 21 alarms.", icon: Gauge },
        { title: "Distributed PLC & RTU Watch", category: "SCADA / Ewon", description: "Monitors remote pumping skids, VFDs, and analyzers via read-only OT-safe tunnels.", icon: Radio },
        { title: "Predictive Anomaly Alerts", category: "Early Warning", description: "Flags baseline deviation, valve leakage, or transmitter drift before batch loss.", icon: Activity },
      ],
    },
    industriesServed: pickIndustries(["oil-gas", "pipelines", "power-plant", "water-treatment", "utilities"]),
    relatedServices: {
      eyebrow: "Related Systems",
      title: "Telemetry, Support & Lifecycle",
      items: [
        { slug: "metering-control-system-integration", label: "Metering Control Integration", description: "TEXAFLOW supervisory skid integration." },
        { slug: "scada-hmi-development", label: "SCADA & HMI Development", description: "Central control visualization & alarm rationalization." },
        { slug: "24-7-technical-support", label: "24/7 Technical Support", description: "Backed by live on-call engineers in Kuwait & UAE." },
      ],
    },
    meta: {
      title: "Remote Monitoring for Metering & Automation | Texas Technical Services",
      description: "Unified remote monitoring of custody metering skids (TEXAFLOW) and PLC/SCADA automation assets across GCC pipelines, water, power, and oil & gas.",
      alternates: { canonical: "/service/remote-monitoring/" },
    },
    jsonLd: {
      serviceType: "Remote Monitoring",
      description: "Unified remote monitoring and diagnostics for custody metering and industrial SCADA automation systems.",
      areaServed: ["Kuwait", "UAE", "Saudi Arabia", "Qatar", "Oman", "Bahrain"],
    },
  },
};
