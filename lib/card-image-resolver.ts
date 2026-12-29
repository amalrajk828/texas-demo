import { getProductBySlug, getProductsByPath, products } from "@/lib/products";
import { PRODUCT_CATEGORIES } from "@/lib/product-categories";
import { getServiceHeroImage } from "@/lib/services/hero-images";
import {
  isWhiteCutoutServiceCard,
  resolveServiceCardThumbnail,
} from "@/lib/services/service-image-overrides";
import { SERVICES_CATALOG } from "@/lib/services-catalog";
import { SOLUTIONS_CATALOG } from "@/lib/solutions-catalog";
import { SOLUTIONS_PAGE_DATA } from "@/lib/solutions-data";

export interface ResolvedLinkedCardVisual {
  imageSrc: string;
  variant: "cutout" | "cover";
}

const STANDALONE_ROUTE_VISUALS: Record<string, ResolvedLinkedCardVisual> = {
  "/flow-meter-calibration-services-kuwait/": {
    imageSrc: "/images/texas-services-cards/09-accredited-flow-meter-calibration-lab.jpg",
    variant: "cover",
  },
  "/industrial-automation-services-kuwait/": {
    imageSrc: "/images/texas-services-cards/23-control-system-design-implementation.png",
    variant: "cutout",
  },
  "/industrial-automation-services-dubai/": {
    imageSrc: "/images/texas-services-cards/23-control-system-design-implementation.png",
    variant: "cutout",
  },
  "/plc-scada-systems-integration/": {
    imageSrc: "/images/texas-services-cards/24-plc-programming.png",
    variant: "cutout",
  },
  "/predictive-maintenance-condition-monitoring-gcc/": {
    imageSrc: "/about/space-ai.jpg",
    variant: "cover",
  },
  "/partners/space-ai/": {
    imageSrc: "/about/space-ai.jpg",
    variant: "cover",
  },
  "/partners/pws-floor-solutions/": {
    imageSrc: "/images/control-room.webp",
    variant: "cover",
  },
  "/certifications/": {
    imageSrc: "/about/cert-iso9001.png",
    variant: "cutout",
  },
};

const PRODUCT_CATEGORY_FALLBACKS: Record<string, string> = {
  "/products/": "/ultrasonic_liquid_flow_meter.png",
  "/products/plc/": "/images/texas-services-cards/24-plc-programming.png",
  "/products/got/": "/images/texas-services-cards/25-scada-integration-hmi-development.png",
  "/products/frequency-inverter-vfd/": "/images/services/automation_full.jpg",
  "/products/iconics/": "/images/texas-services-cards/26-custom-software-reporting.png",
  "/products/control-room-interior-and-console/": "/about/overview-control-room.jpg",
  "/products/field-instruments/": "/images/texas-services-cards/33-instrument-calibration.png",
  "/products/analyzers/cems/": "/cems.png",
  "/products/analyzers/dust-analyzers/": "/cems.png",
  "/products/analyzers/gas-analyzers/": "/gas_analyzer.png",
  "/products/flow-meters/liquid-flow-meters/": "/ultrasonic_liquid_flow_meter.png",
};

const SERVICE_CATALOG_IMAGE_BY_SLUG = new Map<string, string>();
for (const entry of SERVICES_CATALOG) {
  SERVICE_CATALOG_IMAGE_BY_SLUG.set(entry.slug, entry.image);
}

const SOLUTION_IMAGE_BY_SLUG = new Map<string, string>();
for (const sol of SOLUTIONS_CATALOG) {
  if (sol.image) {
    SOLUTION_IMAGE_BY_SLUG.set(sol.slug, sol.image);
  }
}

function normalizeRoute(href: string): string {
  const clean = href.split("#")[0].split("?")[0].trim();
  if (!clean) return "/";
  return clean.endsWith("/") ? clean : `${clean}/`;
}

function inferVariant(imageSrc: string, explicitFit?: "contain" | "cover"): "cutout" | "cover" {
  if (isWhiteCutoutServiceCard(imageSrc)) return "cutout";
  if (explicitFit === "contain") return "cutout";
  if (explicitFit === "cover") return "cover";
  if (imageSrc.endsWith(".png") && !imageSrc.startsWith("/images/texas-services/")) {
    return "cutout";
  }
  return "cover";
}

