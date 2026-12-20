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
  geoSummary?: string;
  standards?: string[];
  keywords: string[];
  subcategories: SubCategoryItem[];
  faqs?: { q: string; a: string }[];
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
    "subcategories": [],
    "geoSummary": "Mitsubishi Electric MELSERVO-J5 and MELSERVO-JE AC servo amplifiers and high-response servomotors delivering 3.5 kHz bandwidth, CC-Link IE TSN synchronization, and battery-less absolute encoders.",
    "standards": [
      "CC-Link IE TSN",
      "STO / SS1 Safety",
      "26-bit Encoder"
    ]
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
    "subcategories": [],
    "geoSummary": "Turnkey hot-wet, extractive, and FTIR continuous emissions monitoring systems (MCS100FT, MCS200HW, SIDOR, GM700, MERCEM300Z, MEAC300 DAS) engineered for EPA and EN 15267 QAL1 compliance across power plants, refineries, and incinerators.",
    "standards": [
      "EN 15267 QAL1",
      "EN 14181",
      "US EPA 40 CFR 60/75",
      "MCERTS"
    ]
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
    "subcategories": [],
    "geoSummary": "In-situ optical transmission, scattered light, and triboelectric particulate monitors (DUSTHUNTER SP100, T100, T200, C200, SF100) for continuous baghouse, ESP, and stack emissions monitoring up to QAL1 low-dust limits.",
    "standards": [
      "EN 15267 QAL1",
      "EN 13284-2",
      "ATEX Zone 2/22",
      "MCERTS"
    ]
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
    "subcategories": [],
    "geoSummary": "Process gas chromatographs (ISO 6974), laser TDLAS/OA-ICOS trace gas analyzers (H2S, NH3, H2O, HCl, O2), in-situ UV/IR GM32 & GM35 monitors, liquid/water SWAS analyzers, and Zone 1/2 analyzer shelters.",
    "standards": [
      "ISO 6974",
      "GPA 2261",
      "ATEX / IECEx Zone 1",
      "SIL-2"
    ]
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
    ],
    "geoSummary": "Comprehensive process and emissions analytical portfolio: SICK/Endress+Hauser CEMS (MCS100FT, MCS200HW, SIDOR, S700, GMS800), in-situ & laser TDLAS/OA-ICOS gas analyzers, DUSTHUNTER particulate monitors, natural gas Process GCs, liquid/water SWAS analyzers, and ATEX/IECEx shelters.",
    "standards": [
      "EN 15267 QAL1",
      "EN 14181",
      "MCERTS",
      "ISO 6974 (GC)"
    ],
    "faqs": [
      {
        "q": "Can Texas Technical Services deliver complete turnkey CEMS or GC analyzer shelters?",
        "a": "Yes. We design, build, and FAT-test air-conditioned Zone 1/Zone 2 analyzer shelters rated for 55 deg C GCC ambient conditions—integrating sample conditioning, carrier gas racks, CEMS/GC analyzers, and MEAC300 DAS."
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
    "subcategories": [],
    "geoSummary": "Turnkey ISO 11064 control room solutions from Pyrotech Workspace and PWS Floor Solutions—including 24/7 ergonomic operator consoles, motorized sit-stand multi-monitor workstations, video wall structures, ESD raised access flooring, acoustic ceilings, fire-rated wall panels, and UGR<16 LED lighting.",
    "standards": [
      "ISO 11064",
      "GREENGUARD Gold",
      "BIFMA / SEFA",
      "EN 12825 ESD Floor"
    ],
    "faqs": [
      {
        "q": "What is included in a turnkey ISO 11064 control room fit-out?",
        "a": "We deliver full sightline/reach ergonomic studies, 3D/VR walkthroughs, acoustic partitions, Class A fire-rated wall paneling, micro-perforated ceilings, UGR<16 DALI lighting, PWS ESD raised access flooring, video wall mounts, and Pyrotech 24/7 operator consoles."
      }
    ]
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
    "subcategories": [],
    "geoSummary": "Turnkey custody transfer metering skids (liquid & gas), OMNI 4000/6000/7000 and SICK Flow-X flow computers, TEXAFLOW supervisory control systems, truck/rail/marine loading skids, LPG bottling skids, chemical injection skids, and ASME skid conditioning components.",
    "standards": [
      "API MPMS Ch. 4/5/21",
      "OIML R117",
      "WELMEC 7.2",
      "ASME Class 150-2500"
    ],
    "faqs": [
      {
        "q": "What is included in a turnkey TTS custody transfer metering package?",
        "a": "Our turnkey packages integrate primary meters, strainers/air eliminators, DBB valves, OMNI or Flow-X flow computers, auto samplers, online BS&W/GC analyzers, prover connections, and our proprietary TEXAFLOW supervisory SCADA software—delivered FAT-tested to API MPMS and OIML standards."
      },
      {
        "q": "Do you support OMNI and Flow-X configuration software and API 21.1 validation?",
        "a": "Yes. Our metering engineers configure OmniCom and FLOW-Xpert software, perform full API MPMS 21.1 validation, and execute site commissioning across the GCC."
      }
    ]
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
    "subcategories": [],
    "geoSummary": "Complete mechanical and electronic field instrumentation: smart pressure & DP transmitters (with remote seals), Bourdon/DP gauges & switches, SIL-2 diaphragm seals, 2/3/5-way manifolds, RTD/thermocouple transmitters & thermowells, NOVUS signal conditioners/loggers, 80 GHz/GWR/magnetic level gauges, switches, and Ex junction boxes.",
    "standards": [
      "SIL-2 / SIL-3",
      "ATEX / IECEx",
      "ASME PTC 19.3 TW",
      "HART 7 / IO-Link"
    ],
    "faqs": [
      {
        "q": "How is your Tank/Vessel Radar level range different from your Radar Sensors page?",
        "a": "Our Field Instruments Radar & Guided-Wave Radar (GWR) transmitters measure continuous liquid and solid levels inside storage tanks and process vessels, whereas our Industrial Sensors Radar line is designed for outdoor port-crane and mobile equipment collision avoidance."
      }
    ]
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
    "subcategories": [],
    "geoSummary": "Continuous flare gas and steam measurement from SICK (FLOWSIC100 Flare & Flare-XT ultrasonic) and Kurz Instruments (thermal mass flare meters), engineered for near-zero velocities up to 120+ m/s and changing flare gas compositions.",
    "standards": [
      "US EPA 40 CFR 60/63",
      "ATEX Zone 1",
      "IECEx",
      "SIL-2"
    ],
    "faqs": [
      {
        "q": "Why combine ultrasonic and thermal technologies for flare gas monitoring?",
        "a": "Ultrasonic flare meters (FLOWSIC100 Flare-XT) cover extreme turndown up to 120 m/s across large stacks with hot-tap retractable sensors, while thermal mass flare meters provide direct mass measurement on smaller or low-pressure vent headers."
      }
    ]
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
    "subcategories": [],
    "geoSummary": "Fiscal and process gas flow measurement from SICK (FLOWSIC600-XT, FLOWSIC600, FLOWSIC500, FLOWSIC300, FTMg), Kurz Instruments inline/insertion thermal mass meters, Tek-Trol Tek-Vor vortex & DP cone meters, plus ISO 5167 orifice runs and Venturi tubes.",
    "standards": [
      "AGA Report No. 9",
      "ISO 17089",
      "ISO 5167",
      "OIML R137"
    ],
    "faqs": [
      {
        "q": "When are thermal mass or DP cone meters preferred over ultrasonic gas meters?",
        "a": "FLOWSIC ultrasonic meters are ideal for clean high-pressure custody pipelines. Kurz thermal mass meters excel at direct mass flow on low-pressure air, biogas, and vent gas without P/T transmitters, while DP Cone meters handle wet/dirty gas with minimal 0-3D straight pipe runs."
      },
      {
        "q": "Do you supply complete orifice meter runs and Venturi tubes?",
        "a": "Yes. We engineer and supply ISO 5167 / AGA-3 dual-chamber and single-chamber orifice fittings, honed meter runs, Venturi tubes, and ASME flow nozzles up to Class 2500."
      }
    ]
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
    "subcategories": [],
    "geoSummary": "Complete liquid flow measurement portfolio covering Faure Herman Heliflu TZN/TGM helical turbines, FH Sonic & FH83 NEO ultrasonic meters, Master Meters, Ultraflux Minisonic clamp-on meters, KEM Küppers TRICOR Coriolis & ZHM gear meters, Euromag electromagnetic meters, rotameters, and chemical injection verification meters.",
    "standards": [
      "API MPMS Ch. 5",
      "OIML R117",
      "ISO 4064",
      "ATEX Zone 1"
    ],
    "faqs": [
      {
        "q": "What is the difference between a chemical injection flowmeter and a metering pump?",
        "a": "A chemical injection flowmeter (such as a micro-PD or low-flow Coriolis meter) independently verifies and totalizes the exact chemical dose injected into the line, whereas a metering pump (such as KEM VFF) generates the dosing pressure and flow."
      },
      {
        "q": "Are your liquid meters suitable for aviation fuel (Jet A-1) and LPG?",
        "a": "Yes. Faure Herman Heliflu TZN/TGM meters, Master Meters, and TRICOR Coriolis meters are widely deployed in aviation hydrant/refueler systems and pressurized LPG custody transfer."
      }
    ]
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
    ],
    "geoSummary": "Texas Technical Services supplies custody transfer and process flow meters across liquid, gas, and flare/steam applications—featuring Faure Herman helical turbine & ultrasonic, SICK FLOWSIC gas/flare, KEM Küppers TRICOR Coriolis & gear, Kurz thermal mass, Euromag electromagnetic, Tek-Trol vortex/DP cone, and Ultraflux clamp-on meters.",
    "standards": [
      "API MPMS",
      "AGA-9 / AGA-3",
      "ISO 5167 / 17089",
      "OIML R117 / R137"
    ],
    "faqs": [
      {
        "q": "How do I choose between ultrasonic, Coriolis, and helical turbine flow meters for custody transfer?",
        "a": "Use multi-path ultrasonic (FLOWSIC600-XT / FH Sonic) for large-diameter pipelines requiring zero pressure drop; choose Coriolis (TRICOR / Tek-Cor) for direct mass/density measurement on LPG, LNG, and chemicals; and select Helical Turbine (Heliflu TZN / KEM SRZ) for wide viscosity crude, refined fuels, and Jet A-1 aviation fuel."
      },
      {
        "q": "Which flow meters handle high-viscosity crude, wet gas, or short straight pipe runs?",
        "a": "Positive displacement gear/vane meters (KEM ZHM) and Coriolis meters require zero straight pipe run and excel on viscous oils; DP Cone meters require only 0-3D upstream on wet or dirty gas; and Kurz thermal mass meters handle low-pressure flare and air ducts without P/T compensation."
      },
      {
        "q": "Does Texas Technical Services provide flow meter calibration and proving in Kuwait and GCC?",
        "a": "Yes. We supply Master Meters, Meter Engineers provers, and ISO 17025 traceable calibration, commissioning, and annual validation services across Kuwait, UAE, Saudi Arabia, Qatar, Oman, and Bahrain."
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
    "subcategories": [],
    "geoSummary": "Mitsubishi Electric FR-A800, FR-F800, FR-E800, and FR-D700 variable frequency drives alongside switchgear, soft starters, and engineered VFD panels for pumps, fans, compressors, and conveyors.",
    "standards": [
      "IEC 61800-5-2 STO",
      "Harmonic Mitigated",
      "BACnet / CC-Link IE"
    ]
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
    "subcategories": [],
    "geoSummary": "Mitsubishi Electric GOT2000 (GT27, GT25, GT21) graphic operator terminals and industrial panel PCs deliver high-visibility IP67F touch visualization, built-in PLC diagnostics, and GOT Mobile tablet access across oil & gas, water, cement, and steel plants.",
    "standards": [
      "IP67F / NEMA 4X",
      "GOT Mobile VNC",
      "55 deg C Operating"
    ],
    "faqs": [
      {
        "q": "Can GOT2000 panels connect to non-Mitsubishi PLCs and mobile tablets?",
        "a": "Yes. GOT2000 supports multi-vendor Ethernet/serial PLC drivers simultaneously and includes built-in VNC and GOT Mobile servers for secure remote viewing from tablets and browsers."
      }
    ]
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
    "subcategories": [],
    "geoSummary": "ICONICS GENESIS64 64-bit enterprise SCADA (with HTML5 WebHMI & MobileHMI), Hyper Historian, Energy AnalytiX, and Space AI industrial predictive maintenance—delivering IEC 62443 secure visualization for pipelines, utilities, refineries, and smart buildings.",
    "standards": [
      "OPC UA / Classic",
      "IEC 62443",
      "ISA-18.2 Alarms",
      "ISO 50001"
    ],
    "faqs": [
      {
        "q": "Does GENESIS64 support web/mobile SCADA clients and enterprise historians?",
        "a": "Yes. GENESIS64 includes zero-install HTML5 WebHMI and native iOS/Android MobileHMI clients alongside Hyper Historian for lossless high-speed 100,000+ tags/sec archival."
      }
    ]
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
    "subcategories": [],
    "geoSummary": "Complete OT automation ecosystem spanning MELSEC PLCs, GOT2000 HMIs, ICONICS GENESIS64 SCADA, Space AI / MELSOFT Mailab predictive analytics, IIoT protocol gateways, BMS field devices, and RV/RH articulated industrial robots.",
    "standards": [
      "IEC 61131-3",
      "OPC UA / MQTT",
      "BACnet / Modbus",
      "IEC 62443"
    ]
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
    "subcategories": [],
    "geoSummary": "Mitsubishi Electric MELSEC programmable logic controllers—spanning modular redundant MELSEC iQ-R, universal MELSEC-Q, and compact MELSEC iQ-F (FX5U, FX5UJ, FX5S) CPUs and remote I/O modules for skids, pump stations, and factory automation.",
    "standards": [
      "IEC 61131-3",
      "CC-Link IE TSN",
      "SIL-2 / SIL-3 Safety CPU"
    ],
    "faqs": [
      {
        "q": "Which Mitsubishi MELSEC PLC should I choose for redundant oil & gas skids vs. compact machines?",
        "a": "Choose MELSEC iQ-R (redundant CPU/power/network) for critical process, water, and custody metering skids; choose MELSEC iQ-F FX5U/FX5UJ/FX5S for compact OEM machinery, booster pumps, and local sampler panels."
      }
    ]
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
    "subcategories": [],
    "geoSummary": "Industrial optical, LiDAR, safety light curtain, ultrasonic, inductive, magnetic cylinder, IO-Link flow, rotary encoder, RFID, and outdoor port-crane radar sensors from SICK.",
    "standards": [
      "SIL-2 / PL e",
      "IO-Link 1.1",
      "IP67 / IP69K",
      "EN ISO 13849-1"
    ]
  },
  "provers": {
    "key": "provers",
    "slugs": [
      "provers"
    ],
    "path": "/products/provers/",
    "metaTitle": "Meter Provers & Calibration Systems | Bidirectional, Piston & Mobile",
    "metaDesc": "API MPMS Ch. 4.2 compliant bidirectional and unidirectional sphere provers, MagnaProve compact piston provers, mobile provers, and prover accessories.",
    "eyebrow": "Texas Technical Services · Fiscal Proving",
    "heroTitle": "Meter Provers & Calibration Systems",
    "subtitle": "Bidirectional, Unidirectional, MagnaProve Compact Piston & Mobile Provers",
    "geoSummary": "Texas Technical Services supplies API MPMS Chapter 4.2 compliant bidirectional and unidirectional sphere provers, MagnaProve small-volume piston provers, truck-mounted mobile provers, and genuine prover accessories from Meter Engineers USA across Kuwait, UAE, Saudi Arabia, and the GCC.",
    "standards": [
      "API MPMS Ch. 4.2",
      "API MPMS Ch. 4.6",
      "ISO 17025 Traceable",
      "ASME Sec. VIII"
    ],
    "keywords": [
      "bidirectional sphere prover Kuwait",
      "unidirectional sphere prover GCC",
      "MagnaProve small volume piston prover",
      "mobile prover truck mounted",
      "prover detector switches spheres 4-way valve",
      "Meter Engineers distributor Middle East"
    ],
    "subcategories": [],
    "faqs": [
      {
        "q": "When should I choose a bidirectional sphere prover vs. a compact piston prover (MagnaProve)?",
        "a": "Bidirectional sphere provers are the gold standard for large-diameter crude and pipeline stations where space is available. MagnaProve small-volume piston provers save up to 75% footprint and excel on offshore platforms, LPG/NGL skids, and high-frequency multi-product terminals using API MPMS Ch. 4.6 double chronometry."
      },
      {
        "q": "How does a unidirectional prover avoid interrupting pipeline flow?",
        "a": "A unidirectional prover uses an automated sphere interchange chamber so the sphere always travels in the same direction as product flow, eliminating 4-way diverter reversals and minimizing hydraulic surges during marine tanker loading."
      },
      {
        "q": "Do you supply prover spare parts and drive retrofits?",
        "a": "Yes. We supply genuine detector switches, inflatable polyurethane/neoprene spheres, piston seals, 4-way diverter valve seals, and hydraulic/electric prover drive retrofits, backed by field commissioning and water-draw support."
      }
    ]
  },
  "sampling-systems": {
    "key": "sampling-systems",
    "slugs": [
      "sampling-systems"
    ],
    "path": "/products/sampling-systems/",
    "metaTitle": "Auto Sampling & Blending Systems | Jet-Mix, In-Line, Fast-Loop & LACT",
    "metaDesc": "ISO 3171 and API MPMS 8.2 automatic sampling systems — jet-mix, in-line, fast-loop, LNG/condensate, LACT samplers, sample receivers, BS&W monitors, and blending packages.",
    "eyebrow": "Texas Technical Services · ISO 3171 / API MPMS 8.2",
    "heroTitle": "Auto Sampling & Blending Systems",
    "subtitle": "Jet-Mix, In-Line, Fast-Loop, LNG, LACT Samplers, Online Quality & Blending",
    "geoSummary": "Engineered automatic sampling and ratio-blending packages compliant with ISO 3171, API MPMS 8.2, and ISO 8943—spanning zero-pressure-drop jet-mix systems (0.4 to 8,000 cSt), pigging-compatible in-line samplers, fast-loop skids, LNG vaporizer samplers, LACT units, BS&W monitors, and PLC sampler controllers.",
    "standards": [
      "ISO 3171",
      "API MPMS Ch. 8.2",
      "ISO 8943 (LNG)",
      "ATEX Zone 1"
    ],
    "keywords": [
      "crude oil automatic sampling system Kuwait",
      "jet-mix auto sampler ISO 3171",
      "LACT sampling system GCC",
      "LNG automatic sampling ISO 8943",
      "online BS&W water-in-oil monitor",
      "fast-loop sampling skid"
    ],
    "subcategories": [],
    "faqs": [
      {
        "q": "What is the advantage of a jet-mix auto sampling system over a static mixer?",
        "a": "Jet-mix systems circulate a small pumped stream through perpendicular mixing nozzles to homogenize water and sediment across viscosities from 0.4 to 8,000 cSt with virtually zero main-line pressure drop, even during low-flow periods where static mixers lose mixing energy."
      },
      {
        "q": "Can in-line automatic samplers be used on pigged crude pipelines?",
        "a": "Yes. We offer pigging-compatible retractable in-line samplers and hot-tap withdrawable probe locks so probes can be retracted prior to pig passage or inspected under line pressure."
      },
      {
        "q": "Do your sampling packages integrate with OMNI flow computers and LACT skids?",
        "a": "Yes. Our PLC-based sampler controllers accept flow-proportional pulses or Modbus inputs from OMNI / Flow-X flow computers and interlock directly with online BS&W monitors and 3-way bad-oil diverter valves."
      }
    ]
  },
  "flow-field-instrumentation": {
    "key": "flow-field-instrumentation",
    "slugs": [
      "flow-field-instrumentation"
    ],
    "path": "/products/flow-field-instrumentation/",
    "metaTitle": "Flow & Field Instrumentation | Custody Skids, Provers, Flow Meters & Sensors",
    "metaDesc": "Custody transfer metering skids, meter provers, automatic sampling systems, ultrasonic/Coriolis/turbine flow meters, and hazardous-area field transmitters.",
    "eyebrow": "Flow & Field",
    "heroTitle": "Flow & Field Instrumentation",
    "subtitle": "Custody Transfer Metering, Provers, Sampling Systems, Flow Meters & Field Transmitters",
    "geoSummary": "Integrated custody transfer and process flow portfolio spanning turnkey metering skids, API MPMS Ch. 4.2 meter provers, ISO 3171 auto sampling systems, liquid/gas/flare flow meters, and hazardous-area pressure, level, and temperature instrumentation.",
    "standards": [
      "API MPMS",
      "AGA-9 / AGA-3",
      "ISO 3171",
      "OIML R117"
    ],
    "keywords": [
      "custody transfer metering skids Kuwait",
      "flow meters GCC",
      "meter provers calibration Kuwait",
      "automatic sampling systems ISO 3171",
      "field instrumentation transmitters ATEX"
    ],
    "subcategories": [
      {
        "title": "Custody Metering Solutions",
        "href": "/products/custody-metering-solutions/",
        "image": "/flow_metering_skid.jpg",
        "description": "Turnkey liquid and gas fiscal metering skids, flow computers, loading racks, and TEXAFLOW supervisory control."
      },
      {
        "title": "Meter Provers & Calibration",
        "href": "/products/provers/",
        "image": "/images/services/Banc-Calibr.webp",
        "description": "Bidirectional and unidirectional sphere provers, MagnaProve compact piston provers, mobile provers, and spares."
      },
      {
        "title": "Auto Sampling & Blending",
        "href": "/products/sampling-systems/",
        "image": "/images/services/metering.png",
        "description": "ISO 3171 / API MPMS 8.2 jet-mix, in-line, fast-loop, LNG/LACT samplers, BS&W monitors, and blending skids."
      },
      {
        "title": "Flow Meters",
        "href": "/products/flow-meters/",
        "image": "/images/services/flow-measurement.jpg",
        "description": "Helical turbine, ultrasonic liquid/gas/flare, Coriolis mass, positive displacement, magmeters, thermal mass, vortex, and DP meters."
      },
      {
        "title": "Field Instruments",
        "href": "/products/field-instruments/",
        "image": "/images/field_instruments/pressure_sensors/1.png",
        "description": "Pressure transmitters, gauges, diaphragm seals, manifolds, temperature sensors, radar/GWR level, and Ex junction boxes."
      }
    ]
  },
  "analyzers-industrial-sensors": {
    "key": "analyzers-industrial-sensors",
    "slugs": [
      "analyzers-industrial-sensors"
    ],
    "path": "/products/analyzers-industrial-sensors/",
    "metaTitle": "Analyzers & Industrial Sensors | CEMS, Gas, Dust & Safety Sensors",
    "metaDesc": "Continuous emissions monitoring (CEMS), process GCs, TDLAS laser gas analyzers, dust monitors, water SWAS analysis, and SICK industrial optical & safety sensors.",
    "eyebrow": "Analyzers & Sensors",
    "heroTitle": "Analyzers & Industrial Sensors",
    "subtitle": "Continuous Emissions Monitoring (CEMS), Process Spectroscopy, Dust & Safety Detection",
    "geoSummary": "Complete analytical and factory detection portfolio covering QAL1/MCERTS CEMS, process gas chromatographs, in-situ UV/IR & TDLAS laser gas analyzers, particulate dust monitors, water SWAS analyzers, and industrial photoelectric, LiDAR, safety, RFID, and encoder sensors.",
    "standards": [
      "EN 15267 QAL1",
      "ISO 6974 (GC)",
      "SIL-2 / PL e",
      "ATEX / IECEx"
    ],
    "keywords": [
      "CEMS continuous emissions monitoring Kuwait",
      "process gas chromatograph GCC",
      "laser gas analyzer TDLAS",
      "dust particulate stack monitor",
      "industrial safety light curtains sensors"
    ],
    "subcategories": [
      {
        "title": "Analyzers & CEMS",
        "href": "/products/analyzers/",
        "image": "/cems.webp",
        "description": "Turnkey CEMS, process gas chromatographs, TDLAS/UV/IR gas analyzers, dust monitors, SWAS liquid analysis, and Zone 1/2 shelters."
      },
      {
        "title": "Industrial Sensors",
        "href": "/products/sensors/",
        "image": "/images/sensors/Photoelectric Sensors.png",
        "description": "Photoelectric, proximity, safety light curtains, laser scanners, distance/LiDAR, port radar, RFID, and rotary encoders."
      }
    ]
  },
  "automation-scada-control": {
    "key": "automation-scada-control",
    "slugs": [
      "automation-scada-control"
    ],
    "path": "/products/automation-scada-control/",
    "metaTitle": "Automation, SCADA & Control Rooms | PLC, HMI, AI & ISO 11064 Consoles",
    "metaDesc": "MELSEC PLCs, ICONICS GENESIS64 SCADA, Space AI analytics, GOT2000 HMIs, industrial connectivity, BMS, robotics, and ISO 11064 turnkey control rooms.",
    "eyebrow": "Automation & SCADA",
    "heroTitle": "Automation, SCADA & Control Rooms",
    "subtitle": "Programmable Controllers, Enterprise SCADA, HMIs, Industrial AI & ISO 11064 Consoles",
    "geoSummary": "End-to-end OT automation architecture combining Mitsubishi MELSEC iQ-R/Q/iQ-F PLCs, GOT2000 HMIs, ICONICS GENESIS64 SCADA, Hyper Historian, Space AI predictive maintenance, industrial connectivity, robotics, and turnkey Pyrotech/PWS control room interiors and consoles.",
    "standards": [
      "IEC 61131-3",
      "OPC UA / IEC 62443",
      "ISO 11064",
      "SIL-2 / SIL-3"
    ],
    "keywords": [
      "industrial PLC SCADA systems Kuwait",
      "GENESIS64 HMI SCADA GCC",
      "ISO 11064 control room consoles",
      "Space AI predictive maintenance",
      "turnkey DCS panels automation"
    ],
    "subcategories": [
      {
        "title": "Industrial Automation Systems",
        "href": "/products/industrial-automation/",
        "image": "/images/services/automation.jpg",
        "description": "Turnkey DCS/SIS control panels, distributed I/O, IIoT connectivity gateways, plant historians, BMS, and industrial robots."
      },
      {
        "title": "Industrial AI & Space AI",
        "href": "/portfolio/industrial-ai/",
        "image": "/images/services/DigitalOilAndGas-1 (1).webp",
        "description": "Space AI & MELSOFT Mailab predictive analytics, anomaly detection, and digital twins for critical rotating and flow assets."
      },
      {
        "title": "PLC & Programmable Controllers",
        "href": "/products/plc/",
        "image": "/images/plc/MELSEC-iQ-R-Series.png",
        "description": "Modular redundant MELSEC iQ-R, universal MELSEC-Q, and compact MELSEC iQ-F micro PLC platforms."
      },
      {
        "title": "SCADA & IIoT Software",
        "href": "/products/iconics/",
        "image": "/images/control_room_interior_and_console/xlat_cyber/1.jpg",
        "description": "ICONICS GENESIS64 64-bit enterprise SCADA, WebHMI/MobileHMI visualization, Hyper Historian, and Energy AnalytiX."
      },
      {
        "title": "Graphic Operator Panels (HMI)",
        "href": "/products/got/",
        "image": "/images/got/GOT2000-Series.png",
        "description": "GOT2000 industrial touch terminals with high-visibility HMI graphics, PLC diagnostics, and GOT Mobile remote access."
      },
      {
        "title": "Control Room Interior & Console",
        "href": "/products/control-room-interior-and-console/",
        "image": "/images/control_room_interior_and_console/xlat/2.jpg",
        "description": "ISO 11064 24/7 operator consoles, motorized sit-stand desks, video walls, ESD raised floors, acoustic ceilings, and DALI lighting."
      }
    ]
  },
  "drives-servo-motion": {
    "key": "drives-servo-motion",
    "slugs": [
      "drives-servo-motion"
    ],
    "path": "/products/drives-servo-motion/",
    "metaTitle": "Drives, Inverters & Motion Control | VFDs & AC Servos",
    "metaDesc": "Mitsubishi Electric variable frequency drives (FR-A800, FR-F800, FR-E800, FR-D700) and MELSERVO-J5/JE AC servo amplifiers and motors.",
    "eyebrow": "Drives & Motion",
    "heroTitle": "Drives, Inverters & Motion",
    "subtitle": "Variable Frequency Motor Drives (VFDs) & High-Precision AC Servo Systems",
    "geoSummary": "High-efficiency motor speed regulation and synchronized multi-axis motion control featuring FR-A800/F800/E800/D700 variable frequency drives and MELSERVO-J5/JE AC servo amplifiers and servomotors.",
    "standards": [
      "IEC 61800-5-2 STO",
      "CC-Link IE TSN",
      "Harmonic Mitigated",
      "26-bit Encoder"
    ],
    "keywords": [
      "variable frequency drives VFD Kuwait",
      "Mitsubishi FR-A800 FR-F800 inverter",
      "AC servo drives motors GCC",
      "MELSERVO JE JET motion control"
    ],
    "subcategories": [
      {
        "title": "Frequency Inverters (VFD)",
        "href": "/products/frequency-inverter-vfd/",
        "image": "/images/frequency-inverters/FR-A800.webp",
        "description": "Energy-saving variable frequency drives, regenerative converters, and engineered VFD panels for pumps, fans, and compressors."
      },
      {
        "title": "AC Servos & Motion",
        "href": "/products/acservos/",
        "image": "/images/acservos/MR-JE-Servo-Amplifier.webp",
        "description": "High-response AC servo amplifiers and motors for synchronized positioning, packaging, and machine automation."
      }
    ]
  }
};

export function getProductCategoryData(slugs: string[] | string): ProductCategoryData | undefined {
  const key = Array.isArray(slugs) ? slugs.join("/") : slugs.replace(/^\/?products\//, "").replace(/\/$/, "");
  return PRODUCT_CATEGORIES[key];
}

export function getAllProductCategorySlugs(): { slug: string[] }[] {
  return Object.values(PRODUCT_CATEGORIES).map((c) => ({
    slug: c.slugs,
  }));
}
