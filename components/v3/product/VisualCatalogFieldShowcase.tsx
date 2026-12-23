"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Container from "../Container";
import "./visual-catalog-theme.css";

const FIELD_SCENES = [
  {
    id: "field-metering",
    eyebrow: "On-Site Field Commissioning",
    title: "Built for Harsh Gulf Refining & Metering Plants",
    description:
      "Hazardous-area ultrasonic flow meters, pressure transmitters, and API-compliant custody transfer skids engineered and maintained in live Middle East operating conditions.",
    image: "/images/visual-catalog/field-analyzers-inspection.jpg",
    alt: "Instrumentation engineer inspecting stainless steel ultrasonic flow and pressure transmitters on a petrochemical skid",
    links: [
      { label: "Flow Meters", href: "/products/flow-meters/" },
      { label: "Field Instruments", href: "/products/field-instruments/" },
    ],
  },
  {
    id: "control-center",
    eyebrow: "ISO 11064 Command Architecture",
    title: "Integrated From Field Sensor to 24/7 Control Room",
    description:
      "Turnkey ergonomic operator consoles, redundant PLC/SCADA supervision, and real-time plant telemetry engineered for uninterrupted visibility across critical operations.",
    image: "/images/visual-catalog/field-engineering-control.jpg",
    alt: "Engineers monitoring real-time industrial plant telemetry inside a modern ISO 11064 control room",
    links: [
      { label: "Control Room Consoles", href: "/products/control-room-interior-and-console/" },
      { label: "SCADA & IIoT", href: "/products/iconics/" },
    ],
  },
];

const EASE_OUT_EXPO: [number, number, number, number] = [0.23, 1, 0.32, 1];

/**
 * Clean two-column real-world editorial showcase for Visual Catalog mode.
 * Adds authentic industrial usage context and warmth without cluttering the product cards.
 */
export default function VisualCatalogFieldShowcase() {
  const reduceMotion = Boolean(useReducedMotion());

  return (
    <section
      aria-label="Real-world industrial applications"
      className="relative w-full py-16 sm:py-22 bg-[#f8f9fb] border-t border-[#e2e5ea]"
    >
      <Container>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-9">
          <div>
            <span className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.14em] text-[#aa0b1b] font-bold mb-1.5">
              <span className="w-4 h-[1.5px] bg-[#aa0b1b] inline-block" />
              In Real-World Operation
            </span>
            <h2 className="font-heading text-[26px] sm:text-[34px] font-bold text-[#111827] leading-tight tracking-tight">
              Engineered Beyond the Datasheet
            </h2>
          </div>
          <span className="text-[12.5px] font-mono text-[#64748b]">
            Kuwait · UAE · GCC Facilities
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-7">
          {FIELD_SCENES.map((scene, idx) => (
            <motion.article
              key={scene.id}
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, transform: "translate3d(0, 18px, 0)" }
              }
              whileInView={{
                opacity: 1,
                transform: "translate3d(0, 0, 0)",
              }}
              viewport={{ once: true, amount: 0.14 }}
              transition={{
                duration: 0.55,
                delay: reduceMotion ? 0 : idx * 0.08,
                ease: EASE_OUT_EXPO,
              }}
              className="group flex flex-col rounded-[22px] overflow-hidden border border-[#dfe3e8] bg-[#ffffff] shadow-[0_10px_30px_-18px_rgba(15,23,42,0.16)]"
            >
              {/* Crisp Full-Bleed Editorial Photo */}
              <div className="relative aspect-[16/10] overflow-hidden bg-[#0f172a]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={scene.image}
                  alt={scene.alt}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                />
                <span
                  aria-hidden="true"
                  className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#aa0b1b] via-[#c81422] to-transparent opacity-85"
                />
              </div>

              {/* Clean Minimal Editorial Copy Strip */}
              <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between">
                <div>
                  <span className="text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[#64748b] block mb-2">
                    {scene.eyebrow}
                  </span>
                  <h3 className="font-heading text-[21px] sm:text-[24px] font-bold text-[#111827] leading-snug tracking-tight">
                    {scene.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] text-[#4b5563] leading-relaxed">
                    {scene.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#eceff3] flex flex-wrap items-center gap-4">
                  {scene.links.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#aa0b1b] hover:text-[#690911] transition-colors"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}
