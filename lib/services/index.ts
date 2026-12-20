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

function withHeroImageOverride(data: ServicePageData): ServicePageData {
  const overrideSrc = resolveServiceHeroImage(data.slug, "");
  if (!overrideSrc) return data;
  return {
    ...data,
    heroImage: {
      src: overrideSrc,
      alt: data.heroImage?.alt || `${data.title} engineering services`,
    },
  };
}

export function getServiceData(slug: string): ServicePageData | undefined {
  if (STATIC_SERVICES[slug]) {
    return withHeroImageOverride(STATIC_SERVICES[slug]);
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

  return withHeroImageOverride(
    applyServiceUpdates({
      ...raw,
      capabilities,
    } as ServicePageData)
  );
}

export function getAllServiceSlugs(): string[] {
  const staticSlugs = Object.keys(STATIC_SERVICES);
  const dynamicSlugs = Object.keys(registry);
  return Array.from(new Set([...staticSlugs, ...dynamicSlugs]));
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
