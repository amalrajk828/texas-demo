"use client";

import { useRef, type ReactNode } from "react";
import { motion, useInView } from "framer-motion";
import FaqAccordionCards from "@/components/FaqAccordionCards";

export type FaqItem = { q: string; a: string };

export default function ServicePageFaqSection({
  faqItems,
  highlightWord,
}: {
  faqItems: FaqItem[];
  highlightWord: ReactNode;
}) {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-80px" });

  return (
    <section className="relative py-20 lg:py-24 overflow-hidden bg-[#000000] blueprint-grid blueprint-dot-grid">
      {/* Layer 3: Soft colored glow blob 1 (red) */}
      <div
        className="absolute top-0 left-1/4 w-[500px] h-[500px] pointer-events-none opacity-20 z-0"
        style={{ background: "radial-gradient(circle, rgba(229,57,53,0.12) 0%, transparent 70%)" }}
      />
      {/* Layer 3: Soft colored glow blob 2 (purple/blue) */}
      <div
        className="absolute bottom-0 right-1/4 w-[500px] h-[500px] pointer-events-none opacity-25 z-0"
        style={{ background: "radial-gradient(circle, rgba(95,90,246,0.1) 0%, transparent 70%)" }}
      />
      {/* Hairline borders */}
      <div className="absolute top-0 inset-x-0 h-px bg-white/[0.08] pointer-events-none z-0" />
      <div className="absolute bottom-0 inset-x-0 h-px bg-white/[0.08] pointer-events-none z-0" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section header — scroll-reveal */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 24 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <div className="flex items-center gap-2.5 mb-4">
            <span className="w-5 h-px bg-[#0891B2]" />
            <span className="text-[#0891B2] text-[10px] font-semibold tracking-[3.5px] uppercase">
              FAQ
            </span>
          </div>
          <h2 className="text-3xl sm:text-[2.4rem] font-bold text-white leading-[1.15] mb-12">
            Questions About <em className="not-italic text-current">{highlightWord}</em>
          </h2>
        </motion.div>

        {/* FAQ rows — each self-contained with its own open/close state */}
        <div className="max-w-4xl mx-auto">
          <FaqAccordionCards items={faqItems} />
        </div>
      </div>
    </section>
  );
}
