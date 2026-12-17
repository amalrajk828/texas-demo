import type { ServicePageData } from "@/components/v3/service/types";

export interface SolutionCapabilityItem {
  title: string;
  category?: string;
  description: string;
  iconName?: string;
  href?: string;
  linkLabel?: string;
}

export interface SolutionPartnerBanner {
  badge: string;
  title: string;
  description: string;
  href: string;
  ctaLabel: string;
}

export interface SolutionPageData extends Omit<ServicePageData, "capabilities"> {
  industries?: string[];
  partnerBanner?: SolutionPartnerBanner;
  engineeringNote?: string;
  capabilities?: {
    eyebrow?: string;
    title: string;
    description?: string;
    columns?: 2 | 3 | 4;
    items: SolutionCapabilityItem[];
  };
}

export type SolutionDataMap = Record<string, SolutionPageData>;
