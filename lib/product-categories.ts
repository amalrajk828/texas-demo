export interface SubCategoryItem {
  title: string;
  href: string;
  image: string;
  description: string;
  fit?: "contain" | "cover";
}

export interface ProductCategoryData {
  key: string;
  slugs: string[];
  path: string;
  metaTitle: string;
  metaDesc: string;
  eyebrow: string;
  heroTitle: string;
  subtitle: string;
  keywords: string[];
  subcategories: SubCategoryItem[];
}

export const PRODUCT_CATEGORIES: Record<string, ProductCategoryData> = {
  "acservos": {
    "key": "acservos",
    "slugs": [
      "acservos"
    ],
    "path": "/products/acservos/",
    "metaTitle": "AC Servos & Motion Control",
    "metaDesc": "High-precision AC servo drives and servomotors engineered for synchronized motion control in industrial automation.",
    "eyebrow": "Texas Technical Services · Motion Control",
    "heroTitle": "AC Servos",
    "subtitle": "Precision AC Servo Drives & Servomotors",
    "keywords": [
      "AC servo drives Kuwait",
      "industrial servo motors",
      "high-precision servo amplifier",
      "motion control solutions Kuwait",
      "multi-axis servo control",
      "servo drive systems GCC",
      "industrial positioning drive",
      "three phase motor controller",
      "motor control center systems"
    ],
    "subcategories": []
  },
  "analyzers/cems": {
    "key": "analyzers/cems",
    "slugs": [
      "analyzers",
      "cems"
    ],
    "path": "/products/analyzers/cems/",
    "metaTitle": "CEMS — Continuous Emissions Monitoring",
    "metaDesc": "Continuous emissions monitoring systems (CEMS) engineered for regulatory compliance monitoring of pollutant gases from waste incineration, power plants, and industrial facilities.",
    "eyebrow": "Texas Technical Services · CEMS Monitoring",
    "heroTitle": "CEMS",
    "subtitle": "Continuous Emissions Monitoring Systems",
    "keywords": [
      "CEMS solutions Kuwait",
      "continuous emissions monitoring",
      "FTIR extractive CEMS",
      "flue gas monitoring systems",
      "CEMS Kuwait power plant",
      "emissions monitoring Kuwait",
      "power plant CEMS GCC",
      "stack gas analysis Dubai"
    ],
    "subcategories": []
  },
  "analyzers/dust-analyzers": {
    "key": "analyzers/dust-analyzers",
    "slugs": [
      "analyzers",
      "dust-analyzers"
    ],
    "path": "/products/analyzers/dust-analyzers/",
    "metaTitle": "Dust & Particulate Analyzers",
    "metaDesc": "Optical and laser dust analyzers for continuous monitoring of particulate concentration and opacity in stack emissions from power plants, cement kilns, and industrial facilities.",
    "eyebrow": "Texas Technical Services · Dust Measurement",
    "heroTitle": "Dust Analyzers",
    "subtitle": "Dust Concentration & Opacity Measurement for Stack Emissions",
    "keywords": [
      "dust analyzers Kuwait",
      "optical dust monitor",
      "stack emissions monitoring",
      "dust concentration measurement",
      "dust monitoring Kuwait power plant",
      "opacity measurement GCC",
      "particulate emissions analyzer",
      "industrial dust monitoring Dubai"
    ],
    "subcategories": []
  },
  "analyzers/gas-analyzers": {
    "key": "analyzers/gas-analyzers",
    "slugs": [
      "analyzers",
      "gas-analyzers"
    ],
    "path": "/products/analyzers/gas-analyzers/",
    "metaTitle": "Process Gas Analyzers",
    "metaDesc": "In-situ and extractive process gas analyzers for real-time gas analysis directly within industrial processes — multi-gas monitoring and process control.",
    "eyebrow": "Texas Technical Services · In-Situ Gas Analysis",
    "heroTitle": "Gas Analyzers",
    "subtitle": "In-Situ & Extractive Gas Analysis for Process & Emissions Monitoring",
    "keywords": [
      "gas analyzers Kuwait",
      "in-situ gas analyzer",
      "cross-duct gas analyzer",
      "SO2 NO NO2 NH3 measurement",
      "process gas spectroscopy",
      "gas detection system Kuwait",
      "portable multi gas monitor",
      "personal gas detection monitors",
      "hazardous gas detection system",
      "industrial gas detection systems"
    ],
    "subcategories": []
  },
  "analyzers": {
    "key": "analyzers",
    "slugs": [
      "analyzers"
    ],
    "path": "/products/analyzers/",
    "metaTitle": "Analyzers - Gas Analysis, CEMS & Process Analyzers",
    "metaDesc": "Process and environmental analyzers — gas chromatographs, CEMS, in-situ gas analyzers, laser TDLAS analyzers, water analyzers, and steam quality monitors. QAL1 & MCERTS compliant.",
    "eyebrow": "Texas Technical Services · Gas Analysis",
    "heroTitle": "Analyzers",
    "subtitle": "Emissions Monitoring, Dust & Gas Analysis Solutions",
    "keywords": [
      "gas analyzers Kuwait",
      "CEMS emissions monitoring",
      "particulate dust analyzers",
      "in-situ gas analysis",
      "industrial process analyzers",
      "CEMS compliance Kuwait",
      "ultrasonic stack measurement",
      "QAL1 MCERTS certified",
      "laser gas analyzer TDLAS",
      "gas chromatograph Kuwait",
      "online process analyzer",
      "steam quality analyzer",
      "continuous water analyzer",
      "opacity stack monitor",
      "gas monitoring system GCC",
      "gas detection monitor Kuwait",
      "fixed gas detection system",
      "gas detection panel"
    ],
    "subcategories": [
      {
        "title": "CEMS Solutions",
        "href": "/products/analyzers/cems/",
        "image": "/cems.png",
        "description": "Turnkey Continuous Emission Monitoring Systems measuring SO2, NOx, CO, CO2, and O2 with automated calibration."
      },
      {
        "title": "Gas Analyzers",
        "href": "/products/analyzers/gas-analyzers/",
        "image": "/gas_analyzer.png",
        "description": "In-situ and extractive photometric, laser, and paramagnetic gas analyzers for hazardous refinery process monitoring."
      },
      {
        "title": "Dust Analyzers",
        "href": "/products/analyzers/dust-analyzers/",
        "image": "/dust_analyzer.png",
        "description": "Optical transmission and scattered light particulate monitors for stacks, cement kilns, and baghouse leak detection."
      }
    ]
  },
  "control-room-interior-and-console": {
    "key": "control-room-interior-and-console",
    "slugs": [
      "control-room-interior-and-console"
    ],
    "path": "/products/control-room-interior-and-console/",
    "metaTitle": "Control Room Interior & Console",
    "metaDesc": "Turnkey Control Room Solutions and Ergonomic Command Centre Consoles engineered for sustainable, safe, ISO 11064 compliant 24/7 operational workspaces.",
    "eyebrow": "Texas Technical Services · Control Rooms",
    "heroTitle": "Control Room Interior & Console",
    "subtitle": "Ergonomic control room furniture and console systems engineered for 24/7 critical operations.",
    "keywords": [
      "control room solutions Kuwait",
      "command centre consoles",
      "control room workspace solutions",
      "ergonomic control room design",
      "ISO 11064 control room",
      "operator console Kuwait",
      "turnkey control room GCC",
      "control room interior design"
    ],
    "subcategories": []
  },
  "custody-metering-solutions": {
    "key": "custody-metering-solutions",
    "slugs": [
      "custody-metering-solutions"
    ],
    "path": "/products/custody-metering-solutions/",
    "metaTitle": "Custody Metering Solutions",
    "metaDesc": "Custody metering solutions for oil and gas — flow metering skids, custody flow computers, and supervisory metering control systems for accurate, auditable fiscal measurement.",
    "eyebrow": "Texas Technical Services · Custody Transfer",
    "heroTitle": "Custody Metering Solutions",
    "subtitle": "Flow Metering Skids, Custody Flow Computers & Supervisory Systems",
    "keywords": [
      "custody metering solutions Kuwait",
      "flow metering skids",
      "custody flow computers",
      "custody transfer measurement",
      "fiscal metering Kuwait",
      "metering skid design GCC",
      "flow computer integration Dubai",
      "oil and gas custody transfer",
      "pipeline metering systems",
      "custody transfer skid fabrication"
    ],
    "subcategories": []
  },
  "field-instruments": {
    "key": "field-instruments",
    "slugs": [
      "field-instruments"
    ],
    "path": "/products/field-instruments/",
    "metaTitle": "Field Instruments",
    "metaDesc": "Industrial pressure, temperature, level, flow, and condition monitoring transmitters engineered for continuous accuracy in demanding hazardous-area process environments.",
    "eyebrow": "Texas Technical Services · Field Instruments",
    "heroTitle": "Field Instruments",
    "subtitle": "Pressure, temperature, level, and flow field instruments for industrial processes — engineered for precision and reliability.",
    "keywords": [
      "field instruments Kuwait",
      "industrial temperature sensors",
      "pressure level flow sensors",
      "condition monitoring sensors",
      "industrial field instrumentation",
      "vibration monitoring Kuwait",
      "process condition monitoring GCC",
      "industrial vibration sensor",
      "rotating asset monitoring",
      "field transmitter calibration",
      "temperature dataloggers",
      "wireless temperature logger",
      "temperature data acquisition system"
    ],
    "subcategories": []
  },
  "flow-meters/flare-meters": {
    "key": "flow-meters/flare-meters",
    "slugs": [
      "flow-meters",
      "flare-meters"
    ],
    "path": "/products/flow-meters/flare-meters/",
    "metaTitle": "Flare Gas Flow Meters",
    "metaDesc": "Ultrasonic flare gas and steam flow meters engineered for reliable, low-maintenance velocity and mass measurement on refinery and petrochemical flare headers.",
    "eyebrow": "Texas Technical Services · Flare Gas & Steam",
    "heroTitle": "Flare Meters",
    "subtitle": "Ultrasonic Flare Gas & Steam Flow Measurement",
    "keywords": [
      "flare gas flow meters",
      "ultrasonic flare measurement",
      "flare stack measurement",
      "steam flow meters refinery",
      "flare gas measurement Kuwait",
      "ultrasonic flare meter GCC",
      "refinery flare monitoring",
      "flare flow measurement Dubai"
    ],
    "subcategories": []
  },
  "flow-meters/gas-flow-meters": {
    "key": "flow-meters/gas-flow-meters",
    "slugs": [
      "flow-meters",
      "gas-flow-meters"
    ],
    "path": "/products/flow-meters/gas-flow-meters/",
    "metaTitle": "Gas Flow Meters",
    "metaDesc": "Multipath and compact ultrasonic gas flow meters engineered for custody transfer, allocation metering, and industrial gas measurement applications.",
    "eyebrow": "Texas Technical Services · Gas Flow Measurement",
    "heroTitle": "Gas Flow Meters",
    "subtitle": "Ultrasonic Gas Flow Measurement for Custody Transfer & Process Applications",
    "keywords": [
      "gas flow meters Kuwait",
      "multipath ultrasonic gas meter",
      "custody transfer gas metering",
      "natural gas flow measurement",
      "ultrasonic gas meter Kuwait",
      "natural gas custody transfer GCC",
      "pipeline gas flow measurement",
      "gas metering systems Dubai"
    ],
    "subcategories": []
  },
  "flow-meters/liquid-flow-meters": {
    "key": "flow-meters/liquid-flow-meters",
    "slugs": [
      "flow-meters",
      "liquid-flow-meters"
    ],
    "path": "/products/flow-meters/liquid-flow-meters/",
    "metaTitle": "Liquid Flow Meters",
    "metaDesc": "Comprehensive liquid flow meters engineered for custody transfer and process measurement — including helical turbine, inline ultrasonic, clamp-on, and portable meters.",
    "eyebrow": "Texas Technical Services · Liquid Flow Measurement",
    "heroTitle": "Liquid Flow Meters",
    "subtitle": "Custody & Non-Custody Liquid Flow Measurement",
    "keywords": [
      "liquid flow meters Kuwait",
      "helical turbine flow meter",
      "inline ultrasonic flowmeter",
      "custody transfer liquid metering",
      "clamp-on liquid flowmeter Kuwait",
      "liquid custody transfer GCC",
      "petroleum flow measurement",
      "refinery liquid flow meters Dubai"
    ],
    "subcategories": []
  },
  "flow-meters": {
    "key": "flow-meters",
    "slugs": [
      "flow-meters"
    ],
    "path": "/products/flow-meters/",
    "metaTitle": "Flow Meters",
    "metaDesc": "Precision flow measurement instruments for liquids, gases, and flare applications engineered under Texas Technical Services — custody transfer and process monitoring solutions.",
    "eyebrow": "Texas Technical Services · Flow Measurement",
    "heroTitle": "Flow Meters",
    "subtitle": "Liquid, Gas & Flare Flow Measurement Solutions",
    "keywords": [
      "flow meters Kuwait",
      "ultrasonic flow meters",
      "helical turbine flow meters",
      "custody transfer flow meters",
      "clamp-on ultrasonic meters",
      "inline process flow meters",
      "flare stack gas flow meter",
      "custody transfer flow measurement",
      "Coriolis flow meter Kuwait",
      "differential pressure flow element",
      "turbine flow meter",
      "flare gas meter",
      "thermal mass flow meter",
      "ultrasonic pipe flow meter GCC",
      "insertion thermal mass flow meter",
      "clamp on liquid flow meter Kuwait",
      "electromagnetic flow meter",
      "high pressure gas flow meter",
      "natural gas flow meter Kuwait",
      "mass flow meter engineering",
      "fiscal flow measurement Kuwait"
    ],
    "subcategories": [
      {
        "title": "Liquid Flow Meters",
        "href": "/products/flow-meters/liquid-flow-meters/",
        "image": "/ultrasonic_liquid_flow_meter.png",
        "description": "High-precision custody transfer and allocation meters for crude oil, refined fuels, LPG, and petrochemical liquids."
      },
      {
        "title": "Gas Flow Meters",
        "href": "/products/flow-meters/gas-flow-meters/",
        "image": "/ultrasonic_gas_flow_meter.jpg",
        "description": "Multi-path ultrasonic and turbine gas meters designed for custody transfer, high-pressure natural gas, and process lines."
      },
      {
        "title": "Flare Gas Meters",
        "href": "/products/flow-meters/flare-meters/",
        "image": "/flare_meter.png",
        "description": "Continuous ultrasonic flare stack meters operating accurately from near-zero velocities up to 120 m/s for EPA compliance.",
        "fit": "cover"
      }
    ]
  },
  "frequency-inverter-vfd": {
    "key": "frequency-inverter-vfd",
    "slugs": [
      "frequency-inverter-vfd"
    ],
    "path": "/products/frequency-inverter-vfd/",
    "metaTitle": "Frequency Inverters (VFD)",
    "metaDesc": "Variable frequency motor drives and inverters engineered for high-efficiency speed regulation, torque control, and energy savings across industrial applications.",
    "eyebrow": "Texas Technical Services · Drive Solutions",
    "heroTitle": "Frequency Inverters (VFD)",
    "subtitle": "Industrial Variable Frequency Drives & Motor Control",
    "keywords": [
      "frequency inverter Kuwait",
      "industrial VFD",
      "variable frequency drive Kuwait",
      "motor speed control solutions",
      "AC motor drive GCC",
      "high performance AC drive",
      "HVAC pump fan drive",
      "vector control VFD GCC",
      "variable speed drive system",
      "regenerative motor drive",
      "industrial motor controller"
    ],
    "subcategories": []
  },
  "got": {
    "key": "got",
    "slugs": [
      "got"
    ],
    "path": "/products/got/",
    "metaTitle": "Graphic Operator Panels (HMI)",
    "metaDesc": "Industrial graphic operation terminals and multi-touch HMI systems engineered for process visualization and operator control.",
    "eyebrow": "Texas Technical Services · HMI Systems",
    "heroTitle": "Graphic Operator Panels (HMI)",
    "subtitle": "Industrial Touch Operator Panels & Display Terminals",
    "keywords": [
      "industrial GOT HMI",
      "graphic operator panel",
      "HMI touchscreen Kuwait",
      "industrial HMI solutions",
      "HMI control panel Dubai",
      "operator visualization terminal",
      "operator interface panel GCC",
      "SCADA HMI integration Kuwait",
      "industrial display panel",
      "HMI engineering Kuwait"
    ],
    "subcategories": []
  },
  "iconics": {
    "key": "iconics",
    "slugs": [
      "iconics"
    ],
    "path": "/products/iconics/",
    "metaTitle": "SCADA & IIoT Software",
    "metaDesc": "Enterprise 64-bit SCADA and HMI software suite for real-time plant visualization, alarm analytics, and supervisory control of industrial processes.",
    "eyebrow": "Texas Technical Services · SCADA & IIoT",
    "heroTitle": "SCADA & IIoT Software",
    "subtitle": "Enterprise Supervisory Control, HMI & Analytics Software",
    "keywords": [
      "enterprise SCADA software",
      "64-bit SCADA HMI",
      "SCADA visualization Kuwait",
      "industrial SCADA solutions",
      "plant data historian Kuwait",
      "building automation SCADA GCC",
      "energy analytics software Dubai",
      "factory automation software Kuwait",
      "real-time industrial monitoring",
      "SCADA integrator Kuwait"
    ],
    "subcategories": []
  },
  "industrial-automation": {
    "key": "industrial-automation",
    "slugs": [
      "industrial-automation"
    ],
    "path": "/products/industrial-automation/",
    "metaTitle": "Industrial Automation",
    "metaDesc": "End-to-end industrial automation solutions including PLC & I/O modules, control panels, industrial workstations, controllers, converters, Ethernet switches, and command centre consoles.",
    "eyebrow": "Texas Technical Services · Industrial Automation",
    "heroTitle": "Industrial Automation",
    "subtitle": "End-to-end automation solutions for process plants and manufacturing facilities — from PLCs and control panels to industrial networks and command centres.",
    "keywords": [
      "industrial automation solutions Kuwait",
      "PLC I/O modules",
      "industrial control panels",
      "Ethernet switches industrial",
      "operator touchscreen panels",
      "industrial workstation server",
      "industrial protocol gateway",
      "modular programmable controller",
      "motor control switchgear",
      "SCADA engineering integration"
    ],
    "subcategories": []
  },
  "plc": {
    "key": "plc",
    "slugs": [
      "plc"
    ],
    "path": "/products/plc/",
    "metaTitle": "PLC & Controller Systems",
    "metaDesc": "High-speed modular and compact programmable logic controllers engineered for oil & gas, utility, and manufacturing automation applications.",
    "eyebrow": "Texas Technical Services · PLC Systems",
    "heroTitle": "PLC Systems",
    "subtitle": "Programmable Logic Controllers",
    "keywords": [
      "industrial PLC Kuwait",
      "modular PAC PLC series",
      "high-speed programmable controller",
      "compact micro programmable controller",
      "industrial PLC solutions"
    ],
    "subcategories": []
  },
  "sensors": {
    "key": "sensors",
    "slugs": [
      "sensors"
    ],
    "path": "/products/sensors/",
    "metaTitle": "Industrial Sensors",
    "metaDesc": "Comprehensive industrial optical, safety, distance, proximity, RFID, and encoder sensor systems engineered by Texas Technical Services for reliable automation and machine safety.",
    "eyebrow": "Texas Technical Services · Industrial Sensors",
    "heroTitle": "Industrial Sensors",
    "subtitle": "Comprehensive optical, proximity, radar, RFID, encoder, and machine safety sensors engineered for extreme industrial environments.",
    "keywords": [
      "industrial sensors Kuwait",
      "photoelectric sensors",
      "proximity sensors",
      "safety light curtains",
      "industrial automation sensors",
      "vibration sensor Kuwait",
      "condition monitoring sensors",
      "temperature data acquisition system",
      "level transmitter sensor"
    ],
    "subcategories": []
  }
};

export function getProductCategoryData(slugs: string[] | string): ProductCategoryData | undefined {
  const key = Array.isArray(slugs) ? slugs.join('/') : slugs.replace(/^\/?products\//, '').replace(/\/$/, '');
  return PRODUCT_CATEGORIES[key];
}

export function getAllProductCategorySlugs(): { slug: string[] }[] {
  return Object.values(PRODUCT_CATEGORIES).map((c) => ({
    slug: c.slugs,
  }));
}
