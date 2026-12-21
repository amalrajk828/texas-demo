import {
  SERVICES_CATALOG,
  type ServiceMainCategoryId,
} from "@/lib/services-catalog";
import type { NavHierarchyIconKey } from "@/components/v3/productIcons";
import { resolveServiceCardThumbnail } from "@/lib/services/service-image-overrides";

export interface LegacyServiceItem {
  title: string;
  category: string;
  image: string;
  href: string;
  body: string;
  placeholderNumber?: string;
}

export interface ServiceItem extends LegacyServiceItem {
  mainCategoryId: ServiceMainCategoryId;
  subcategoryId: string;
  subcategoryTitle: string;
}

export interface ServiceSubcategoryOption {
  id: string;
  label: string;
  mainCategoryId: ServiceMainCategoryId;
  iconKey: NavHierarchyIconKey;
  count: number;
}

const CATALOG_ENTRY_BY_HREF = new Map<string, (typeof SERVICES_CATALOG)[number]>();
for (const entry of SERVICES_CATALOG) {
  CATALOG_ENTRY_BY_HREF.set(entry.href, entry);
  if (entry.extraMatchPaths) {
    for (const extra of entry.extraMatchPaths) {
      CATALOG_ENTRY_BY_HREF.set(extra, entry);
    }
  }
}

const CATALOG_MAIN_BY_HREF = new Map<string, ServiceMainCategoryId>();
for (const entry of SERVICES_CATALOG) {
  CATALOG_MAIN_BY_HREF.set(entry.href, entry.mainCategoryId);
  if (entry.extraMatchPaths) {
    for (const extra of entry.extraMatchPaths) {
      CATALOG_MAIN_BY_HREF.set(extra, entry.mainCategoryId);
    }
  }
}

const LEGACY_CATEGORY_TO_MAIN: Record<string, ServiceMainCategoryId> = {
  "Flow Measurement Services": "flow-measurement-calibration",
  "Flow Calibration Laboratory": "flow-measurement-calibration",
  "Inspection & Testing": "inspection-testing",
  "Specialized Inspection Services": "inspection-testing",
  "Non Destructive Testing": "inspection-testing",
  "Mechanical Testing": "inspection-testing",
  "Industrial Automation Services": "automation-engineering",
  "Site & Commissioning": "automation-engineering",
  Constructions: "automation-engineering",
  "Spare Parts & Repair": "support-lifecycle",
  "Support & Training": "support-lifecycle",
};

function resolveServiceMainCategory(href: string, legacyCategory: string): ServiceMainCategoryId {
  const fromCatalog = CATALOG_MAIN_BY_HREF.get(href);
  if (fromCatalog) return fromCatalog;
  return LEGACY_CATEGORY_TO_MAIN[legacyCategory] || "automation-engineering";
}

