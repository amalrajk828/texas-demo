import type { ReactNode } from "react";
import FaqAccordionCards from "@/components/FaqAccordionCards";

export type FaqItem = { q: string; a: string };

export default function PageFaqSection({
  items,
  title,
  highlight,
}: {
  items: FaqItem[];
  title: ReactNode;
  highlight: ReactNode;
}) {
  if (!items || items.length === 0) return null;

  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center gap-2.5 mb-4">
          <span className="w-5 h-px bg-[#0891B2]" />
          <span className="text-[#0891B2] text-[10px] font-semibold tracking-[3.5px] uppercase">
            FAQ
          </span>
        </div>
        <h2 className="text-3xl sm:text-[2.4rem] font-bold text-[#0B0D26] leading-[1.15] mb-12">
          {title}{" "}
          <em className="not-italic text-current">{highlight}</em>
        </h2>
        <div className="max-w-4xl mx-auto">
          <FaqAccordionCards items={items} />
        </div>
      </div>
    </section>
  );
}
