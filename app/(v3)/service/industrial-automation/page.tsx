import type { Metadata } from "next";
import { RedesignedServiceTemplate } from "@/components/v3/service";
import { industrialAutomationData } from "@/lib/services/industrial-automation";

export const metadata: Metadata = industrialAutomationData.meta;

export default function IndustrialAutomationPage() {
  return <RedesignedServiceTemplate data={industrialAutomationData} />;
}
