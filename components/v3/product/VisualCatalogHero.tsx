"use client";

import React, { useRef } from "react";
import Link from "next/link";
import {
  motion,
  useMotionTemplate,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDown, ArrowUpRight, ChevronRight } from "lucide-react";
import Container from "../Container";
import Button from "../Button";
import "./visual-catalog-theme.css";

export interface VisualCatalogStat {
  value: string;
  label: string;
  note?: string;
}

interface VisualCatalogHeroProps {
  stats: VisualCatalogStat[];
  familyCount?: number;
}

const QUICK_DISCIPLINES = [
  { label: "Flow Meters", href: "/products/flow-meters/" },
  { label: "Custody Skids", href: "/products/custody-metering-solutions/" },
  { label: "Analyzers & CEMS", href: "/products/analyzers/" },
  { label: "Field Instruments", href: "/products/field-instruments/" },
  { label: "Automation & PLC", href: "/products/industrial-automation/" },
  { label: "Control Room", href: "/products/control-room-interior-and-console/" },
];

/**
 * Clean, minimal, product-first abstract Hero exclusively for Visual Catalog mode.
 * Generous negative space, tight typography, instant category jump links,
 * and a sleek single-line metadata strip over the 3D faceted white & crimson relief.
 */
export default function VisualCatalogHero({
  stats,
  familyCount = 75,
}: VisualCatalogHeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const reduceMotion = Boolean(useReducedMotion());

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.35,
  });

  const bgY = useTransform(smoothScroll, [0, 1], [0, reduceMotion ? 0 : 34]);
  const bgScale = useTransform(smoothScroll, [0, 1], [1.0, reduceMotion ? 1.0 : 1.04]);
  const bgTransform = useMotionTemplate`translate3d(0, ${bgY}px, 0) scale(${bgScale})`;

  return (
    <header
      ref={heroRef}
      className="relative w-full min-h-[490px] sm:min-h-[530px] lg:min-h-[560px] flex flex-col justify-between pt-[104px] sm:pt-[118px] overflow-hidden bg-[#ffffff] border-b border-[#e2e5ea]"
    >
      {/* Full-bleed 3D abstract sculpted white & Texas-crimson faceted relief */}
      <motion.div
        style={{ transform: bgTransform }}
        className="absolute inset-0 z-0 will-change-transform"
        aria-hidden="true"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/visual-catalog/hero-faceted-abstract.jpg"
          alt=""
          className="w-full h-full object-cover object-[78%_center] sm:object-right"
          loading="eager"
          decoding="async"
        />
      </motion.div>

      {/* Soft white legibility scrim only on smaller viewports where crimson sits nearer to text */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] lg:hidden"
        style={{
          background:
            "linear-gradient(90deg, rgba(255,255,255,0.94) 0%, rgba(255,255,255,0.82) 64%, rgba(255,255,255,0.28) 100%)",
        }}
      />

      {/* Crisp, Uncluttered Left-Aligned Product Entry */}
      <Container className="relative z-10 my-auto py-8 sm:py-10">
        <div className="max-w-[540px]">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-[12.5px] text-[#64748b] mb-4"
          >
            <Link href="/" className="hover:text-[#aa0b1b] transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#94a3b8] shrink-0" />
            <span className="font-medium text-[#111827]">Products</span>
          </nav>

          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, ease: [0.23, 1, 0.32, 1] }}
            className="font-heading text-[36px] sm:text-[48px] lg:text-[56px] font-black tracking-[-0.035em] text-[#111827] leading-[1.06]"
          >
            Measurement &amp;
            <br />
            Automation <span className="text-[#aa0b1b]">Products</span>
          </motion.h1>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.46, delay: 0.06, ease: [0.23, 1, 0.32, 1] }}
            className="mt-4 text-[15.5px] sm:text-[17px] text-[#475569] leading-[1.64] max-w-[470px]"
          >
            Flow meters, fiscal metering skids, analytical CEMS, PLCs, and control rooms across {familyCount} engineered families.
          </motion.p>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.44, delay: 0.12, ease: [0.23, 1, 0.32, 1] }}
            className="mt-7 flex flex-wrap items-center gap-3.5"
          >
            <Button
              href="#vc-disciplines"
              variant="primary"
              className="!rounded-full !px-6 !py-2.5"
            >
              <span className="inline-flex items-center gap-2">
                <span>Browse Catalog</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </span>
            </Button>
            <Link
              href="/contacts/"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-[13.5px] font-semibold text-[#111827] border border-[#d4d8df] bg-[#ffffff]/92 backdrop-blur-md hover:border-[#aa0b1b] hover:text-[#aa0b1b] transition-colors"
            >
              <span>Request Datasheet</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </motion.div>

          {/* Quiet direct product-line jump links */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.18 }}
            className="mt-8 pt-5 border-t border-[#e2e5ea]/90 flex flex-wrap items-center gap-x-2.5 gap-y-2 text-[12.5px]"
          >
            {QUICK_DISCIPLINES.map((item, idx) => (
              <React.Fragment key={item.href}>
                {idx > 0 && (
                  <span aria-hidden="true" className="text-[#cbd5e1] select-none">
                    ·
                  </span>
                )}
                <Link
                  href={item.href}
                  className="font-medium text-[#475569] hover:text-[#aa0b1b] transition-colors whitespace-nowrap"
                >
                  {item.label}
                </Link>
              </React.Fragment>
            ))}
          </motion.div>
        </div>
      </Container>

      {/* Slim, quiet single-row specs rail */}
      {stats && stats.length > 0 && (
        <div
          className="relative z-10 border-t border-[#e2e5ea]/80"
          style={{
            background: "rgba(255, 255, 255, 0.86)",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
          }}
        >
          <Container>
            <div className="py-3.5 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-[11.5px] font-mono">
              {stats.map((stat) => (
                <div key={stat.label} className="inline-flex items-center gap-2">
                  <span className="font-bold text-[#aa0b1b]">{stat.value}</span>
                  <span className="uppercase tracking-[0.1em] text-[#475569]">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