/**
 * Resolves the showcase card thumbnail + cutout/cover treatment for any
 * linked capability card pointing to a Service, Product, Product Category,
 * Solution, or standalone engineering route.
 */
export function resolveLinkedCardVisual(
  href?: string,
  title?: string
): ResolvedLinkedCardVisual | null {
  if (!href) return null;
  const route = normalizeRoute(href);

  // Direct image link (e.g. a few static capability entries)
  if (/\.(png|jpe?g|webp)$/i.test(href)) {
    return { imageSrc: href, variant: "cover" };
  }

  // 1. Standalone SEO / partner routes
  const standalone = STANDALONE_ROUTE_VISUALS[route];
  if (standalone) return standalone;

  // 2. Service pages (/service/<slug>/)
  if (route.startsWith("/service/") && route !== "/service/") {
    const slug = route.replace(/^\/service\//, "").replace(/\/$/, "");
    const cardThumb = resolveServiceCardThumbnail(slug, "");
    if (cardThumb) {
      return { imageSrc: cardThumb, variant: inferVariant(cardThumb) };
    }
    const catImg = SERVICE_CATALOG_IMAGE_BY_SLUG.get(slug);
    if (catImg) {
      return { imageSrc: catImg, variant: inferVariant(catImg) };
    }
    const heroImg = getServiceHeroImage(slug, title || slug);
    if (heroImg?.src) {
      return { imageSrc: heroImg.src, variant: inferVariant(heroImg.src, heroImg.fit) };
    }
    return null;
  }

  // 3. Portfolio detail pages (/portfolio/<slug>/)
  if (route.startsWith("/portfolio/") && route !== "/portfolio/") {
    const slug = route.replace(/^\/portfolio\//, "").replace(/\/$/, "");
    const prod = getProductBySlug(slug);
    const imgSrc = prod?.image || prod?.heroImage;
    if (imgSrc) {
      return { imageSrc: imgSrc, variant: inferVariant(imgSrc, prod.fit) };
    }
    return null;
  }

  // 4. Product category pages (/products/...)
  if (route.startsWith("/products/")) {
    const key = route.replace(/^\/products\//, "").replace(/\/$/, "");
    const cat = PRODUCT_CATEGORIES[key];
    if (cat?.subcategories?.length) {
      const firstImg = cat.subcategories.find((s) => Boolean(s.image));
      if (firstImg?.image) {
        return {
          imageSrc: firstImg.image,
          variant: inferVariant(firstImg.image, firstImg.fit),
        };
      }
    }
    const matchingProducts = getProductsByPath(route);
    const firstWithHero = matchingProducts.find((p) => Boolean(p.heroImage));
    if (firstWithHero?.heroImage) {
      const hero = firstWithHero.heroImage;
      return { imageSrc: hero, variant: inferVariant(hero, firstWithHero.fit) };
    }
    const prefixMatch = products.find(
      (p) => p.parentPath.startsWith(route.replace(/\/$/, "")) && Boolean(p.heroImage)
    );
    if (prefixMatch?.heroImage) {
      return {
        imageSrc: prefixMatch.heroImage,
        variant: inferVariant(prefixMatch.heroImage, prefixMatch.fit),
      };
    }
    const fallback = PRODUCT_CATEGORY_FALLBACKS[route];
    if (fallback) {
      return { imageSrc: fallback, variant: inferVariant(fallback) };
    }
    return null;
  }

  // 5. Solution pages (/solutions/<slug>/)
  if (route.startsWith("/solutions/")) {
    if (route === "/solutions/") {
      return { imageSrc: "/flow_metering_skid.jpg", variant: "cover" };
    }
    const slug = route.replace(/^\/solutions\//, "").replace(/\/$/, "");
    const sol = SOLUTIONS_PAGE_DATA[slug];
    if (sol?.heroImage?.src) {
      return {
        imageSrc: sol.heroImage.src,
        variant: inferVariant(sol.heroImage.src),
      };
    }
    const catSolImg = SOLUTION_IMAGE_BY_SLUG.get(slug);
    if (catSolImg) {
      return { imageSrc: catSolImg, variant: inferVariant(catSolImg) };
    }
    return null;
  }

  return null;
}
