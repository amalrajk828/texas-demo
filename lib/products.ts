import type { FaqItem } from "@/lib/pageFaqData";
import { genericProductFaq } from "@/lib/pageFaqData";
import { FLOW_METERS_ADDITIONS } from "@/data/catalog/flow-meters-additions";
import { PROVERS_PRODUCTS } from "@/data/catalog/provers";
import { SAMPLING_AND_SKIDS_PRODUCTS } from "@/data/catalog/sampling-and-skids";
import { ANALYZERS_AND_INSTRUMENTS_PRODUCTS } from "@/data/catalog/analyzers-and-instruments";
import { AUTOMATION_AND_CONTROL_ROOM_PRODUCTS } from "@/data/catalog/automation-and-control-room";
import { PRODUCT_ENRICHMENTS } from "@/data/catalog/product-enrichments";

export type BulletSection = {
  heading: string;
  items: string[];
};

export type SubBlock = {
  id: string;
  heading: string;
  tagline?: string;
  paragraphs: string[];
  subHeading?: string;
  subParagraphs?: string[];
  bulletSections?: BulletSection[];
  image?: string;
  imageAlt?: string;
  detailHref?: string;
  downloadHref?: string;
};

export type GalleryImage = {
  src: string;
  alt: string;
};

export type ProductData = {
  slug: string;
  name: string;
  category: string;
  brand: string;
  tagline?: string;
  intro?: string;
  heroImage: string;
  paragraphs: string[];
  bulletSections?: BulletSection[];
  subBlocks?: SubBlock[];
  gallery?: GalleryImage[];
  models: string[];
  detailHref?: string;
  detailHrefs?: string[];
  downloadHref?: string;
  faq?: FaqItem[];
  fit?: "contain" | "cover";
};

const MERGED_PRODUCT_FAQS: Record<string, FaqItem[]> = {
  "cems": [
    { q: "What is a CEMS solution?", a: "A Continuous Emissions Monitoring System (CEMS) measures and reports pollutants such as SO2, NOx, CO, and particulates from industrial stacks. CEMS solutions from Texas Technical Services help power plants, refineries, and factories in Kuwait and the GCC meet environmental regulations with continuous, reliable emissions data." },
    { q: "Which industries require CEMS?", a: "CEMS is required in power generation, oil & gas, refineries, petrochemicals, cement, and waste-to-energy plants where continuous emissions monitoring is mandated by environmental regulators." },
    { q: "Do you provide CEMS installation and commissioning?", a: "Yes. We supply, install, commission, and maintain CEMS analyzers including extractive and in-situ systems, ensuring they are calibrated, validated, and integrated with plant DCS or SCADA." },
    { q: "What CEMS analyzer models do you supply?", a: "We supply MCS200HW, MCS100FT, MARSIC280, MARSIC300, PowerCEMS50, PowerCEMS100, SIDOR, S700, and GMS800 solutions, along with shelters and complete turnkey CEMS packages." },
    { q: "How do you ensure CEMS compliance with local regulations?", a: "We configure CEMS systems according to applicable national environmental permits, EU directives (EN 15267 QAL1 / EN 14181), and US EPA standards, providing documentation, calibration records, and validation support for compliance reporting." },
  ],
  "flow-metering-skid": [
    { q: "What is a flow metering skid?", a: "A flow metering skid is a pre-engineered, factory-tested package containing flow meters, flow computers, valves, piping, instruments, and analyzers mounted on a steel frame for custody transfer and process metering in oil & gas applications." },
    { q: "Why choose a skid-mounted metering system?", a: "Skid-mounted systems reduce site installation time, improve quality control through factory acceptance testing (FAT), simplify maintenance access, and provide a compact, standardized metering solution for refineries and pipelines." },
    { q: "What standards do TTS metering skids meet?", a: "Our liquid and gas metering skids are engineered and fabricated according to API MPMS, OIML R117, AGA-9, ISO, DIN, ANSI, and ASME Class 150 to 2500 standards for Kuwait and GCC custody transfer." },
    { q: "Can you integrate a gas chromatograph or prover into a metering skid?", a: "Yes. Metering skids can be integrated with gas chromatographs, online BS&W/densitometers, auto samplers, provers, and OMNI or Flow-X flow computers for complete fiscal measurement." },
    { q: "Do you deliver turnkey metering skids in Kuwait and the GCC?", a: "Yes. We design, procure, assemble, hydrotest, FAT test, deliver, install, and commission turnkey liquid and gas metering skids across Kuwait, UAE, Saudi Arabia, Qatar, Oman, and Bahrain." },
  ],
  "fh-sonic": [
    { q: "What is an ultrasonic liquid flow meter?", a: "The FH Sonic is a high-performance ultrasonic liquid flow meter that uses transit-time measurement to accurately measure liquid volume flow for custody transfer, pipeline leak detection, and process applications." },
    { q: "How many measuring paths does the FH Sonic have?", a: "The standard FH Sonic integrates up to five parallel measuring paths arranged asymmetrically to optimize flow profile evaluation, plus a sixth embedded path dedicated to diagnostics." },
    { q: "What liquids can the FH Sonic measure?", a: "The FH Sonic is suitable for crude oil, refined products, aviation fuel, chemicals, and other hydrocarbon and industrial liquids where high accuracy and custody transfer reliability are required." },
    { q: "Do you provide calibration and proving support for ultrasonic liquid flow meters?", a: "Yes. We provide installation, commissioning, prover calibration, and validation support for ultrasonic liquid flow meters through our Kuwait and Dubai facilities." },
  ],
  "helical-tzn": [
    { q: "What is a helical turbine meter?", a: "A helical turbine meter, such as the Heliflu TZN/TGM or SRZ series, uses a helical rotor designed for high-accuracy liquid measurement from light LPG and aviation fuel to heavy crude oils." },
    { q: "What makes helical turbine meters suitable for custody transfer?", a: "Helical turbine meters offer ±0.15% linearity, wide flow rangeability, low pressure drop, and proven API MPMS / OIML R117 compliance in fiscal metering applications." },
    { q: "Which products can the Heliflu TZN and TGM measure?", a: "They measure crude oil, refined products, Jet A-1 aviation fuel, LPG, and industrial liquids across varying viscosities and densities." },
    { q: "Can Texas Technical Services repair and calibrate helical turbine meters?", a: "Yes. We provide helical turbine meter repair, refurbishment, Master Meter proving, and ISO 17025 traceable calibration services across the GCC." },
  ],
  "flare-meters": [
    { q: "What is a flare gas flow meter used for?", a: "A flare meter measures the velocity, volumetric flow, and mass flow of gas sent to a flare stack for emissions reporting, steam-to-gas ratio optimization, and environmental compliance in refineries and petrochemical plants." },
    { q: "What technologies are used for flare metering?", a: "We supply FLOWSIC100 Flare / Flare-XT ultrasonic flare gas meters (measuring near-zero up to 120+ m/s) as well as thermal mass flare meters for low-velocity and vent gas streams." },
    { q: "Can flare meters handle varying gas compositions?", a: "Yes. Modern ultrasonic and thermal flare meters measure accurately even when molecular weight, temperature, and pressure vary significantly during plant upsets." },
    { q: "Do you provide hot-tap installation and commissioning for flare meters?", a: "Yes. We supply, hot-tap install, commission, and maintain flare metering systems across the GCC oil & gas industry." },
  ],
  "flow-computer": [
    { q: "What is a custody flow computer?", a: "A flow computer calculates compensated volume, mass, and energy totals from flow meters, pressure/temperature transmitters, densitometers, and gas chromatographs per API MPMS, AGA, and ISO standards." },
    { q: "Which flow computer platforms do you supply?", a: "We supply OMNI Series 4000, 6000, and 7000 flow computers as well as Flow-X flow computers for liquid, gas, LNG, and aviation fuel custody transfer applications." },
    { q: "What standards do OMNI and Flow-X flow computers comply with?", a: "OMNI flow computers comply with API MPMS 21.1/21.2, AGA reports, ISO standards, and WELMEC WG7.2 approval; Flow-X is MID MI-002/005 approved for gas and liquid fiscal metering." },
    { q: "Do you provide flow computer configuration software and validation?", a: "Yes. We engineer, configure (OmniCom / FLOW-Xpert), commission, and perform API MPMS 21.1 validation for OMNI and Flow-X flow computers." },
  ],
  "gas-analyzers": [
    { q: "What are industrial gas analyzers used for?", a: "Gas analyzers measure O2, CO, CO2, NOx, SO2, H2S, H2O, NH3, and hydrocarbons in process streams and stacks for combustion control, process safety, and environmental compliance." },
    { q: "What is the difference between in-situ and extractive gas analyzers?", a: "In-situ analyzers measure directly inside the process duct or stack without sample extraction, while extractive analyzers condition a drawn sample for multi-component FTIR, NDIR, or GC measurement." },
    { q: "Which gas analyzer technologies do you supply?", a: "We supply in-situ (GM32, GM35, ZIRKOR) and extractive analyzers (SIDOR, S700, GMS800), TDLAS/OA-ICOS laser gas analyzers (GM700, TRANSIC100LP), and process gas chromatographs." },
    { q: "Do you provide commissioning and shelter integration for gas analyzers?", a: "Yes. We engineer analyzer packages and ATEX/IECEx shelters, install, commission, and maintain gas analyzers across Kuwait and the GCC." },
  ],
};

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getAllProductSlugs(): string[] {
  return products.map((p) => p.slug);
}

export function getProductFaq(product: { name: string; brand?: string; category?: string; faq?: FaqItem[] }): FaqItem[] {
  if (product.faq && product.faq.length > 0) return product.faq;
  return genericProductFaq(product.name, product.brand, product.category);
}

export type ProductSubModel = {
  name: string;
  tagline: string;
  specs: string;
  standards?: string;
  pdfUrl?: string;
};

export type ProductDownload = {
  title: string;
  url: string;
  fileType?: string;
  description?: string;
};

export type ProductCrossLink = {
  label: string;
  href: string;
};

export type Product = {
  slug: string;
  name: string;
  category:
    | "Industrial Sensors"
    | "PLC"
    | "SCADA & HMI"
    | "HMI Panels"
    | "Frequency Inverters (VFD)"
    | "AC Servos"
    | "Custody Metering Solutions"
    | "Provers & Calibration"
    | "Sampling Systems"
    | "Flow Meters"
    | "Liquid Flow Meters"
    | "Flare Flow Meters"
    | "Gas Flow Meters"
    | "Analyzers"
    | "CEMS"
    | "Dust Analyzers"
    | "Gas Analyzers"
    | "Industrial Automation"
    | "Industrial AI & Software"
    | "Control Room Interior & Console"
    | "Field Instruments";
  parentPath: string;
  image?: string;
  tag?: string;
  description?: string;
  geoSummary?: string;
  fluidPhase?: "Liquid" | "Gas" | "Steam / Flare" | "Multi-Phase" | "N/A";
  measurementType?: string;
  standards?: string[];
  keyApplications?: string[];
  keyBenefits?: string[];
  industries?: string[];
  externalLink?: string;
  downloadLink?: string | null;
  series?: string;
  variants?: string[];

  // Optional fields for detail pages
  heroImage?: string;
  brand?: string;
  tagline?: string;
  intro?: string;
  paragraphs?: string[];
  bulletSections?: { heading: string; items: string[] }[];
  gallery?: { src: string; alt: string }[];
  subBlocks?: SubBlock[];
  quickFacts?: { label: string; value: string }[];
  features?: { title: string; description: string; iconName?: string }[];
  specs?: { parameter: string; value: string }[];
  subModels?: ProductSubModel[];
  downloads?: ProductDownload[];
  relatedServices?: ProductCrossLink[];
  relatedSolutions?: ProductCrossLink[];
  faq?: FaqItem[];
  youtubeUrl?: string;
  models?: string[];
  downloadHref?: string;
  detailHref?: string;
  fit?: "contain" | "cover";

  // Reusable card fields
  label?: string;
  statement?: string;
  tint?: { t1: string; t2: string };
};

