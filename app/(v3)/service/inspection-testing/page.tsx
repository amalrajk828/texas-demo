import type { Metadata } from "next";
import { RedesignedServiceTemplate } from "@/components/v3/service";
import { inspectionTestingData } from "@/lib/services/inspection-testing";

export const metadata: Metadata = inspectionTestingData.meta;

export default function InspectionTestingPage() {
  return <RedesignedServiceTemplate data={inspectionTestingData} />;
}
