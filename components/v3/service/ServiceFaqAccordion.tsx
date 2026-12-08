import FaqAccordionCards from "@/components/FaqAccordionCards";
import type { ServiceFaqItem } from "./types";

interface ServiceFaqAccordionProps {
  items: ServiceFaqItem[];
}

export default function ServiceFaqAccordion({ items }: ServiceFaqAccordionProps) {
  return (
    <div className="max-w-[880px] mx-auto">
      <FaqAccordionCards items={items} />
    </div>
  );
}