const LEGACY_AND_CORE_SERVICES: LegacyServiceItem[] = [
  // Excel-aligned Core & Flow Measurement Items (enriched imagery & copy)
  { title: "Metering Control System Integration", category: "Flow Measurement Services", image: "/images/services/metering-control-integration.png", href: "/service/metering-control-system-integration/", body: "Custody Transfer Flow Metering Control System Development and Integration with unwavering commitment to precision, accuracy, and compliance." },
  { title: "Metering Control System Upgrade", category: "Flow Measurement Services", image: "/images/services/metering-upgrade.png", href: "/service/upgrade-of-metering-control-system/", body: "Expert Metering Control System Upgradation — optimizing existing control systems to meet the latest industry standards." },
  { title: "Flow Computer Configuration", category: "Flow Measurement Services", image: "/images/services/flow-computer.png", href: "/service/flow-computer-configuration/", body: "Customized flow computational solutions in compliance with API MPMS, AGA, ISO, NTEP & OIML for seamless integration." },
  { title: "Accredited Flow Meter Calibration", category: "Flow Calibration Laboratory", image: "/images/services/Banc-Calibr.jpg", href: "/service/flow-meter-calibration/", body: "ISO/IEC 17025 (COFRAC/ILAC) accredited calibration of liquid flowmeters of all brands with uncertainty up to ±0.1%." },
  { title: "Helical Flow Meter Repair & Upgrades", category: "Flow Measurement Services", image: "/images/services/helical-repair.webp", href: "/service/repair-upgrades-for-helical-flow-meters/", body: "Preventive and corrective maintenance, performance and failure analysis for helical flow meter assets." },
  { title: "Metering Audits & Specialized Consultancy", category: "Flow Measurement Services", image: "/images/services/audits-1500x750-1.jpeg", href: "/service/audits-and-specialized-consultancy/", body: "Comprehensive audits ensuring compliance with industry regulations and precise measurements within custody metering skid systems." },
  { title: "Validation & Uncertainty Calculations", category: "Flow Measurement Services", image: "/images/services/validation.jpg", href: "/service/validation-and-uncertainty-calculations/", body: "Advanced techniques to assess and minimize uncertainties — confidence in the reliability of your measurement data." },
  { title: "Genuine Spare Parts", category: "Spare Parts & Repair", image: "/images/services/spare-parts.png", href: "/service/genuine-spare-parts/", body: "Authorized OEM Representative — genuine spare parts for flow metering systems, flow meters, control systems, analyzers, CEMS, and industrial sensors." },
  { title: "Metering Expert Services", category: "Flow Measurement Services", image: "/images/services/metering-experts.jpg", href: "/service/metering-expert-services/", body: "Elite team of flow metering specialists dedicated to enhancing your custody metering solutions with certified expertise." },
  { title: "Training — Operation & Maintenance", category: "Support & Training", image: "/images/services/TRAINING.jpg", href: "/service/advanced-training/", body: "On-demand operation and maintenance training on-site or at OEM premises — covering metering, PLC/SCADA, analyzers, and safety systems." },
  { title: "Engineering & Design", category: "Site & Commissioning", image: "/images/services/20220524_110650-scaled.jpg", href: "/service/new-installation-design-and-commissioning/", body: "Application study, meter sizing, technology selection, P&IDs, GA layouts, electrical SLDs, and documentation." },
  { title: "Phased Array Ultrasonic Testing (PAUT)", category: "Inspection & Testing", image: "/images/services/phased-array.jpg", href: "/service/phased-array-ultrasonic-testing/", body: "Detects cracks, voids, and pits caused by corrosion — high-resolution imaging far beyond conventional UT techniques." },
  { title: "Installation & Supervision (Electrical & Instrumentation)", category: "Site & Commissioning", image: "/images/services/electrical-inst.png", href: "/service/electrical-instrumentation-works/", body: "Supply, installation supervision, and hook-up of field instruments, impulse tubing and fittings, tray routing, and loop termination." },
  { title: "Commissioning & Start-Up", category: "Site & Commissioning", image: "/images/services/DigitalOilAndGas-1 (1).webp", href: "/service/commissioning-and-start-up-support/", body: "FAT, SAT, cold & hot commissioning, performance testing, start-up assistance, and handover." },
  { title: "Legacy System & SCADA Upgrades", category: "Industrial Automation Services", image: "/images/services/Blank-Funky-Collage-Template.webp", href: "/service/system-software-upgrade/", body: "Upgrade of legacy control systems and SCADA software with hot cutovers preserving plant uptime." },
  { title: "Control System Design & Implementation", category: "Industrial Automation Services", image: "/images/services/automation.jpg", href: "/service/plant-automation/", body: "Design, engineering and implementation of PLC, DCS, and SCADA control systems streamlining plant operations." },
  { title: "Non Destructive Testing (NDT)", category: "Inspection & Testing", image: "/images/services/ndt.jpg", href: "/service/non-destructive-testing-ndt/", body: "Visual Inspection, Liquid/Dye Penetrant, Magnetic Particle, Radiographic Testing, and Ultrasonic Testing services." },
  { title: "Mechanical Testing", category: "Inspection & Testing", image: "/images/services/mechanical-testing.jpg", href: "/service/mechanical-testing/", body: "Tensile, hardness, impact, bend, fracture, and macro/micro testing — full material conformity to international standards." },
];

const existingHrefs = new Set(LEGACY_AND_CORE_SERVICES.map((s) => s.href));
const EXTRA_FROM_CATALOG: ServiceItem[] = SERVICES_CATALOG
  .filter((c) => !existingHrefs.has(c.href))
  .map((c) => ({
    title: c.label,
    category: c.subcategoryTitle,
    mainCategoryId: c.mainCategoryId,
    subcategoryId: c.subcategoryId,
    subcategoryTitle: c.subcategoryTitle,
    image: c.image,
    href: c.href,
    body: c.description,
  }));

const LEGACY_WITH_MAIN: ServiceItem[] = LEGACY_AND_CORE_SERVICES.map((s) => {
  const catalogEntry = CATALOG_ENTRY_BY_HREF.get(s.href);
  return {
    ...s,
    image: resolveServiceCardThumbnail(s.href, s.image),
    mainCategoryId: resolveServiceMainCategory(s.href, s.category),
    subcategoryId: catalogEntry?.subcategoryId || "",
    subcategoryTitle: catalogEntry?.subcategoryTitle || s.category,
  };
});

export const ALL_SERVICES: ServiceItem[] = [...LEGACY_WITH_MAIN, ...EXTRA_FROM_CATALOG];
export const SERVICES_ALL_COUNT = ALL_SERVICES.length;

const subOptionMap = new Map<string, ServiceSubcategoryOption>();
for (const entry of SERVICES_CATALOG) {
  const existing = subOptionMap.get(entry.subcategoryId);
  if (existing) {
    existing.count += 1;
  } else {
    subOptionMap.set(entry.subcategoryId, {
      id: entry.subcategoryId,
      label: entry.subcategoryTitle,
      mainCategoryId: entry.mainCategoryId,
      iconKey: entry.iconKey,
      count: 1,
    });
  }
}

export const SERVICE_SUBCATEGORIES: ServiceSubcategoryOption[] = Array.from(subOptionMap.values());
export const SERVICE_SUBCATEGORY_PARENT_MAP: Record<string, ServiceMainCategoryId> = {};
for (const sub of SERVICE_SUBCATEGORIES) {
  SERVICE_SUBCATEGORY_PARENT_MAP[sub.id] = sub.mainCategoryId;
}
