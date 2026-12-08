"use client";

import { useId, useState } from "react";
import { ChevronRight } from "lucide-react";

export interface FaqAccordionItem {
  q: string;
  a: string;
}

interface FaqAccordionCardsProps {
  items: FaqAccordionItem[];
  className?: string;
}

/** Shared accessible FAQ accordion cards matching the frosted slate-glass reference design. */
export default function FaqAccordionCards({ items, className }: FaqAccordionCardsProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const baseId = useId();

  if (!items || items.length === 0) return null;

  const toggle = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <div className={className ? `faq-card-list ${className}` : "faq-card-list"}>
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const buttonId = `${baseId}-btn-${idx}`;
        const panelId = `${baseId}-panel-${idx}`;

        return (
          <div
            key={item.q || idx}
            className="faq-card"
            data-open={isOpen ? "true" : "false"}
          >
            <h3 className="m-0">
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(idx)}
                className="faq-card-trigger"
              >
                <span className="faq-card-question">{item.q}</span>
                <span className="faq-card-badge" aria-hidden="true">
                  <ChevronRight className="faq-card-chevron" strokeWidth={2.25} />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              aria-hidden={!isOpen}
              inert={!isOpen || undefined}
              className="faq-card-panel"
            >
              <div className="faq-card-panel-inner">
                <p className="faq-card-answer">{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
