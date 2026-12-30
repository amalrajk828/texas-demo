import {
  PRODUCT_PILLARS,
  normalizeProductPath,
  type ProductIconKey,
} from "@/lib/product-hierarchy";
import {
  EXCEL_CATEGORY_ICONS,
  EXCEL_PRODUCT_FAMILIES,
  EXCEL_SUBCATEGORY_DESCRIPTIONS,
  resolveProductPillarId,
  resolveProductSubCategoryLabel,
  toProductSubFilterId,
  type ExcelProductFamily,
} from "@/lib/excel-products-catalog";
import {
  SERVICE_MAIN_CATEGORIES,
  SERVICE_SUBCATEGORY_DESCRIPTIONS,
  SERVICES_CATALOG,
} from "@/lib/services-catalog";
import {
  SOLUTION_MAIN_CATEGORIES,
  SOLUTIONS_CATALOG,
} from "@/lib/solutions-catalog";
import type { NavHierarchyIconKey } from "@/components/v3/productIcons";

export interface ProgressiveTier3Item {
  label: string;
  href: string;
  specHint?: string;
  image?: string;
}

export interface ProgressiveSubcategory {
  id: string;
  label: string;
  href: string;
  desc: string;
  iconKey: NavHierarchyIconKey;
  countLabel?: string;
  matchPaths: string[];
  items: ProgressiveTier3Item[];
}

export interface ProgressivePillar {
  id: string;
  href?: string;
  title: string;
  shortTitle: string;
  badge: string;
  iconKey: NavHierarchyIconKey;
  subcategories: ProgressiveSubcategory[];
}

export interface ProgressiveMenuConfig {
  menuKey: "products" | "services" | "industries" | "solutions";
  col1Title: string;
  col1AriaLabel: string;
  defaultViewAllHref: string;
  defaultViewAllLabel: string;
  pillars: ProgressivePillar[];
}

const PRODUCTS_PROGRESSIVE_PILLARS: ProgressivePillar[] = PRODUCT_PILLARS.map((pillar) => {
  const pillarFamilies = EXCEL_PRODUCT_FAMILIES.filter(
    (fam) => resolveProductPillarId(fam) === pillar.id
  );
  const subMap = new Map<string, { label: string; families: ExcelProductFamily[] }>();
  for (const fam of pillarFamilies) {
    const subLabel = resolveProductSubCategoryLabel(fam, pillar.id);
    const subId = toProductSubFilterId(subLabel);
    const existing = subMap.get(subId);
    if (existing) {
      existing.families.push(fam);
    } else {
      subMap.set(subId, { label: subLabel, families: [fam] });
    }
  }

  const subcategories: ProgressiveSubcategory[] = Array.from(subMap.entries()).map(
    ([subId, { label, families }]) => ({
      id: subId,
      label,
      href: subMap.size > 1 ? `/products/#${subId}` : `/products/#${pillar.id}`,
      desc: EXCEL_SUBCATEGORY_DESCRIPTIONS[label] || pillar.description,
      iconKey: EXCEL_CATEGORY_ICONS[label] || pillar.iconKey,
      countLabel: `${families.length} ${families.length === 1 ? "Product" : "Products"}`,
      matchPaths: Array.from(
        new Set(families.map((fam) => normalizeProductPath(fam.href)))
      ),
      items: families.map((fam) => ({
        label: fam.name,
        href: fam.href,
        specHint: fam.variants.split(";")[0].trim(),
      })),
    })
  );

  return {
    id: pillar.id,
    href: `/products/#${pillar.id}`,
    title: pillar.title,
    shortTitle: pillar.shortTitle,
    badge: pillar.badge,
    iconKey: pillar.iconKey,
    subcategories,
  };
});

const SERVICES_PROGRESSIVE_PILLARS: ProgressivePillar[] = SERVICE_MAIN_CATEGORIES.map((group) => {
  const groupItems = SERVICES_CATALOG.filter((item) => item.mainCategoryId === group.id);
  const subMap = new Map<string, typeof groupItems>();
  for (const item of groupItems) {
    const existing = subMap.get(item.subcategoryId);
    if (existing) existing.push(item);
    else subMap.set(item.subcategoryId, [item]);
  }

  const subcategories: ProgressiveSubcategory[] = Array.from(subMap.entries()).map(
    ([subId, children]) => {
      const lead = children[0];
      return {
        id: subId,
        label: lead.subcategoryTitle,
        href: subMap.size > 1 ? `/services/#${subId}` : `/services/#${group.id}`,
        desc: SERVICE_SUBCATEGORY_DESCRIPTIONS[subId] || group.description,
        iconKey: lead.iconKey,
        countLabel: `${children.length} ${children.length === 1 ? "Service" : "Services"}`,
        matchPaths: children.flatMap((c) => [c.href, ...(c.extraMatchPaths || [])]),
        items: children.map((c) => ({
          label: c.label,
          href: c.href,
          specHint: c.greyTag,
          image: c.image,
        })),
      };
    }
  );

  return {
    id: group.id,
    href: `/services/#${group.id}`,
    title: group.title,
    shortTitle: group.shortTitle,
    badge: group.badge,
    iconKey: group.iconKey,
    subcategories,
  };
});