const RAW_PRODUCTS: Product[] = [
  // ══ INDUSTRIAL SENSORS (22) ══════════════════════════════
  {
    slug: "radar-sensors",
    name: "Radar Sensors",
    category: "Industrial Sensors",
    parentPath: "/products/sensors",
    image: "/images/sensors/Radar Sensors.png",
    tag: "Industrial Sensors",
    description:
      "The advantages of radar over other sensor technologies lie in its ruggedness. Radar sensors can reliably detect objects within their range, regardless of harsh environmental conditions, and can even analyze or provide the speed of the object. As a result, industrial radar sensors are commonly used in ports and industrial mining sites to prevent collisions, especially in adverse weather conditions or polluted environments. They are essential for collision prevention and distance measurement in large and mobile systems like gantry cranes, ship-to-shore cranes in ports, and booms of open pit excavators and dump trucks in the mining industry.",
    keyApplications: [
      "Collision prevention in ports and ship-to-shore cranes",
      "Distance measurement in gantry cranes and mobile systems",
      "Open pit excavators and dump trucks in mining",
      "Object detection in adverse weather and polluted environments",
      "Speed measurement of moving objects in industrial zones",
      "Large-scale industrial site perimeter monitoring",
    ],
    keyBenefits: [
      "Reliable detection regardless of harsh environmental conditions",
      "Capable of measuring object speed and distance simultaneously",
      "Rugged design for outdoor and industrial environments",
      "Performs in fog, dust, rain, and polluted conditions",
      "Wide detection range for large and mobile systems",
      "Proven in critical safety and collision prevention applications",
    ],
    industries: [
      "Ports and Logistics",
      "Mining and Quarrying",
      "Oil & Gas (Outdoor Facilities)",
      "Heavy Industry and Steel",
      "Infrastructure and Transportation",
    ],
        label: "RADAR SENSORS",
    statement: "Rugged <b>industrial radar sensors</b> for port crane collision avoidance and outdoor distance.",
    externalLink:
      "https://www.sick.com/ae/en/radar-sensors/c/g575803?q=:Def_Type:ProductFamily",
    downloadLink:
      "https://cdn.sick.com/media/docs/0/30/930/product_segment_overview_detection_and_ranging_solutions_2d_laser_scanners_3d_laser_scanners_radar_sensors_en_im0063930.pdf",
  },
  {
    slug: "photoelectric-sensors",
    name: "Photoelectric Sensors",
    category: "Industrial Sensors",
    parentPath: "/products/sensors",
    image: "/images/sensors/Photoelectric Sensors.png",
    tag: "Industrial Sensors",
    description:
      "We supply an extensive selection of industrial photoelectric sensors that stand out with their precise optics and cutting-edge technology, resulting in market-leading solutions enriched with sensor intelligence. With the incorporation of the latest SIRIC® and LED technologies, these sensors guarantee exceptional operational reliability, even in the presence of potential interference factors. Furthermore, the supplementary sensor information proves valuable in streamlining contemporary production processes. This comprehensive range of photoelectric sensors finds widespread usage in automation applications across the globe.",
    keyApplications: [
      "Object detection on conveyor and production lines",
      "Presence and absence detection in packaging machines",
      "Part counting and sorting in manufacturing",
      "Label and mark detection in printing and labeling",
      "End-of-line inspection systems",
      "Automation applications across global industries",
    ],
    keyBenefits: [
      "Precise optics for reliable detection",
      "Latest SIRIC® and LED technologies for superior reliability",
      "Market-leading sensor intelligence features",
      "Exceptional operational reliability under interference",
      "Supplementary sensor data for modern production processes",
      "Wide product range for all automation needs",
    ],
    industries: [
      "Manufacturing and Factory Automation",
      "Packaging and Food & Beverage",
      "Logistics and Warehousing",
      "Printing and Labeling",
      "Oil & Gas and Process Industries",
    ],
        label: "PHOTOELECTRIC SENSORS",
    statement: "High&#8209;precision <b>optical detection sensors</b> for fast object presence and positioning.",
    externalLink:
      "https://www.sick.com/ae/en/photoelectric-sensors/c/g172752?q=:Def_Type:Product",
    downloadLink:
      "https://cdn.sick.com/media/familyoverview/5/65/765/familyOverview_W12_g555765_en.pdf",
  },
  {
    slug: "safety-light-beam-sensors",
    name: "Safety Light-Beam Sensors",
    category: "Industrial Sensors",
    parentPath: "/products/sensors",
    image: "/images/sensors/3.-SAFETY-LIGHT-BEAM-SENSORS.png",
    tag: "Industrial Sensors",
    description:
      "Safety light-beam sensors provide reliable personnel and access protection for industrial machinery and hazardous zones. Designed to detect the interruption of a light beam between emitter and receiver, they trigger an immediate safety response when a person or object enters a protected area. Certified to international safety standards, these sensors are trusted in machine guarding and industrial safety applications worldwide.",
    keyApplications: [
      "Access protection for industrial machines and presses",
      "Hazardous area entry detection",
      "Safety interlocking for automated production lines",
      "Perimeter protection for robotic cells",
      "Door and gate monitoring on industrial equipment",
      "Conveyor and material handling safety systems",
    ],
    keyBenefits: [
      "Certified to international functional safety standards",
      "Reliable detection of personnel entering hazardous zones",
      "Simple installation with emitter-receiver alignment",
      "Long sensing range for wide machine guarding",
      "Robust design for industrial environments",
      "Fast response time for critical safety applications",
    ],
    industries: [
      "Manufacturing and Machine Building",
      "Automotive and Assembly",
      "Packaging and Material Handling",
      "Oil & Gas (Auxiliary Systems)",
      "Robotics and Automation",
    ],
    externalLink:
      "https://www.sick.com/ae/en/safety-sensors/safety-light-beam-devices/c/g185033",
    downloadLink: null,
  },
  {
    slug: "safety-light-curtains",
    name: "Safety Light Curtains",
    category: "Industrial Sensors",
    parentPath: "/products/sensors",
    image: "/images/sensors/4.-SAFETY-LIGHT-CURTAIN.png",
    tag: "Industrial Sensors",
    description:
      "Safety light curtains offer dependable and budget-friendly access protection for hazardous points and areas. Depending on the specific variant, they can incorporate various machine functions or be customized through safe control solutions. The range encompasses both compact and robust designs, catering to diverse ambient conditions with exceptional durability.",
    keyApplications: [
      "Point-of-operation guarding on presses and stamping machines",
      "Perimeter access protection for robotic work cells",
      "Safety guarding for automated assembly lines",
      "Machine tool and CNC equipment protection",
      "Conveyor and transfer system access control",
      "Packaging and palletizing machine safety",
    ],
    keyBenefits: [
      "Dependable and cost-effective access protection",
      "Compact and robust design variants available",
      "Customizable via safe control solutions",
      "Incorporates machine function integration options",
      "Suitable for diverse ambient and industrial conditions",
      "Certified to international safety standards",
    ],
    industries: [
      "Manufacturing and Machine Building",
      "Automotive and Assembly",
      "Packaging and Material Handling",
      "Robotics and Industrial Automation",
      "Oil & Gas (Auxiliary Systems)",
    ],
        label: "SAFETY LIGHT CURTAINS",
    statement: "Type 4 <b>safety light curtains</b> for finger, hand, and body access protection.",
    externalLink:
      "https://www.sick.com/ae/en/safety-light-curtains/c/g184853?q=:Def_Type:ProductFamily",
    downloadLink:
      "https://cdn.sick.com/media/docs/9/79/379/product_segment_overview_opto_electronic_protective_devices_en_im0069379.pdf",
  },
  {
    slug: "safety-distance-sensors",
    name: "Safety Distance Sensors",
    category: "Industrial Sensors",
    parentPath: "/products/sensors",
    image: "/images/sensors/5.SAFETY-DISTANCE-SENSOR.png",
    tag: "Industrial Sensors",
    description:
      "Safety distance sensors provide non-contact, reliable detection of personnel and objects in hazardous zones, triggering safety responses when the defined protection field is breached. Designed for integration into safety control systems, they offer certified protection for industrial machinery and automated equipment without the need for physical guards.",
    keyApplications: [
      "Non-contact safety guarding for industrial machines",
      "Hazardous zone monitoring around automated equipment",
      "Presence detection at machine access points",
      "Safety interlock systems on production lines",
      "Collaborative robot (cobot) safety applications",
      "Mobile platform and AGV protection zones",
    ],
    keyBenefits: [
      "Non-contact detection for flexible machine guarding",
      "Certified functional safety performance",
      "No physical guard structure required",
      "Reliable operation in industrial environments",
      "Fast response for critical safety applications",
      "Easy integration into existing safety control systems",
    ],
    industries: [
      "Manufacturing and Machine Building",
      "Automotive and Assembly",
      "Robotics and Collaborative Automation",
      "Packaging and Material Handling",
      "Oil & Gas (Auxiliary Systems)",
    ],
    externalLink: "https://www.sick.com/ae/en/safety-sensors/c/g185027",
    downloadLink: null,
  },
  {
    slug: "safety-laser-scanners",
    name: "Safety Laser Scanners",
    category: "Industrial Sensors",
    parentPath: "/products/sensors",
    image: "/images/sensors/6.SAFETY-LASER-SENSOR.png",
    tag: "Industrial Sensors",
    description:
      "Industrial safety laser scanners provide 2D area monitoring for personnel protection, access guarding, and mobile robot navigation. Using laser technology, they scan a defined protection zone and trigger a safety response when a person or object is detected within the field. Certified to IEC 61496 and ISO 13849, they are trusted globally for machine and vehicle safety.",
    keyApplications: [
      "Personnel protection around industrial machinery",
      "AGV and mobile robot navigation safety zones",
      "Area monitoring for robotic cells and work stations",
      "Access guarding at conveyor entry and exit points",
      "Forklift and vehicle protection in warehouses",
      "Perimeter protection for large industrial equipment",
    ],
    keyBenefits: [
      "2D area monitoring with configurable protection fields",
      "Certified to IEC 61496 and ISO 13849 safety standards",
      "Suitable for stationary and mobile safety applications",
      "Multiple simultaneous protection and warning fields",
      "Compact design for easy machine integration",
      "Reliable performance in industrial environments",
    ],
    industries: [
      "Manufacturing and Machine Building",
      "Automotive and Assembly",
      "Warehousing and Logistics",
      "Robotics and Automated Guided Vehicles",
      "Oil & Gas (Auxiliary Systems)",
    ],
        label: "SAFETY LASER SCANNERS",
    statement: "Compact <b>safety laser scanners</b> with configurable warning and protective fields.",
    externalLink: "https://www.sick.com/ae/en/safety-laser-scanners/c/g184794",
    downloadLink: null,
  },
  {
    slug: "safety-camera-sensors",
    name: "Safety Camera Sensors",
    category: "Industrial Sensors",
    parentPath: "/products/sensors",
    image: "/images/sensors/7.-SAFETY-SENSOR-CAMERA.png",
    tag: "Industrial Sensors",
    description:
      "Industrial safety camera sensors use vision-based technology to monitor defined safety zones and detect the presence of personnel or objects. They provide intelligent area protection with high-resolution imaging, enabling flexible and configurable safety applications. Certified to international safety standards, they are suited for complex machine guarding scenarios.",
    keyApplications: [
      "Intelligent area monitoring for complex machine layouts",
      "Personnel detection in collaborative robot work cells",
      "Configurable safety zones for flexible manufacturing",
      "Access control monitoring at machine entry points",
      "Vision-based presence detection for automated systems",
      "Safety monitoring for moving and rotating equipment",
    ],
    keyBenefits: [
      "Vision-based technology for intelligent area monitoring",
      "High-resolution imaging for accurate personnel detection",
      "Flexible and configurable protection zones",
      "Certified functional safety performance",
      "Suitable for complex guarding scenarios",
      "Reduces need for multiple separate safety devices",
    ],
    industries: [
      "Manufacturing and Machine Building",
      "Automotive and Assembly",
      "Robotics and Collaborative Automation",
      "Packaging and Material Handling",
      "Oil & Gas (Auxiliary Systems)",
    ],
    externalLink: "https://www.sick.com/ae/en/safety-camera-systems/c/g305775",
    downloadLink: null,
  },
  {
    slug: "rfid",
    name: "RFID",
    category: "Industrial Sensors",
    parentPath: "/products/sensors",
    image: "/images/sensors/8.RFID_.png",
    tag: "Industrial Sensors",
    description:
      "Industrial RFID systems provide reliable identification, tracking, and data management for industrial automation and logistics applications. Operating across HF and UHF frequency ranges, industrial RFID readers and tags enable contactless data capture at high speeds and over varying distances. They integrate seamlessly into production lines, conveyor systems, and warehouse management applications.",
    keyApplications: [
      "Work-in-progress tracking on production lines",
      "Tool and asset identification in manufacturing",
      "Pallet and container tracking in logistics and warehouses",
      "Automated sorting and routing on conveyors",
      "Maintenance and service record management",
      "Access control and personnel identification systems",
    ],
    keyBenefits: [
      "Contactless data capture at high speed",
      "HF and UHF frequency options for varied applications",
      "Reliable performance in harsh industrial conditions",
      "High read rates and long read distances (UHF)",
      "Seamless integration with PLC, SCADA, and WMS systems",
      "Compact reader and antenna designs for easy installation",
    ],
    industries: [
      "Manufacturing and Factory Automation",
      "Logistics and Warehousing",
      "Automotive and Assembly",
      "Oil & Gas (Asset Tracking)",
      "Food & Beverage and Pharmaceuticals",
    ],
        label: "RFID SYSTEMS",
    statement: "Rugged <b>HF and UHF RFID interrogators</b> for industrial asset tracking and logistics.",
    externalLink: "https://www.sick.com/ae/en/rfid-systems/c/g301836",
    downloadLink: null,
  },
  {
    slug: "non-contact-motion-sensors",
    name: "Non-Contact Motion Sensors",
    category: "Industrial Sensors",
    parentPath: "/products/sensors",
    image: "/images/sensors/Non-Contact Motion.png",
    tag: "Industrial Sensors",
    description:
      "Non-contact optical motion sensors provide wear-free, precise measurement of speed, distance, and position without physical contact with the moving object. Using technologies such as laser Doppler, ultrasonic, or inductive sensing, they deliver reliable measurements on conveyors, drives, and web-handling systems, even in dirty or demanding industrial environments.",
    keyApplications: [
      "Speed and length measurement on conveyors and webs",
      "Position detection on moving machinery and drives",
      "Slip detection on conveyor belts and rollers",
      "Length measurement of cut materials on production lines",
      "Non-contact speed control feedback for drives",
      "Distance measurement on mobile industrial equipment",
    ],
    keyBenefits: [
      "Wear-free operation with no physical contact required",
      "Accurate speed, distance, and position measurement",
      "Reliable in dirty, wet, and harsh environments",
      "No mechanical wear or maintenance on the sensor",
      "Fast response for dynamic motion applications",
      "Compatible with standard industrial interfaces",
    ],
    industries: [
      "Manufacturing and Printing",
      "Logistics and Conveyor Systems",
      "Steel and Metal Processing",
      "Paper and Packaging",
      "Oil & Gas (Drive and Conveyor Systems)",
    ],
    externalLink: "https://www.sick.com/ae/en/distance-sensors/c/g102363",
    downloadLink: null,
  },
  {
    slug: "motor-feedback-systems",
    name: "Motor Feedback Systems",
    category: "Industrial Sensors",
    parentPath: "/products/sensors",
    image: "/images/sensors/10.-MOTION-FEEDBACK-SENSOR.png",
    tag: "Industrial Sensors",
    description:
      "Precision motor feedback systems provide high-resolution position and speed data directly from the motor shaft to the servo drive. Supporting standard interfaces such as HIPERFACE®, HIPERFACE DSL®, and EnDat, these systems enable precise closed-loop motion control for servo and torque motors. They are designed for demanding applications requiring high accuracy, dynamic response, and reliable operation.",
    keyApplications: [
      "Closed-loop control for servo and torque motors",
      "Precision positioning in CNC and machine tool axes",
      "Motion control in robotic arms and automation systems",
      "Speed and position feedback for drive systems",
      "High-dynamic applications requiring fast response",
      "Motor integration in packaging and assembly machines",
    ],
    keyBenefits: [
      "High-resolution position and speed feedback",
      "Supports HIPERFACE®, HIPERFACE DSL®, and EnDat interfaces",
      "Enables precise closed-loop servo motion control",
      "Compact design for direct motor shaft integration",
      "Reliable operation in high-dynamic drive applications",
      "Reduces cabling with single-cable technology (DSL)",
    ],
    industries: [
      "Machine Building and CNC",
      "Robotics and Automation",
      "Packaging and Assembly",
      "Printing and Converting",
      "Manufacturing and Drive Systems",
    ],
    externalLink: "https://www.sick.com/ae/en/motor-feedback-systems/c/g192782",
    downloadLink: null,
  },
  {
    slug: "mobile-handheld-scanners",
    name: "Mobile Handheld Scanners",
    category: "Industrial Sensors",
    parentPath: "/products/sensors",
    image: "/images/sensors/11.MOBILE-HANDHELD-SCANNER.png",
    tag: "Industrial Sensors",
    description:
      "Industrial mobile handheld scanners are rugged, portable barcode and data matrix readers designed for industrial warehouse, logistics, and production environments. With ergonomic designs and wireless connectivity options, they enable flexible data capture for inventory management, goods receiving, order picking, and traceability applications.",
    keyApplications: [
      "Goods receiving and inventory management in warehouses",
      "Order picking and dispatch verification",
      "Production traceability and work-in-progress tracking",
      "Asset and equipment identification",
      "Returns processing and stock counting",
      "Field service and maintenance data capture",
    ],
    keyBenefits: [
      "Rugged design for industrial and warehouse environments",
      "Reads 1D, 2D, and data matrix codes reliably",
      "Wireless connectivity for flexible operation",
      "Ergonomic design for comfortable extended use",
      "Fast scan rates for high-throughput applications",
      "Easy integration with WMS and ERP systems",
    ],
    industries: [
      "Logistics and Warehousing",
      "Manufacturing and Production",
      "Retail and Distribution",
      "Oil & Gas (Asset Management)",
      "Food & Beverage and Pharmaceuticals",
    ],
    externalLink:
      "https://www.sick.com/ae/en/barcode-readers/mobile-barcode-scanners/c/g299513",
    downloadLink: null,
  },
  {
    slug: "magnetic-sensors",
    name: "Magnetic Sensors",
    category: "Industrial Sensors",
    parentPath: "/products/sensors",
    image: "/images/sensors/12.MAGNETIC-SENSOR.png",
    tag: "Industrial Sensors",
    description:
      "Magnetic cylinder sensors detect the position of the piston inside pneumatic and hydraulic cylinders without direct contact. Available in T-slot and band mounting configurations, they are compact, reliable, and easy to install on standard cylinder profiles. Their robust design ensures long service life in demanding industrial automation environments.",
    keyApplications: [
      "Pneumatic cylinder piston position detection",
      "Hydraulic actuator end-position sensing",
      "Automated assembly and handling machines",
      "Clamping and gripping system feedback",
      "Conveyor and material handling equipment",
      "General industrial machine position control",
    ],
    keyBenefits: [
      "Non-contact, wear-free piston position detection",
      "T-slot and band mounting for standard cylinders",
      "Compact design for space-constrained installations",
      "Long service life in industrial environments",
      "Available in NPN, PNP, and reed contact outputs",
      "Easy installation and replacement",
    ],
    industries: [
      "Manufacturing and Machine Building",
      "Automotive and Assembly",
      "Packaging and Material Handling",
      "Pneumatics and Fluid Power",
      "General Industrial Automation",
    ],
    externalLink: "https://www.sick.com/ae/en/magnetic-sensors/c/g183641",
    downloadLink: null,
  },
  {
    slug: "inductive-proximity-sensors",
    name: "Inductive Proximity Sensors",
    category: "Industrial Sensors",
    parentPath: "/products/sensors",
    image: "/images/sensors/INDUCTIVE-SAFETY-SWITCH.png",
    tag: "Industrial Sensors",
    description:
      "Inductive proximity sensors provide reliable non-contact detection of metallic objects in industrial automation applications. Available in a wide range of housing sizes, sensing ranges, and output configurations, they are designed for robust performance in harsh industrial environments, including high-temperature, high-pressure, and chemically aggressive conditions.",
    keyApplications: [
      "Metal part presence and position detection",
      "End-of-stroke detection on cylinders and actuators",
      "Gear tooth and cam speed sensing",
      "Part counting on production and conveyor lines",
      "Tool and workpiece detection in CNC machines",
      "Level detection in metal tanks and hoppers",
    ],
    keyBenefits: [
      "Reliable non-contact detection of metallic objects",
      "Wide range of housing sizes and sensing distances",
      "Flush and non-flush mounting options available",
      "Robust performance in harsh industrial conditions",
      "High switching frequency for dynamic applications",
      "Long service life with no mechanical wear",
    ],
    industries: [
      "Manufacturing and Machine Building",
      "Automotive and Assembly",
      "Oil & Gas and Process Industries",
      "Packaging and Material Handling",
      "Steel and Metal Processing",
    ],
        label: "INDUCTIVE SENSORS",
    statement: "Non&#8209;contact <b>inductive proximity switches</b> for metallic target sensing.",
    externalLink:
      "https://www.sick.com/ae/en/inductive-proximity-sensors/c/g183656",
    downloadLink: null,
  },
  {
    slug: "image-based-code-readers",
    name: "Image-Based Code Readers",
    category: "Industrial Sensors",
    parentPath: "/products/sensors",
    image: "/images/sensors/IMAGE-BASED-CODE-READER.png",
    tag: "Industrial Sensors",
    description:
      "Industrial image-based code readers use camera technology to reliably read 1D barcodes, 2D codes, QR codes, and data matrix codes at high speeds on production and logistics lines. With integrated illumination and decoding intelligence, they provide robust reading performance even on damaged, poorly printed, or direct part-marked codes.",
    keyApplications: [
      "High-speed barcode and 2D code reading on conveyor lines",
      "Direct part marking (DPM) reading on metal and plastic parts",
      "Traceability and serialization in manufacturing",
      "Pharmaceutical and medical device label verification",
      "Parcel and postal sorting in logistics",
      "Quality control and print verification systems",
    ],
    keyBenefits: [
      "Reads 1D, 2D, QR, and data matrix codes reliably",
      "High-speed decoding for fast production lines",
      "Reads damaged, poorly printed, and DPM codes",
      "Integrated illumination for consistent read performance",
      "Compact design for easy line integration",
      "Simple setup and configuration tools",
    ],
    industries: [
      "Manufacturing and Traceability",
      "Pharmaceuticals and Medical Devices",
      "Logistics and Postal Sorting",
      "Food & Beverage",
      "Automotive and Electronics",
    ],
    externalLink:
      "https://www.sick.com/ae/en/image-based-code-readers/c/g250853",
    downloadLink: null,
  },
  {
    slug: "glare-sensors",
    name: "Glare Sensors",
    category: "Industrial Sensors",
    parentPath: "/products/sensors",
    image: "/images/sensors/GLARE-SENSOR.png",
    tag: "Industrial Sensors",
    description:
      "Specialized glare sensors are specialized photoelectric sensors designed for reliable detection of shiny, reflective, and transparent materials where standard sensors may struggle. Using polarized light technology, they suppress unwanted reflections and provide stable switching signals on highly reflective surfaces such as glass, foil, and polished metals.",
    keyApplications: [
      "Detection of glass bottles, jars, and containers",
      "Foil and transparent film detection on packaging lines",
      "Polished metal part presence detection",
      "Label presence detection on reflective surfaces",
      "Clear and transparent object detection",
      "High-gloss surface detection in automotive manufacturing",
    ],
    keyBenefits: [
      "Reliable detection of reflective and transparent materials",
      "Polarized light technology suppresses unwanted reflections",
      "Stable switching signal on challenging surfaces",
      "Suitable where standard photoelectric sensors fail",
      "Compact design for easy machine integration",
      "Wide range of housing and connection options",
    ],
    industries: [
      "Packaging and Food & Beverage",
      "Glass and Plastics Manufacturing",
      "Automotive and Assembly",
      "Printing and Labeling",
      "Cosmetics and Pharmaceuticals",
    ],
    externalLink: "https://www.sick.com/ae/en/photoelectric-sensors/c/g172752",
    downloadLink: null,
  },
  {
    slug: "fork-sensors",
    name: "Fork Sensors",
    category: "Industrial Sensors",
    parentPath: "/products/sensors",
    image: "/images/sensors/FORK-TYPE-SENSOR.png",
    tag: "Industrial Sensors",
    description:
      "Optical fork sensors (also known as slotted optical sensors or fork light barriers) integrate the emitter and receiver into a single U-shaped housing, eliminating the need for alignment during installation. They provide reliable detection of small parts, labels, edges, and registration marks on high-speed conveyor, packaging, and printing lines.",
    keyApplications: [
      "Label and mark detection on packaging machines",
      "Edge detection and registration on printing lines",
      "Small part detection on conveyor and assembly lines",
      "Thread and wire breakage detection in textile machines",
      "Tab and slot detection on high-speed machines",
      "Fill level detection in transparent containers",
    ],
    keyBenefits: [
      "Integrated emitter and receiver — no alignment needed",
      "Reliable detection of small parts and thin materials",
      "High switching frequency for fast production lines",
      "Compact U-shaped design for easy integration",
      "Available in various slot widths for different applications",
      "Robust design for continuous industrial operation",
    ],
    industries: [
      "Packaging and Printing",
      "Food & Beverage",
      "Textile and Converting",
      "Electronics and Assembly",
      "Manufacturing and Automation",
    ],
    externalLink: "https://www.sick.com/ae/en/fork-sensors/c/g183672",
    downloadLink: null,
  },
  {
    slug: "fixed-mount-barcode-scanners",
    name: "Fixed Mount Barcode Scanners",
    category: "Industrial Sensors",
    parentPath: "/products/sensors",
    image: "/images/sensors/BARCODE-SCANNER.png",
    tag: "Industrial Sensors",
    description:
      "Industrial fixed mount barcode scanners are designed for automated, high-throughput identification of 1D barcodes on production, logistics, and conveyor lines. With laser and LED scanning technologies, they deliver fast and reliable read performance at varying distances and speeds, integrating seamlessly into automated sorting, routing, and traceability systems.",
    keyApplications: [
      "Automated barcode reading on conveyor sorting lines",
      "Parcel and pallet identification in logistics centers",
      "Production line part tracking and traceability",
      "Automated storage and retrieval systems (AS/RS)",
      "Baggage handling and airport logistics",
      "Distribution center and goods routing applications",
    ],
    keyBenefits: [
      "High read rates for fast-moving conveyor lines",
      "Reliable 1D barcode reading at varying distances",
      "Laser and LED scanning technology options",
      "Compact design for conveyor line integration",
      "Flexible mounting positions and angles",
      "Easy integration with PLC and WMS systems",
    ],
    industries: [
      "Logistics and Warehousing",
      "Manufacturing and Production",
      "Postal and Courier Services",
      "Food & Beverage Distribution",
      "Airports and Transportation",
    ],
    externalLink:
      "https://www.sick.com/ae/en/barcode-readers/stationary-barcode-scanners/c/g172775",
    downloadLink: null,
  },
  {
    slug: "fiber-optic-sensors-and-fibers",
    name: "Fiber-Optic Sensors and Fibers",
    category: "Industrial Sensors",
    parentPath: "/products/sensors",
    image: "/images/sensors/FIBER-OPTICAL-SENSOR.png",
    tag: "Industrial Sensors",
    description:
      "In cases of limited installation space or when detecting small objects, fiber-optic sensors present the optimal solution. For more demanding requirements, such as extended sensing range, temperature resistance, material durability, or flexible mounting, the intelligent fusion of sensors and fiber-optic cables offers the perfect solution. With a variety of fiber-optic cables featuring application-specific optical heads, Texas Technical Services ensures every sensing requirement is addressed.",
    keyApplications: [
      "Small object detection in confined installation spaces",
      "High-temperature environment sensing applications",
      "Detection inside machine tools and tight enclosures",
      "Precise edge and position detection on small parts",
      "Color mark and contrast detection on small surfaces",
      "Detection on rotating or hard-to-reach machine parts",
    ],
    keyBenefits: [
      "Ideal for confined spaces with limited installation room",
      "Temperature-resistant fiber cables for hot environments",
      "Flexible mounting with remote sensor head placement",
      "Wide range of application-specific optical heads",
      "Extends capabilities of standard photoelectric sensors",
      "Durable and long-lasting fiber cable designs",
    ],
    industries: [
      "Manufacturing and Machine Building",
      "Automotive and Assembly",
      "Electronics and Semiconductor",
      "Food & Beverage (High-Temperature Processes)",
      "Packaging and Printing",
    ],
    externalLink:
      "https://www.sick.com/ae/en/fiber-optic-sensors-and-fibers/c/g508551?q=:Def_Type:Product",
    downloadLink:
      "https://cdn.sick.com/media/docs/4/04/204/flyer_sick_fiber_optic_sensors_en_im0074204.pdf",
  },
  {
    slug: "encoders",
    name: "Encoders",
    category: "Industrial Sensors",
    parentPath: "/products/sensors",
    image: "/images/sensors/ENCODER-SENSOR.png",
    tag: "Industrial Sensors",
    description:
      "Industrial encoders provide precise measurement of angular position, rotational speed, and linear displacement in industrial drive and automation systems. Available as incremental and absolute variants, with solid shaft and hollow shaft designs, industrial encoders are engineered for reliable performance in harsh conditions including high vibration, temperature extremes, and demanding industrial environments.",
    keyApplications: [
      "Angular position and speed feedback on motors and drives",
      "Conveyor belt speed and length measurement",
      "Crane and hoist position monitoring",
      "CNC and machine tool axis position feedback",
      "Printing and converting web tension control",
      "Elevator and material handling positioning systems",
    ],
    keyBenefits: [
      "High-resolution incremental and absolute position data",
      "Solid shaft and hollow shaft mounting options",
      "Robust design for high vibration and shock environments",
      "Wide temperature range for extreme environments",
      "Standard interfaces: TTL, HTL, SSI, CANopen, PROFIBUS",
      "Long service life for continuous industrial operation",
    ],
    industries: [
      "Manufacturing and Drive Systems",
      "Cranes and Material Handling",
      "Printing and Converting",
      "Oil & Gas (Drive and Pump Systems)",
      "Elevators and Transportation",
    ],
        label: "ROTARY ENCODERS",
    statement: "Absolute and incremental <b>rotary encoders</b> for high&#8209;resolution shaft angle measurement.",
    externalLink: "https://www.sick.com/ae/en/encoders/c/g183695",
    downloadLink: null,
  },
  {
    slug: "distance-sensors",
    name: "Distance Sensors",
    category: "Industrial Sensors",
    parentPath: "/products/sensors",
    image: "/images/sensors/DISTANCE-SENSOR1.png",
    tag: "Industrial Sensors",
    description:
      "Laser and ultrasonic distance sensors provide precise, non-contact measurement of distance, position, and displacement in industrial automation applications. Using laser, ultrasonic, or time-of-flight technologies, they deliver reliable measurements across a wide range of distances and target surfaces, from millimeter-precise positioning to long-range detection in logistics and cranes.",
    keyApplications: [
      "Precise positioning of machine axes and actuators",
      "Level measurement in tanks, silos, and hoppers",
      "Height detection and profile measurement",
      "Gap and step measurement on production lines",
      "Crane positioning and anti-collision systems",
      "Robot and AGV distance and obstacle sensing",
    ],
    keyBenefits: [
      "Non-contact measurement for wear-free operation",
      "Laser, ultrasonic, and time-of-flight technologies available",
      "Millimeter-level precision for demanding applications",
      "Wide measurement range from mm to hundreds of meters",
      "Reliable performance on various target surfaces",
      "Compact and easy to integrate into machines",
    ],
    industries: [
      "Manufacturing and Machine Building",
      "Logistics and Warehousing",
      "Cranes and Material Handling",
      "Oil & Gas (Tank and Level Measurement)",
      "Robotics and Automation",
    ],
        label: "DISTANCE SENSORS",
    statement: "Long&#8209;range <b>laser distance sensors</b> delivering millimeter&#8209;accuracy position feedback.",
    externalLink: "https://www.sick.com/ae/en/distance-sensors/c/g102363",
    downloadLink: null,
  },
  {
    slug: "cylinder-sensors",
    name: "Cylinder Sensors",
    category: "Industrial Sensors",
    parentPath: "/products/sensors",
    image: "/images/sensors/CYLINDER-SENSOR.png",
    tag: "Industrial Sensors",
    description:
      "Pneumatic cylinder sensors detect the end positions of pneumatic cylinder pistons, providing reliable feedback for machine and process control systems. Available in T-slot, C-slot, and band mounting versions to fit standard cylinder profiles, they are compact, easy to install, and designed for long service life in continuous industrial automation environments.",
    keyApplications: [
      "End-position detection on pneumatic cylinders",
      "Piston position feedback for automated handling machines",
      "Clamping and gripping system position control",
      "Conveyor and material handling actuator feedback",
      "Assembly machine cylinder position monitoring",
      "General industrial pneumatic system control",
    ],
    keyBenefits: [
      "Reliable piston end-position detection",
      "T-slot, C-slot, and band mounting options",
      "Compact design for standard cylinder profiles",
      "Easy and fast installation and replacement",
      "Long service life in continuous operation",
      "Available in reed, GMR, and Hall-effect technologies",
    ],
    industries: [
      "Manufacturing and Machine Building",
      "Automotive and Assembly",
      "Packaging and Material Handling",
      "Pneumatics and Fluid Power",
      "General Industrial Automation",
    ],
    externalLink: "https://www.sick.com/ae/en/magnetic-sensors/c/g183641",
    downloadLink: null,
  },
  {
    slug: "contrast-sensors",
    name: "Contrast Sensors",
    category: "Industrial Sensors",
    parentPath: "/products/sensors",
    image: "/images/sensors/CONTRAST-SENSOR.png",
    tag: "Industrial Sensors",
    description:
      "High-speed contrast sensors detect differences in brightness and color on printed marks, registration marks, and labels at high speeds. Using RGB LED or white light technology, they provide reliable switching signals on a wide variety of print and packaging materials, making them essential for registration control, label detection, and print mark sensing in high-speed production.",
    keyApplications: [
      "Registration mark detection on printing and packaging lines",
      "Label gap and splice detection on labeling machines",
      "Print mark sensing for cutting and folding registration",
      "Color mark detection on flexible packaging films",
      "Web guiding and edge control systems",
      "Position control on converting and slitting machines",
    ],
    keyBenefits: [
      "Reliable contrast and color mark detection at high speeds",
      "RGB LED and white light technology options",
      "Teaches quickly to marks and backgrounds",
      "Stable detection on various print and packaging materials",
      "High switching frequency for fast production lines",
      "Compact design for tight machine installations",
    ],
    industries: [
      "Printing and Converting",
      "Packaging and Labeling",
      "Food & Beverage",
      "Pharmaceutical and Cosmetics",
      "Flexible Packaging and Films",
    ],
    externalLink: "https://www.sick.com/ae/en/contrast-sensors/c/g183685",
    downloadLink: null,
  },

  // ══ PLC (5) ═══════════════════════════════════════════════
  {
    slug: "melsec-iq-r-series",
    name: "MELSEC iQ-R Series",
    category: "PLC",
    parentPath: "/products/plc",
    image: "/images/plc/MELSEC-iQ-R-Series.png",
    tag: "PLC & Controller Systems",
    description:
      "The MELSEC iQ-R Series is a next-generation modular PAC/PLC automation platform designed for advanced and large-scale industrial automation. It delivers high-speed, high-performance control while improving productivity, engineering efficiency, and system availability. With a scalable modular architecture and a wide range of compatible modules, the iQ-R Series supports logic, process, motion, and information control within a unified system. It is ideally suited as a core controller for mission-critical industrial and oil & gas applications.",
    keyApplications: [
      "Oil & gas production facilities and gathering stations",
      "Refineries and petrochemical process units",
      "Tank farms, terminals, and pipeline systems",
      "Compressor, pump, and utility control systems",
      "Package units and skid-mounted systems",
      "Emergency shutdown (ESD) and interlock interface systems",
      "SCADA-based industrial plants and manufacturing facilities",
    ],
    keyBenefits: [
      "High-speed, deterministic control performance",
      "High-availability and reliable operation for critical processes",
      "Modular and scalable system architecture",
      "Multi-CPU capability for logic, process, and motion control",
      "Seamless integration with DCS, SCADA, MCCs, and field devices",
      "Reduced engineering, commissioning, and maintenance effort",
    ],
    industries: [
      "Oil & Gas (Upstream, Midstream, Downstream)",
      "Refineries and Petrochemical Industries",
      "Power Generation and Utilities",
      "Manufacturing Plants and Factories",
      "EPC Projects and System Integrators",
    ],
        label: "MELSEC iQ-R",
    statement: "Next&#8209;generation <b>programmable automation controller</b> for multi&#8209;discipline enterprise production.",
    externalLink:
      "https://www.mitsubishielectric.com/fa/products/cnt/plcr/items/index.html",
    downloadLink:
      "https://www.mitsubishielectric.com/dl/fa/document/catalog/plcr/l08298eng/l08298engz.pdf",
  },
  {
    slug: "melsec-q-series",
    name: "MELSEC-Q Series",
    category: "PLC",
    parentPath: "/products/plc",
    image: "/images/plc/MELSEC-Q-Series-.webp",
    tag: "PLC & Controller Systems",
    description:
      "The MELSEC-Q Series is a modular PLC automation platform designed for medium to large-scale industrial automation systems. It offers reliable and stable control performance with a flexible, expandable architecture to suit a wide range of applications. With its proven hardware design and extensive module lineup, the MELSEC-Q Series supports logic, process, and motion control, making it a dependable choice for long-term industrial and oil & gas operations.",
    keyApplications: [
      "Oil & gas production and processing facilities",
      "Refineries and petrochemical units",
      "Tank farms, terminals, and pipeline systems",
      "Compressor, pump, and utility control systems",
      "Package units and skid-mounted systems",
      "SCADA-based industrial plants and factories",
    ],
    keyBenefits: [
      "Reliable and stable industrial control performance",
      "Modular and expandable system architecture",
      "Suitable for continuous operation in harsh environments",
      "Wide range of I/O, motion, process, and communication modules",
      "Seamless integration with SCADA, DCS (interface level), and field devices",
      "Proven platform with long lifecycle support",
    ],
    industries: [
      "Oil & Gas (Upstream, Midstream, Downstream)",
      "Refineries and Petrochemical Industries",
      "Power Generation and Utilities",
      "Manufacturing Plants and Factories",
      "EPC Projects and System Integrators",
    ],
        label: "MELSEC-Q",
    statement: "Modular <b>multi&#8209;CPU automation platform</b> for high&#8209;speed sequence and process control.",
    externalLink:
      "https://www.mitsubishielectric.com/fa/products/cnt/plcq/items/index.html",
    downloadLink: null,
  },
  {
    slug: "fx5u-plc",
    name: "FX5U",
    category: "PLC",
    parentPath: "/products/plc",
    image: "/images/plc/FX5U.png",
    tag: "PLC & Controller Systems",
    description:
      "The FX5U is a compact, high-performance PLC from the iQ-F Series, designed for efficient control of machines, packages, and auxiliary systems. It combines high-speed processing, built-in I/O, and integrated motion and communication functions in a space-saving design. The FX5U supports system expansion and networking, making it suitable for factory automation and package-based applications within industrial and oil & gas facilities, typically interfaced to higher-level PLC or DCS systems.",
    keyApplications: [
      "Package units and skid-mounted systems (pump skids, dosing skids, lube oil skids)",
      "Auxiliary and utility systems in oil & gas facilities",
      "Machine automation in refineries, plants, and workshops",
      "Packaging, bottling, and material handling systems",
      "Production lines and assembly systems",
      "Local control panels interfaced to PLC / DCS / SCADA",
    ],
    keyBenefits: [
      "High-speed control performance for machine and package automation",
      "Compact design with built-in I/O and functions",
      "Scalable system with easy expansion options",
      "Integrated communication and positioning functions",
      "Reliable operation for continuous industrial use",
      "Reduced panel space, wiring, and engineering effort",
    ],
    industries: [
      "Oil & Gas (Package units and auxiliary systems)",
      "Manufacturing Plants and Factories",
      "Food & Beverage Processing",
      "Packaging and Material Handling",
      "Machine Builders & Equipment Packagers",
    ],
        label: "FX5U",
    statement: "Compact <b>iQ&#8209;F series PLC</b> with integrated Ethernet, analog, and motion control.",
    externalLink:
      "https://www.mitsubishielectric.com/fa/products/cnt/plcf/items/index.html",
    downloadLink: null,
  },
  {
    slug: "fx5uj-plc-2",
    name: "FX5UJ",
    category: "PLC",
    parentPath: "/products/plc",
    image: "/images/plc/FX5UJ.png",
    tag: "PLC & Controller Systems",
    description:
      "The FX5UJ is a compact PLC from the iQ-F Series, equipped as standard with an SD memory card slot, built-in USB (Mini-B) connector, and built-in Ethernet port. It includes built-in functions such as positioning control and high-speed counters, allowing multiple control functions to be integrated into a single unit. By condensing these functions, the FX5UJ improves ease of use, system flexibility, and overall efficiency for machine and package automation applications.",
    keyApplications: [
      "Simple package units and auxiliary skids",
      "Cost-sensitive machinery and equipment",
      "Basic pump, fan, and utility panels",
      "Simple material handling and conveyors",
      "Standalone local control panels",
    ],
    keyBenefits: [
      "High-speed basic control performance",
      "Cost-effective PLC solution",
      "Compact design with essential I/O",
      "Easy programming with GX Works3",
      "Reliable operation for standard industrial use",
      "Reduced system complexity and cost",
    ],
    industries: [
      "Oil & Gas (auxiliary and non-critical packages)",
      "Manufacturing Plants and Factories",
      "Machine Builders & Equipment Packagers",
      "Packaging and Light Industry",
      "Utilities and Auxiliary Systems",
    ],
        label: "FX5UJ",
    statement: "Cost&#8209;effective <b>micro PLC controller</b> built for compact machinery and standalone systems.",
    externalLink:
      "https://www.mitsubishielectric.com/fa/products/cnt/plcf/items/index.html",
    downloadLink: null,
  },
  {
    slug: "fx5s-plc",
    name: "FX5S",
    category: "PLC",
    parentPath: "/products/plc",
    image: "/images/plc/FX5S.jpg",
    tag: "PLC & Controller Systems",
    description:
      "The FX5S is a PLC from the iQ-F Series, standard equipped with a built-in USB (Mini-B) connector and built-in Ethernet port. It features a compact design while condensing high basic performance, including positioning and IoT-related functions, along with ease of use. These features facilitate simple and efficient configuration of user systems, making the FX5S suitable for basic and compact automation applications.",
    keyApplications: [
      "Basic machine control and simple automation systems",
      "Compact machinery and standardized equipment",
      "Basic pump, fan, and utility control panels",
      "Simple material handling and conveyor systems",
      "Standalone control applications",
    ],
    keyBenefits: [
      "High-speed basic control performance",
      "Compact and economical PLC solution",
      "Simple system configuration and programming",
      "Compatible with iQ-F Series engineering environment",
      "Reliable operation for continuous industrial use",
    ],
    industries: [
      "Manufacturing Plants and Factories",
      "Machine Builders & Equipment Packagers",
      "Packaging and Light Industry",
      "Utilities and Auxiliary Systems",
      "General Industrial Applications",
    ],
        label: "FX5S",
    statement: "Entry&#8209;level <b>micro PLC</b> engineered for simple machine automation and basic I/O.",
    externalLink:
      "https://www.mitsubishielectric.com/fa/products/cnt/plcf/items/index.html",
    downloadLink: null,
  },

  // ══ ICONICS (1) ═══════════════════════════════════════════
  {
    slug: "genesis64",
    name: "GENESIS64",
    category: "SCADA & HMI",
    parentPath: "/products/iconics",
    image: "/images/product-photos/scada-historian-cutout.png",
    tag: "SCADA & IIoT Supervision",
    description:
      "GENESIS64 is an enterprise 64-bit, web-enabled SCADA and HMI software suite designed for real-time visualization, monitoring, and control of industrial processes. Built on a modern, scalable architecture, GENESIS64 provides advanced analytics, alarm management, historical data logging, and analytics. It supports seamless integration with PLCs, DCS, and field devices, making it suitable for industrial, infrastructure, and energy applications.",
    keyApplications: [
      "Oil & gas production facilities and refineries",
      "Power generation, water, and utility plants",
      "SCADA systems for pipelines, tank farms, and terminals",
      "Manufacturing plants and factories",
      "Building and infrastructure management systems",
      "Centralized control rooms and remote monitoring systems",
    ],
    keyBenefits: [
      "High-performance 64-bit SCADA and HMI platform",
      "Advanced real-time visualization and dashboards",
      "Integrated alarm management and historical trending",
      "Scalable architecture for small systems to large plants",
      "Seamless connectivity with PLCs, DCS, and OPC UA devices",
      "Secure, web-enabled access for operators and engineers",
    ],
    industries: [
      "Oil & Gas",
      "Power and Utilities",
      "Manufacturing Plants and Factories",
      "Infrastructure and Smart Facilities",
      "EPC Projects and System Integrators",
    ],
        label: "GENESIS64",
    statement: "64&#8209;bit <b>SCADA and IoT visualization suite</b> for enterprise automation and telemetry.",
    externalLink: "https://iconics.com/Products/GENESIS64",
    downloadLink: null,
  },

  // ══ GOT (1) ═══════════════════════════════════════════════
  {
    slug: "got2000series",
    name: "GOT2000 Series",
    category: "HMI Panels",
    parentPath: "/products/got",
    image: "/images/got/GOT2000-Series.png",
    tag: "Graphic HMI Panels",
    description:
      "The GOT2000 Series is a high-performance graphic operation terminal (HMI) engineered to enhance operability, visualization, and monitoring in industrial automation systems. It offers high-resolution displays, advanced graphics, and intuitive touch operation, enabling efficient interaction between operators and control systems. With broad connectivity and protocol compatibility across modular PLCs and industrial controllers, the GOT2000 Series supports improved productivity, reduced downtime, and easier system operation.",
    variants: [
      "GT27 Advanced",
      "GT25 Superior Performance Intermediate",
      "GT25/21 Wide",
      "GT21 Compact Series",
    ],
    keyApplications: [
      "Operator panels for oil & gas facilities and refineries",
      "HMI for package units and skid-mounted systems",
      "Monitoring and control of utilities (power, water, air, fuel gas)",
      "Machine and process visualization in factories",
      "Local operator interface for PLC- and SCADA-based systems",
      "Control room panels and field operator stations",
    ],
    keyBenefits: [
      "High-resolution, wide-screen displays for clear visualization",
      "Fast and responsive touch operation",
      "Advanced graphics, alarms, and trend display",
      "Seamless connectivity with iQ-R, Q, and FX Series programmable controllers",
      "Supports multiple communication protocols",
      "Robust industrial design for harsh environments",
    ],
    industries: [
      "Electrical, Industrial, and Pump System Integrators",
      "HVAC, Crane, and Lift System Integrators",
      "Power, Water, and Wastewater Treatment Facilities",
      "Oil & Gas and Petrochemical Facilities",
      "Manufacturing Plants and Factories",
    ],
        label: "GOT2000 SERIES",
    statement: "Industrial <b>touch screen HMI panels</b> with multi&#8209;touch gestures and high&#8209;definition display.",
    externalLink:
      "https://www.mitsubishielectric.com/fa/products/hmi/got/items/got2000/index.html",
    downloadLink: null,
  },

  // ══ FREQUENCY INVERTERS VFD (10) ═════════════════════════
  {
    slug: "e800e",
    name: "E800-E Series (Ethernet Communication)",
    category: "Frequency Inverters (VFD)",
    parentPath: "/products/frequency-inverter-vfd",
    image: "/images/frequency-inverters/FR-E800.webp",
    tag: "Frequency Inverters (VFD)",
    description:
      "The FR-E800-E Series is an advanced compact variable frequency drive with dedicated Ethernet communication, designed for high-efficiency motor control in general-purpose, pump, and fan applications. It delivers vector control performance, high-speed stability, built-in safety, and seamless Ethernet network integration for modern industrial and HVAC utility drives.",
    keyApplications: [
      "Pumps for water supply, wastewater, and desalination systems",
      "HVAC fans, blowers, AHUs, and cooling towers",
      "Oil & gas utility skids and auxiliary pump systems",
      "Compressors and industrial ventilation systems",
      "Conveyors and material handling drives",
      "General machinery and packaged industrial equipment",
    ],
    keyBenefits: [
      "High-performance vector control with stable high-speed operation",
      "Energy-saving pump and fan functions",
      "Compact, space-saving design",
      "Built-in Ethernet communication for network integration",
      "Integrated safety and industrial reliability",
    ],
    industries: [
      "Electrical and Control Panel Integrators",
      "HVAC & Building Management System Integrators",
      "Water, Wastewater & Desalination Facilities",
      "Oil & Gas and Petrochemical Utility Systems",
      "Power Generation Auxiliary Systems",
      "Machine Builders and Skid Manufacturers",
    ],
        label: "FR-E800-E",
    statement: "Compact <b>variable frequency drive</b> with dual Ethernet ports and predictive maintenance.",
    externalLink:
      "https://emea.mitsubishielectric.com/fa/products/drv/inv/fr_a800/fra800e",
    downloadLink: null,
  },
  {
    slug: "cs80",
    name: "FR-CS80 Series",
    category: "Frequency Inverters (VFD)",
    parentPath: "/products/frequency-inverter-vfd",
    image: "/images/frequency-inverters/CS80.webp",
    tag: "Frequency Inverters (VFD)",
    description:
      "The FR-CS80 Series is a compact, smart variable frequency drive (VFD) offering general-purpose magnetic flux vector motor control in one of the industry's smallest compact bodies. The design focuses on space-saving installation, ease of use, and reliable performance for a wide range of industrial applications.",
    keyApplications: [
      "Speed control of pumps and compressors in oil & gas facilities",
      "Fan and blower motor control for utility systems",
      "Conveyor and material handling drives",
      "HVAC and industrial ventilation systems",
      "General machine and production equipment requiring motor speed control",
      "Local drive control on packaged and skid-mounted units",
    ],
    keyBenefits: [
      "Compact, low-heat, space-saving design",
      "General-purpose vector motor control",
      "Reduced wiring and faster installation",
      "Reliable continuous-duty operation",
      "Flexible expansion with plug-in I/O and communication options",
      "Easy operation and maintenance",
    ],
    industries: [
      "Electrical, Industrial, and Pump System Integrators",
      "HVAC, Crane, and Lift System Integrators",
      "Power, Water, and Wastewater Treatment Facilities",
      "Oil & Gas and Petrochemical Facilities",
      "Manufacturing Plants and Factories",
    ],
        label: "FR-CS80",
    statement: "Cost&#8209;effective <b>compact inverter</b> designed for energy&#8209;saving small motor applications.",
    externalLink:
      "https://emea.mitsubishielectric.com/fa/products/drv/inv/fr_cs",
    downloadLink: null,
  },
  {
    slug: "frd700",
    name: "FR-D700 Series",
    category: "Frequency Inverters (VFD)",
    parentPath: "/products/frequency-inverter-vfd",
    image: "/images/frequency-inverters/FR-E800.webp",
    tag: "Frequency Inverters (VFD)",
    description:
      "The FR-D700 Series is a compact, general-purpose frequency inverter designed for simple, reliable, and cost-efficient motor speed control. Featuring a space-saving design, easy operation, and stable performance, the FR-D700 Series is well suited for basic industrial drive applications. It provides an economical solution for factories, utilities, and auxiliary systems where simplicity, reliability, and low total cost are key requirements.",
    keyApplications: [
      "Speed control of pumps, fans, and blowers",
      "Conveyor and material handling motor control",
      "Utility and auxiliary motor systems",
      "Basic machines and production equipment",
      "Skid packages and local drive panels",
    ],
    keyBenefits: [
      "Simple and easy setup and operation with built-in controls",
      "General-purpose control with V/F and magnetic flux vector options",
      "Compact and space-saving body for panel-mounted applications",
      "Reliable and stable motor control for continuous operation",
      "Supports wide application range with flexible settings",
      "Designed for easy maintenance and long service life",
    ],
    industries: [
      "Electrical, Pump, and Industrial System Integrators",
      "Industrial and Utility Auxiliary Systems",
      "Manufacturing Plants and Factories",
      "Power, Water, and Wastewater Treatment Utilities",
      "Oil & Gas Facilities (Auxiliary and Non-Critical Systems)",
    ],
        label: "FR-D700",
    statement: "Ultra&#8209;compact <b>general&#8209;purpose inverter</b> with high startup torque and simple setup.",
    externalLink:
      "https://emea.mitsubishielectric.com/fa/products/drv/inv/frd-series/frd700",
    downloadLink: null,
  },
  {
    slug: "fre800",
    name: "FR-E800 Series",
    category: "Frequency Inverters (VFD)",
    parentPath: "/products/frequency-inverter-vfd",
    image: "/images/frequency-inverters/FR-E800-2.webp",
    tag: "Frequency Inverters (VFD)",
    description:
      "The FR-E800 Series is an advanced compact variable frequency drive designed for high-efficiency motor control in general-purpose, pump, and fan applications. It delivers vector control performance, high-speed stability, built-in safety, and Ethernet connectivity in a space-saving design, making it ideal for modern HVAC systems, water treatment plants, and industrial utility drives.",
    keyApplications: [
      "Pumps for water supply, wastewater, and desalination systems",
      "HVAC fans, blowers, AHUs, and cooling towers",
      "Oil & gas utility skids and auxiliary pump systems",
      "Compressors and industrial ventilation systems",
      "Conveyors and material handling drives",
      "General machinery and packaged industrial equipment",
    ],
    keyBenefits: [
      "High-performance vector control with stable high-speed operation",
      "Energy-saving pump and fan functions",
      "Compact, space-saving design",
      "Built-in Ethernet connectivity",
      "Integrated safety and industrial reliability",
    ],
    industries: [
      "Electrical and Control Panel Integrators",
      "HVAC & Building Management System Integrators",
      "Water, Wastewater & Desalination Facilities",
      "Oil & Gas and Petrochemical Utility Systems",
      "Power Generation Auxiliary Systems",
      "Machine Builders and Skid Manufacturers",
    ],
        label: "FR-E800",
    statement: "All&#8209;in&#8209;one <b>multi&#8209;network variable speed drive</b> with functional safety and AI diagnostics.",
    externalLink:
      "https://emea.mitsubishielectric.com/fa/products/drv/inv/fr_a800/fra800e",
    downloadLink: null,
  },
  {
    slug: "e800sce",
    name: "E800-SCE Series (Ethernet Safety Communication)",
    category: "Frequency Inverters (VFD)",
    parentPath: "/products/frequency-inverter-vfd",
    image: "/images/frequency-inverters/FR-E800-2.webp",
    tag: "Frequency Inverters (VFD)",
    description:
      "The FR-E800-SCE Series is an advanced compact variable frequency drive with Ethernet Safety Communication, designed for applications requiring both high-efficiency motor control and integrated functional safety. It supports Safety over EtherNet/IP and delivers vector control performance, high-speed stability, and built-in safety functions in a space-saving design.",
    keyApplications: [
      "Pumps for water supply, wastewater, and desalination systems",
      "HVAC fans, blowers, AHUs, and cooling towers",
      "Oil & gas utility skids and auxiliary pump systems",
      "Compressors and industrial ventilation systems",
      "Conveyors and material handling drives",
      "Safety-critical machinery and packaged industrial equipment",
    ],
    keyBenefits: [
      "High-performance vector control with stable high-speed operation",
      "Energy-saving pump and fan functions",
      "Compact, space-saving design",
      "Built-in Ethernet Safety Communication (Safety over EtherNet/IP)",
      "Integrated functional safety for SIL-rated applications",
    ],
    industries: [
      "Electrical and Control Panel Integrators",
      "HVAC & Building Management System Integrators",
      "Water, Wastewater & Desalination Facilities",
      "Oil & Gas and Petrochemical Utility Systems",
      "Power Generation Auxiliary Systems",
      "Machine Builders and Skid Manufacturers",
    ],
        label: "FR-E800-SCE",
    statement: "Ethernet <b>safety communication inverter</b> supporting CIP Safety and PROFIsafe protocols.",
    externalLink:
      "https://emea.mitsubishielectric.com/fa/products/drv/inv/fr_a800/fra800e",
    downloadLink: null,
  },
  {
    slug: "frf800",
    name: "FR-F800 Series",
    category: "Frequency Inverters (VFD)",
    parentPath: "/products/frequency-inverter-vfd",
    image: "/images/frequency-inverters/FR-F800.webp",
    tag: "Frequency Inverters (VFD)",
    description:
      "The FR-F800 Series is a high-performance energy-saving variable frequency drive engineered specifically for pump, fan, and HVAC applications. It combines advanced vector control, high efficiency, built-in energy optimization, and robust industrial design, making it ideal for large HVAC plants, water treatment facilities, and oil & gas utility systems. The FR-F800 is optimized for continuous-duty, high-reliability operation in demanding environments.",
    keyApplications: [
      "Large pumps in water, wastewater, and desalination plants",
      "HVAC systems (chillers, cooling towers, AHUs, and ventilation fans)",
      "Oil & gas utility pumps and ventilation systems",
      "Power plant auxiliary pumps and fans",
      "District cooling and building utility systems",
      "Industrial air handling and process ventilation",
    ],
    keyBenefits: [
      "High-efficiency vector control for pumps and fans",
      "Built-in energy-saving functions",
      "Wide power range for utility and industrial drives",
      "Ethernet and fieldbus connectivity",
      "24/7 industrial-grade reliability",
    ],
    industries: [
      "Electrical and Control Panel Integrators",
      "HVAC & District Cooling System Integrators",
      "Water, Wastewater & Desalination Facilities",
      "Oil & Gas and Petrochemical Utility Systems",
      "Power Generation Plants",
      "Large Industrial and Infrastructure Facilities",
    ],
        label: "FR-F800",
    statement: "Energy&#8209;saving <b>pump and fan inverter</b> with advanced motor control algorithms.",
    externalLink:
      "https://emea.mitsubishielectric.com/fa/products/drv/inv/fr_f800",
    downloadLink: null,
  },
  {
    slug: "f800e",
    name: "FR-F800-E Series",
    category: "Frequency Inverters (VFD)",
    parentPath: "/products/frequency-inverter-vfd",
    image: "/images/frequency-inverters/FR-F800.webp",
    tag: "Frequency Inverters (VFD)",
    description:
      "The FR-F800-E Series is an energy-optimized pump and fan inverter with built-in Ethernet and BACnet/IP, designed for direct integration into HVAC, BMS, and utility networks. It delivers high-efficiency pump and fan control with seamless connectivity to building management and industrial automation systems.",
    keyApplications: [
      "Large pumps in water, wastewater, and desalination plants",
      "HVAC systems (chillers, cooling towers, AHUs, and ventilation fans)",
      "Oil & gas utility pumps and ventilation systems",
      "Power plant auxiliary pumps and fans",
      "District cooling and building utility systems",
      "Industrial air handling and process ventilation",
    ],
    keyBenefits: [
      "High-efficiency vector control for pumps and fans",
      "Built-in Ethernet and BACnet/IP for BMS integration",
      "Wide power range for utility and industrial drives",
      "Energy-saving optimization functions",
      "24/7 industrial-grade reliability",
    ],
    industries: [
      "Electrical and Control Panel Integrators",
      "HVAC & District Cooling System Integrators",
      "Water, Wastewater & Desalination Facilities",
      "Oil & Gas and Petrochemical Utility Systems",
      "Power Generation Plants",
      "Large Industrial and Infrastructure Facilities",
    ],
        label: "FR-F800-E",
    statement: "Network&#8209;connected <b>fan and pump drive</b> with BACnet and Modbus TCP integration.",
    externalLink:
      "https://emea.mitsubishielectric.com/fa/products/drv/inv/fr_f800/frf800e",
    downloadLink: null,
  },
  {
    slug: "f846e",
    name: "FR-F846-E Series",
    category: "Frequency Inverters (VFD)",
    parentPath: "/products/frequency-inverter-vfd",
    image: "/images/frequency-inverters/FR-F800.webp",
    tag: "Frequency Inverters (VFD)",
    description:
      "The FR-F846-E2 is the IP55 stand-alone version of the proven FR-F800 series, designed for installation outside control panels in demanding industrial and HVAC environments. Its IP55 enclosure rating allows direct field mounting, eliminating the need for an additional control panel enclosure in many applications.",
    keyApplications: [
      "Large pumps in water, wastewater, and desalination plants",
      "HVAC systems (chillers, cooling towers, AHUs, and ventilation fans)",
      "Oil & gas utility pumps and ventilation systems",
      "Power plant auxiliary pumps and fans",
      "District cooling and building utility systems",
      "Industrial air handling and process ventilation",
    ],
    keyBenefits: [
      "IP55 enclosure for outdoor and field installation",
      "Stand-alone installation without control panel required",
      "High-efficiency vector control for pumps and fans",
      "Built-in energy-saving functions",
      "Wide power range for utility and industrial drives",
      "24/7 industrial-grade reliability",
    ],
    industries: [
      "Electrical and Control Panel Integrators",
      "HVAC & District Cooling System Integrators",
      "Water, Wastewater & Desalination Facilities",
      "Oil & Gas and Petrochemical Utility Systems",
      "Power Generation Plants",
      "Large Industrial and Infrastructure Facilities",
    ],
        label: "FR-F846-E",
    statement: "IP55 <b>dust and splash&#8209;proof inverter</b> for demanding HVAC and outdoor environments.",
    externalLink:
      "https://emea.mitsubishielectric.com/fa/products/drv/inv/fr_f800/frf846e2",
    downloadLink: null,
  },
  {
    slug: "fra800e",
    name: "FR-A800-E Series",
    category: "Frequency Inverters (VFD)",
    parentPath: "/products/frequency-inverter-vfd",
    image: "/images/frequency-inverters/FR-A800.webp",
    tag: "Frequency Inverters (VFD)",
    description:
      "The FR-A800-E Series is a high-performance industrial frequency inverter with built-in 100 Mbit Ethernet TCP/IP, enabling advanced remote monitoring, parameter adjustment, and seamless integration into modern networked control systems. It delivers servo-like vector control, high torque, and fast dynamic response for demanding applications such as cranes, hoists, conveyors, and heavy industrial machinery.",
    keyApplications: [
      "Cranes, hoists, and elevators",
      "Heavy conveyors and material handling systems",
      "Extruders, mixers, and crushers",
      "Winders, unwinders, and tension control systems",
      "Oil & gas process equipment and skids",
      "High-performance machine drives",
    ],
    keyBenefits: [
      "High-performance, servo-like motor control",
      "Stable low- and zero-speed operation",
      "Wide power range for light to heavy duty drives",
      "Built-in safety and protection functions",
      "Industrial network connectivity via 100 Mbit Ethernet TCP/IP",
    ],
    industries: [
      "Heavy Industrial Machine Builders",
      "Oil & Gas and Petrochemical Plants",
      "Electrical and Control Panel Integrators",
      "Steel, Cement, and Mining Industries",
      "Ports, Cranes, and Material Handling Systems",
      "Manufacturing and Process Plants",
    ],
        label: "FR-A800-E",
    statement: "High&#8209;performance <b>vector drive</b> with Ethernet capability for demanding machine axes.",
    externalLink:
      "https://emea.mitsubishielectric.com/fa/products/drv/inv/fr_a800/fra800e",
    downloadLink: null,
  },
  {
    slug: "a741",
    name: "FR-A741 Regenerative Series",
    category: "Frequency Inverters (VFD)",
    parentPath: "/products/frequency-inverter-vfd",
    image: "/images/frequency-inverters/FR-A800.webp",
    tag: "Frequency Inverters (VFD)",
    description:
      "The FR-A741 Regenerative Inverter is a compact, high-performance frequency inverter designed for hoist drives and high-powered machines where motor torque is used for regenerative braking. It features a built-in regenerative converter that feeds braking energy back into the power supply instead of dissipating it as heat, providing an energy-efficient and low-heat solution for lifting, lowering, and overhauling load applications.",
    keyApplications: [
      "Cranes, hoists, and lifting systems",
      "Elevators and vertical transport systems",
      "Winders and unwinders",
      "Overhauling conveyors and downhill loads",
      "Test benches and dynamometers",
      "Heavy machines with frequent braking cycles",
    ],
    keyBenefits: [
      "Built-in regenerative braking — feeds energy back to supply",
      "High-performance vector control for precise hoist operation",
      "Compact all-in-one design with no external braking resistor",
      "Reduced heat generation and energy loss",
      "Heavy-duty industrial reliability for continuous operation",
    ],
    industries: [
      "Electrical and Control Panel Integrators",
      "Ports, Cranes, and Lifting System Operators",
      "Steel, Metal, and Rolling Mill Plants",
      "Oil & Gas and Petrochemical Facilities",
      "Manufacturing and Test Facilities",
      "Heavy Industrial Plants",
    ],
        label: "FR-A741",
    statement: "Power&#8209;regenerative <b>integrated inverter drive</b> for energy return during braking.",
    externalLink:
      "https://emea.mitsubishielectric.com/fa/products/drv/inv/fr_a800/fra741",
    downloadLink: null,
  },

  // ══ AC SERVOS (6) ═════════════════════════════════════════
  {
    slug: "melservo-je-servo-drive",
    name: "MR-JE Series Servo Drive",
    category: "AC Servos",
    parentPath: "/products/acservos",
    image: "/images/acservos/MR-JE-Servo-Amplifier.webp",
    tag: "AC Servos & Motion",
    series: "MELSERVO-JE Series",
    description:
      "The MR-JE Series is a compact, cost-effective AC servo drive platform designed for basic positioning, speed, and torque control in small to mid-size machines. It provides reliable servo performance in a simple, easy-to-integrate design, making it ideal for packaged machinery and light automation systems.",
    keyApplications: [
      "Indexing tables and feeders",
      "Packaging and labeling machines",
      "Conveyors and transfer systems",
      "Simple pick-and-place units",
      "Printing and textile machinery",
      "General automation machinery",
    ],
    keyBenefits: [
      "Compact AC servo solution for simple motion and positioning tasks",
      "High-resolution encoder support for smooth and accurate control",
      "Fast setup, auto-tuning, and diagnostics via integrated servo commissioning software",
      "Ethernet and CC-Link IE Field Basic (MR-JE-C models) for PLC connectivity",
      "Cost-effective and reliable design for machinery and light industrial use",
    ],
    industries: [
      "Industrial machine builders",
      "Packaging and food processing plants",
      "Electronics and light manufacturing",
      "Printing and textile industries",
      "Automation system integrators",
      "General industrial machinery",
    ],
    externalLink:
      "https://emea.mitsubishielectric.com/fa/products/drv/servo/mr_je/servo-amplifier",
    downloadLink:
      "https://emea.mitsubishielectric.com/fa/get-asset?asset=https%3A%2F%2Feu-assets.contentstack.com%2Fv3%2Fassets%2Fblt5412ff9af9aef77f%2Fbltcf571e9202addd21%2F660e56710a59125ad21530cc%2Fl03086engh.pdf",
  },
  {
    slug: "melservo-je-hg-kn-servo-motor",
    name: "HG-KN Series Servo Motors",
    category: "AC Servos",
    parentPath: "/products/acservos",
    image: "/images/acservos/mr_j5_lineup_2.webp",
    tag: "AC Servos & Motion",
    series: "MELSERVO-JE Series",
    description:
      "The HG-KN Series is a compact AC servo motor range designed for high-response, precise motion control in small to medium-size machines. These motors are optimized for use with MR-JE and MR-J4 servo amplifiers, delivering smooth motion, high speed, and accurate positioning in a space-saving design.",
    keyApplications: [
      "Packaging and labeling machines",
      "Pick-and-place and small robotics",
      "Indexing tables and feeders",
      "Conveyors and material handling",
      "Printing and textile machines",
      "General automation machinery",
    ],
    keyBenefits: [
      "Compact, high-speed AC servo motors for precise positioning",
      "High-resolution encoder for smooth and accurate control",
      "Wide speed range up to high RPM for dynamic machine operation",
      "Brake and brakeless options for vertical and horizontal axes",
      "Direct compatibility with MR-JE and MR-J4 servo drives",
    ],
    industries: [
      "Industrial machine builders",
      "Packaging and food processing plants",
      "Electronics and assembly lines",
      "Printing and textile industries",
      "Automation system integrators",
      "Light industrial machinery manufacturers",
    ],
    externalLink:
      "https://emea.mitsubishielectric.com/fa/products/drv/servo/mr_je/rotary-servo-motor",
    downloadLink:
      "https://emea.mitsubishielectric.com/fa/get-asset?asset=https%3A%2F%2Feu-assets.contentstack.com%2Fv3%2Fassets%2Fblt5412ff9af9aef77f%2Fbltcf571e9202addd21%2F660e56710a59125ad21530cc%2Fl03086engh.pdf",
  },
  {
    slug: "melservo-je-hg-sn-servo-motor",
    name: "HG-SN Series Servo Motors",
    category: "AC Servos",
    parentPath: "/products/acservos",
    image: "/images/acservos/mr_j5_lineup_2.webp",
    tag: "AC Servos & Motion",
    series: "MELSERVO-JE Series",
    description:
      "The HG-SN Series is a medium-capacity AC servo motor range designed for high-torque, high-accuracy motion control in industrial and packaged machinery. These motors are optimized for use with MR-JE servo amplifiers, delivering stable speed, strong torque, and precise positioning in a robust industrial design.",
    keyApplications: [
      "Packaging and material handling machines",
      "Indexing tables and rotary axes",
      "Printing, converting, and textile machinery",
      "Pick-and-place and assembly systems",
      "Light to medium industrial automation equipment",
      "Automated production and process machines",
    ],
    keyBenefits: [
      "High-torque AC servo motors for smooth and stable motion",
      "17-bit high-resolution encoder (131,072 pulses per revolution) for precise positioning",
      "Power range from 500 W to 3 kW for medium-duty industrial drives",
      "Brake and brakeless versions for vertical and horizontal axes",
      "Oil-sealed and wedged shaft options for long service life in industrial environments",
    ],
    industries: [
      "Industrial machine builders",
      "Packaging and converting industries",
      "Electronics and assembly lines",
      "Textile and printing plants",
      "Automation system integrators",
      "General industrial machinery manufacturers",
    ],
    externalLink:
      "https://emea.mitsubishielectric.com/fa/products/drv/servo/mr_je/rotary-servo-motor",
    downloadLink:
      "https://emea.mitsubishielectric.com/fa/get-asset?asset=https%3A%2F%2Feu-assets.contentstack.com%2Fv3%2Fassets%2Fblt5412ff9af9aef77f%2Fbltcf571e9202addd21%2F660e56710a59125ad21530cc%2Fl03086engh.pdf",
  },
  {
    slug: "melservo-jet-servo-drive",
    name: "MR-JET Series Servo Drive",
    category: "AC Servos",
    parentPath: "/products/acservos",
    image: "/images/acservos/mr_jet_lineup_1.webp",
    tag: "AC Servos & Motion",
    series: "MELSERVO-JET Series",
    description:
      "The MR-JET Series is an EtherCAT-based AC servo drive platform designed for high-speed, synchronized, multi-axis motion control in modern automation systems. It provides real-time networked motion, advanced control modes, and compact hardware, making it ideal for packaging lines, robotics, conveyors, and coordinated machine axes. MR-JET covers a power range of 100 W to 1 kW and supports EtherCAT, CC-Link IE Field Basic, and CC-Link IE Field TSN depending on model.",
    keyApplications: [
      "Multi-axis packaging and filling machines",
      "Pick-and-place and small robotics",
      "Synchronized conveyors and indexing systems",
      "Electronic cam and cut-to-length machines",
      "Assembly and inspection equipment",
      "Multi-axis machines requiring real-time motion control",
    ],
    keyBenefits: [
      "EtherCAT and CC-Link IE Field TSN support for real-time synchronized motion",
      "Advanced control modes including CSP, CSV, CST, CT and PTP",
      "High-speed, high-precision servo control for coordinated machine axes",
      "Compact servo amplifiers for space-saving control panels",
      "Supports HG-KNS and HG-SNS servo motors from 100 W up to 3 kW in matched sets",
    ],
    industries: [
      "Industrial machine builders",
      "Packaging and converting industries",
      "Electronics and assembly lines",
      "Automation system integrators",
      "Printing and labeling machinery",
      "General industrial automation",
    ],
    externalLink:
      "https://emea.mitsubishielectric.com/fa/products/drv/servo/mr_jet/servo-amplifier",
    downloadLink: null,
  },
  {
    slug: "melservo-jet-hg-kns-servo-motor",
    name: "HG-KNS Series Servo Motors",
    category: "AC Servos",
    parentPath: "/products/acservos",
    image: "/images/acservos/MR-JET_SERVO_MOTOR.webp",
    tag: "AC Servos & Motion",
    series: "MELSERVO-JET Series",
    description:
      "The HG-KNS Series is a compact, high-response AC servo motor range built for high-speed EtherCAT-based MR-JET servo systems. These motors deliver fast acceleration, smooth motion, and precise positioning, making them ideal for high-speed, multi-axis automation machines.",
    keyApplications: [
      "High-speed packaging and labeling machines",
      "Pick-and-place and small robotics",
      "Indexing tables and rotary axes",
      "Synchronized conveyors",
      "Cut-to-length and electronic cam machines",
      "Automated assembly and production equipment",
    ],
    keyBenefits: [
      "Optimized for MR-JET EtherCAT servo drives for synchronized motion control",
      "High-speed operation (3000 rpm, high peak torque) for fast machine cycles",
      "High-resolution encoder for smooth and accurate positioning",
      "Brake, oil-sealed, and wedged shaft options for industrial environments",
      "Compact, low-inertia design for dynamic and precise motion",
    ],
    industries: [
      "Industrial machine builders",
      "Packaging and converting industries",
      "Electronics and assembly lines",
      "Automation system integrators",
      "Printing and labeling machinery",
      "General industrial automation",
    ],
    externalLink:
      "https://emea.mitsubishielectric.com/fa/products/drv/servo/mr_jet/rotary-servo-motor",
    downloadLink: null,
  },
  {
    slug: "melservo-jet-hg-sns-servo-motor",
    name: "HG-SNS Series Servo Motors",
    category: "AC Servos",
    parentPath: "/products/acservos",
    image: "/images/acservos/MR-JET_SERVO_MOTOR.webp",
    tag: "AC Servos & Motion",
    series: "MELSERVO-JET Series",
    description:
      "The HG-SNS Series is a medium- to high-capacity AC servo motor range built for high-speed EtherCAT-based MR-JET servo systems. It provides high torque, smooth speed control, and precise positioning, making it ideal for synchronized multi-axis industrial machines.",
    keyApplications: [
      "High-speed packaging and filling lines",
      "Synchronized conveyors and indexing systems",
      "Pick-and-place and assembly machines",
      "Printing, converting, and labeling equipment",
      "Cut-to-length and electronic cam machines",
      "High-speed production and automation machinery",
    ],
    keyBenefits: [
      "High-torque servo motors optimized for MR-JET EtherCAT drives",
      "17-bit high-resolution encoder for precise positioning",
      "Power range from 500 W to 3 kW for medium-duty machine axes",
      "Brake, oil-sealed, and wedged shaft options for industrial environments",
      "Stable speed and torque for synchronized multi-axis operation",
    ],
    industries: [
      "Industrial machine builders",
      "Packaging and converting industries",
      "Electronics and assembly lines",
      "Printing and labeling plants",
      "Automation system integrators",
      "General industrial automation",
    ],
    externalLink:
      "https://emea.mitsubishielectric.com/fa/products/drv/servo/mr_jet/rotary-servo-motor",
    downloadLink:
      "https://emea.mitsubishielectric.com/fa/get-asset?asset=https%3A%2F%2Feu-assets.contentstack.com%2Fv3%2Fassets%2Fblt5412ff9af9aef77f%2Fbltcb872e84617f7d40%2F6784fb8f03384849f9a7a3be%2FMR-JET_Brochure_L03187ENG_G.pdf",
  },

  // ══ CUSTODY METERING SOLUTIONS (3) ═══════════════════════
  {
    slug: "flow-metering-skid",
    name: "Flow Metering Skid",
    category: "Custody Metering Solutions",
    parentPath: "/products/custody-metering-solutions",
    image: "/images/product-photos/skid-custody-cutout.png",
    tag: "Turnkey Metering Skid",
    description:
      "FLOWSKID flow metering systems provide a complete turnkey gas metering solution engineered for fiscal custody transfer applications. Each skid is engineered and pre-assembled to deliver accurate, repeatable, and fully compliant custody transfer measurement for natural gas and process gas applications — reducing on-site integration effort, minimizing project risk, and accelerating commissioning.",
    keyApplications: [
      "Fiscal and custody transfer metering of natural gas",
      "Gas processing plants, gathering stations, and compressor stations",
      "Pipeline receipt and delivery points",
      "LNG, GTL, and gas-to-power facilities",
      "Refinery and petrochemical feed and product metering",
      "Turnkey metering packages for EPC projects",
    ],
    keyBenefits: [
      "Reliable turnkey solution for fiscal custody metering",
      "Pre-engineered, pre-assembled skid for faster site installation",
      "High-accuracy flow measurement for custody transfer compliance",
      "Reduced integration effort and project execution risk",
      "Designed for natural gas and process gas applications",
      "Backed by Texas Technical Services engineering, testing, and field support",
    ],
    industries: [
      "Oil & Gas Production and Gathering",
      "Gas Processing and Pipeline Operators",
      "LNG and GTL Facilities",
      "Refineries and Petrochemical Plants",
      "Power Generation and Utilities",
      "EPC Contractors and System Integrators",
    ],
    externalLink: "https://www.sick.com/ae/en/flow/flowskid/c/g417651",
    downloadLink: null,
  },
  {
    slug: "flow-computer",
    name: "Flow Computer",
    category: "Custody Metering Solutions",
    parentPath: "/products/custody-metering-solutions",
    image: "/images/product-photos/18-flow-computers.png",
    tag: "4000/7000 Series · Flow Computer",
    description:
      "The 4000/7000 Series Custody Flow Computers are designed to reduce uncertainty and deliver trusted, auditable results across custody transfer applications. They combine proven calculation algorithms, comprehensive audit trails, and flexible communication capabilities to support the most demanding oil, gas, and multi-stream metering requirements.",
    keyApplications: [
      "Custody transfer flow measurement for oil and gas",
      "Gas pipelines, gathering systems, and distribution networks",
      "Liquefied natural gas (LNG) and natural gas liquids (NGL) metering",
      "Crude oil production, allocation, and LACT skid measurement",
      "Multi-stream and multi-run metering stations",
      "Fiscal and allocation metering for refineries and terminals",
    ],
    keyBenefits: [
      "Industry's most recognized and trusted brand of custody flow computers",
      "Reduces measurement uncertainty in oil and gas custody transfer",
      "Supports AGA, ISO, and API calculation standards",
      "Comprehensive audit trail and historical data logging",
      "Flexible communication: Modbus, TCP/IP, and serial protocols",
      "Suitable for single and multi-stream metering applications",
    ],
    industries: [
      "Oil & Gas Production and Gathering",
      "Gas Processing and Pipeline Operators",
      "LNG and NGL Facilities",
      "Refineries and Terminals",
      "Allocation and LACT Skid Operators",
      "EPC Contractors and System Integrators",
    ],
    externalLink: "https://www.omniflow.com/products/4000-7000-series",
    downloadLink: null,
  },
  {
    slug: "flow-metering-control-system",
    name: "Flow Metering Control System",
    category: "Custody Metering Solutions",
    parentPath: "/products/custody-metering-solutions",
    image: "/images/flow_metering_control_system/1.jpg",
    tag: "Custody Transfer · Control Systems",
    description:
      "Our Custody Transfer Flow Metering Control Systems come equipped with a wide array of functionalities to meet your specific needs. Experience the flexibility of Automatic/Manual Operation, allowing you to seamlessly switch between modes for full operational control. With comprehensive alarming, data logging, and real-time diagnostics, the system ensures accurate, auditable, and reliable custody transfer measurement across oil, gas, and multi-phase applications.",
    keyApplications: [
      "Custody transfer flow metering stations for oil and gas",
      "Automatic and manual operation of metering runs",
      "Pipeline receipt, delivery, and check metering",
      "Refinery and terminal custody transfer skids",
      "Multi-run and multi-product metering systems",
      "Integration with SCADA, DCS, and plant historians",
    ],
    keyBenefits: [
      "Flexible Automatic/Manual operation for full process control",
      "Comprehensive alarm management and event logging",
      "Real-time diagnostics and system health monitoring",
      "Accurate, auditable custody transfer measurement",
      "Seamless integration with SCADA, DCS, and historians",
      "Engineered for oil, gas, and multi-phase applications",
    ],
    industries: [
      "Oil & Gas Production and Gathering",
      "Gas Processing and Pipeline Operators",
      "Refineries and Petrochemical Plants",
      "LNG and NGL Facilities",
      "Terminals, Storage, and Distribution",
      "EPC Contractors and System Integrators",
    ],
        label: "CONTROL SYSTEM",
    statement: "Integrated <b>custody transfer supervisory system</b> with automated valve and meter validation.",
    externalLink: "https://texastechserv.com/contact/",
    downloadLink: null,
  },

  // ══ FLOW METERS (3) ══════════════════════════════════════
  {
    slug: "liquid-flow-meters",
    name: "Liquid Flow Meters",
    category: "Flow Meters",
    parentPath: "/products/flow-meters",
    image: "/images/liquid_flow_meters/1.png",
    tag: "Liquid Flow Meters",
    description:
      "We engineer and supply a comprehensive portfolio of liquid flow meters spanning non-custody process metering and fiscal custody transfer solutions. Our portfolio covers high-accuracy Coriolis, ultrasonic, and differential pressure technologies, engineered to deliver reliable, repeatable, and fully traceable measurement for the most demanding process and custody transfer applications.",
    keyApplications: [
      "Custody and non-custody transfer of crude oil and refined products",
      "Pipeline receipt, delivery, and check metering of liquids",
      "Refineries, terminals, and tank farm operations",
      "Chemical and petrochemical process measurement",
      "Water injection and produced water measurement in oil & gas",
      "Loading and unloading of tankers, ships, and rail cars",
    ],
    keyBenefits: [
      "Wide range of custody and non-custody liquid flow meters",
      "Complete helical turbine, ultrasonic, and clamp-on technologies",
      "High-accuracy Coriolis, ultrasonic, and DP technologies",
      "Reliable, repeatable measurement for process and fiscal applications",
      "Suitable for crude oil, refined products, and chemicals",
      "Proven in refineries, terminals, and pipeline operations",
    ],
    industries: [
      "Oil & Gas Production and Gathering",
      "Refineries and Petrochemical Plants",
      "Pipeline and Terminal Operators",
      "Tank Farms and Storage Facilities",
      "Chemical and Process Industries",
      "Marine Loading and Unloading",
    ],
    externalLink: "https://www.sick.com/ae/en/flow/",
    downloadLink: null,
  },
  {
    slug: "flare-meters",
    name: "Flare Meters",
    category: "Flow Meters",
    parentPath: "/products/flow-meters",
    image: "/images/flare_meters/1.png",
    tag: "Flare Gas Measurement",
    description:
      "Our ultrasonic flare gas meters are purpose-built to accurately measure low-pressure, low-flow, and highly variable waste and flare gas streams — supporting compliance with environmental regulations, emissions reporting, and flare efficiency monitoring in oil & gas and petrochemical facilities.",
    keyApplications: [
      "Flare gas flow measurement at refineries and petrochemical plants",
      "Low-pressure and low-flow waste gas monitoring",
      "Highly variable and pulsating flow streams in flare headers",
      "Compliance with environmental and emissions reporting regulations",
      "Flare efficiency and destruction / removal efficiency (DRE) monitoring",
      "Vapor recovery and vent gas measurement systems",
    ],
    keyBenefits: [
      "Purpose-built for low-pressure, low-flow flare and waste gas streams",
      "Handles highly variable and pulsating flow conditions",
      "Supports compliance with environmental and emissions regulations",
      "Enables accurate flare efficiency and DRE reporting",
      "Wide velocity turndown for flare and vent gas headers",
      "Proven in refinery and petrochemical flare applications",
    ],
    industries: [
      "Refineries and Petrochemical Plants",
      "Oil & Gas Production and Gathering",
      "LNG and Gas Processing Facilities",
      "Chemical and Process Industries",
      "Environmental and Emissions Monitoring",
      "EPC Contractors and System Integrators",
    ],
    externalLink: "https://www.sick.com/ae/en/flow/",
    downloadLink: null,
  },
  {
    slug: "gas-flow-meters",
    name: "Gas Flow Meters",
    category: "Flow Meters",
    parentPath: "/products/flow-meters",
    image: "/images/gas_flow_meters/1.png",
    tag: "Gas Flow Measurement",
    description:
      "Flow measurement technology serves critical energy and industrial operations worldwide, and our engineered metering portfolio addresses every requirement from fiscal custody transfer to allocation monitoring and process control — operating reliably even under severe process and ambient conditions.",
    keyApplications: [
      "Custody transfer and fiscal metering of natural gas",
      "Gas processing plants, gathering stations, and compressor stations",
      "Pipeline receipt and delivery points for gas",
      "Industrial gas flow monitoring and process control",
      "Biogas, landfill gas, and specialty gas measurement",
      "Refinery and petrochemical feed and product gas metering",
    ],
    keyBenefits: [
      "Comprehensive ultrasonic gas flow measurement portfolio",
      "Custody transfer and process monitoring solutions",
      "Cutting-edge sensor technology for accurate and reliable measurement",
      "Operates with utmost safety and reliability in harsh conditions",
      "Suitable for natural gas, process gas, and specialty gases",
      "Proven across oil & gas, power, and process industries",
    ],
    industries: [
      "Oil & Gas Production and Gathering",
      "Gas Processing and Pipeline Operators",
      "LNG and GTL Facilities",
      "Refineries and Petrochemical Plants",
      "Power Generation and Utilities",
      "Biogas and Environmental Industries",
    ],
    externalLink: "https://www.sick.com/ae/en/flow/",
    downloadLink: null,
  },

  // ══ GAS FLOW METERS — SUB-PRODUCTS (5) ════════════════════
  {
    slug: "flowsic600-xt",
    name: "FLOWSIC600 XT",
    category: "Gas Flow Meters",
    parentPath: "/products/flow-meters/gas-flow-meters",
    image: "/images/product-photos/04-ultrasonic-flowmeters-gas.png",
    tag: "FLOWSIC600-XT",
    description:
      "The perfect ultrasonic gas flow meter for CUSTODY METERING. Every ultrasonic gas flow meter of the FLOWSIC600-XT product family is designed for custody transfer gas flow measurement. The device family satisfies national and international standards and guidelines for metrology (for example MID, OIML R137, AGA9, ISO17089), explosion protection (for example ATEX, IECEX, NEC, GOST) and pressure devices (ASME, EN2014/68/EU). Four device variants are available, whereby every gas flow meter satisfies very special performance requirements. The requirements on a gas flow meter are not always the same. This performance-oriented classification of the FLOWSIC600-XT, – XT Forte, -XT 2plex and -XT Quatro is therefore helpful as the first step in focusing and solving tasks and meeting customer requirements in a unique manner. No matter which version you chose, every FLOWSIC600-XT can be easily installed into all custody transfer applications with a nominal width between 3 and 48 inches. Connection to all conventional Flow computers on the market is also easy. As the follow-up to the successful FLOWSIC600, the FLOWSIC600-XT ultrasonic gas flow measuring device is setting new standards in its market segment. The FLOWSIC600-XT is available in variants with 4, 4+1, 4+4, and 8 measurement paths to meet the requirements of every application. It contains i-diagnostics® – an intelligent application diagnostics function – and PowerIn Technology®, which enables continuous measurement operation for up to three weeks in the event of a mains voltage failure.",
    keyApplications: [
      "Custody transfer measurement of natural gas",
      "Custody transfer measurement of natural gas with up to 30% H2",
      "Transport and storage of gas",
      "Onshore and offshore applications",
      "Gas production applications with H2S and CO2",
    ],
    keyBenefits: [
      "User-friendly product family",
      "Automatic adjustment of pressure and temperature influences",
      "Available for all operating conditions",
      "PowerIn Technology® for reliable backup operation",
      "Intelligent application diagnostics with i-diagnostics®",
      "Can be extended to include flow computers using connect-and-go technology",
      "Measuring capability up to 30% hydrogen in natural gas",
      "Gas quality indicator for quantifying the H2 content",
      "Low measurement uncertainty in every application",
      "Excellent measurement data reliability and availability",
      "The right ultrasonic gas flow measuring device for every application – without compromise",
      "Simple device integration – even in compact systems",
      "Quick and easy commissioning and checks",
      "Economical quantification of the H2 content in natural gas",
    ],
    industries: [
      "Oil & Gas Production and Gathering",
      "Gas Processing and Pipeline Operators",
      "LNG and GTL Facilities",
      "Refineries and Petrochemical Plants",
      "Power Generation and Utilities",
      "Biogas and Environmental Industries",
    ],
    variants: ["XT", "XT Forte", "XT 2plex", "XT Quatro"],
        label: "FLOWSIC600 XT",
    statement: "Ultrasonic <b>custody transfer gas flow meter</b> with continuous internal diagnostics.",
    externalLink: "https://www.sick.com/ae/en/flow/",
    downloadLink:
      "https://texastechserv.com/wp-content/uploads/2023/09/familyOverview_FLOWSIC600-XT_g349351_en.pdf",
    youtubeUrl: "https://youtu.be/8nN4vZJpyfU",
  },
  {
    slug: "flowsic600",
    name: "FLOWSIC600",
    category: "Gas Flow Meters",
    parentPath: "/products/flow-meters/gas-flow-meters",
    image: "/images/gas_flow_meters/flowsic600/1.png",
    tag: "FLOWSIC600",
    description:
      "Gas flow meters for custody transfer and process applications. The FLOWSIC600 measurement device is an ultrasonic gas flow meter and sets the standard in its market segment for custody transfer of natural gas as well as steam flow measurement. The visually technical design demonstrates that it is geared to the tough industry conditions. The compact design with integrated cable routing means that the measuring system is rugged, insensitive to interference, low-maintenance, and has long-term stability. The FLOWSIC600 features extensive diagnostics options to allow detection of malfunctions even before the measurement is affected. Versions with 2, 4, 4 + 1, or 4 + 4 measuring paths enable a variety of process applications, including custody transfer measurements.",
    keyApplications: [
      "Custody transfer applications (natural gas, N2, O2, air, ethylene)",
      "Onshore and offshore applications",
      "Steam flow measurement",
      "Underground gas storage facilities (bidirectional measurement possible)",
      "Cryogenic gas applications down to –194 °C",
      "Process gases",
      "Gas with high H2S component such as sour gas or biogas",
    ],
    keyBenefits: [
      "Highly efficient ultrasonic transducer – up to gas temperatures of 280 °C and pressures up to 450 bar",
      "Direct path layout",
      "Intelligent self-diagnostics",
      "Compact, robust design",
      "Integrated log book and data logger",
      "Large measuring range 1:120",
      "Bidirectional measurement",
      "Low power consumption: <1 W",
      "Long-term stability, reliable measurement",
      "Low maintenance due to intelligent self-diagnostics",
      "Virtually immune to pressure regulator noise",
      "Ultrasonic transducers can be exchanged under operating pressure",
      "Wide application range",
    ],
    industries: [
      "Oil & Gas Production and Gathering",
      "Gas Processing and Pipeline Operators",
      "LNG and GTL Facilities",
      "Refineries and Petrochemical Plants",
      "Power Generation and Utilities",
      "Industrial Process Industries",
    ],
        label: "FLOWSIC600",
    statement: "High&#8209;precision <b>multipath ultrasonic gas meter</b> for pipeline transport and distribution.",
    externalLink: "https://www.sick.com/ae/en/flow/",
    downloadLink:
      "https://texastechserv.com/wp-content/uploads/2023/09/familyOverview_FLOWSIC600_g57523_en.pdf",
  },
  {
    slug: "flowsic500",
    name: "FLOWSIC500",
    category: "Gas Flow Meters",
    parentPath: "/products/flow-meters/gas-flow-meters",
    image: "/images/gas_flow_meters/flowsic500/1.png",
    tag: "FLOWSIC500",
    description:
      "Gas flow meter and volume correction in one. Why use two devices for one task? Gas flow meters and volume correctors are used for the same thing: precise measurement of the transported gas volume. It makes sense to combine both into one device, saving on installation costs and reducing the number of interfaces. When leaving the factory, the FLOWSIC500 gas flow meter already has everything you need. This makes installation easy and keeps installation costs low. The volume corrector can be integrated into the FLOWSIC500 on request. The volume corrector supports all typical correction algorithms, such as SGERG88, AGA 8, and AGA NX-19. There is the option of TZ or pTZ correction. The pTZ variant approved in accordance with MID. The right temperature and pressure sensors always come with the meter. The latest technology for the ultimate in measurement accuracy: The FLOWSIC500 compact ultrasonic gas meter enables extremely accurate natural gas distribution measurement. Thanks to its lack of mechanical moving parts, the FLOWSIC500 is rugged, reliable, and maintenance-free – allowing for a significant reduction in operating costs. It is overload-proof, accurate and is monitored by an intelligent diagnostics system. Recalibration is extremely straightforward, as it is simply a matter of exchanging the cartridge. The FLOWSIC500 can easily be integrated into existing measuring stations.",
    keyApplications: [
      "Natural gas distribution in transfer and measuring stations for municipal and regional gas suppliers",
      "Measuring stations in industrial and commercial applications",
      "Applications where continuous gas supply must be ensured",
    ],
    keyBenefits: [
      "Cutting-edge technology: ultrasound",
      "Diagnostics and permanent operational check",
      "Rugged and reliable due to lack of moving parts",
      "Exchangeable cartridge",
      "Straight inlet/outlet zone not required",
      "Overload-proof",
      "Optional integrated flow conversion / date registration",
      "Battery or intrinsically safe power supply",
      "Ultimate measurement certainty and safety of continuous gas supply",
      "Reduction of installation costs due to integrated flow conversion",
      "Simple installation, compatible with conventional technologies (turbine and rotary displacement meters)",
      "Minimal operating costs due to being nearly maintenance-free",
      "Simplified recalibration due to straightforward cartridge exchange",
      "Reliable under dynamic load changes",
      "Self-sufficient operation",
    ],
    industries: [
      "Gas Distribution and City Gate Stations",
      "Industrial and Commercial Facilities",
      "Power Generation and Utilities",
      "Oil & Gas Production and Gathering",
      "Refineries and Petrochemical Plants",
      "Building and Facility Management",
    ],
        label: "FLOWSIC500",
    statement: "Compact <b>ultrasonic gas flow meter</b> with integrated volume conversion.",
    externalLink: "https://www.sick.com/ae/en/flow/",
    downloadLink:
      "https://texastechserv.com/wp-content/uploads/2023/09/FLOWSIC500_g180262_en.pdf",
  },
  {
    slug: "flowsic600-dru",
    name: "FLOWSIC600 DRU",
    category: "Gas Flow Meters",
    parentPath: "/products/flow-meters/gas-flow-meters",
    image: "/images/gas_flow_meters/flowsic600_dru/1.png",
    tag: "FLOWSIC600 DRU",
    description:
      "Ultrasonic gas flow meter for upstream applications. The innovative FLOWSIC600 DRU gas flow meter for upstream applications is based on the FLOWSIC600. With a measuring range of up to 150:1, the FLOWSIC600 DRU also covers flow ranges that previously required several orifice plates. Low manufacturing tolerances and wet-gas tolerant ultrasonic sensors ensure consistently low measurement uncertainty, even under challenging conditions — eliminating the need for cost-intensive high-pressure flow calibration. The FLOWSIC600 DRU enables real-time diagnostics of devices and processes and is virtually maintenance-free – even with high liquid loads.",
    keyApplications: [
      "Natural gas measurement in gas production",
      "Gas flow meter for well pads with multiple bores",
      "Allocation and verification measurements",
      "Measurement on VRUs",
      "Measurement on test and production separators",
      "Alternative to orifice plates",
    ],
    keyBenefits: [
      "Wide measuring range that covers the measuring ranges of several orifice plates",
      "Precision manufactured 10D inlet piping included",
      "Accuracy of ± 1% – no high pressure flow calibration required",
      "Capable of remote diagnostics",
      "Design for wet gas applications",
      "New diagnostic feature – wet gas detection",
      "Low maintenance",
      "Low initial investment – precise measurement without an expensive high-pressure flow calibration",
      "Low subsequent investments – no costly measurement station upgrades or orifice plate changeovers thanks to the wide measuring range",
      "Lower operating costs – long maintenance-free operation, and servicing only when required as indicated by remote diagnostics",
      "High reliability thanks to real time monitoring of all device diagnostics data",
      "Extended process monitoring with unique wet gas detection feature",
      "Better measurement accuracy than orifice measurements under wet gas conditions",
      "Long service life thanks to the moisture- and contamination-resistant encapsulated ultrasonic sensors",
    ],
    industries: [
      "Oil & Gas Production and Gathering",
      "Upstream and Exploration Operations",
      "Coal Seam Gas and Unconventional Gas",
      "Gas Processing Plants",
      "Wellhead and Pipeline Operators",
      "EPC Contractors and System Integrators",
    ],
        label: "FLOWSIC600 DRU",
    statement: "Upstream <b>ultrasonic gas flow meter</b> engineered for high&#8209;pressure fiscal applications.",
    externalLink: "https://www.sick.com/ae/en/flow/",
    downloadLink:
      "https://texastechserv.com/wp-content/uploads/2023/09/familyOverview_FLOWSIC600-DRU_g549382_en.pdf",
  },
  {
    slug: "flowsic30",
    name: "FLOWSIC30",
    category: "Gas Flow Meters",
    parentPath: "/products/flow-meters/gas-flow-meters",
    image: "/images/gas_flow_meters/flowsic30/1.png",
    tag: "FLOWSIC30",
    description:
      "Versatile gas flow meter for measuring tasks in gas production. Ultrasonic gas flow meter FLOWSIC30 is designed for use in natural gas production applications such as coal seam gas. The dual-path meter comes with a robust carbon steel meter body and full-titanium transducers. The ultrasonic measurement technology has no moving parts and is virtually maintenance free. The rugged design with integrated wires protects the meter from harsh ambient conditions while the large turn-down ratio typically covers all flow rates from a gas production well. FLOWSIC30 is equipped with integrated diagnostics that monitor the meter status and indicate the presence of liquids in the gas stream. With integrated pressure- and temperature measurement and volume conversion according AGA 8 it provides standard flow readings and reduces installation efforts. Power consumption of only 65 mW and the two-wire loop powered concept make integration easy while HART® and Modbus communication provide versatility in data transfer.",
    keyApplications: [
      "Wellhead metering in coal seam gas production",
      "Natural gas measurement up- and downstream of separators",
      "Replacement of orifice measurements",
    ],
    keyBenefits: [
      "High turndown ratio",
      "Designed for wet gas applications",
      "Intelligent meter diagnostics incl. wet-gas detection",
      "Possibility for remote monitoring thanks to digital interfaces",
      "Two-wire-transmitter with digital HART® interface",
      "Full integration of pressure- and temperature measurement, volume conversion and energy flow rate calculation",
      "No plate changes required – one gas flow meter for the complete well lifetime",
      "No pressure loss – due to ultrasonic measurement principle",
      "Optimum availability – almost wear-free operation, no liquid build up in the meter and the possibility of remote monitoring",
      "Highly reliable – continuous measurement even under challenging process conditions",
      "Long service life – wet gas capable ultrasonic sensors made of titanium",
      "Full process control and predictable service – due to intelligent meter diagnostics",
      "Low installation efforts – integration of pressure- and temperature measurement, HART®-interface and commissioning assistant",
    ],
    industries: [
      "Coal Seam Gas and Coal Mine Methane",
      "Biogas and Landfill Gas Operators",
      "Oil & Gas Production and Gathering",
      "Gas Processing Plants",
      "Environmental and Renewable Energy",
      "Industrial Process Industries",
    ],
        label: "FLOWSIC30",
    statement: "Accurate <b>gas flow measurement</b> for boiler efficiency and flare monitoring.",
    externalLink: "https://www.sick.com/ae/en/flow/",
    downloadLink:
      "https://texastechserv.com/wp-content/uploads/2023/09/familyOverview_FLOWSIC30_g352051_en.pdf",
  },

  // ══ LIQUID FLOW METERS — SUB-PRODUCTS (13) ═══════════════
  {
    slug: "helical-tzn",
    label: "HELICAL TZN",
    brand: "Texas Technical Services",
    series: "Helical turbine",
    statement: "Extended <b>helical turbine</b> range for your <b>highest flow</b> metering requirements.",
    tint: { t1: "#c9c1ad", t2: "#efebdf" },
    name: "HELICAL TZN",
    category: "Liquid Flow Meters",
    parentPath: "/products/flow-meters/liquid-flow-meters",
    image: "/images/product-photos/02-helical-turbine-flowmeters.png",
    tag: "Custody Liquid Flow",
    description:
      "The innovative design and extended product range of helical turbine meters address your highest flow metering requirements. Our measurement solutions provide you the greatest flexibility to address flow rate changes with a minimum impact on your facilities and rig piping design. The Heliflu TZN helical turbine flowmeter is designed for high accuracy liquid measurement from very light LPG products to heavy crude oils. The advanced design and robust construction of the Heliflu TZN helical turbine meter is the perfect choice to secure your revenues while reducing your operational costs across various industries.",
    keyApplications: [
      "High-accuracy custody transfer of crude oil and refined products",
      "Pipeline receipt, delivery, and check metering",
      "Loading and unloading of tankers, ships, and rail cars",
      "Refineries, terminals, and tank farm operations",
      "Process metering in petrochemical plants",
      "Fiscal and allocation metering across varying flow rates",
    ],
    keyBenefits: [
      "Innovative helical turbine design for highest flow metering requirements",
      "Extended product range for wide flow rate coverage",
      "Minimum impact on facilities and rig piping design",
      "High accuracy measurement from very light LPG to heavy crude oils",
      "Advanced design and robust construction for long service life",
      "Secures revenues while reducing operational costs",
    ],
    industries: [
      "Oil & Gas Production and Gathering",
      "Refineries and Petrochemical Plants",
      "Pipeline and Terminal Operators",
      "Tank Farms and Storage Facilities",
      "Marine Loading and Unloading",
      "EPC Contractors and System Integrators",
    ],
    externalLink: "https://www.faureherman.com/",
    downloadLink:
      "https://texastechserv.com/wp-content/uploads/2023/09/DATASHEET-HELICAL-TZN-MODEL.pdf",
  },
  {
    slug: "helical-tlm",
    label: "HELICAL TLM",
    brand: "Texas Technical Services",
    series: "Helical turbine",
    statement: "<b>High accuracy</b> for low to medium viscosity liquids, built for <b>custody transfer</b>.",
    tint: { t1: "#c9c1ad", t2: "#efebdf" },
    name: "HELICAL TLM",
    category: "Liquid Flow Meters",
    parentPath: "/products/flow-meters/liquid-flow-meters",
    image: "/images/liquid_flow_meters/helical_tlm/1.png",
    tag: "Helical Turbine Flow",
    description:
      "The Heliflu® TLM flowmeter is designed for high accuracy measurement of low to medium viscosity liquids and refined products. Meter installations and custody transfer operations are improved by the unique weight and space saving design which includes integrated flow conditioning. The Heliflu® TLM is fitted with a removable measuring cartridge and includes an integrated flow conditioner that allows installation without any upstream and downstream pipe runs.",
    keyApplications: [
      "High-accuracy measurement of low to medium viscosity liquids",
      "Custody transfer of refined products and light hydrocarbons",
      "Skid-mounted metering packages and compact stations",
      "Pipeline and terminal metering",
      "Loading arms and LACT skid measurement",
      "Process measurement in refineries and terminals",
    ],
    keyBenefits: [
      "Designed for low to medium viscosity liquids and refined products",
      "High accuracy across wide flow ranges",
      "Unique weight and space saving design",
      "Integrated flow conditioning included",
      "Removable measuring cartridge for easy maintenance",
      "Installation without any upstream and downstream pipe runs",
    ],
    industries: [
      "Refineries and Petrochemical Plants",
      "Pipeline and Terminal Operators",
      "Tank Farms and Storage Facilities",
      "Marine Loading and Unloading",
      "Oil & Gas Production and Gathering",
      "EPC Contractors and System Integrators",
    ],
    externalLink: "https://www.faureherman.com/",
    downloadLink:
      "https://texastechserv.com/wp-content/uploads/2023/09/COM-20.03.05-EN.pdf",
  },
  {
    slug: "heliflu-cta",
    label: "HELIFLU CTA",
    brand: "Texas Technical Services",
    series: "Helical turbine",
    statement: "A <b>compact</b>, <b>bi&#8209;directional</b> flow meter with <b>integrated electronics</b>.",
    tint: { t1: "#c9c1ad", t2: "#efebdf" },
    name: "HELIFLU CTA",
    category: "Liquid Flow Meters",
    parentPath: "/products/flow-meters/liquid-flow-meters",
    image: "/images/products-cutout/Liquid%20Flow%20Meters/heliflu_cta.webp",
    tag: "Helical Turbine Flow",
    description:
      "The Heliflu® CTA is a new generation of compact autonomous bi-directional flow meter with integrated electronics. The advanced design and robust construction of the CTA enables it to be installed at the end of a flexible fuelling hose and straight upstream from a fueling nozzle. The CTA precisely measures volumetric flowrates of liquid during fueling or re-fueling. The operating principle for this flow meter relies on the centrally located rotational velocity of a helical bladed impeller, embedded with magnets and a pick up coil (positioned in the flowmeter body). If you consider its performance, capabilities and all its features, the Heliflu® CTA is the obvious choice.",
    keyApplications: [
      "Bi-directional custody transfer of refined products and crude",
      "Pipeline receipt and delivery metering",
      "Loading and unloading of refined products",
      "Tank farm and terminal operations",
      "Skid-mounted compact metering packages",
      "Marine and bunker fuel measurement",
    ],
    keyBenefits: [
      "New generation compact autonomous flow meter with integrated electronics",
      "Bi-directional measurement in a single instrument",
      "Can be installed at the end of a flexible fuelling hose",
      "Precise volumetric flowrate measurement during fueling or re-fueling",
      "Operating principle based on helical bladed impeller with magnetic pick-up",
      "Advanced design and robust construction for demanding applications",
    ],
    industries: [
      "Refineries and Petrochemical Plants",
      "Pipeline and Terminal Operators",
      "Tank Farms and Storage Facilities",
      "Marine Loading and Bunker Fuel",
      "Oil & Gas Production and Gathering",
      "EPC Contractors and System Integrators",
    ],
    externalLink: "https://www.faureherman.com/",
    downloadLink:
      "https://texastechserv.com/wp-content/uploads/2023/09/DATASHEET-HELIFLU-CTA.pdf",
  },
  {
    slug: "fh-sonic",
    label: "FH SONIC",
    brand: "Texas Technical Services",
    series: "Ultrasonic",
    statement: "<b>Ultrasonic transit time</b> volume metering for demanding <b>custody transfer</b>.",
    tint: { t1: "#c9c1ad", t2: "#efebdf" },
    name: "FH SONIC",
    category: "Liquid Flow Meters",
    parentPath: "/products/flow-meters/liquid-flow-meters",
    image: "/images/product-photos/05-ultrasonic-flowmeters-liquid.png",
    tag: "Custody Liquid Flow",
    description:
      "The FH Sonic is a high-performance liquid volume flowmeter for demanding applications such as custody transfer using the transit time measurement method. In the standard version, the FH Sonic integrates up to 5 parallel measuring paths arranged asymmetrically in the measuring section to optimize the evaluation of the flow profile for measurement correction, a 6th path being embedded and dedicated to diagnostics purpose. Adding a second set of 5 paths, symmetrically arranged in the horizontal plane, reinforce the analysis and correction capacity of the flow profile or have a second meter (pay & check) in the same unit.",
    keyApplications: [
      "Custody transfer of crude oil and refined products",
      "Pipeline receipt, delivery, and check metering",
      "Refineries, terminals, and tank farm operations",
      "Hydrocarbon and clean liquid measurement",
      "Process metering in petrochemical plants",
      "Non-intrusive measurement on existing pipelines",
    ],
    keyBenefits: [
      "High-performance liquid volume flowmeter for demanding applications",
      "Transit time ultrasonic measurement method",
      "Up to 5 parallel measuring paths in the standard version",
      "6th dedicated diagnostics path for flow profile evaluation",
      "Optional second set of 5 paths for pay & check metering",
      "Non-intrusive design with no moving parts",
    ],
    industries: [
      "Oil & Gas Production and Gathering",
      "Refineries and Petrochemical Plants",
      "Pipeline and Terminal Operators",
      "Tank Farms and Storage Facilities",
      "Chemical and Process Industries",
      "EPC Contractors and System Integrators",
    ],
    externalLink: "https://www.faureherman.com/",
    downloadLink:
      "https://texastechserv.com/wp-content/uploads/2023/11/COM-23.04.01-EN.pdf",
  },
  {
    slug: "fh83-neo",
    label: "FH83 NEO",
    brand: "Texas Technical Services",
    series: "Ultrasonic",
    statement: "An evolutive <b>ultrasonic</b> range for <b>liquid metering</b>, adapted to your needs.",
    tint: { t1: "#c9c1ad", t2: "#efebdf" },
    name: "FH83 NEO",
    category: "Liquid Flow Meters",
    parentPath: "/products/flow-meters/liquid-flow-meters",
    image: "/images/products-cutout/Liquid%20Flow%20Meters/fh83_neo.webp",
    tag: "Custody Liquid Flow",
    description:
      "The FH83NEO is a versatile multi-path ultrasonic flowmeter range for liquid metering. The metrological solution adapted to your needs. This ultrasonic flowmeter is designed to measure all types of conductive or non-conductive liquids and even the most aggressive ones. Thanks to its electronics, digital and analogue inputs/outputs, the FH83Neo is a flowmeter that offers great flexibility of use, it can be easily connected to all industrial control systems.",
    keyApplications: [
      "Custody transfer of crude oil and refined products",
      "Pipeline receipt, delivery, and check metering",
      "Measurement of conductive and non-conductive liquids",
      "Refineries, terminals, and tank farm operations",
      "Process metering in petrochemical and chemical plants",
      "Challenging liquid measurement applications including aggressive fluids",
    ],
    keyBenefits: [
      "Evolutive range of ultrasonic flowmeters for liquid metering",
      "Metrological solution adapted to your specific needs",
      "Measures all types of conductive and non-conductive liquids",
      "Suitable for the most aggressive fluids",
      "Digital and analogue inputs/outputs for flexible integration",
      "Easily connected to all industrial control systems",
    ],
    industries: [
      "Oil & Gas Production and Gathering",
      "Refineries and Petrochemical Plants",
      "Pipeline and Terminal Operators",
      "Chemical and Process Industries",
      "Tank Farms and Storage Facilities",
      "EPC Contractors and System Integrators",
    ],
    externalLink: "https://www.faureherman.com/",
    downloadLink:
      "https://texastechserv.com/wp-content/uploads/2023/09/DATASHEET-FH83-NEO-ULTRASONIC-FLOW-METER.pdf",
  },
  {
    slug: "minisonic",
    label: "MINISONIC",
    brand: "Texas Technical Services",
    series: "Ultrasonic",
    statement: "<b>Compact, non&#8209;intrusive</b> ultrasonic measurement of <b>industrial liquids</b>.",
    tint: { t1: "#c9c1ad", t2: "#efebdf" },
    name: "MINISONIC",
    category: "Liquid Flow Meters",
    parentPath: "/products/flow-meters/liquid-flow-meters",
    image: "/images/products-cutout/Liquid%20Flow%20Meters/minisonic.webp",
    tag: "Compact Ultrasonic Flow",
    description:
      "The MINISONIC is a compact ultrasonic clamp-on flowmeter designed for reliable, non-intrusive measurement of liquids in industrial applications. Ideal for clean liquids and a wide range of process conditions, it delivers accurate flow measurement without moving parts, reducing maintenance and operating costs.",
    keyApplications: [
      "Non-intrusive flow measurement of clean liquids",
      "Process control and monitoring in industrial plants",
      "Water and utility flow measurement",
      "Chemical and process industry applications",
      "Cooling and heating water circuits",
      "Compact installations on existing piping",
    ],
    keyBenefits: [
      "Compact transit-time ultrasonic flowmeter",
      "Non-intrusive measurement with no moving parts",
      "Accurate flow measurement for clean liquids",
      "Reduced maintenance and operating costs",
      "Easy installation on existing piping",
      "Suitable for a wide range of process conditions",
    ],
    industries: [
      "Chemical and Process Industries",
      "Water and Wastewater Treatment",
      "HVAC and Building Services",
      "Power Generation and Utilities",
      "Oil & Gas and Petrochemical",
      "General Industrial Automation",
    ],
    externalLink: "https://www.sick.com/ae/en/flow/",
    downloadLink:
      "https://texastechserv.com/wp-content/uploads/2023/09/FT-Minisonic-Fixed-En.pdf",
  },
  {
    slug: "minisonic-ii",
    label: "MINISONIC II",
    brand: "Texas Technical Services",
    series: "Ultrasonic",
    statement: "Next generation <b>compact ultrasonic</b> flowmeter with <b>enhanced accuracy</b> and <b>diagnostics</b>.",
    tint: { t1: "#c9c1ad", t2: "#efebdf" },
    name: "MINISONIC II",
    category: "Liquid Flow Meters",
    parentPath: "/products/flow-meters/liquid-flow-meters",
    image: "/images/product-photos/06-clamp-on-ultrasonic-flowmeters.png",
    tag: "Compact Ultrasonic Flow",
    description:
      "The MINISONIC II is a next-generation compact ultrasonic clamp-on flowmeter offering enhanced accuracy, live diagnostics, and flexible integration for non-intrusive liquid flow measurement. Designed for industrial process control and monitoring, it delivers reliable performance with low maintenance requirements across a wide range of applications.",
    keyApplications: [
      "Non-intrusive flow measurement of clean liquids",
      "Process control and monitoring in industrial plants",
      "Water and utility flow measurement",
      "Chemical and process industry applications",
      "Cooling and heating water circuits",
      "Compact installations on existing piping",
    ],
    keyBenefits: [
      "Next-generation compact ultrasonic flowmeter",
      "Enhanced accuracy and improved diagnostics",
      "Non-intrusive measurement with no moving parts",
      "Flexible integration into industrial systems",
      "Low maintenance and reliable long-term performance",
      "Suitable for a wide range of process conditions",
    ],
    industries: [
      "Chemical and Process Industries",
      "Water and Wastewater Treatment",
      "HVAC and Building Services",
      "Power Generation and Utilities",
      "Oil & Gas and Petrochemical",
      "General Industrial Automation",
    ],
    externalLink: "https://www.sick.com/ae/en/flow/",
    downloadLink:
      "https://texastechserv.com/wp-content/uploads/2023/09/FT-Minisonic-II-En.pdf",
  },
  {
    slug: "minisonic-ii-portable",
    label: "MINISONIC II PORTABLE",
    brand: "Texas Technical Services",
    series: "Ultrasonic",
    statement: "Battery&#8209;powered <b>clamp&#8209;on ultrasonic</b> flowmeter for fast, <b>non&#8209;intrusive verification</b>.",
    tint: { t1: "#c9c1ad", t2: "#efebdf" },
    name: "MINISONIC II PORTABLE",
    category: "Liquid Flow Meters",
    parentPath: "/products/flow-meters/liquid-flow-meters",
    image: "/images/products-cutout/Liquid%20Flow%20Meters/minisonic_2_portable.webp",
    tag: "Portable Ultrasonic Flow",
    description:
      "The MINISONIC II PORTABLE is a compact, battery-powered ultrasonic clamp-on flowmeter designed for temporary flow audits and verification of liquid flows. Ideal for on-site checks, commissioning, and troubleshooting, it provides fast, non-intrusive flow measurement without process interruption.",
    keyApplications: [
      "Temporary flow measurement and verification",
      "On-site checks and commissioning",
      "Troubleshooting of existing piping systems",
      "Measurement verification at customer sites",
      "Non-intrusive flow measurement without process interruption",
      "Portable flow audits in industrial plants",
    ],
    keyBenefits: [
      "Compact, battery-powered portable ultrasonic flowmeter",
      "Clamp-on installation — no process interruption",
      "Fast, non-intrusive flow measurement",
      "Ideal for temporary measurement and verification",
      "Simplifies on-site checks and commissioning",
      "Battery-powered field instrument for portable industrial use",
    ],
    industries: [
      "Oil & Gas and Petrochemical",
      "Chemical and Process Industries",
      "Water and Wastewater Treatment",
      "HVAC and Building Services",
      "Power Generation and Utilities",
      "Service and Maintenance Contractors",
    ],
    externalLink: "https://www.sick.com/ae/en/flow/",
    downloadLink:
      "https://texastechserv.com/wp-content/uploads/2023/09/FT-Minisonic-II-GB-2.pdf",
  },
  {
    slug: "uf-801p",
    label: "UF 801P",
    brand: "Texas Technical Services",
    series: "Ultrasonic",
    statement: "Portable <b>ultrasonic flowmeter</b> for temporary, <b>non&#8209;intrusive</b> on&#8209;site <b>liquid verification</b>.",
    tint: { t1: "#c9c1ad", t2: "#efebdf" },
    name: "UF 801P",
    category: "Liquid Flow Meters",
    parentPath: "/products/flow-meters/liquid-flow-meters",
    image: "/images/products-cutout/Liquid%20Flow%20Meters/uf_801p.webp",
    tag: "Ultrasonic Clamp-On Flow",
    description:
      "The UF 801P is a portable ultrasonic flowmeter designed for temporary and non-intrusive measurement of liquids. Engineered for accurate, on-site flow verification, it enables quick checks, commissioning, and troubleshooting across a wide range of industrial liquid flow applications without process interruption.",
    keyApplications: [
      "Temporary and non-intrusive liquid flow measurement",
      "On-site flow verification and commissioning",
      "Troubleshooting of existing piping systems",
      "Portable flow audits in industrial plants",
      "Measurement verification at customer sites",
      "Quick checks on clean liquids and process fluids",
    ],
    keyBenefits: [
      "Portable clamp-on ultrasonic flowmeter",
      "Non-intrusive measurement without process interruption",
      "Accurate on-site flow verification",
      "Ideal for commissioning and troubleshooting",
      "Quick and easy clamp-on installation",
      "Suitable for a wide range of liquid flow applications",
    ],
    industries: [
      "Oil & Gas and Petrochemical",
      "Chemical and Process Industries",
      "Water and Wastewater Treatment",
      "HVAC and Building Services",
      "Power Generation and Utilities",
      "Service and Maintenance Contractors",
    ],
    externalLink: "https://www.ultraflux.com/",
    downloadLink:
      "https://texastechserv.com/wp-content/uploads/2023/09/CO_801EN-1.pdf",
  },
  {
    slug: "uf-811",
    label: "UF 811",
    brand: "Texas Technical Services",
    series: "Ultrasonic",
    statement: "Permanent <b>non&#8209;intrusive ultrasonic</b> measurement for <b>clean liquids</b> and <b>process fluids</b>.",
    tint: { t1: "#c9c1ad", t2: "#efebdf" },
    name: "UF 811",
    category: "Liquid Flow Meters",
    parentPath: "/products/flow-meters/liquid-flow-meters",
    image: "/images/products-cutout/Liquid%20Flow%20Meters/uf_811.webp",
    tag: "Ultrasonic Clamp-On Flow",
    description:
      "The UF 811 is an ultrasonic flowmeter designed for permanent, non-intrusive measurement of liquids in industrial applications. With its clamp-on or inline configuration options, it provides accurate and reliable flow measurement for a wide range of clean liquids and process fluids in demanding industrial environments.",
    keyApplications: [
      "Permanent non-intrusive liquid flow measurement",
      "Process control and monitoring in industrial plants",
      "Water and utility flow measurement",
      "Chemical and process industry applications",
      "Cooling and heating water circuits",
      "Industrial flow measurement on existing piping",
    ],
    keyBenefits: [
      "Permanent clamp-on ultrasonic flowmeter",
      "Non-intrusive measurement with no moving parts",
      "Clamp-on or inline configuration options",
      "Accurate and reliable across a wide flow range",
      "Reduced maintenance and operating costs",
      "Suitable for demanding industrial environments",
    ],
    industries: [
      "Chemical and Process Industries",
      "Water and Wastewater Treatment",
      "HVAC and Building Services",
      "Power Generation and Utilities",
      "Oil & Gas and Petrochemical",
      "General Industrial Automation",
    ],
    externalLink: "https://www.ultraflux.com/",
    downloadLink:
      "https://texastechserv.com/wp-content/uploads/2023/09/UF_811_En.pdf",
  },
  {
    slug: "uf-821",
    label: "UF 821",
    brand: "Texas Technical Services",
    series: "Ultrasonic",
    statement: "Flexible <b>ultrasonic flowmeter</b> with <b>robust construction</b> for <b>industrial liquid processes</b>.",
    tint: { t1: "#c9c1ad", t2: "#efebdf" },
    name: "UF 821",
    category: "Liquid Flow Meters",
    parentPath: "/products/flow-meters/liquid-flow-meters",
    image: "/images/products-cutout/Liquid%20Flow%20Meters/uf_821.webp",
    tag: "Ultrasonic Clamp-On Flow",
    description:
      "The UF 821 is an ultrasonic flowmeter designed for accurate, non-intrusive measurement of liquids in industrial applications. With flexible installation options and robust construction, it provides reliable flow measurement for clean liquids and process fluids across a wide range of industrial and process applications.",
    keyApplications: [
      "Non-intrusive liquid flow measurement in industrial plants",
      "Process control and monitoring",
      "Water and utility flow measurement",
      "Chemical and process industry applications",
      "Cooling and heating water circuits",
      "Industrial flow measurement on existing piping",
    ],
    keyBenefits: [
      "Non-intrusive clamp-on ultrasonic flowmeter",
      "Non-intrusive measurement with no moving parts",
      "Flexible installation options for various site conditions",
      "Robust construction for industrial environments",
      "Accurate and reliable flow measurement",
      "Reduced maintenance and operating costs",
    ],
    industries: [
      "Chemical and Process Industries",
      "Water and Wastewater Treatment",
      "HVAC and Building Services",
      "Power Generation and Utilities",
      "Oil & Gas and Petrochemical",
      "General Industrial Automation",
    ],
    externalLink: "https://www.ultraflux.com/",
    downloadLink:
      "https://texastechserv.com/wp-content/uploads/2023/09/UF_821_En.pdf",
  },
  {
    slug: "uf-831",
    label: "UF 831",
    brand: "Texas Technical Services",
    series: "Ultrasonic",
    statement: "Advanced <b>high&#8209;accuracy ultrasonic</b> flowmeter with <b>enhanced diagnostics</b> and <b>flexible integration</b>.",
    tint: { t1: "#c9c1ad", t2: "#efebdf" },
    name: "UF 831",
    category: "Liquid Flow Meters",
    parentPath: "/products/flow-meters/liquid-flow-meters",
    image: "/images/products-cutout/Liquid%20Flow%20Meters/uf_831.webp",
    tag: "Ultrasonic Clamp-On Flow",
    description:
      "The UF 831 is an advanced ultrasonic flowmeter designed for high-accuracy, non-intrusive measurement of liquids. With its enhanced diagnostics, flexible integration, and robust construction, it is engineered to deliver reliable flow measurement in demanding industrial applications, including those with challenging process conditions.",
    keyApplications: [
      "High-accuracy non-intrusive liquid flow measurement",
      "Process control and monitoring in industrial plants",
      "Water and utility flow measurement",
      "Chemical and process industry applications",
      "Cooling and heating water circuits",
      "Demanding industrial flow measurement applications",
    ],
    keyBenefits: [
      "Advanced multi-channel ultrasonic flowmeter",
      "High-accuracy non-intrusive measurement",
      "Enhanced diagnostics for reliable operation",
      "Flexible integration into industrial systems",
      "Robust construction for demanding environments",
      "Suitable for challenging process conditions",
    ],
    industries: [
      "Chemical and Process Industries",
      "Water and Wastewater Treatment",
      "HVAC and Building Services",
      "Power Generation and Utilities",
      "Oil & Gas and Petrochemical",
      "General Industrial Automation",
    ],
    externalLink: "https://www.ultraflux.com/",
    downloadLink:
      "https://texastechserv.com/wp-content/uploads/2023/09/UF_831_En.pdf",
  },
  {
    slug: "uf-841",
    label: "UF 841",
    brand: "Texas Technical Services",
    series: "Ultrasonic",
    statement: "High&#8209;performance <b>non&#8209;intrusive ultrasonic</b> measurement for <b>demanding process environments</b>.",
    tint: { t1: "#c9c1ad", t2: "#efebdf" },
    name: "UF 841",
    category: "Liquid Flow Meters",
    parentPath: "/products/flow-meters/liquid-flow-meters",
    image: "/images/products-cutout/Liquid%20Flow%20Meters/uf_841.webp",
    tag: "Ultrasonic Clamp-On Flow",
    description:
      "The UF 841 is a high-performance ultrasonic flowmeter designed for the most demanding non-intrusive liquid flow measurement applications. Combining advanced measurement technology with flexible integration and robust construction, it delivers accurate and reliable performance in challenging industrial and process environments.",
    keyApplications: [
      "High-performance non-intrusive liquid flow measurement",
      "Process control and monitoring in industrial plants",
      "Water and utility flow measurement",
      "Chemical and process industry applications",
      "Cooling and heating water circuits",
      "Most demanding industrial flow measurement applications",
    ],
    keyBenefits: [
      "High-performance multi-channel ultrasonic flowmeter",
      "Non-intrusive measurement with no moving parts",
      "Advanced measurement technology for demanding applications",
      "Flexible integration into industrial systems",
      "Robust construction for challenging environments",
      "Accurate and reliable long-term performance",
    ],
    industries: [
      "Chemical and Process Industries",
      "Water and Wastewater Treatment",
      "HVAC and Building Services",
      "Power Generation and Utilities",
      "Oil & Gas and Petrochemical",
      "General Industrial Automation",
    ],
    externalLink: "https://www.ultraflux.com/",
    downloadLink:
      "https://texastechserv.com/wp-content/uploads/2023/09/UF_841_En.pdf",
  },

  // ══ FLARE FLOW METERS — SUB-PRODUCTS (2) ═════════════════
  {
    slug: "flowsic100-flare-xt",
    name: "FLOWSIC100-Flare-XT",
    category: "Flare Flow Meters",
    parentPath: "/products/flow-meters/flare-meters",
    image: "/images/product-photos/14-flare-gas-flowmeters.png",
    tag: "Ultrasonic Flare Meter",
    description:
      "Reliable gas flow measurement on flare stacks in petroleum refineries, chemical plants and natural gas processing with rugged ultrasonic flare gas flow meters. Ready for the future: ultrasonic gas flow measurement for flare gas systems. The FLOWSIC100 Flare-XT is characterized by a unique flow-optimized sensor design that provides reliable gas flow measurement and monitoring at extremely high speeds and changing gas compositions. The rugged design guarantees uninterrupted availability of measurements even under adverse conditions. The FLOWSIC100 Flare-XT takes into account a wide range of applicable standards worldwide and is suitable for use in new and existing plants. The measurement and diagnostic data can be easily visualized with the FLOWgate® software. Thanks to the intelligent i-diagnostics® function, the system is able to monitor itself and independently report the need for maintenance. For upstream requirements, e.g. in fracking applications, the FLOWSIC100 Flare-XT transmitter is the right choice as it is rugged and reliable without recalibration. Powerful. Reliable. Robust.",
    keyApplications: [
      "Flare gas flow measurement on refinery and petrochemical flare stacks",
      "Compliance with environmental and emissions reporting regulations",
      "Flare efficiency and destruction / removal efficiency (DRE) monitoring",
      "Steam flow measurement on flare stacks",
      "Highly variable and pulsating flow streams in flare headers",
      "Natural gas processing plant flare measurement",
      "Upstream fracking and high-pressure gas applications",
      "New and existing plant installations with cross-duct or probe versions",
    ],
    keyBenefits: [
      "Unique flow-optimized sensor design for extremely high gas velocities",
      "Reliable measurement with changing gas compositions",
      "Rugged design for uninterrupted availability under adverse conditions",
      "FLOWgate® software for easy visualization of measurement and diagnostic data",
      "i-diagnostics® function for self-monitoring and predictive maintenance",
      "Rugged and reliable transmitter for upstream / fracking applications — no recalibration",
      "Three types with single or dual path configuration",
      "Cross-duct and probe versions for flexible installation",
      "Device changing unit enables fast sensor changes during ongoing operation",
    ],
    industries: [
      "Refineries and Petrochemical Plants",
      "Oil & Gas Production and Gathering",
      "Upstream Fracking and High-Pressure Gas",
      "Natural Gas Processing Facilities",
      "Chemical and Process Industries",
      "Environmental and Emissions Monitoring",
      "EPC Contractors and System Integrators",
    ],
        label: "FLOWSIC100-FLARE-XT",
    statement: "Ultrasonic <b>flare gas flow meter</b> for extreme velocities and emissions.",
    externalLink: "https://www.sick.com/ae/en/flow/",
    downloadLink:
      "https://texastechserv.com/wp-content/uploads/2023/09/familyOverview_FLOWSIC100-Flare-XT_g465551_en.pdf",
  },
  {
    slug: "flowsic100-flare",
    name: "FLOWSIC100 Flare",
    category: "Flare Flow Meters",
    parentPath: "/products/flow-meters/flare-meters",
    image: "/images/flare_meters/flowsic100_flare/1.png",
    tag: "Ultrasonic Flare Meter",
    description:
      "The FLOWSIC100 Flare product family is designed for flare gas and steam flow measurements. The product family is characterized by a unique flow-optimized sensor design. This innovative design minimizes flow-generated noise and signal drift when gas velocities are particularly high. Modern signal processing and high-efficiency transducers enable high time resolution for signals and thus deliver accurate measurements, even at extremely low gas flow rates. The standard system configuration includes two sender/receiver units or one measuring probe and the MCUP control unit. The MCUP unit is used to input and output signals; to calculate reference values (normalization), molecular weight and mass flow; to record gas volumes; and to provide user-friendly control via the LCD display.",
    keyApplications: [
      "Flare gas flow measurement at refineries and petrochemical plants",
      "Steam flow measurement on flare stacks and process vents",
      "Compliance with environmental and emissions reporting regulations",
      "Flare efficiency and destruction / removal efficiency (DRE) monitoring",
      "Low-pressure and low-flow waste gas monitoring",
      "Highly variable and pulsating flow streams in flare headers",
    ],
    keyBenefits: [
      "Designed for flare gas and steam flow measurements",
      "Unique flow-optimized sensor design minimizes flow-generated noise and signal drift",
      "High-resolution measurement and short response time",
      "Innovative sensor design for very high gas velocities and gas temperatures up to 280 °C",
      "Optimal signal transmission even under atmospheric pressure",
      "Detached installation of the control unit up to 1,000 m away",
      "Single and multi-path configuration, optional probe version",
      "Zero point test in the field according to factory standard",
      "Control cycle for automatic self-diagnosis / signal optimization",
      "Reliable process control due to exact measurement near the zero point",
      "High measurement availability even in emergency shutdowns up to 120 m/s",
      "Cost savings due to detached installation in the safe area",
      "Common control unit for up to three measuring points",
    ],
    industries: [
      "Refineries and Petrochemical Plants",
      "Oil & Gas Production and Gathering",
      "Natural Gas Processing Facilities",
      "Chemical and Process Industries",
      "Environmental and Emissions Monitoring",
      "EPC Contractors and System Integrators",
    ],
        label: "FLOWSIC100 FLARE",
    statement: "Rugged <b>flare and steam flow meter</b> for continuous environmental compliance.",
    externalLink: "https://www.sick.com/ae/en/flow/",
    downloadLink:
      "https://texastechserv.com/wp-content/uploads/2023/09/familyOverview_FLOWSIC100-Flare_g198253_en.pdf",
  },
  // ══ ANALYZERS (3 sub-categories + 8 sub-products) ════════════
  {
    slug: "cems",
    name: "CEMS",
    category: "Analyzers",
    parentPath: "/products/analyzers",
    image: "/images/product-photos/37-cems-emission-analyzers.png",
    tag: "Continuous Emissions Monitoring",
    description:
      "Continuous emissions monitoring of all pollutant components in exhaust gases. Environmental regulations stipulate that certain pollutants in the exhaust gas of waste incineration plants, as well as the reference parameters, must be monitored continuously. Our CEMS solutions provide reliable, accurate, and compliant monitoring of all regulated emissions components.",
    keyApplications: [
      "Continuous emissions monitoring in waste incineration plants",
      "Flue gas analysis in power generation facilities",
      "Compliance monitoring for environmental regulations",
      "Multi-component gas analysis in exhaust streams",
      "Reference parameter monitoring (O2, CO2, H2O)",
      "Data acquisition and reporting for regulatory compliance",
    ],
    keyBenefits: [
      "Complete CEMS solutions for all regulated pollutants",
      "Reliable and accurate emissions monitoring",
      "Compliant with environmental regulations",
      "Proven optical and extractive analyzer technology",
      "Integrated data acquisition and reporting",
      "Suitable for waste incineration, power plants, and industrial facilities",
    ],
    industries: [
      "Power Generation and Utilities",
      "Waste Incineration and Treatment",
      "Refineries and Petrochemical Plants",
      "Cement and Metal Production",
      "Chemical and Process Industries",
      "Environmental Monitoring and Compliance",
    ],
    externalLink: "https://www.sick.com/ae/en/gas-analyzers/c/g295776",
    downloadLink: null,
  },
  {
    slug: "dust-analyzers",
    name: "Dust Analyzers",
    category: "Analyzers",
    parentPath: "/products/analyzers",
    image: "/images/dust_analyzers/1.jpg",
    tag: "Particulate & Dust Monitoring",
    description:
      "Measuring the dust concentration or opacity in the stack of a power plant fired by liquid or gaseous fuels is a standard requirement. The exact measuring ranges and requirements depend on the applicable national and international regulations. Our dust analyzers provide accurate, reliable measurement for compliance and process control.",
    keyApplications: [
      "Dust concentration measurement in power plant stacks",
      "Opacity monitoring for combustion processes",
      "Emissions compliance for particulate matter",
      "Process control in cement and metal production",
      "Filter monitoring and leak detection",
      "Stack emission measurement for regulatory reporting",
    ],
    keyBenefits: [
      "Accurate dust concentration and opacity measurement",
      "Compliant with national and international regulations",
      "Reliable operation in harsh stack environments",
      "Proven optical and acoustic measurement technology",
      "Low maintenance and long-term stability",
      "Suitable for liquid, gaseous, and solid fuel combustion",
    ],
    industries: [
      "Power Generation and Utilities",
      "Waste Incineration and Treatment",
      "Cement and Metal Production",
      "Refineries and Petrochemical Plants",
      "Chemical and Process Industries",
      "Environmental Monitoring and Compliance",
    ],
    externalLink: "https://www.sick.com/ae/en/gas-analyzers/c/g295776",
    downloadLink: null,
  },
  {
    slug: "gas-analyzers",
    name: "Gas Analyzers",
    category: "Analyzers",
    parentPath: "/products/analyzers",
    image: "/images/gas_analyzers/1.jpg",
    tag: "In-Situ Gas Analysis",
    description:
      "In-situ gas analyzers provide real-time gas analysis directly within the process. Reliable measurement technology that allows the devices to be mounted directly at the measurement site. In-situ gas analyzers take measurements directly in the process gas stream without the need for gas sampling and conditioning systems, providing fast response and reliable data.",
    keyApplications: [
      "Real-time in-situ gas analysis in process streams",
      "Combustion optimization in power plants and boilers",
      "Process gas monitoring in refineries and petrochemical plants",
      "Emissions monitoring for environmental compliance",
      "Extractive gas analysis for complex measurement tasks",
      "Multi-component gas measurement for industrial processes",
    ],
    keyBenefits: [
      "Real-time gas analysis directly within the process",
      "No gas sampling or conditioning systems required",
      "Fast response and reliable measurement data",
      "In-situ and extractive measurement options",
      "Proven optical and acoustic measurement technology",
      "Suitable for a wide range of industrial applications",
    ],
    industries: [
      "Power Generation and Utilities",
      "Refineries and Petrochemical Plants",
      "Chemical and Process Industries",
      "Cement and Metal Production",
      "Waste Incineration and Treatment",
      "Environmental Monitoring and Compliance",
    ],
    externalLink: "https://www.sick.com/ae/en/gas-analyzers/c/g295776",
    downloadLink: null,
  },

  // ══ CEMS — SUB-PRODUCTS (4) ══════════════════════════════
  {
    slug: "cems-das",
    name: "CEMS DAS",
    category: "CEMS",
    parentPath: "/products/analyzers/cems",
    image: "/images/cems/cems_das/1.png",
    tag: "Emissions Data Acquisition",
    description:
      "Clear and cost-efficient emissions data management. The MEAC300 offers continuous acquisition, evaluation, storage, and visualization, as well as transmission of emissions data for modern emissions data management. The central emissions PC can acquire and output data on up to 16 different interfaces at the same time. The measuring devices are connected both directly and via analog data acquisition units, which are each equipped with a ring buffer for data security purposes. It is also possible to integrate into distributed control systems. The MEAC300 EP variant is designed to meet European evaluation guidelines for firing systems; the MEAC300 EPW is also suitable for waste incineration and co-incineration plants.",
    keyApplications: [
      "Bus-capable data acquisition from measuring devices and plants",
      "Evaluation conforming to Industrial Emissions Directive and EN 14181 QAL2",
      "Optional QAL3 (CUSUM) evaluation in the same system",
      "Parallel GHG evaluation for greenhouse gas monitoring",
      "Integration with distributed control systems (DCS)",
      "Waste incineration and co-incineration plant monitoring (EPW variant)",
    ],
    keyBenefits: [
      "Easy installation of MEAC300 software on commercially available PCs with Windows",
      "Easy commissioning without wiring for Modbus-capable measuring devices",
      "Continued use of existing data and parameterizations from earlier MEAC versions",
      "Savings on service costs thanks to flexible configuration interface for users",
      "Time savings through simulation mode for installation and function checks",
      "High availability through automated redundancy for data acquisition and output (optional)",
      "Free design of protocols in MS Excel format by the user (optional)",
      "Parallel GHG or QAL3 evaluation in the same system (optional)",
      "Reliable storage with automated backup",
      "Ergonomic display for constant monitoring of evaluation rules and device statuses",
      "Fast data transmission to system control in a 5 s cycle",
    ],
    industries: [
      "Power Generation and Utilities",
      "Waste Incineration and Treatment",
      "Refineries and Petrochemical Plants",
      "Cement and Metal Production",
      "Chemical and Process Industries",
      "Environmental Monitoring and Compliance",
    ],
        label: "CEMS DAS",
    statement: "Automated <b>emissions data acquisition system</b> for environmental compliance reporting.",
    externalLink: "https://www.sick.com/ae/en/gas-analyzers/c/g295776",
    downloadLink: null,
  },
  {
    slug: "mcs100ft",
    name: "MCS100FT",
    category: "CEMS",
    parentPath: "/products/analyzers/cems",
    image: "/images/cems/mcs100ft/1.png",
    tag: "FTIR Multi-Component CEMS",
    description:
      "Stay in control with proven FTIR measurement technology. The FTIR measurement principle enables the simultaneous acquisition of more than 12 measuring components tailored to the respective customer requirement. The MCS100FT FTIR analyzer system with its heated measuring cell made of corrosion-resistant material also enables monitoring of hydrogen fluoride limits as required by legislation. The MCS100FT is equipped with an oxygen sensor as standard and can be supplemented with a total hydrocarbon analyzer. With its reliable measurement technology, easy operation, and low maintenance requirements, the MCS100FT provides a hassle-free solution concept that offers unequaled opportunities. The MCS100FT can continuously measure the following components using one single extractive heated gas sample: HCl, CO, NOx as the sum of NO and NO2, SO2, NH3, O2, H2O, CO2, Cges, and HF. For normalization, the pressure and temperature parameters are also recorded. The QAL3 thorough check can be carried out without test gas with the certified, integrated calibration filter.",
    keyApplications: [
      "Multi-component emissions monitoring in waste incineration plants",
      "HF limit value monitoring as required by legislation",
      "FTIR-based gas analysis for compliance reporting",
      "Continuous measurement of HCl, CO, NOx, SO2, NH3, O2, H2O, CO2, Cges, and HF",
      "Suitability-tested measurement of greenhouse gases such as N2O, CH4 and CO2",
      "Industrial exhaust gas analysis for environmental compliance",
    ],
    keyBenefits: [
      "Reliable HF limit value monitoring with small suitability-tested measuring range: 0–3 mg/m³",
      "Just one analyzer for over 12 measuring components",
      "Easy integration into the customer network environment",
      "Long 6-month maintenance interval for many measuring components",
      "Suitability-tested measurement of greenhouse gases such as N2O, CH4 and CO2",
      "Low maintenance effort",
      "Automatic spectrum adjustment via AutoVAL for reliable measured values",
      "Operation via touchscreen",
      "Sample gas transport by an ejector without moving parts",
      "Suitability-tested according to EN15267",
      "Remote control and diagnosis via SOPAS ET software",
      "Automatic adjustment of the analyzer and backwashing of the extraction unit",
    ],
    industries: [
      "Power Generation and Utilities",
      "Waste Incineration and Treatment",
      "Refineries and Petrochemical Plants",
      "Cement and Metal Production",
      "Chemical and Process Industries",
      "Environmental Monitoring and Compliance",
    ],
        label: "MCS100FT",
    statement: "Hot&#8209;wet <b>extractive multi&#8209;gas analyzer</b> powered by high&#8209;resolution FTIR technology.",
    externalLink: "https://www.sick.com/ae/en/gas-analyzers/c/g295776",
    downloadLink:
      "https://texastechserv.com/wp-content/uploads/2023/09/product_information_mcs100ft_en_im0018674.pdf",
  },
  {
    slug: "mcs200hw",
    name: "MCS200HW",
    category: "CEMS",
    parentPath: "/products/analyzers/cems",
    image: "/images/cems/mcs200hw/1.png",
    tag: "IR Extractive CEMS",
    description:
      "MCS200HW – Multi-component analyzer system with proven measurement technology for flue gas monitoring. One analyzer system, many possibilities, high efficiency. The MCS200HW is a multi-component analyzer system for continuous monitoring of up to 10 IR measurement components in flue gases of industrial combustion plants. The MCS200HW is hot/wet extractive: all parts which touch media, from the gas sampling probe to the cell, are heated above the dew point and therefore protected from corrosion. An integrated oxygen sensor also measures oxygen. As an option, a TOC measurement can be supplemented via an integrated GMS811 FIDORi. Internal reference point monitoring allows for a quick check of the measured values with test gases. The web display and the task assistant integrated in the software makes operation very easy. With the MCS200HW, reference point checking and adjustment of HCl and NH3 are possible for the first time exclusively with dry test gases certified according to EN 15267 and EN 14181 — test gas generators or evaporators to create wet test gases are no longer required. Thanks to internal adjustment filters, drift checking and adjustment are possible even without a test gas.",
    keyApplications: [
      "Continuous monitoring of up to 10 IR components plus O2 and TOC in flue gases",
      "Hot/wet extractive measurement for water-soluble gases such as HCl and NH3",
      "Reference point checking and adjustment with dry test gases certified to EN 15267 and EN 14181",
      "QAL3 inspection without test gas via internal adjustment filters",
      "Annual surveillance test (AST) with dry test gases",
      "Automated HF measurement for emission compliance",
    ],
    keyBenefits: [
      "Measurement of up to 10 IR components plus O2 and TOC in one analyzer",
      "Hot/wet extractive measurement technology — all parts heated above dew point",
      "Wear-free gas distribution through ejector pumps",
      "Reference point monitoring with internal calibration cells",
      "Certified digital Modbus® interface for easy integration",
      "Web server for platform-independent device control without additional software",
      "Use of dry test gases for HCl and NH3 — no test gas generators or evaporators needed",
      "Internal adjustment filters enable drift checking without any test gas",
      "Reliable measurement results, even for water-soluble gas components",
      "Measurement components can be put together flexibly and extended at any time",
      "Convenient, task-oriented operation with integrated task assistant",
      "High availability due to certified internal third-party monitoring (QAL3) without test gases",
      "Low service costs thanks to minimal maintenance requirements",
      "Complete data transmission through only one interface possible",
    ],
    industries: [
      "Power Generation and Utilities",
      "Waste Incineration and Treatment",
      "Refineries and Petrochemical Plants",
      "Cement and Metal Production",
      "Chemical and Process Industries",
      "Environmental Monitoring and Compliance",
    ],
        label: "MCS200HW",
    statement: "Extractive <b>flue gas monitoring system</b> for power plants and waste incineration.",
    externalLink: "https://www.sick.com/ae/en/gas-analyzers/c/g295776",
    downloadLink:
      "https://texastechserv.com/wp-content/uploads/2023/09/product_information_mcs200hw_en_im0085335.pdf",
  },
  {
    slug: "special-shelter",
    name: "Special Shelter",
    category: "CEMS",
    parentPath: "/products/analyzers/cems",
    image: "/images/product-photos/40-analyzer-packages-shelters.jpg",
    tag: "Turnkey Analyzer Shelter",
    description:
      "Turnkey climate-controlled analyzer shelters and packages for CEMS, natural gas chromatographs (GC), and liquid/SWAS analytical systems. Built for harsh desert and coastal GCC conditions with redundant HVAC, sample conditioning racks, toxic/flammable gas detection, and ATEX / IECEx Zone 1 or Zone 2 hazardous area compliance.",
    keyApplications: [
      "Weather-protected housing for CEMS equipment",
      "Temperature-controlled environment for sensitive analyzers",
      "Outdoor CEMS installation solutions",
      "Turnkey shelter solutions for emissions monitoring",
      "Integration with existing CEMS installations",
      "Remote monitoring station housing",
    ],
    keyBenefits: [
      "Controlled environment for reliable CEMS operation",
      "Protection from harsh ambient conditions",
      "Temperature-controlled for sensitive equipment",
      "Turnkey solution for outdoor installations",
      "Customizable for specific site requirements",
      "Ensures accurate measurement data in all conditions",
    ],
    industries: [
      "Power Generation and Utilities",
      "Waste Incineration and Treatment",
      "Refineries and Petrochemical Plants",
      "Cement and Metal Production",
      "Chemical and Process Industries",
      "Environmental Monitoring and Compliance",
    ],
        label: "CEMS SHELTER",
    statement: "Turnkey <b>climate&#8209;controlled CEMS shelter</b> built for harsh Middle East ambient conditions.",
    externalLink: "https://www.sick.com/ae/en/gas-analyzers/c/g295776",
    downloadLink:
      "https://texastechserv.com/wp-content/uploads/2023/09/dataSheet_Special-Shelter_p660974_en.pdf",
  },

  // ══ DUST ANALYZERS — SUB-PRODUCTS (2) ════════════════════
  {
    slug: "dusthunter-t100",
    name: "DUSTHUNTER T100",
    category: "Dust Analyzers",
    parentPath: "/products/analyzers/dust-analyzers",
    image: "/images/product-photos/38-dust-particulate-monitors.png",
    tag: "DUSTHUNTER T100",
    description:
      "The type approved transmissiometer with emission monitoring. The DUSTHUNTER T100 is a measuring device for dust at medium to high concentrations. Basic measuring value is transmittance. Opacity and extinction can be calculated and displayed as well as the dust concentration after gravimetric calibration. The device has an integrated contamination check. The DUSTHUNTER T100 is approved according to EN 15267.",
    keyApplications: [
      "Continuous dust concentration monitoring at medium to high concentrations",
      "Opacity measurement for combustion processes in power plants",
      "Particulate matter emissions compliance and reporting",
      "Cross-duct transmissometry for stack emissions",
      "Filter monitoring and leak detection",
      "Process control in cement and metal production",
    ],
    keyBenefits: [
      "For medium to high dust concentrations",
      "On-board contamination check for measurement integrity",
      "Automated thorough check of zero and reference point",
      "For small to large measuring distances",
      "Approved according to EN 15267 for emission monitoring",
      "Transmittance-based measurement with opacity, extinction, and dust concentration calculation",
    ],
    industries: [
      "Power Generation and Utilities",
      "Waste Incineration and Treatment",
      "Cement and Metal Production",
      "Refineries and Petrochemical Plants",
      "Chemical and Process Industries",
      "Environmental Monitoring and Compliance",
    ],
        label: "DUSTHUNTER T100",
    statement: "Type&#8209;approved <b>optical transmissiometer</b> for continuous dust concentration monitoring.",
    externalLink: "https://www.sick.com/ae/en/gas-analyzers/c/g295776",
    downloadLink:
      "https://texastechserv.com/wp-content/uploads/2023/09/product_segment_overview_product_overview_dust_measuring_devices_en_im0082087.pdf",
  },
  {
    slug: "dusthunter-t200",
    name: "DUSTHUNTER T200",
    category: "Dust Analyzers",
    parentPath: "/products/analyzers/dust-analyzers",
    image: "/images/dust_analyzers/dusthunder_t200/1.png",
    tag: "DUSTHUNTER T200",
    description:
      "The type approved transmissiometer with self-alignment function. The DUSTHUNTER T200 is a measuring device for dust at medium to high concentrations. Basic measuring value is transmittance. Opacity and extinction can be calculated and displayed as well as the dust concentration after gravimetric calibration. Furthermore, it has an integrated contamination check of the sender/receiver and reflector unit as well as an automatic self-alignment of the optical assembly. The DUSTHUNTER T200 is approved according to EN 15267.",
    keyApplications: [
      "Continuous dust concentration monitoring at medium to high concentrations",
      "Opacity measurement for combustion processes in power plants",
      "Particulate matter emissions compliance and reporting",
      "Transmissometry for stack emissions with self-alignment function",
      "Filter performance monitoring and leak detection",
      "Process optimization in combustion applications",
    ],
    keyBenefits: [
      "Integrated contamination check for sender/receiver and reflector unit",
      "Automatic self-alignment of the optical assembly",
      "Automatic check of zero and reference point",
      "For medium to high dust concentrations",
      "For small to large measuring distances",
      "Approved according to EN 15267 for emission monitoring",
    ],
    industries: [
      "Power Generation and Utilities",
      "Waste Incineration and Treatment",
      "Cement and Metal Production",
      "Refineries and Petrochemical Plants",
      "Chemical and Process Industries",
      "Environmental Monitoring and Compliance",
    ],
        label: "DUSTHUNTER T200",
    statement: "Optical <b>dust concentration analyzer</b> with automatic optical self&#8209;alignment.",
    externalLink: "https://www.sick.com/ae/en/gas-analyzers/c/g295776",
    downloadLink:
      "https://texastechserv.com/wp-content/uploads/2023/09/dataSheet_DUSTHUNTER-T200_p475055_en.pdf",
  },

  // ══ GAS ANALYZERS — SUB-PRODUCTS (2) ═════════════════════
  {
    slug: "gm32",
    name: "GM32",
    category: "Gas Analyzers",
    parentPath: "/products/analyzers/gas-analyzers",
    image: "/images/gas_analyzers/gm32/1.jpg",
    tag: "GM32 · In-Situ Gas Analyzer",
    description:
      "Measure aggressive gases directly and quickly – even in ATEX zones. The GM32 in-situ gas analyzer measures SO2, NO, NO2 and NH3, pressure and temperature in the gas duct. Direct, fast and without gas sampling and transport. This means that control systems work directly with almost uncompromised values. Due to self-monitoring, the measured values are reliable. In case of a malfunction, an early warning will be shown. For emission measurement of SO2 and NO, the GM32 is tested for suitability according to European standard EN 15267. An Ex-type with extensive safety functions and sophisticated system technology is also available.",
    keyApplications: [
      "Emission monitoring of SO2 and NO per EN 15267 in power plants and industrial facilities",
      "In-situ gas analysis in ATEX-classified areas with Ex-type analyzer",
      "Measurement of aggressive gas components (SO2, NO, NO2, NH3) directly in the gas duct",
      "Combustion optimization and process control in refineries and chemical plants",
      "Simultaneous measurement of up to four gas components plus process temperature and pressure",
      "Automated self-test (QAL3) without test gases for reliable long-term operation",
    ],
    keyBenefits: [
      "Nearly uncompromised measured values measured directly in the gas duct",
      "Short-term process deviations can be measured with fast response",
      "Representative measurement by selection of cross-duct or measuring probe type",
      "Fast on-site service possible due to modular design",
      "Long maintenance-free intervals for reduced operational costs",
      "Cost-effective in-situ gas analyzer — Ex-type also available",
      "Low cost of installation and operation — no test gases required",
    ],
    industries: [
      "Power Generation and Utilities",
      "Refineries and Petrochemical Plants",
      "Chemical and Process Industries",
      "Cement and Metal Production",
      "Waste Incineration and Treatment",
      "Environmental Monitoring and Compliance",
    ],
        label: "GM32",
    statement: "In&#8209;situ <b>ultraviolet gas analyzer</b> for direct SO2, NO, and NH3 measurement.",
    externalLink: "https://www.sick.com/ae/en/gas-analyzers/c/g295776",
    downloadLink:
      "https://texastechserv.com/wp-content/uploads/2023/09/product_information_gm32_en_im0030195.pdf",
  },
  {
    slug: "gm35",
    name: "GM35",
    category: "Gas Analyzers",
    parentPath: "/products/analyzers/gas-analyzers",
    image: "/images/gas_analyzers/gm35/1.png",
    tag: "GM35 · In-Situ Gas Analyzer",
    description:
      "For efficient control of combustion and drying processes. Simultaneous or as individual measurement: the GM35 gas analyzer measures CO2, H2O and CO, as well temperature and pressure – and it does this reliably, quickly, and economically. As an in-situ gas analyzer, the GM35 detects these gas components directly in the gas stream without gas sampling. Reliability, accuracy, and short response time of the GM35 offer a key advantage for efficient control loops in CO and CO2-generating processes.",
    keyApplications: [
      "Emission monitoring according to EN 14181 in power and cement plants",
      "Control of water injection upstream of the electrostatic precipitator",
      "Monitoring of combustion efficiency in hazardous waste incineration",
      "Process monitoring in urea production",
      "Tube rupture detection in heat exchangers",
    ],
    keyBenefits: [
      "Dynamic moisture measurement directly within the process",
      "Provision of measured moisture reference values for process control",
      "Nearly uncompromised measured values thanks to in-situ measurement",
      "Fast or transient process deviations are measurable",
      "Representative measurement by selecting a suitable measuring probe or cross-duct type",
      "Simultaneous determination of up to three gas components, temperature, and pressure",
      "No gas sampling and conditioning required",
      "Integrated self-test and control functions",
    ],
    industries: [
      "Power Generation and Utilities",
      "Refineries and Petrochemical Plants",
      "Chemical and Process Industries",
      "Cement and Metal Production",
      "Waste Incineration and Treatment",
      "Environmental Monitoring and Compliance",
    ],
        label: "GM35",
    statement: "Fast <b>infrared in&#8209;situ gas analyzer</b> for combustion efficiency and CO2 control.",
    externalLink: "https://www.sick.com/ae/en/gas-analyzers/c/g295776",
    downloadLink: null,
  },

  // ══ INDUSTRIAL AUTOMATION (7) ═══════════════════════════
  {
    slug: "plc-i-o-module",
    name: "PLC & I/O Module",
    category: "Industrial Automation",
    parentPath: "/products/industrial-automation",
    image: "/images/industrial_automation/plc_&_io_module/1.jpg",
    tag: "PLC & I/O Systems",
    description:
      "Experience Seamless Automation with Our PLC & I/O Modules. Welcome to a realm of industrial automation where efficiency meets innovation. Our range of PLC (Programmable Logic Controller) and I/O (Input/Output) module products sets a new standard for seamless and intelligent operations.",
    label: "PLC & I/O MODULES",
    statement: "Modular <b>distributed I/O slices</b> supporting PROFINET, Modbus, and EtherNet/IP.",
    
  },
  {
    slug: "industrial-control-panels",
    name: "Industrial Control Panels",
    category: "Industrial Automation",
    parentPath: "/products/industrial-automation",
    image: "/images/industrial_automation/industrial_control_panels/1.jpg",
    tag: "PLC SCADA & Control Panels",
    description:
      "Empowering Industries with Advanced Industrial Control Panels. Welcome to a world of precision and control, where our Industrial Control Panels redefine the way industries operate. Whether you're in need of PLC SCADA systems or Custody Metering solutions, our panels set a new standard for reliability and efficiency. Experience the power of precision, control, and adaptability with our Industrial Control Panels. Elevate your PLC SCADA systems and Custody Metering capabilities, and shape the future of your industry.",
    keyBenefits: [
      "Efficiency Redefined: Experience streamlined operations like never before. Our Industrial Control Panels seamlessly integrate with PLC SCADA systems and Custody Metering setups, optimizing processes and boosting productivity.",
      "Unleash Automation: Navigate complex processes with ease. Our panels empower you to control, monitor, and manage intricate tasks, ensuring your operations are finely tuned and effortlessly controlled.",
      "Custom Solutions, Tailored Results: Every industry is unique, and so are our solutions. Our Industrial Control Panels are designed with customization in mind, adapting to your specific needs for PLC SCADA or Custody Metering projects.",
      "Ahead of the Curve: Stay ahead in the realm of industrial innovation. Our advanced technology ensures that your operations not only meet today's demands but are also future-ready for the dynamic landscape of tomorrow.",
    ],
    label: "CONTROL PANELS",
    statement: "Custom <b>UL508A certified control panels</b> engineered for hazardous and process plants.",
    
  },
  {
    slug: "industrial-workstation-server-desktop-pc",
    name: "Industrial Workstation / Server / Desktop PC",
    category: "Industrial Automation",
    parentPath: "/products/industrial-automation",
    image: "/images/industrial_automation/industrial_workstation_server_desktop_pc/1.jpg",
    tag: "Industrial Computing",
    description:
      "Explore our diverse range of Industrial Workstations, Servers, and Desktop PCs designed to enhance your operations. From robust Servers that ensure seamless data management to dependable Desktop PCs tailored to your needs, our solutions are engineered for reliability and performance. Elevate your industrial computing with our comprehensive offerings, built to withstand demanding environments and drive efficiency.",
    label: "INDUSTRIAL COMPUTING",
    statement: "Rugged <b>fanless industrial computers</b> for 24/7 mission&#8209;critical control and data acquisition.",
    
  },
  {
    slug: "controller",
    name: "Controller",
    category: "Industrial Automation",
    parentPath: "/products/industrial-automation",
    image: "/images/industrial_automation/controller/1.jpg",
    tag: "Industrial Controllers",
    description:
      "Discover our array of Industrial Automation Controllers, each meticulously crafted to optimize your processes. From PLCs that enable precision control to SCADA systems that provide real-time insights, our controllers empower your operations. Choose reliability, flexibility, and advanced technology for your industrial automation needs with our wide range of controllers.",
    label: "PROCESS CONTROLLERS",
    statement: "Dedicated <b>multi&#8209;loop process controllers</b> for precise temperature and PID loop regulation.",
    
  },
  {
    slug: "converters",
    name: "Converters",
    category: "Industrial Automation",
    parentPath: "/products/industrial-automation",
    image: "/images/industrial_automation/converters/1.png",
    tag: "Industrial Converters",
    description:
      "Elevate your industrial connectivity with our diverse range of Industrial Converters. Whether you require protocol converters to bridge communication gaps or signal converters to ensure seamless data transmission, our solutions are designed to enhance your operational efficiency. Experience reliable and adaptable industrial conversion solutions that bridge the gap between legacy systems and modern technology.",
    label: "SIGNAL CONVERTERS",
    statement: "Industrial <b>signal isolators and converters</b> for seamless analog and digital translation.",
    
  },
  {
    slug: "industrial-ethernet-network-switch",
    name: "Industrial Ethernet Network Switch",
    category: "Industrial Automation",
    parentPath: "/products/industrial-automation",
    image: "/images/industrial_automation/industrial_ethernet_network_switch/1.jpg",
    tag: "Industrial Networking",
    description:
      "Experience enhanced networking capabilities with our diverse selection of Industrial Ethernet Network Switches. Designed to provide reliable connectivity in demanding environments, our switches ensure seamless data transmission and communication across your industrial infrastructure. Choose from our range of Industrial Ethernet Network Switches to optimize your network performance and drive operational efficiency.",
    label: "NETWORK SWITCHES",
    statement: "Managed <b>hardened Ethernet switches</b> for deterministic plant floor network rings.",
    
  },

  // ══ CONTROL ROOM INTERIOR & CONSOLE (9) ═════════════════
  {
    slug: "dynamic-m",
    name: "DYNAMIC M",
    category: "Control Room Interior & Console",
    parentPath: "/products/control-room-interior-and-console",
    image: "/images/control_room_interior_and_console/dynamic_m/1.jpg",
    tag: "Control Room Solutions",
    description:
      "The DYNAMIC M series offers versatile and ergonomic control room consoles designed for modern operations. With a focus on operator comfort and efficiency, these consoles provide a sustainable and contemporary workspace for critical control room environments.",
  },
  {
    slug: "dynamic-xe",
    name: "DYNAMIC XE",
    category: "Control Room Interior & Console",
    parentPath: "/products/control-room-interior-and-console",
    image: "/images/control_room_interior_and_console/dynamic_xe/1.jpg",
    tag: "Control Room Solutions",
    description:
      "The DYNAMIC XE series delivers advanced ergonomic command centre consoles with ultra-modern design. Engineered for demanding control room applications, these consoles combine aesthetics with functionality to enhance operator performance.",
    downloadLink: "https://texastechserv.com/wp-content/uploads/2023/09/01-Dynamic-XE.pdf",
  },
  {
    slug: "infi-xe",
    name: "INFI XE",
    category: "Control Room Interior & Console",
    parentPath: "/products/control-room-interior-and-console",
    image: "/images/control_room_interior_and_console/infi_xe/1.jpg",
    tag: "Control Room Solutions",
    description:
      "The INFI XE series represents the pinnacle of control room console design, offering infinite configurability and premium ergonomics. Built to international standards, these consoles provide a future-ready workspace for mission-critical operations.",
    downloadLink: "https://texastechserv.com/wp-content/uploads/2023/09/06-INFI-XE.pdf",
  },
  {
    slug: "xlat",
    name: "XLAT",
    category: "Control Room Interior & Console",
    parentPath: "/products/control-room-interior-and-console",
    image: "/images/control_room_interior_and_console/xlat/1.jpg",
    tag: "Control Room Solutions",
    description:
      "The XLAT series features modular control room consoles with flexible layouts to suit any operational requirement. Designed for adaptability, these consoles support seamless integration of equipment while maintaining operator comfort and efficiency.",
    downloadLink: "https://texastechserv.com/wp-content/uploads/2023/09/04-Xlat.pdf",
  },
  {
    slug: "xlat-cyber",
    name: "XLAT CYBER",
    category: "Control Room Interior & Console",
    parentPath: "/products/control-room-interior-and-console",
    image: "/images/control_room_interior_and_console/xlat_cyber/1.jpg",
    tag: "Control Room Solutions",
    description:
      "The XLAT CYBER series offers cyber-secure control room console solutions with enhanced data protection features. These consoles are engineered for environments where security and operational integrity are paramount, without compromising on ergonomic design.",
  },
  {
    slug: "xlat-se",
    name: "XLAT SE",
    category: "Control Room Interior & Console",
    parentPath: "/products/control-room-interior-and-console",
    image: "/images/control_room_interior_and_console/xlat_se/1.jpg",
    tag: "Control Room Solutions",
    description:
      "The XLAT SE series provides specialized control room consoles tailored for specific operational needs. With a focus on reliability and functionality, these consoles deliver a safe and efficient workspace for operators in demanding environments.",
    downloadLink: "https://texastechserv.com/wp-content/uploads/2023/09/05-Xlat-SE.pdf",
  },
  {
    slug: "xlat-xe",
    name: "XLAT XE",
    category: "Control Room Interior & Console",
    parentPath: "/products/control-room-interior-and-console",
    image: "/images/control_room_interior_and_console/xlat_xe/1.jpg",
    tag: "Control Room Solutions",
    description:
      "The XLAT XE series combines the versatility of the XLAT platform with enhanced ergonomic features for extended operator use. Designed for complex control room operations, these consoles support multi-monitor setups and advanced equipment integration.",
    downloadLink: "https://texastechserv.com/wp-content/uploads/2023/09/02-Xlat-XE.pdf",
  },
  {
    slug: "xlat-ze",
    name: "XLAT ZE",
    category: "Control Room Interior & Console",
    parentPath: "/products/control-room-interior-and-console",
    image: "/images/control_room_interior_and_console/xlat_ze/1.jpg",
    tag: "Control Room Solutions",
    description:
      "The XLAT ZE series offers premium control room consoles with advanced ergonomics and sophisticated design. Engineered for high-performance command centres, these consoles provide an optimal balance of form, function, and operator well-being.",
    downloadLink: "https://texastechserv.com/wp-content/uploads/2023/09/03-Xlat-ZE.pdf",
  },
  {
    slug: "xtron",
    name: "XTRON",
    category: "Control Room Interior & Console",
    parentPath: "/products/control-room-interior-and-console",
    image: "/images/control_room_interior_and_console/xtron/1.jpg",
    tag: "Control Room Solutions",
    description:
      "The XTRON series features cutting-edge control room consoles designed for next-generation command centres. With a contemporary aesthetic and robust construction, these consoles meet the highest standards of control room ergonomics and operational efficiency.",
  },

  // ══ FIELD INSTRUMENTS (5) ═══════════════════════════════
  {
    slug: "temperature-sensors",
    name: "Temperature Sensors",
    category: "Field Instruments",
    parentPath: "/products/field-instruments",
    image: "/images/product-photos/28-temperature-transmitters-sensors.png",
    tag: "Field Process Instruments",
    description:
      "Precision contact temperature measurement instruments for liquids and gases, encompassing screw-in and insertion resistance thermometers, along with temperature switches. With various insertion lengths and flexible mechanical configuration options, these devices can be perfectly tailored to meet individual requirements.",
        label: "TEMPERATURE SENSORS",
    statement: "High&#8209;precision <b>RTD and thermocouple sensors</b> for industrial process temperature measurement.",
    externalLink: "https://www.sick.com/in/en/temperature-sensors/c/g173252?q=:Def_Type:ProductFamily",
  },
  {
    slug: "level-sensors",
    name: "Level Sensors",
    category: "Field Instruments",
    parentPath: "/products/field-instruments",
    image: "/images/product-photos/31-radar-guided-wave-radar-transmitters.png",
    tag: "Field Process Instruments",
    description:
      "Versatile process level instrumentation covering both continuous level monitoring and point level detection. Engineered to optimize plant safety and efficiency across varying mounting geometries, process media, and harsh ambient conditions.",
        label: "LEVEL SENSORS",
    statement: "Continuous <b>radar and hydrostatic level sensors</b> for liquids, bulk solids, and storage.",
    externalLink: "https://www.sick.com/in/en/temperature-sensors/c/g173252?q=:Def_Type:ProductFamily",
    downloadLink: "https://www.sick.com/ae/en/presence/level-sensors/c/g98155?q=:Def_Type:ProductFamily",
  },
  {
    slug: "pressure-sensors",
    name: "Pressure Sensors",
    category: "Field Instruments",
    parentPath: "/products/field-instruments",
    image: "/images/product-photos/24-pressure-dp-transmitters.png",
    tag: "Field Process Instruments",
    description:
      "Rugged electronic pressure transmitters and switches built for demanding industrial environments, featuring flexible process connections, corrosion-resistant wetted materials, and intuitive commissioning.",
        label: "PRESSURE SENSORS",
    statement: "Electronic <b>pressure transmitters and switches</b> with configurable ranges and high accuracy.",
    externalLink: "https://www.sick.com/in/en/temperature-sensors/c/g173252?q=:Def_Type:ProductFamily",
  },
  {
    slug: "condition-monitoring-sensors",
    name: "Condition Monitoring Sensors",
    category: "Field Instruments",
    parentPath: "/products/field-instruments",
    image: "/images/field_instruments/condition_monitoring_sensors/1.png",
    tag: "Field Process Instruments",
    description:
      "Condition monitoring sensors capture multi-parameter vibration, temperature, and operational telemetry across mission-critical rotating equipment and process assets. The gathered sensor data serves as the basis for analyses that facilitate condition-dependent maintenance. This not only minimizes unplanned downtimes but also extends the service life of components and helps in reducing overall costs.",
        label: "CONDITION MONITORING",
    statement: "Multi&#8209;physics <b>vibration and temperature sensors</b> for predictive asset maintenance.",
    externalLink: "https://www.sick.com/ae/en/condition-monitoring-sensors/condition-monitoring-sensors/multi-physics-box/c/g569306",
    downloadLink: "https://cdn.sick.com/media/familyoverview/6/06/306/familyOverview_Multi-Physics-Box_g569306_en.pdf",
  },
  {
    slug: "flow-sensors",
    name: "Flow Sensor",
    category: "Field Instruments",
    parentPath: "/products/field-instruments",
    image: "/images/field_instruments/flow_sensor/1.png",
    tag: "Field Process Instruments",
    description:
      "Optimized control of process parameters is the main driver for increasing efficiency and reducing input of valuable resources. Across pressure measurement, temperature sensing, level control, and flow metering, our field instruments monitor liquids, gases, and bulk solids while protecting assets against overfill and dry run with rugged, universal measurement reliability.",
        label: "FLOW SENSORS",
    statement: "Rugged <b>calorimetric flow sensors</b> for liquid and gas velocity monitoring.",
    externalLink: "https://www.sick.com/in/en/temperature-sensors/c/g173252?q=:Def_Type:ProductFamily",
  },
];

