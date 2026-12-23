"use client";

import React, { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ShieldCheck } from "lucide-react";
import Container from "../Container";
import TexasLogoMosaic3D from "./TexasLogoMosaic3D";
import "./visual-catalog-theme.css";

const STANDARDS = [
  "API MPMS Ch. 4.2",
  "ISO 3171 / API 8.2",
  "QAL1 / EPA CEMS",
  "ISO 11064 Ergonomics",
  "OIML R117 Custody",
  "ATEX / IECEx Zone 1",
  "SIL 3 Safety Systems",
  "ISO 17025 Calibration",
];

/**
 * Sleek porcelain-white & crimson 3D mosaic reveal band (Visual Catalog mode only).
 * Crisp neutral studio surface (zero pink wash) with a balanced standards grid
 * and a razor-sharp 3D Texas T-logo mosaic that smoothly locks together on scroll.
 */
export default function VisualCatalogMotionBand() {
  const bandRef = useRef<HTMLElement>(null);
  const reduceMotion = Boolean(useReducedMotion());

  const { scrollYProgress } = useScroll({
    target: bandRef,
    offset: ["start end", "end start"],
  });

  // Locks into crisp assembled Texas Logo by the time the section sits center-viewport
  const assemblyProgress = useTransform(scrollYProgress, [0.04, 0.38, 1], [0, 1, 1]);
  const captionOpacity = useTransform(scrollYProgress, [0.24, 0.42], [0.45, 1]);

  return (
    <section
      ref={bandRef}
      aria-label="Texas 3D mosaic mark and engineering standards"
      className="vc-section-ribbon relative w-full py-18 sm:py-24 overflow-hidden border-y border-[#e2e5ea]"
    >
      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left: Clean Minimal Editorial Copy + Perfectly Aligned Standards Grid */}
          <div className="lg:col-span-6 text-center lg:text-left order-2 lg:order-1">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[#475569] border border-[#dfe3e8] bg-[#f8f9fb] mb-4">
              <ShieldCheck className="w-3.5 h-3.5 text-[#aa0b1b]" aria-hidden="true" />
              Certified Precision Architecture
            </span>

            <h3 className="font-heading text-[28px] sm:text-[36px] lg:text-[40px] font-black text-[#111827] tracking-[-0.03em] leading-[1.12]">
              Built from{" "}
              <span className="text-[#aa0b1b]">75 Engineered Families</span>{" "}
              into One Turnkey Standard
            </h3>

            <p className="text-[15px] sm:text-[16px] text-[#4b5563] mt-4 leading-[1.68] max-w-[540px] mx-auto lg:mx-0">
              Every flow meter, analyzer, PLC rack, and control console is integrated to international fiscal and hazardous-area standards for plants across Kuwait, UAE, and the GCC.
            </p>

            {/* Clean symmetric 2-column grid (zero awkward wrapped rows) */}
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-2 gap-2.5 max-w-[500px] mx-auto lg:mx-0">
              {STANDARDS.map((std) => (
                <div
                  key={std}
                  className="vc-std-badge inline-flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-[12px] font-mono font-semibold text-[#1e293b] tracking-tight text-left"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#aa0b1b] shrink-0" />
                  <span className="truncate">{std}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Live 4K-DPR 3D White & Crimson Mosaic locking cleanly into the exact Texas Logo */}
          <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col items-center">
            <div className="relative w-full max-w-[460px] aspect-[1/0.95]">
              <TexasLogoMosaic3D
                progress={assemblyProgress}
                staticProgress={reduceMotion ? 1 : undefined}
                className="relative z-[1]"
              />
            </div>

            <motion.div
              style={{ opacity: reduceMotion ? 1 : captionOpacity }}
              className="mt-2 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[10.5px] font-mono font-semibold uppercase tracking-[0.16em] text-[#475569] bg-[#f8f9fb] border border-[#dfe3e8]"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#aa0b1b]" />
              <span>Texas Technical Services · Est. 2008</span>
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
}