const INDUSTRIES_PROGRESSIVE_PILLARS: ProgressivePillar[] = [
  {
    id: "ind-energy-hydrocarbons",
    href: "/industries/#ind-energy-hydrocarbons",
    title: "Energy & Hydrocarbons",
    shortTitle: "Energy & Hydrocarbons",
    badge: "01 · Upstream, Midstream & Downstream",
    iconKey: "flame",
    subcategories: [
      {
        id: "ind-sub-upstream-gas",
        label: "Upstream & Gas Processing",
        href: "/industries/oil-gas/",
        desc: "Wellhead allocation metering, pipeline integrity & cryogenic LNG terminals",
        iconKey: "flame",
        countLabel: "2 Sectors",
        matchPaths: ["/industries/oil-gas/", "/industries/lng/"],
        items: [
          {
            label: "Oil & Gas",
            href: "/industries/oil-gas/",
            specHint: "Wellhead · Gathering · Pipelines",
            image: "/oil_and_gas.jpg",
          },
          {
            label: "LNG",
            href: "/industries/lng/",
            specHint: "Cryogenic · Regasification · BOG",
            image: "/lng.jpg",
          },
        ],
      },
      {
        id: "ind-sub-refining-petrochem",
        label: "Refining & Petrochemicals",
        href: "/industries/refinery/",
        desc: "Downstream fuel export, polymer processing & continuous stack emissions",
        iconKey: "factory",
        countLabel: "2 Sectors",
        matchPaths: ["/industries/refinery/", "/industries/petrochemicals/"],
        items: [
          {
            label: "Refinery",
            href: "/industries/refinery/",
            specHint: "Process Control · Blending · CEMS",
            image: "/refinery.webp",
          },
          {
            label: "Petrochemicals",
            href: "/industries/petrochemicals/",
            specHint: "Ethylene · Polymers · Mass Flow",
            image: "/petrochemical.webp",
          },
        ],
      },
    ],
  },
  {
    id: "ind-power-heavy",
    href: "/industries/#ind-power-heavy",
    title: "Power & Heavy Industry",
    shortTitle: "Power & Heavy Industry",
    badge: "02 · Utilities, Water & Materials",
    iconKey: "zap",
    subcategories: [
      {
        id: "ind-sub-power-water",
        label: "Power & Water Utilities",
        href: "/industries/power-plant/",
        desc: "Generation fuel metering, boiler CEMS, SWRO desalination & municipal SCADA",
        iconKey: "zap",
        countLabel: "2 Sectors",
        matchPaths: ["/industries/power-plant/", "/industries/water-treatment/"],
        items: [
          {
            label: "Power Plant",
            href: "/industries/power-plant/",
            specHint: "Generation · Boiler · CEMS",
            image: "/power_plant.jpg",
          },
          {
            label: "Water Treatment",
            href: "/industries/water-treatment/",
            specHint: "Desalination · Municipal · SCADA",
            image: "/water_treatment.webp",
          },
        ],
      },
      {
        id: "ind-sub-heavy-materials",
        label: "Heavy Materials & Metallurgy",
        href: "/industries/cement/",
        desc: "Rotary kiln dust monitoring, furnace gas analytics & structural NDT",
        iconKey: "building",
        countLabel: "2 Sectors",
        matchPaths: ["/industries/cement/", "/industries/metal-steel/"],
        items: [
          {
            label: "Cement",
            href: "/industries/cement/",
            specHint: "Kiln Control · Dust · BAT CEMS",
            image: "/cement_industry.jpg",
          },
          {
            label: "Metal & Steel",
            href: "/industries/metal-steel/",
            specHint: "Furnace Gas · Metallurgy · NDT",
            image: "/metal_and_steel.jpg",
          },
        ],
      },
    ],
  },
];

const SOLUTION_SUBCATEGORY_DESCRIPTIONS: Record<string, string> = {
  "sub-custody-control": "Fiscal skids, TEXAFLOW supervisory control & metering cabinet upgrades",
  "sub-proving-sampling-loading": "Fixed/compact/mobile provers, ISO 3171 sampling & terminal batching",
  "sub-emissions-gas-quality": "Continuous stack CEMS emissions, process GC BTU & laser H2S/H2O",
  "sub-analyzer-packages": "Ex-certified GC shelters, SWAS boiler water racks & HVAC",
  "sub-process-automation": "Vendor-neutral PLC/SCADA/VFD engineering & multi-vendor migration",
  "sub-industrial-ai": "Anomaly detection, remaining-useful-life (RUL) & ESG dashboards",
  "sub-engineered-packages": "Chemical dosing skids, wellhead control panels, HIPPS & HPUs",
  "sub-control-rooms": "ISO 11064 ergonomic studies, 24/7 consoles, raised floors & AV/KVM",
  "sub-inspection-qa": "Inspection test plans, NDT, mechanical lab & equipment certification",
};

