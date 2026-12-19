import {
  Activity,
  Award,
  CheckCircle2,
  ClipboardCheck,
  Cpu,
  Gauge,
  Layers,
  Settings,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import type { ServicePageData } from "@/components/v3/service/types";
import { CUSTODY_FLOW_INDUSTRIES, EIGHT_CORE_INDUSTRIES, pickIndustries } from "./services-industries";

type ServicePatch = Partial<Omit<ServicePageData, "overview" | "meta">> & {
  overviewPatch?: Partial<NonNullable<ServicePageData["overview"]>>;
  extraChecklist?: string[];
  metaPatch?: Partial<ServicePageData["meta"]>;
};

const SERVICE_UPDATES: Record<string, ServicePatch> = {
  "metering-control-system-integration": {
    industriesServed: pickIndustries(CUSTODY_FLOW_INDUSTRIES),
    comparisonBlog: {
      title: "TEXAFLOW: TTS Supervisory Custody Metering Control Platform",
      href: "/solutions/texaflow/",
    },
    process: {
      eyebrow: "Turnkey Execution",
      title: "How We Integrate Metering Control Systems",
      steps: [
        { stepNumber: 1, title: "Control Philosophy & FDS", description: "Define batching sequences, flow computer comms, prover interlocks, and TEXAFLOW supervisory specs." },
        { stepNumber: 2, title: "Panel & PLC / SCADA Build", description: "Fabricate IEC 61439 metering cabinets and program redundant PLC, HMI, and fiscal reporting." },
        { stepNumber: 3, title: "Witnessed Dynamic FAT", description: "Simulate pulse/mass inputs, proving sequences, and API MPMS Ch. 21 audit trails prior to dispatch." },
        { stepNumber: 4, title: "SAT & Proving Handover", description: "Site tie-in, loop verification, live proving validation, and operator handover." },
      ],
    },
  },
  "upgrade-of-metering-control-system": {
    title: "Metering Control System Upgrade",
    industriesServed: pickIndustries(CUSTODY_FLOW_INDUSTRIES),
    comparisonBlog: {
      title: "Explore TEXAFLOW Supervisory Upgrade & Flow Computer Hardware",
      href: "/solutions/texaflow/",
    },
    relatedServices: {
      eyebrow: "Related Upgrades",
      title: "Connected Flow & Upgrade Services",
      items: [
        { slug: "flow-computer-configuration", label: "Flow Computer Configuration", description: "API MPMS Ch. 21, AGA & OIML configuration and flow computer replacement." },
        { slug: "metering-control-system-integration", label: "Metering Control System Integration", description: "Turnkey TEXAFLOW supervisory SCADA integration." },
        { slug: "software-support-upgrades", label: "Software Support & Upgrades", description: "Ongoing SCADA, PLC & flow computer firmware updates." },
      ],
    },
    metaPatch: {
      title: "Metering Control System Upgrade | Texas Technical Services",
    },
  },
  "flow-computer-configuration": {
    industriesServed: pickIndustries([...CUSTODY_FLOW_INDUSTRIES, "power-plant"]),
    comparisonBlog: {
      title: "Explore Industrial Flow Computer Hardware Solutions",
      href: "/portfolio/flow-computer/",
    },
  },
  "repair-upgrades-for-helical-flow-meters": {
    title: "Helical Flow Meter Repair & Upgrades",
    industriesServed: pickIndustries(CUSTODY_FLOW_INDUSTRIES),
    comparisonBlog: {
      title: "Explore Faure Herman Helical Flow Meter Product Family (TZN / TLM)",
      href: "/portfolio/helical-tzn/",
    },
    process: {
      eyebrow: "Workshop & Field Repair",
      title: "Helical Meter Overhaul & Restoration Process",
      steps: [
        { stepNumber: 1, title: "As-Found Inspection", description: "Pre-repair clearance checks, rotor balance inspection, and fault mode documentation." },
        { stepNumber: 2, title: "OEM Component Rebuild", description: "Replace helical bearings, pick-ups, shafts, and O-rings with genuine OEM kits." },
        { stepNumber: 3, title: "Electronics & Pickup Tuning", description: "Upgrade pre-amplifiers and pulse detection to current noise-immune standards." },
        { stepNumber: 4, title: "Calibration Verification", description: "As-left ISO 17025 lab or mobile prover validation with certified K-factor table." },
      ],
    },
    metaPatch: {
      title: "Helical Flow Meter Repair & Upgrades | Texas Technical Services",
    },
  },
  "audits-and-specialized-consultancy": {
    title: "Metering Audits & Specialized Consultancy",
    industriesServed: pickIndustries(CUSTODY_FLOW_INDUSTRIES),
    process: {
      eyebrow: "Audit Methodology",
      title: "Custody Metering Audit Execution",
      steps: [
        { stepNumber: 1, title: "Documentation & P&ID Review", description: "Audit flow computer setup, calibration certificates, and API MPMS / OIML compliance." },
        { stepNumber: 2, title: "Physical Skid & Loop Inspection", description: "Inspect valve leakage, prover switches, thermowells, and pressure tapping health." },
        { stepNumber: 3, title: "Gap Matrix & Uncertainty Check", description: "Quantify fiscal risk exposure and compile prioritized corrective engineering recommendations." },
      ],
    },
    metaPatch: {
      title: "Metering Audits & Specialized Consultancy | Texas Technical Services",
    },
  },
  "validation-and-uncertainty-calculations": {
    industriesServed: pickIndustries(CUSTODY_FLOW_INDUSTRIES),
  },
  "metering-expert-services": {
    industriesServed: pickIndustries(CUSTODY_FLOW_INDUSTRIES),
    process: {
      eyebrow: "Field Engagement",
      title: "Specialist Engineer Mobilization",
      steps: [
        { stepNumber: 1, title: "Operational Scope Definition", description: "Align specialist custody engineer competency to terminal, pipeline, or offshore asset needs." },
        { stepNumber: 2, title: "On-Site Embedded Support", description: "Hands-on reconciliation, proving supervision, and daily fiscal loss elimination." },
        { stepNumber: 3, title: "Knowledge Transfer & Handover", description: "Deliver SOP updates and operator coaching before completion." },
      ],
    },
  },
  "flow-meter-calibration": {
    title: "Accredited Flow Meter Calibration",
    industriesServed: pickIndustries([...CUSTODY_FLOW_INDUSTRIES, "petrochemicals", "chemicals"]),
    stats: [
      { value: "ISO/IEC 17025", label: "COFRAC / ILAC", note: "Accreditation No. 2-1210" },
      { value: "Up to ±0.1%", label: "Calibration Accuracy", note: "Liquid Meters — All Brands" },
      { value: "Real Fluids", label: "Process Conditions", note: "Viscosity, Temp, Flow & Size" },
      { value: "On-Site + Lab", label: "Dual Capability", note: "France Lab & Mobile Provers" },
    ],
    extraChecklist: [
      "Accredited ISO/IEC 17025 (COFRAC / ILAC) liquid flowmeter calibration up to ±0.1% accuracy",
      "Real-conditions testing reproducing viscosity, temperature, flow rate, and pipe size",
    ],
    capabilities: {
      eyebrow: "Calibration Laboratory Disciplines",
      title: "Accredited Lab & Metrology Capabilities",
      description:
        "Complete ISO 17025 calibration, master meter traceability, prover waterdraw, and legal metrology consulting across all flowmeter brands.",
      columns: 3,
      items: [
        {
          title: "Real-Conditions Calibration",
          category: "Flow Calibration Lab",
          description:
            "Calibration with actual or viscosity-matched hydrocarbons reproducing field viscosity, temperature, flow rate, and pipe size.",
          href: "/service/real-conditions-calibration/",
          icon: Activity,
        },
        {
          title: "Master Meter Certification",
          category: "Flow Calibration Lab",
          description:
            "Certification and unbroken international traceability of reference master meters to primary standards.",
          href: "/service/master-meter-certification/",
          icon: Award,
        },
        {
          title: "Prover Loop Calibration",
          category: "Flow Calibration Lab",
          description:
            "Waterdraw base-volume certification (API MPMS Ch. 4.9) for bidirectional, unidirectional, and small-volume piston provers.",
          href: "/service/prover-loop-calibration/",
          icon: Gauge,
        },
        {
          title: "Meter Diagnostics & Profiling",
          category: "Flow Calibration Lab",
          description:
            "Performance verification, ISO 5168 uncertainty decomposition, and viscosity/temperature sensitivity studies.",
          href: "/service/meter-diagnostics-profiling/",
          icon: Layers,
        },
        {
          title: "Meter Sizing & Technology Selection",
          category: "Flow Calibration Lab",
          description:
            "Application engineering studies comparing technology, Reynolds regime, cavitation margin, and sizing.",
          href: "/service/meter-sizing-selection/",
          icon: Settings,
        },
        {
          title: "Legal Metrology Consulting",
          category: "Flow Calibration Lab",
          description:
            "Custody transfer compliance consulting under API MPMS, EU MID, and OIML R117 legal metrology frameworks.",
          href: "/service/legal-metrology-consulting/",
          icon: ClipboardCheck,
        },
        {
          title: "Meter Overhaul & Refurbishment",
          category: "Flow Calibration Lab",
          description:
            "Workshop repair, bearing/rotor refurbishment, firmware updates, and genuine OEM spare parts for all brands.",
          href: "/service/meter-overhaul-refurbishment/",
          icon: Wrench,
        },
        {
          title: "Digital Certificates & Test Reports",
          category: "Flow Calibration Lab",
          description:
            "Tamper-evident digital calibration certificates, as-found/as-left linearity curves, and audit documentation.",
          href: "/service/digital-certificates-test-reports/",
          icon: CheckCircle2,
        },
        {
          title: "On-Site Meter Proving & Calibration",
          category: "Field Verification",
          description:
            "Mobile prover rigs and traceable master meters deployed directly to pipelines, refineries, and terminals.",
          href: "/service/on-site-meter-proving/",
          icon: ShieldCheck,
        },
      ],
    },
    metaPatch: {
      title: "Accredited Flow Meter Calibration (ISO 17025) | Texas Technical Services",
    },
  },
  "non-destructive-testing-ndt": {
    industriesServed: pickIndustries(EIGHT_CORE_INDUSTRIES),
  },
  "visual-inspection-vi": {
    industriesServed: pickIndustries(EIGHT_CORE_INDUSTRIES),
  },
  "liquid-penetrant-dye-penetrant-examination-pt": {
    industriesServed: pickIndustries(EIGHT_CORE_INDUSTRIES),
  },
  "magnetic-particle-inspection-mt": {
    industriesServed: pickIndustries(EIGHT_CORE_INDUSTRIES),
  },
  "radiographic-testing-rt": {
    industriesServed: pickIndustries(EIGHT_CORE_INDUSTRIES),
  },
  "ultrasonic-testing-ut": {
    industriesServed: pickIndustries(EIGHT_CORE_INDUSTRIES),
  },
  "phased-array-ultrasonic-testing": {
    title: "Phased Array Ultrasonic Testing (PAUT)",
    industriesServed: pickIndustries(EIGHT_CORE_INDUSTRIES),
    metaPatch: {
      title: "Phased Array Ultrasonic Testing (PAUT) | Texas Technical Services",
    },
  },
  "mechanical-testing": {
    industriesServed: pickIndustries(["oil-gas", "refinery", "petrochemicals", "power-plant", "metal-steel"]),
  },
  "tensile-test": {
    industriesServed: pickIndustries(["oil-gas", "refinery", "petrochemicals", "power-plant", "metal-steel"]),
  },
  "plant-automation": {
    title: "Control System Design & Implementation",
    industriesServed: pickIndustries([...EIGHT_CORE_INDUSTRIES, "manufacturing"]),
    metaPatch: {
      title: "Control System Design & Implementation | Texas Technical Services",
    },
  },
  "system-software-upgrade": {
    title: "Legacy System & SCADA Upgrades",
    industriesServed: pickIndustries(EIGHT_CORE_INDUSTRIES),
    metaPatch: {
      title: "Legacy System & SCADA Upgrades | Texas Technical Services",
    },
  },
  "new-installation-design-and-commissioning": {
    title: "Engineering & Design",
    industriesServed: pickIndustries(EIGHT_CORE_INDUSTRIES),
    metaPatch: {
      title: "Engineering & Design Services | Texas Technical Services",
    },
  },
  "electrical-instrumentation-works": {
    title: "Installation & Supervision",
    industriesServed: pickIndustries(EIGHT_CORE_INDUSTRIES),
    extraChecklist: [
      "Supply, installation supervision, and hook-up of field instruments, impulse tubing, and compression fittings",
      "Cable tray routing, ATEX gland termination, marshalling wiring & cold continuity tests",
    ],
    metaPatch: {
      title: "Installation & Supervision (Electrical & Instrumentation) | TTS",
    },
  },
  "commissioning-and-start-up-support": {
    title: "Commissioning & Start-Up",
    industriesServed: pickIndustries(EIGHT_CORE_INDUSTRIES),
    extraChecklist: [
      "Witnessed Factory Acceptance Testing (FAT) & Site Acceptance Testing (SAT)",
      "Start-up assistance, PID loop performance testing, and final signed handover documentation",
    ],
    relatedServices: {
      eyebrow: "Turnkey Continuity",
      title: "Connected Pre-Commissioning & Custody Support",
      items: [
        { slug: "pre-commissioning-loop-checking", label: "Pre-Commissioning & Loop Checking", description: "Cold/hot loop checks, I/O matrix, interlocks & ESD tests." },
        { slug: "commissioning-and-after-sales-support", label: "Metering Commissioning & After Sales", description: "Dedicated custody flow metering commissioning & proving." },
        { slug: "24-7-technical-support", label: "24/7 Technical Support", description: "Post-handover engineering callout in Kuwait & UAE." },
      ],
    },
    metaPatch: {
      title: "Commissioning & Start-Up Support (FAT / SAT) | Texas Technical Services",
    },
  },
  "commissioning-and-after-sales-support": {
    industriesServed: pickIndustries(CUSTODY_FLOW_INDUSTRIES),
    relatedServices: {
      eyebrow: "Related Lifecycle",
      title: "Automation Commissioning & 24/7 Support",
      items: [
        { slug: "commissioning-and-start-up-support", label: "Automation Commissioning & Start-Up", description: "Plant-wide PLC, DCS & SCADA FAT/SAT execution." },
        { slug: "24-7-technical-support", label: "24/7 Technical Support", description: "Kuwait & UAE rapid engineering callout." },
        { slug: "annual-maintenance-contracts", label: "Annual Maintenance Contracts", description: "Scheduled preventive metering care." },
      ],
    },
  },
  "advanced-training": {
    title: "Training — Operation & Maintenance",
    industriesServed: pickIndustries(EIGHT_CORE_INDUSTRIES),
    extraChecklist: [
      "Custody metering skid operation, flow computer audit trails & prover verification",
      "Multi-brand PLC/SCADA engineering, HMI alarms, analyzer & preventive maintenance training",
    ],
    capabilities: {
      eyebrow: "Curriculum Modules",
      title: "Operator & Engineer Training Tracks",
      columns: 3,
      items: [
        { title: "Custody Metering & Flow Computing", category: "Metering Systems", description: "Hands-on proving sequences, K-factor linearization, and API MPMS compliance.", icon: Gauge },
        { title: "PLC, SCADA & HMI Maintenance", category: "Automation Systems", description: "Fault diagnostics, alarm handling, and safe logic troubleshooting for plant engineers.", icon: Cpu },
        { title: "Analyzers & Preventive Safety", category: "Field Instrumentation", description: "Calibration gases, loop checking, and CEMS sample conditioning upkeep.", icon: ShieldCheck },
      ],
    },
    metaPatch: {
      title: "Industrial Operation & Maintenance Training | Texas Technical Services",
    },
  },
  "genuine-spare-parts": {
    industriesServed: pickIndustries(EIGHT_CORE_INDUSTRIES),
    overviewPatch: {
      heading: "Genuine OEM Spares Across Flowmeters, Metering Skids, Controls & Analyzers",
    },
    extraChecklist: [
      "Genuine helical turbine, ultrasonic & Coriolis rotors, bearings, transducers & seal kits",
      "Metering skid valve internals, prover spheres, detector switches & flow computer modules",
      "PLC CPUs, I/O cards, power supplies & HMI panels across OEM automation ecosystems",
      "Online CEMS/gas analyzer cells, pumps, sample conditioning filters & field sensors",
    ],
    capabilities: {
      eyebrow: "Multi-Discipline OEM Inventory",
      title: "Factory-Certified Spare Parts Categories",
      columns: 4,
      items: [
        { title: "Flowmeters & Metering Skids", category: "Metrology Spares", description: "Rotors, pick-ups, ultrasonic transducers, prover spheres, and 4-way diverter seals.", icon: Gauge },
        { title: "PLC & Control Systems", category: "Automation Hardware", description: "Certified processor modules, communication cards, IS barriers, and UPS packs.", icon: Cpu },
        { title: "CEMS & Process Analyzers", category: "Analytical Parts", description: "Sensor benches, sample pumps, permeation dryers, and heated sample lines.", icon: Activity },
        { title: "Field Instrumentation & Sensors", category: "Plant Transmitters", description: "Factory transmitters, radar modules, diaphragm seal assemblies, and calibration gases.", icon: Wrench },
      ],
    },
  },
};

export function applyServiceUpdates(data: ServicePageData): ServicePageData {
  const patch = SERVICE_UPDATES[data.slug];
  if (!patch) return data;

  const mergedOverview = patch.overviewPatch || patch.extraChecklist
    ? {
        ...(data.overview || { heading: data.title, paragraphs: [data.subtitle] }),
        ...(patch.overviewPatch || {}),
        checklist: Array.from(
          new Set([
            ...(data.overview?.checklist || []),
            ...(patch.extraChecklist || []),
          ])
        ),
      }
    : data.overview;

  return {
    ...data,
    ...patch,
    overview: mergedOverview,
    meta: {
      ...data.meta,
      ...(patch.metaPatch || {}),
    },
  };
}
