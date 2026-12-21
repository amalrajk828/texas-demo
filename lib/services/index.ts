import type { ServicePageData } from "@/components/v3/service/types";
import { flowMeasurementData } from "./flow-measurement-solutions";
import { inspectionTestingData } from "./inspection-testing";
import { industrialAutomationData } from "./industrial-automation";
import { FLOW_NEW_SERVICE_PAGES } from "./services-pages-flow";
import { INSPECTION_AUTOMATION_NEW_PAGES } from "./services-pages-inspection-automation";
import { SUPPORT_LIFECYCLE_NEW_PAGES } from "./services-pages-support";
import { applyServiceUpdates } from "./services-updates";
import { resolveServiceHeroImage } from "./service-image-overrides";
import { getServiceIcon } from "./icons";
import rawRegistry from "./registry-data.json";

export { flowMeasurementData, inspectionTestingData, industrialAutomationData };

const STATIC_SERVICES: Record<string, ServicePageData> = {
  "flow-measurement-solutions": flowMeasurementData,
  "inspection-testing": inspectionTestingData,
  "industrial-automation": industrialAutomationData,
  ...FLOW_NEW_SERVICE_PAGES,
  ...INSPECTION_AUTOMATION_NEW_PAGES,
  ...SUPPORT_LIFECYCLE_NEW_PAGES,
};

// Typed registry data
const registry = rawRegistry as Record<string, ServicePageData>;

const CATEGORY_BREADCRUMB_TO_FILTER: Record<string, string> = {
  "/service/flow-measurement-solutions/": "/services/#sub-flow-measurement-services",
  "/service/inspection-testing/": "/services/#inspection-testing",
  "/service/industrial-automation/": "/services/#sub-industrial-automation-services",
};

function withNormalizedServiceData(data: ServicePageData): ServicePageData {
  const overrideSrc = resolveServiceHeroImage(data.slug, "");
  const normalizedBreadcrumbs = data.breadcrumbs?.map((crumb, idx) => {
    if (!crumb.href) return crumb;
    if (CATEGORY_BREADCRUMB_TO_FILTER[crumb.href]) {
      return { ...crumb, href: CATEGORY_BREADCRUMB_TO_FILTER[crumb.href] };
    }
    if (
      idx < (data.breadcrumbs?.length || 0) - 1 &&
      crumb.href === "/service/flow-meter-calibration/" &&
      data.slug !== "flow-meter-calibration"
    ) {
      return { ...crumb, href: "/services/#sub-flow-calibration-lab" };
    }
    return crumb;
  });

  if (!overrideSrc) {
    return normalizedBreadcrumbs ? { ...data, breadcrumbs: normalizedBreadcrumbs } : data;
  }

  return {
    ...data,
    breadcrumbs: normalizedBreadcrumbs || data.breadcrumbs,
    heroImage: {
      src: overrideSrc,
      alt: data.heroImage?.alt || `${data.title} engineering services`,
    },
  };
}

export function getServiceData(slug: string): ServicePageData | undefined {
  if (STATIC_SERVICES[slug]) {
    return withNormalizedServiceData(STATIC_SERVICES[slug]);
  }

  const raw = registry[slug];
  if (!raw) return undefined;

  // Hydrate capability icons
  let capabilities = raw.capabilities;
  if (capabilities && capabilities.items) {
    capabilities = {
      ...capabilities,
      items: capabilities.items.map((item: { title: string; description: string; iconName?: string }) => ({
        ...item,
        icon: getServiceIcon(item.iconName),
      })),
    };
  }

  return withNormalizedServiceData(
    applyServiceUpdates({
      ...raw,
      capabilities,
    } as ServicePageData)
  );
}

const REDIRECTED_SERVICE_HUBS = new Set([
  "flow-measurement-solutions",
  "inspection-testing",
  "industrial-automation",
]);

export function getAllServiceSlugs(): string[] {
  const staticSlugs = Object.keys(STATIC_SERVICES);
  const dynamicSlugs = Object.keys(registry);
  return Array.from(new Set([...staticSlugs, ...dynamicSlugs])).filter(
    (slug) => !REDIRECTED_SERVICE_HUBS.has(slug)
  );
}

export function getMigratedServiceSlugs(): string[] {
  return Array.from(
    new Set([
      ...Object.keys(FLOW_NEW_SERVICE_PAGES),
      ...Object.keys(INSPECTION_AUTOMATION_NEW_PAGES),
      ...Object.keys(SUPPORT_LIFECYCLE_NEW_PAGES),
      ...Object.keys(registry),
    ])
  );
}