const SICK_RANGING_PDF =
  "https://cdn.sick.com/media/docs/0/30/930/product_segment_overview_detection_and_ranging_solutions_2d_laser_scanners_3d_laser_scanners_radar_sensors_en_im0063930.pdf";
const SICK_SAFETY_PDF =
  "https://cdn.sick.com/media/docs/9/79/379/product_segment_overview_opto_electronic_protective_devices_en_im0069379.pdf";
const SICK_PHOTO_PDF =
  "https://cdn.sick.com/media/familyoverview/5/65/765/familyOverview_W12_g555765_en.pdf";
const MITSUBISHI_E800_PDF =
  "https://emea.mitsubishielectric.com/fa/get-asset?asset=https%3A%2F%2Feu-assets.contentstack.com%2Fv3%2Fassets%2Fblt5412ff9af9aef77f%2Fbltf05aab0631486b43%2F64f59e1d8c754b9ceb16267e%2Fl06131engd_(3).pdf";
const MITSUBISHI_SERVO_PDF =
  "https://emea.mitsubishielectric.com/fa/get-asset?asset=https%3A%2F%2Feu-assets.contentstack.com%2Fv3%2Fassets%2Fblt5412ff9af9aef77f%2Fbltcf571e9202addd21%2F660e56710a59125ad21530cc%2Fl03086engh.pdf";