const SOLUTIONS_PROGRESSIVE_PILLARS: ProgressivePillar[] = SOLUTION_MAIN_CATEGORIES.map((group) => {
  const groupItems = SOLUTIONS_CATALOG.filter((item) => item.mainCategoryId === group.id);
  const subMap = new Map<string, typeof groupItems>();
  for (const item of groupItems) {
    const existing = subMap.get(item.subcategoryId);
    if (existing) existing.push(item);
    else subMap.set(item.subcategoryId, [item]);
  }

  const subcategories: ProgressiveSubcategory[] = Array.from(subMap.entries()).map(
    ([subId, children]) => {
      const lead = children[0];
      return {
        id: subId,
        label: lead.subcategoryTitle,
        href: lead.subcategoryHref,
        desc: SOLUTION_SUBCATEGORY_DESCRIPTIONS[subId] || group.description,
        iconKey: lead.iconKey,
        countLabel: `${children.length} ${children.length === 1 ? "Solution" : "Solutions"}`,
        matchPaths: children.flatMap((c) => [c.href, ...(c.extraMatchPaths || [])]),
        items: children.map((c) => ({
          label: c.label,
          href: c.href,
          specHint: c.greyTag,
          image: c.image,
        })),
      };
    }
  );

  return {
    id: group.id,
    href: `/solutions/#${group.id}`,
    title: group.title,
    shortTitle: group.shortTitle,
    badge: group.badge,
    iconKey: group.iconKey,
    subcategories,
  };
});

export const PROGRESSIVE_MENU_CONFIGS: Record<string, ProgressiveMenuConfig> = {
  Products: {
    menuKey: "products",
    col1Title: "Main Categories",
    col1AriaLabel: "Main Product Categories",
    defaultViewAllHref: "/products/",
    defaultViewAllLabel: "View All Products Catalog →",
    pillars: PRODUCTS_PROGRESSIVE_PILLARS,
  },
  Services: {
    menuKey: "services",
    col1Title: "Service Categories",
    col1AriaLabel: "Main Service Categories",
    defaultViewAllHref: "/services/",
    defaultViewAllLabel: "View All Engineering Services →",
    pillars: SERVICES_PROGRESSIVE_PILLARS,
  },
  Industries: {
    menuKey: "industries",
    col1Title: "Industry Categories",
    col1AriaLabel: "Main Industry Categories",
    defaultViewAllHref: "/industries/",
    defaultViewAllLabel: "View All Industry Sectors →",
    pillars: INDUSTRIES_PROGRESSIVE_PILLARS,
  },
  Solutions: {
    menuKey: "solutions",
    col1Title: "Solution Categories",
    col1AriaLabel: "Main Solution Categories",
    defaultViewAllHref: "/solutions/",
    defaultViewAllLabel: "Explore All 16 Solutions →",
    pillars: SOLUTIONS_PROGRESSIVE_PILLARS,
  },
};

export function getProgressiveMenuConfig(label: string): ProgressiveMenuConfig | null {
  return PROGRESSIVE_MENU_CONFIGS[label] || null;
}

export function findProgressivePillarForPath(
  pillars: ProgressivePillar[],
  pathname?: string | null,
  hash?: string | null,
  defaultViewAllHref?: string | null
): ProgressivePillar | undefined {
  const cleanHash = hash ? hash.replace(/^#/, "").trim() : "";
  if (cleanHash) {
    const byHash = pillars.find(
      (p) => p.id === cleanHash || p.subcategories.some((sub) => sub.id === cleanHash)
    );
    if (byHash) return byHash;
  }

  if (!pathname) return undefined;
  const norm = normalizeProductPath(pathname);
  const hubNorm = defaultViewAllHref ? normalizeProductPath(defaultViewAllHref) : null;
  if (hubNorm && norm === hubNorm) {
    return undefined;
  }

  return pillars.find((pillar) =>
    pillar.subcategories.some((sub) => {
      const subBase = sub.href.split("#")[0];
      const matchesSubHref = subBase !== hubNorm && norm === subBase;
      return (
        matchesSubHref ||
        sub.matchPaths.some((mp) => norm === mp || norm.startsWith(mp)) ||
        sub.items.some((item) => item.href.split("#")[0] === norm)
      );
    })
  );
}

// Re-export type for convenience if needed elsewhere
export type { ProductIconKey };
