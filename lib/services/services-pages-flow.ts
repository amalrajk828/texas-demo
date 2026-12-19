import {
  Activity,
  Award,
  CheckCircle2,
  ClipboardCheck,
  Cpu,
  FileCheck,
  Gauge,
  Layers,
  Settings,
  ShieldCheck,
  Sliders,
  Wrench,
} from "lucide-react";
import type { ServicePageData } from "@/components/v3/service/types";
import { CUSTODY_FLOW_INDUSTRIES, pickIndustries } from "./services-industries";

export const FLOW_NEW_SERVICE_PAGES: Record<string, ServicePageData> = {
  "on-site-meter-proving": {
    slug: "on-site-meter-proving",
    category: "Flow Measurement Services",
    title: "On-Site Meter Proving & Calibration",
    subtitle:
      "Mobile prover rigs and traceable master meter verification across live hydrocarbon pipelines, tank farms, loading gantries, and aviation hydrant networks in Kuwait and the GCC without interrupting operations.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Services", href: "/services/" },
      { label: "Flow Measurement", href: "/service/flow-measurement-solutions/" },
      { label: "On-Site Meter Proving & Calibration" },
    ],
    primaryCta: { label: "Schedule On-Site Proving", href: "/contacts/" },
    secondaryCta: { label: "Accredited Lab Calibration", href: "/service/flow-meter-calibration/" },
    heroImage: {
      src: "/images/services/calibration.jpg",
      alt: "On-site flow meter proving and calibration rig in field service",
    },
    stats: [
      { value: "±0.02%", label: "Prover Repeatability", note: "API MPMS Ch. 4 Compliant" },
      { value: "Mobile", label: "Field Prover Fleet", note: "Kuwait & GCC Mobilization" },
      { value: "All Brands", label: "Meter Compatibility", note: "Turbine, Coriolis, Ultrasonic, PD" },
      { value: "Zero Downtime", label: "Live Inline Proving", note: "Under Operating Conditions" },
    ],
    overview: {
      eyebrow: "Field Verification Scope",
      heading: "Traceable Field Proving Under Real Operating Conditions",
      paragraphs: [
        "Custody transfer and fiscal allocation flowmeters experience real-world viscosity shifts, pressure variations, and wax or particulate buildup that cannot always wait for laboratory removal. Texas Technical Services deploys certified mobile compact provers and traceable master meter skids directly to gathering centers, export terminals, refineries, and airport jet fuel hydrants.",
        "Every proving run establishes updated K-factors or meter factors (MF) directly against international standards (API MPMS Chapter 4 and OIML R117) while witnessing stability across normal operating flow rates.",
      ],
      checklist: [
        "Truck-mounted compact piston and bi-directional sphere prover deployments",
        "Traceable helical turbine and Coriolis master meter reference skids",
        "Direct K-factor linearization and meter factor entry into fiscal flow computers",
        "Witnessed statutory proving with customs and third-party auditors",
        "Full waterdraw and baseline repeatability verification checks",
        "Integrated TEXAFLOW and legacy flow computer proving sequence testing",
      ],
      image: {
        src: "/images/services/Banc-Calibr.jpg",
        alt: "Prover loop and calibration test manifold",
      },
      badge: { title: "FIELD PROVING", subtitle: "API MPMS Ch. 4 Certified" },
    },
    capabilities: {
      eyebrow: "Proving Disciplines",
      title: "Mobile & Inline Proving Capabilities",
      description:
        "Comprehensive field verification protocols tailored for custody transfer liquid and gas metering stations.",
      columns: 3,
      items: [
        {
          title: "Mobile Prover Rig Dispatch",
          category: "Field Mobilization",
          description:
            "Rapid deployment of trailer- and skid-mounted compact piston or pipe provers directly to manifold connections at terminals and gathering centers.",
          icon: Gauge,
        },
        {
          title: "Master Meter Transfer Proving",
          category: "Traceable Reference",
          description:
            "Temporary series tie-in of ISO 17025 certified helical turbine or Coriolis master meters to verify duty meters at actual line velocity.",
          icon: ShieldCheck,
        },
        {
          title: "Linearity & Repeatability Audits",
          category: "API MPMS Ch. 4.8",
          description:
            "Multi-pass proving runs verifying 0.02% or tighter repeatability and generating multi-point flow computer linearization tables.",
          icon: Activity,
        },
      ],
    },
    process: {
      eyebrow: "Execution Workflow",
      title: "How On-Site Proving Is Executed",
      steps: [
        { stepNumber: 1, title: "Site & Tie-In Readiness", description: "Verify block-and-bleed prover connections, vent/drain safety, and fluid compatibility." },
        { stepNumber: 2, title: "Thermal Stabilization", description: "Circulate process fluid until temperature and pressure equilibrate within API limits." },
        { stepNumber: 3, title: "Multi-Run Proving", description: "Execute consecutive proving passes checking pulse count repeatability across target rates." },
        { stepNumber: 4, title: "MF Update & Sign-Off", description: "Commit approved meter factors to the flow computer and issue witnessed proving reports." },
      ],
    },
    specifications: {
      eyebrow: "Proving Standards",
      title: "On-Site Proving Technical Parameters",
      rows: [
        { parameter: "Governing Standards", value: "API MPMS Ch. 4.2, 4.5, 4.8 / OIML R117", notes: "Provers & Master Meters" },
        { parameter: "Repeatability Criteria", value: "≤ ±0.02% (compact) / ±0.05% (master)", notes: "5 consecutive runs typical" },
        { parameter: "Compatible Technologies", value: "Helical Turbine, PD, Coriolis, Ultrasonic", notes: "Pulse & HART/Modbus output" },
        { parameter: "Reporting Output", value: "As-Found / As-Left Meter Factor Certificate", notes: "Signed by field metrology engineer" },
      ],
    },
    industriesServed: pickIndustries(CUSTODY_FLOW_INDUSTRIES),
    relatedServices: {
      eyebrow: "Connected Services",
      title: "Related Calibration & Metering Services",
      items: [
        { slug: "flow-meter-calibration", label: "Accredited Flow Meter Calibration", description: "ISO 17025 lab calibration across all brands." },
        { slug: "prover-loop-calibration", label: "Prover Loop Calibration", description: "Waterdraw base-volume certification for fixed and mobile provers." },
        { slug: "master-meter-certification", label: "Master Meter Certification", description: "Traceable certification of reference master meters." },
      ],
    },
    faq: [
      {
        q: "Can meters be proved without stopping crude or product loading?",
        a: "Yes. Using dedicated prover headers and double-block-and-bleed valves, our mobile prover or master meter skid runs in series with the duty meter under live operating flow and pressure.",
      },
      {
        q: "What is the difference between on-site proving and lab calibration?",
        a: "On-site proving establishes your meter factor under exact pipeline viscosity, temperature, and piping configuration, whereas ISO 17025 laboratory calibration characterizes the sensor across full turndown on controlled hydrocarbon test benches.",
      },
    ],
    meta: {
      title: "On-Site Meter Proving & Calibration | Texas Technical Services",
      description:
        "Mobile prover rigs and traceable master meter verification for custody transfer flowmeters across Kuwait and GCC pipelines, terminals, refineries, and aviation fuel systems.",
      alternates: { canonical: "/service/on-site-meter-proving/" },
    },
    jsonLd: {
      serviceType: "On-Site Meter Proving & Calibration",
      description: "On-site verification of custody transfer flow meters with mobile provers and traceable references across Kuwait and the GCC.",
      areaServed: ["Kuwait", "UAE", "Saudi Arabia", "Qatar", "Oman", "Bahrain"],
    },
  },

  "real-conditions-calibration": {
    slug: "real-conditions-calibration",
    category: "Flow Calibration Laboratory",
    title: "Real-Conditions Calibration",
    subtitle:
      "Calibration performed with actual process fluids or viscosity-matched hydrocarbons reproducing exact field viscosity, temperature, flow rate, and pipe size.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Services", href: "/services/" },
      { label: "Flow Calibration Lab", href: "/service/flow-meter-calibration/" },
      { label: "Real-Conditions Calibration" },
    ],
    primaryCta: { label: "Request Real-Fluid Testing", href: "/contacts/" },
    secondaryCta: { label: "ISO 17025 Lab Overview", href: "/service/flow-meter-calibration/" },
    heroImage: {
      src: "/images/services/flow-measurement.jpg",
      alt: "Real-conditions hydrocarbon flow calibration test bench",
    },
    stats: [
      { value: "Viscosity", label: "Matched Fluid Profile", note: "0.5 to 500+ cSt Ranges" },
      { value: "Temperature", label: "Controlled Conditioning", note: "Thermal Loop Stability" },
      { value: "Full Flow", label: "Exact Field Rates", note: "Minimum to Peak Turndown" },
      { value: "Pipe Spool", label: "Matched Geometry", note: "Actual Upstream/Downstream Runs" },
    ],
    overview: {
      eyebrow: "Fluid Simulation",
      heading: "Eliminating Water-Calibration Bias on Hydrocarbon Custody Meters",
      paragraphs: [
        "Standard water calibration fails to capture Reynolds number transitions, boundary-layer effects, and rotor slip encountered when metering heavy crude oils, bitumen, naphtha, or chilled jet fuel. Our real-conditions calibration benches condition test hydrocarbons to match your actual fluid viscosity, operating temperature, mass/volumetric flow rate, and pipeline nominal bore.",
        "By calibrating with your complete metering spool (upstream straightener + meter run + downstream section), installation distortion errors are directly captured in the final K-factor curve.",
      ],
      checklist: [
        "Viscosity-matched mineral oils, solvents, diesel, and cryo/aviation surrogates",
        "Automated heat-exchanger loops holding exact field fluid temperature",
        "Full flow rate sweep reproducing minimum, nominal, and peak custody throughput",
        "Calibration with client-supplied upstream flow conditioners and spools",
      ],
      image: {
        src: "/images/services/Banc-Calibr.jpg",
        alt: "Multi-fluid calibration loop bench",
      },
      badge: { title: "REAL FLUIDS", subtitle: "Viscosity & Temp Controlled" },
    },
    capabilities: {
      eyebrow: "Test Matrix Parameters",
      title: "Four-Axis Process Replication",
      columns: 4,
      items: [
        { title: "Actual Fluid Viscosity", category: "cSt Matching", description: "Close kinematic viscosity reproduction matching crude, condensate, or heavy fuels.", icon: Activity },
        { title: "Controlled Temperature", category: "Thermal Conditioning", description: "Heated or chilled closed loops removing thermal expansion drift during runs.", icon: Settings },
        { title: "Full Flow Turndown", category: "Rate Replication", description: "6 to 10+ discrete flow rates covering start-up, steady, and peak loading.", icon: Gauge },
        { title: "Exact Pipe Size & Run", category: "Geometry Matching", description: "Testing on identical DN/ANSI spools including flow straighteners.", icon: Sliders },
      ],
    },
    process: {
      eyebrow: "Lab Methodology",
      title: "Real-Fluid Calibration Workflow",
      steps: [
        { stepNumber: 1, title: "Fluid & Spool Review", description: "Analyze customer crude assay, viscosity-temperature curve, and isometric drawings." },
        { stepNumber: 2, title: "Loop Conditioning", description: "Select matched hydrocarbon fluid and stabilize loop temperature and Reynolds target." },
        { stepNumber: 3, title: "Multi-Point Characterization", description: "Record pulse/mass/density behavior across exact operating flow envelope." },
        { stepNumber: 4, title: "K-Factor Curve Export", description: "Deliver linearity curve ready for flow computer universal viscosity curve (UVC) setup." },
      ],
    },
    specifications: {
      eyebrow: "Simulation Envelope",
      title: "Real-Conditions Test Capabilities",
      rows: [
        { parameter: "Controlled Variables", value: "Fluid Viscosity, Temperature, Flow Rate & Pipe Size", notes: "Customer-specified conditions" },
        { parameter: "Applicable Meters", value: "Helical Turbine, Coriolis, Ultrasonic, PD", notes: "Custody & allocation grade" },
        { parameter: "Traceability", value: "COFRAC / ILAC ISO/IEC 17025", notes: "Gravimetric & volumetric master banks" },
      ],
    },
    industriesServed: pickIndustries(CUSTODY_FLOW_INDUSTRIES),
    relatedServices: {
      eyebrow: "Related Calibration",
      title: "Complementary Lab & Diagnostic Services",
      items: [
        { slug: "flow-meter-calibration", label: "Accredited Flow Meter Calibration", description: "ISO 17025 accredited calibration laboratory." },
        { slug: "meter-diagnostics-profiling", label: "Meter Diagnostics & Profiling", description: "Viscosity and temperature sensitivity studies." },
        { slug: "flow-computer-configuration", label: "Flow Computer Configuration", description: "UVC and multi-point K-factor programming." },
      ],
    },
    faq: [
      {
        q: "Can we send our actual upstream flow conditioner and meter tube?",
        a: "Yes. Testing your flowmeter welded inside its actual upstream and downstream spool with flow conditioner eliminates installation effect offsets on site.",
      },
    ],
    meta: {
      title: "Real-Conditions Flow Meter Calibration | Texas Technical Services",
      description: "Flow meter calibration with actual or viscosity-matched fluids reproducing real viscosity, temperature, flow rate, and pipe size under ISO 17025.",
      alternates: { canonical: "/service/real-conditions-calibration/" },
    },
    jsonLd: {
      serviceType: "Real-Conditions Flow Meter Calibration",
      description: "Calibration with real process conditions reproducing viscosity, temperature, flow rate, and pipe geometry.",
      areaServed: ["Kuwait", "UAE", "Saudi Arabia", "Qatar", "Oman", "Bahrain"],
    },
  },

  "master-meter-certification": {
    slug: "master-meter-certification",
    category: "Flow Calibration Laboratory",
    title: "Master Meter Certification",
    subtitle:
      "Multi-point certification and unbroken international metrological traceability of reference master meters used in custody proving, fiscal verification, and terminal audits.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Services", href: "/services/" },
      { label: "Flow Calibration Lab", href: "/service/flow-meter-calibration/" },
      { label: "Master Meter Certification" },
    ],
    primaryCta: { label: "Certify Master Meter", href: "/contacts/" },
    heroImage: {
      src: "/images/services/metering-for-billing.jpg",
      alt: "Precision helical turbine master meter reference assembly",
    },
    stats: [
      { value: "ISO 17025", label: "Traceability Chain", note: "Unbroken Primary Standards" },
      { value: "≤ ±0.03%", label: "Repeatability Focus", note: "API MPMS Ch. 4.5" },
      { value: "TZN / TLM", label: "Helical & Coriolis", note: "Master Grade Selection" },
      { value: "Periodic", label: "Re-Certification Cycles", note: "Stability Tracking Over Time" },
    ],
    overview: {
      eyebrow: "Reference Standards",
      heading: "Safeguarding Your Secondary Proving Chain",
      paragraphs: [
        "When a terminal or pipeline uses a master meter to prove duty custody meters, every downstream barrel depends on the master meter's calibration stability and documented uncertainty chain.",
        "We certify portable and permanently installed master meters across multiple viscosity points and generate historical control charts comparing current vs. prior certification curves to detect drift before fiscal exposure occurs.",
      ],
      checklist: [
        "Certification compliant with API MPMS Chapter 4.5 (Master-Meter Provers)",
        "Long-term repeatability and drift trend analysis between recertification intervals",
        "Bearing health inspection and pre-calibration pulse verification",
        "Signed master meter factor certificates ready for NOC & customs audits",
      ],
    },
    capabilities: {
      eyebrow: "Certification Scope",
      title: "Master Meter Verification Deliverables",
      columns: 3,
      items: [
        { title: "Multi-Point Proving Curves", category: "Linearity", description: "High-density rate sweeps capturing subtle K-factor slope changes across operating turndown.", icon: Activity },
        { title: "Primary Mass & Volume Tie", category: "Traceability", description: "Direct linkage to COFRAC/ILAC primary gravimetric balances and volumetric provers.", icon: ShieldCheck },
        { title: "Drift & Uncertainty Budgets", category: "Audit Readiness", description: "Full ISO 5168 uncertainty statement quantifying master meter contribution during proving.", icon: FileCheck },
      ],
    },
    industriesServed: pickIndustries(CUSTODY_FLOW_INDUSTRIES),
    relatedServices: {
      eyebrow: "Related Services",
      title: "Complete Proving & Reference Suite",
      items: [
        { slug: "on-site-meter-proving", label: "On-Site Meter Proving", description: "Deploy certified master meters on live customer sites." },
        { slug: "prover-loop-calibration", label: "Prover Loop Calibration", description: "Waterdraw calibration for pipe and piston provers." },
        { slug: "validation-and-uncertainty-calculations", label: "Validation & Uncertainty", description: "Full GUM skid uncertainty calculations." },
      ],
    },
    meta: {
      title: "Master Meter Certification & Traceability | Texas Technical Services",
      description: "ISO 17025 traceable certification of custody master meters per API MPMS Chapter 4.5 for oil, gas, terminals, and aviation fuel proving.",
      alternates: { canonical: "/service/master-meter-certification/" },
    },
    jsonLd: {
      serviceType: "Master Meter Certification",
      description: "Certification and international traceability of custody reference master meters.",
      areaServed: ["Kuwait", "UAE", "Saudi Arabia", "Qatar", "Oman", "Bahrain"],
    },
  },

  "prover-loop-calibration": {
    slug: "prover-loop-calibration",
    category: "Flow Calibration Laboratory",
    title: "Prover Loop Calibration",
    subtitle:
      "Waterdraw base-volume calibration and API MPMS Chapter 4.9 certification for bidirectional sphere, unidirectional loop, and small-volume piston proving systems.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Services", href: "/services/" },
      { label: "Flow Calibration Lab", href: "/service/flow-meter-calibration/" },
      { label: "Prover Loop Calibration" },
    ],
    primaryCta: { label: "Book Waterdraw Calibration", href: "/contacts/" },
    heroImage: {
      src: "/images/services/Banc-Calibr.jpg",
      alt: "Bidirectional flow prover loop base volume calibration",
    },
    stats: [
      { value: "API Ch. 4.9", label: "Waterdraw Code", note: "Methods of Calibration" },
      { value: "Bi / Uni / SVP", label: "All Prover Types", note: "Sphere & Piston Systems" },
      { value: "NIST / COFRAC", label: "Test Measures", note: "Certified Seraphin Cans" },
      { value: "±0.02%", label: "Run Agreement", note: "Tight Base Volume Precision" },
    ],
    overview: {
      eyebrow: "Base Volume Determination",
      heading: "Establishing the Foundational Volume of Your Prover",
      paragraphs: [
        "Every custody meter factor proved by a displacement prover relies directly on the certified base volume (BPV) between detector switches. Temperature drift, sphere wear, piston seal bypass, or 4-way diverter valve seating issues directly corrupt every proven meter downstream.",
        "We perform full waterdraw calibration, diverter valve seal integrity checks, detector switch repeatability checks, and thermal/pressure steel-expansion corrections in full accordance with API MPMS Chapter 4.9.",
      ],
      checklist: [
        "Calibrated volumetric test measures & gravimetric waterdraw setup",
        "4-way diverter valve and plenum seal integrity differential tests",
        "Optical & mechanical detector switch alignment and repeatability checks",
        "Temperature/pressure CTS & CPS prover steel correction certificate issuance",
      ],
    },
    capabilities: {
      eyebrow: "Prover Systems Covered",
      title: "Prover Loop Calibration Services",
      columns: 3,
      items: [
        { title: "Bidirectional Sphere Provers", category: "Waterdraw BPV", description: "Left-to-right and right-to-left round-trip base volume determination and sphere sizing verification.", icon: Gauge },
        { title: "Small-Volume Piston Provers", category: "MagnaProve / SVPs", description: "High-resolution optical encoder stroke verification and poppet/seal integrity testing.", icon: Settings },
        { title: "Hardware Health & Retrofits", category: "Mechanical QA", description: "Inspection of switch stems, internal coatings, and drive electronics.", icon: Wrench, href: "/service/prover-drive-retrofit/" },
      ],
    },
    industriesServed: pickIndustries(CUSTODY_FLOW_INDUSTRIES),
    relatedServices: {
      eyebrow: "Proving Ecosystem",
      title: "Related Prover & Metrology Services",
      items: [
        { slug: "prover-drive-retrofit", label: "Prover Drive Retrofit", description: "Modernize legacy prover hydraulic drives and controls." },
        { slug: "on-site-meter-proving", label: "On-Site Meter Proving", description: "Live pipeline and terminal proving operations." },
        { slug: "master-meter-certification", label: "Master Meter Certification", description: "Traceable master meter proving curves." },
      ],
    },
    meta: {
      title: "Prover Loop Calibration & Waterdraw | Texas Technical Services",
      description: "API MPMS Ch. 4.9 waterdraw base-volume calibration for bidirectional, unidirectional, and small-volume piston provers across the GCC.",
      alternates: { canonical: "/service/prover-loop-calibration/" },
    },
    jsonLd: {
      serviceType: "Prover Loop Calibration",
      description: "Waterdraw calibration and API MPMS certification of custody prover loops.",
      areaServed: ["Kuwait", "UAE", "Saudi Arabia", "Qatar", "Oman", "Bahrain"],
    },
  },

  "meter-diagnostics-profiling": {
    slug: "meter-diagnostics-profiling",
    category: "Flow Calibration Laboratory",
    title: "Meter Diagnostics & Profiling",
    subtitle:
      "Deep-dive meter performance verification, ISO 5168 uncertainty analysis, and multi-regime viscosity and temperature effect studies for custody flowmeters.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Services", href: "/services/" },
      { label: "Flow Calibration Lab", href: "/service/flow-meter-calibration/" },
      { label: "Meter Diagnostics & Profiling" },
    ],
    primaryCta: { label: "Request Meter Profiling", href: "/contacts/" },
    heroImage: {
      src: "/images/services/validation.jpg",
      alt: "Flow meter diagnostics and performance curve profiling",
    },
    stats: [
      { value: "Reynolds Curve", label: "Viscosity Mapping", note: "Laminar-to-Turbulent Transition" },
      { value: "UVC / Strouhal", label: "Profile Extraction", note: "Multi-Viscosity Fitting" },
      { value: "Path / Signal", label: "Ultrasonic Health", note: "Gain, SNR & SOS Footprint" },
      { value: "Root Cause", label: "Drift Investigation", note: "Unaccounted Loss Audits" },
    ],
    overview: {
      eyebrow: "Performance Engineering",
      heading: "Diagnosing Unexplained Meter Shift Before Fiscal Dispute",
      paragraphs: [
        "When pipeline balance losses rise or batch repeatability deteriorates across seasonal temperature swings, a simple single-point check hides the root cause. Our diagnostic profiling maps meter factor sensitivity across Reynold numbers, fluid viscosity bands, and process temperatures.",
        "For helical turbine, ultrasonic, and Coriolis meters, we extract full transducer diagnostics (speed-of-sound footprints, drive gain, tube stiffness, and K-factor residuals) to separate mechanical wear from process fluid shifts.",
      ],
      checklist: [
        "Multi-viscosity K-factor characterization & Universal Viscosity Curve (UVC) fitting",
        "Ultrasonic path speed-of-sound, signal-to-noise (SNR), and swirl diagnostics",
        "Coriolis drive gain, sensor balance, and entrained-gas stability studies",
        "Bearing drag, rotor slippage, and cavitation onset failure analysis",
      ],
    },
    capabilities: {
      eyebrow: "Diagnostic Studies",
      title: "Profiling & Root-Cause Disciplines",
      columns: 3,
      items: [
        { title: "Viscosity & Temp Effect Studies", category: "Thermal & Fluid", description: "Quantifies meter factor shift across winter/summer crudes and API gravity swings.", icon: Activity },
        { title: "Uncertainty Decomposition", category: "ISO 5168 / GUM", description: "Pinpoints dominant error contributors across pulse resolution, P/T transmitters, and density.", icon: Layers },
        { title: "Failure & Wear Forensic Analysis", category: "Mechanical Health", description: "As-found benchmark followed by strip-down metallurgical/bearing evaluation.", icon: Wrench },
      ],
    },
    industriesServed: pickIndustries([...CUSTODY_FLOW_INDUSTRIES, "petrochemicals"]),
    relatedServices: {
      eyebrow: "Follow-On Actions",
      title: "Recommended Next Steps",
      items: [
        { slug: "real-conditions-calibration", label: "Real-Conditions Calibration", description: "Test under exact field viscosity & flow rates." },
        { slug: "meter-overhaul-refurbishment", label: "Meter Overhaul & Refurbishment", description: "Restore drifted meters to factory baseline." },
        { slug: "validation-and-uncertainty-calculations", label: "Validation & Uncertainty", description: "GUM skid uncertainty reporting." },
      ],
    },
    meta: {
      title: "Meter Diagnostics & Performance Profiling | Texas Technical Services",
      description: "Flow meter performance verification, viscosity and temperature sensitivity profiling, and root-cause uncertainty studies across GCC oil & gas.",
      alternates: { canonical: "/service/meter-diagnostics-profiling/" },
    },
    jsonLd: {
      serviceType: "Meter Diagnostics & Profiling",
      description: "Performance verification, uncertainty analysis, and viscosity/temperature effect profiling for flow meters.",
      areaServed: ["Kuwait", "UAE", "Saudi Arabia", "Qatar", "Oman", "Bahrain"],
    },
  },

  "meter-sizing-selection": {
    slug: "meter-sizing-selection",
    category: "Flow Calibration Laboratory",
    title: "Meter Sizing & Technology Selection",
    subtitle:
      "Independent application engineering studies evaluating Reynolds regime, cavitation margin, pressure drop, and custody accuracy to specify the ideal flowmeter technology and bore size.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Services", href: "/services/" },
      { label: "Flow Calibration Lab", href: "/service/flow-meter-calibration/" },
      { label: "Meter Sizing & Technology Selection" },
    ],
    primaryCta: { label: "Request Sizing Study", href: "/contacts/" },
    heroImage: {
      src: "/images/services/metering.png",
      alt: "Custody flow meter technology selection and hydraulic sizing",
    },
    stats: [
      { value: "Brand-Neutral", label: "Objective Selection", note: "Ultrasonic, Coriolis, Turbine, DP" },
      { value: "Hydraulic Calc", label: "ΔP & Cavitation", note: "Flash & Backpressure Check" },
      { value: "100:1", label: "Turndown Check", note: "Min / Normal / Max Envelope" },
      { value: "Codes Ready", label: "API / ISO / AGA", note: "Complete Datasheet Issue" },
    ],
    overview: {
      eyebrow: "Application Engineering",
      heading: "De-Risking Capital Metering Selection Before Procurement",
      paragraphs: [
        "Oversized meters lose linearity at low flow rates; undersized meters trigger high pressure drop, flashing, or erosion. Our metrology engineers run rigorous multi-regime sizing studies comparing helical turbine, Coriolis mass, multipass ultrasonic, PD, and DP primary elements against your complete process assay.",
        "Every sizing dossier provides clear line-velocity windows, straight-run / flow-conditioning space requirements, backpressure calculations, and expected fiscal uncertainty budgets.",
      ],
      checklist: [
        "Full min / normal / max Reynolds number and turndown comparison",
        "Vapor pressure, flashing, and minimum required backpressure calculations",
        "Straight pipe run optimization (ANSI B16.5 / API MPMS header layouts)",
        "ISA-TR20 / client requisition-ready meter datasheets & lifecycle TCO analysis",
      ],
    },
    capabilities: {
      eyebrow: "Selection Methodology",
      title: "Sizing & Selection Deliverables",
      columns: 3,
      items: [
        { title: "Technology Trade-Off Matrix", category: "Coriolis vs US vs Helical", description: "Objective scoring against fluid viscosity, suspended solids, wax, and fiscal tolerance.", icon: Sliders },
        { title: "Cavitation & Velocity Envelope", category: "Hydraulic Study", description: "Prevents rotor overspeeding, vapor breakout, and noisy low-flow operation.", icon: Activity },
        { title: "Skid Footprint & Straight-Run Study", category: "Piping Integration", description: "Evaluates flow conditioner sizing for compact onshore/offshore skids.", icon: Layers },
      ],
    },
    industriesServed: pickIndustries([...CUSTODY_FLOW_INDUSTRIES, "petrochemicals", "chemicals"]),
    relatedServices: {
      eyebrow: "Engineering Continuation",
      title: "From Selection to Delivery",
      items: [
        { slug: "new-installation-design-and-commissioning", label: "Engineering & Design", description: "Complete P&ID, GA, and detail skid engineering." },
        { slug: "flow-computer-configuration", label: "Flow Computer Configuration", description: "Configure selected meters into fiscal electronics." },
        { slug: "validation-and-uncertainty-calculations", label: "Validation & Uncertainty", description: "Prove design uncertainty before fabrication." },
      ],
    },
    meta: {
      title: "Meter Sizing & Technology Selection | Texas Technical Services",
      description: "Independent engineering application studies for flow meter sizing, cavitation checks, and technology selection across Oil & Gas, Chemicals, and Aviation Fuel.",
      alternates: { canonical: "/service/meter-sizing-selection/" },
    },
    jsonLd: {
      serviceType: "Meter Sizing & Technology Selection",
      description: "Application studies for custody and process flow meter sizing and technology selection.",
      areaServed: ["Kuwait", "UAE", "Saudi Arabia", "Qatar", "Oman", "Bahrain"],
    },
  },

  "legal-metrology-consulting": {
    slug: "legal-metrology-consulting",
    category: "Flow Calibration Laboratory",
    title: "Legal Metrology Consulting",
    subtitle:
      "Expert regulatory advisory guiding custody transfer stations, oil terminals, and pipeline operators through API MPMS, EU MID (2014/32/EU), and OIML R117 / R137 compliance.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Services", href: "/services/" },
      { label: "Flow Calibration Lab", href: "/service/flow-meter-calibration/" },
      { label: "Legal Metrology Consulting" },
    ],
    primaryCta: { label: "Consult Metrology Advisors", href: "/contacts/" },
    heroImage: {
      src: "/images/services/audits-1500x750-1.jpeg",
      alt: "Custody transfer legal metrology compliance review",
    },
    stats: [
      { value: "OIML R117", label: "Dynamic Liquids", note: "Accuracy Classes 0.3 & 0.5" },
      { value: "API MPMS", label: "Ch. 4, 5, 11, 21", note: "Electronic Audit Trails" },
      { value: "MID Ready", label: "Type Approval", note: "Module B + D / F Guidance" },
      { value: "Security", label: "Tamper Seals", note: "Physical & Digital Audits" },
    ],
    overview: {
      eyebrow: "Regulatory Compliance",
      heading: "Defensible Fiscal Measurement Under Statutory Audits",
      paragraphs: [
        "Operating custody transfer boundaries without aligned legal metrology compliance invites customs rejections, partner royalty disputes, and enforced terminal shutdowns. Our metrology consultants review hardware seals, API MPMS Ch. 21 event/alarm logs, air-eliminator performance, and metrological traceability before statutory inspectors arrive.",
        "We support both greenfield type-approval documentation packages and brownfield gap-closure upgrades across GCC national oil companies and independent storage terminals.",
      ],
      checklist: [
        "OIML R117 & OIML R137 gap assessments for liquid and gas measuring systems",
        "EU MID Measuring Instruments Directive compliance mapping",
        "API MPMS Ch. 21.1 / 21.2 audit trail, tamper-evident sealing & security review",
        "Pre-inspection documentation readiness dossiers for customs & third parties",
      ],
    },
    capabilities: {
      eyebrow: "Advisory Pillars",
      title: "Legal Metrology Consulting Services",
      columns: 3,
      items: [
        { title: "Regulatory Gap Audits", category: "API / OIML / MID", description: "Line-by-line review of skid mechanics, transmitters, and electronic registers.", icon: ClipboardCheck },
        { title: "Audit Trail & Seal Architecture", category: "Ch. 21 Compliance", description: "Configures non-resettable totalizers, metrological parameter locks, and event logs.", icon: ShieldCheck },
        { title: "Statutory Witness Preparation", category: "Authority Liaison", description: "Prepares test procedures and deviation justification packages for regulatory acceptance.", icon: Award },
      ],
    },
    industriesServed: pickIndustries(CUSTODY_FLOW_INDUSTRIES),
    relatedServices: {
      eyebrow: "Related Advisory",
      title: "Audits, Validation & Certification",
      items: [
        { slug: "audits-and-specialized-consultancy", label: "Metering Audits & Consultancy", description: "Full physical and electronic skid compliance auditing." },
        { slug: "validation-and-uncertainty-calculations", label: "Validation & Uncertainty", description: "GUM calculations supporting legal compliance." },
        { slug: "digital-certificates-test-reports", label: "Digital Certificates & Test Reports", description: "Tamper-evident electronic calibration records." },
      ],
    },
    meta: {
      title: "Legal Metrology Consulting (API MPMS, MID, OIML) | Texas Technical Services",
      description: "Custody transfer legal metrology compliance advisory covering API MPMS, OIML R117/R137, and EU MID requirements across Kuwait and GCC.",
      alternates: { canonical: "/service/legal-metrology-consulting/" },
    },
    jsonLd: {
      serviceType: "Legal Metrology Consulting",
      description: "Regulatory and legal metrology compliance consultancy under API MPMS, MID, and OIML standards.",
      areaServed: ["Kuwait", "UAE", "Saudi Arabia", "Qatar", "Oman", "Bahrain"],
    },
  },

  "meter-overhaul-refurbishment": {
    slug: "meter-overhaul-refurbishment",
    category: "Flow Calibration Laboratory",
    title: "Meter Overhaul & Refurbishment",
    subtitle:
      "Workshop mechanical overhaul, electronic refurbishment, firmware updates, and genuine spare parts restoration for all major custody and industrial flowmeter brands.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Services", href: "/services/" },
      { label: "Flow Calibration Lab", href: "/service/flow-meter-calibration/" },
      { label: "Meter Overhaul & Refurbishment" },
    ],
    primaryCta: { label: "Request Meter Overhaul", href: "/contacts/" },
    heroImage: {
      src: "/images/services/helical-repair.webp",
      alt: "Precision flow meter rotor overhaul and electronic refurbishment",
    },
    stats: [
      { value: "All Brands", label: "Multi-OEM Scope", note: "Turbine, Ultrasonic, Coriolis, PD" },
      { value: "Firmware", label: "Diagnostics & Updates", note: "Latest Metrology Releases" },
      { value: "OEM Spares", label: "Factory Parts", note: "Bearings, Transducers, Pickups" },
      { value: "As-Left Lab", label: "Post-Repair Calibration", note: "ISO 17025 Certified" },
    ],
    overview: {
      eyebrow: "Asset Life Extension",
      heading: "Restoring Aging Flowmeters to Factory Metrological Performance",
      paragraphs: [
        "Replacing complete flowmeter bodies during plant turnarounds leads to costly piping modifications and long procurement lead times. Our overhaul workshops strip, clean, NDT-inspect, rebuild, and update firmware across all major liquid and gas flowmeter brands.",
        "Every refurbished unit undergoes pressure/leak validation and fresh calibration testing before returning to site with full as-found and as-left documentation.",
      ],
      checklist: [
        "Complete strip-down, ultrasonic cleaning & internal dimensional checks",
        "Bearing, shaft, rotor, transducer, and seal replacement with genuine OEM parts",
        "Electronic transmitter replacement, board repair, and latest firmware updates",
        "Post-refurbishment hydrotest and traceable flow calibration verification",
      ],
    },
    capabilities: {
      eyebrow: "Overhaul Scope",
      title: "Mechanical, Electronic & Calibration Restoration",
      columns: 3,
      items: [
        { title: "Mechanical Rebuild", category: "Wetted Components", description: "Balances helical rotors, laps PD chambers, and replaces bearings/O-rings.", icon: Wrench },
        { title: "Transducer & Firmware Updates", category: "Electronics", description: "Refreshes pre-amps, ultrasonic crystals, and certified flow computer/meter firmware.", icon: Cpu },
        { title: "As-Found / As-Left Verification", category: "Post-Repair QA", description: "Follows every rebuild with documented calibration verification.", icon: CheckCircle2 },
      ],
    },
    industriesServed: pickIndustries(CUSTODY_FLOW_INDUSTRIES),
    relatedServices: {
      eyebrow: "Parts & Field Repair",
      title: "Related Maintenance & Parts Services",
      items: [
        { slug: "repair-upgrades-for-helical-flow-meters", label: "Helical Flow Meter Repair", description: "Specialized TZN/TLM helical meter engineering." },
        { slug: "genuine-spare-parts", label: "Genuine Spare Parts", description: "Factory-certified replacement components across all OEMs." },
        { slug: "flow-meter-calibration", label: "Accredited Flow Meter Calibration", description: "ISO 17025 re-calibration after overhaul." },
      ],
    },
    meta: {
      title: "Meter Overhaul, Refurbishment & Firmware Updates | Texas Technical Services",
      description: "Comprehensive flowmeter repair, mechanical refurbishment, firmware upgrades, and OEM spare parts restoration across all major meter brands.",
      alternates: { canonical: "/service/meter-overhaul-refurbishment/" },
    },
    jsonLd: {
      serviceType: "Meter Overhaul & Refurbishment",
      description: "Repair, mechanical refurbishment, firmware updates, and genuine spare parts restoration for flowmeters of all brands.",
      areaServed: ["Kuwait", "UAE", "Saudi Arabia", "Qatar", "Oman", "Bahrain"],
    },
  },

  "digital-certificates-test-reports": {
    slug: "digital-certificates-test-reports",
    category: "Flow Calibration Laboratory",
    title: "Digital Certificates & Test Reports",
    subtitle:
      "Tamper-evident digital calibration certificates, traceable as-found and as-left K-factor tables, uncertainty budgets, and audit-ready proving documentation.",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Services", href: "/services/" },
      { label: "Flow Calibration Lab", href: "/service/flow-meter-calibration/" },
      { label: "Digital Certificates & Test Reports" },
    ],
    primaryCta: { label: "Request Sample Certificate", href: "/contacts/" },
    heroImage: {
      src: "/images/services/commissioning.png",
      alt: "Digital calibration certificate and test report verification workflow",
    },
    stats: [
      { value: "As-Found / Left", label: "Dual Baseline", note: "Full Before & After Data" },
      { value: "COFRAC / ILAC", label: "Accredited Format", note: "ISO/IEC 17025 Compliant" },
      { value: "Uncertainty", label: "Point-by-Point", note: "Expanded Uncertainty (k=2)" },
      { value: "Archive Ready", label: "CSV / Signed PDF", note: "LIMS & CMMS Importable" },
    ],
    overview: {
      eyebrow: "Traceable Documentation",
      heading: "Audit-Proof Metrological Records Delivered Digitally",
      paragraphs: [
        "Paper test sheets get misplaced across turnarounds and lack structured linearity metadata needed by modern asset integrity systems. Our calibration workflows produce digitally signed PDF certificates alongside machine-readable linearization tables (flow rate, frequency, viscosity, Reynolds number, K-factor, and expanded uncertainty).",
        "Every certificate explicitly documents both As-Found (pre-adjustment) and As-Left condition plus unbroken traceability numbers for master meters, balances, thermometers, and pressure gauges.",
      ],
      checklist: [
        "Signed COFRAC / ILAC ISO 17025 accredited calibration certificates",
        "As-Found vs. As-Left comparison plots highlighting meter drift",
        "CSV/XML linearization curve files for rapid flow computer upload",
        "Full reference equipment traceability & validity expiry schedules",
      ],
    },
    capabilities: {
      eyebrow: "Report Contents",
      title: "Standardized Digital Deliverables",
      columns: 3,
      items: [
        { title: "As-Found & As-Left Curves", category: "Performance Plot", description: "Tabular and graphical error/K-factor plots across all tested flow rates.", icon: Activity },
        { title: "Expanded Uncertainty Matrix", category: "k=2 (95% CI)", description: "Transparent uncertainty figure reported at every test point.", icon: Layers },
        { title: "Proving & SAT Dossiers", category: "Field Handover", description: "Compiled commissioning, proving pass sheets, and witnessed sign-off packs.", icon: FileCheck },
      ],
    },
    industriesServed: pickIndustries(CUSTODY_FLOW_INDUSTRIES),
    relatedServices: {
      eyebrow: "Related Documentation",
      title: "Calibration & Legal Compliance",
      items: [
        { slug: "flow-meter-calibration", label: "Accredited Flow Meter Calibration", description: "ISO 17025 lab calibration generating certified reports." },
        { slug: "legal-metrology-consulting", label: "Legal Metrology Consulting", description: "Statutory document and seal verification." },
        { slug: "validation-and-uncertainty-calculations", label: "Validation & Uncertainty", description: "Formal uncertainty study reports." },
      ],
    },
    meta: {
      title: "Digital Calibration Certificates & Test Reports | Texas Technical Services",
      description: "Tamper-evident digital calibration certificates, as-found/as-left K-factor curves, and ISO 17025 test documentation for flow measurement.",
      alternates: { canonical: "/service/digital-certificates-test-reports/" },
    },
    jsonLd: {
      serviceType: "Digital Calibration Certificates & Test Reports",
      description: "Full digital calibration certificates and as-found/as-left test documentation.",
      areaServed: ["Kuwait", "UAE", "Saudi Arabia", "Qatar", "Oman", "Bahrain"],
    },
  },
};