function resolveSensorPdf(slug: string, existing?: string | null): string {
  if (existing) return existing;
  if (slug.includes("safety") || slug.includes("curtain")) return SICK_SAFETY_PDF;
  if (slug.includes("distance") || slug.includes("motion") || slug.includes("radar") || slug.includes("encoder")) return SICK_RANGING_PDF;
  return SICK_PHOTO_PDF;
}

function enrichProduct(base: Product): Product {
  const override = PRODUCT_ENRICHMENTS[base.slug] || {};
  const mergedFaq = override.faq || base.faq || MERGED_PRODUCT_FAQS[base.slug];
  const p: Product = {
    ...base,
    ...override,
    ...(mergedFaq ? { faq: mergedFaq } : {}),
  };

  if (p.category === "Industrial Sensors") {
    const sensorPdf = resolveSensorPdf(p.slug, p.downloadLink);
    if (!p.specs) {
      p.specs = [
        { parameter: "System Provider", value: "Texas Technical Services" },
        { parameter: "Sensor Family", value: p.name },
        { parameter: "Detection Principle", value: p.series || p.name },
        { parameter: "Outputs & Bus", value: "IO-Link, PNP/NPN switching, 4–20 mA / Fieldbus" },
        { parameter: "Enclosure Rating", value: "IP65 / IP67 / IP69K industrial rated" },
        { parameter: "Regional Support", value: "Kuwait, UAE, KSA & GCC Supply + Engineering" },
      ];
    }
    if (!p.standards) {
      p.standards = p.slug.includes("safety") ? ["ISO 13849-1 PLe", "IEC 61508 SIL-3", "IP65/IP67"] : ["IO-Link", "IP67", "CE / UL"];
    }
    if (!p.downloadLink && !p.downloads) {
      p.downloadLink = sensorPdf;
      p.downloads = [
        {
          title: `${p.name} Product Line Overview`,
          fileType: "PDF",
          url: sensorPdf,
          description: `Technical documentation covering ${p.name} models and electrical specifications.`,
        },
      ];
    }
  }

  if (p.category === "Control Room Interior & Console") {
    if (!p.standards) p.standards = ["ISO 11064", "GREENGUARD Gold", "BIFMA / SEFA", "ISO 9001"];
    if (!p.specs) {
      p.specs = [
        { parameter: "System Provider", value: "Texas Technical Services" },
        { parameter: "Ergonomic Standard", value: "ISO 11064-1 / 3 / 4 Control Center Compliance" },
        { parameter: "Structure", value: "Modular extruded aluminum & cold-rolled steel chassis" },
        { parameter: "Cable & Thermal Mgmt", value: "Segregated power/data raceways + ventilated equipment bays" },
        { parameter: "Warranty", value: "10-year structural console warranty" },
      ];
    }
    if (!p.keyApplications || p.keyApplications.length === 0) {
      p.keyApplications = [
        "24/7 Refinery & Petrochemical Central Control Rooms (CCR)",
        "Power Generation & Grid Dispatch Consoles",
        "Oil & Gas Pipeline & Terminal SCADA Workstations",
      ];
    }
    if (!p.industries || p.industries.length === 0) {
      p.industries = ["Oil & Gas", "Refineries & Petrochemicals", "Power & Water Utilities", "Defense & Security NOCs"];
    }
  }

  if (p.category === "Frequency Inverters (VFD)" && !p.downloadLink && !p.downloads) {
    p.downloadLink = MITSUBISHI_E800_PDF;
    p.downloads = [
      {
        title: `${p.name} Technical Reference`,
        fileType: "PDF",
        url: MITSUBISHI_E800_PDF,
        description: "Variable frequency drive technical specifications and wiring guide.",
      },
    ];
  }
  if (p.category === "AC Servos" && !p.downloadLink && !p.downloads) {
    p.downloadLink = MITSUBISHI_SERVO_PDF;
    p.downloads = [
      {
        title: `${p.name} Technical Catalog`,
        fileType: "PDF",
        url: MITSUBISHI_SERVO_PDF,
        description: "AC servo amplifier and servomotor technical catalog.",
      },
    ];
  }

  return p;
}

const ALL_RAW_PRODUCTS: Product[] = [
  ...RAW_PRODUCTS,
  ...FLOW_METERS_ADDITIONS,
  ...PROVERS_PRODUCTS,
  ...SAMPLING_AND_SKIDS_PRODUCTS,
  ...ANALYZERS_AND_INSTRUMENTS_PRODUCTS,
  ...AUTOMATION_AND_CONTROL_ROOM_PRODUCTS,
];

export const products: Product[] = ALL_RAW_PRODUCTS.map(enrichProduct);

export function getProductsByPath(parentPath: string): Product[] {
  const normalizedPath = parentPath.endsWith("/")
    ? parentPath.slice(0, -1)
    : parentPath;
  return products.filter((p) => {
    const pPath = p.parentPath.endsWith("/")
      ? p.parentPath.slice(0, -1)
      : p.parentPath;
    return pPath === normalizedPath;
  });
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
