"use client";

import React, { useState } from "react";
import Link from "next/link";
import { LayoutGrid, Layers } from "lucide-react";
import { Reveal } from "@/components/v3/motion/Reveal";
import ServiceCards from "@/components/home/ServiceCards";
import { ServicesStack } from "@/components/ui/services-stack";
import { useHeroDemoTheme } from "@/components/home/HeroThemeContext";
import { SERVICES_ALL_COUNT } from "@/lib/services-listing";

type DemoView = "before" | "after";

export default function ServicesSectionShowcase() {
  const heroTheme = useHeroDemoTheme();
  const [view, setView] = useState<DemoView>("after");

  if (heroTheme === "before") {
    return (
      <section id="services" className="content-section">
        <div className="section-container">
          <Reveal>
            <div className="section-header">
              <span className="section-eyebrow">Core Engineering Disciplines</span>
              <h2 className="section-title">
                What Services Do We Offer for Industrial Automation and Flow Measurement?
              </h2>
              <p className="section-subtitle">
                Engineered modular skid packages, telemetric process automation, and full-spectrum
                calibration systems ensuring operational continuity and fiscal compliance across
                Kuwait and the GCC.
              </p>
            </div>
          </Reveal>

          <ServiceCards />

          <Reveal delay={0.1}>
            <div style={{ textAlign: "center", marginTop: "36px" }}>
              <Link href="/services/" className="btn btn-primary">
                Explore All {SERVICES_ALL_COUNT} Services &rarr;
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    );
  }

  return (
    <section id="services" className="relative">
      <div className="content-section !pb-10">
        <div className="section-container">
          <Reveal>
            <div className="section-header !mb-0">
              <span className="section-eyebrow">Core Engineering Disciplines</span>
              <h2 className="section-title">
                What services do we offer for industrial automation and flow measurement?
              </h2>
              <p className="section-subtitle">
                Engineered modular skid packages, telemetric process automation, and full-spectrum
                calibration systems ensuring operational continuity and fiscal compliance across
                Kuwait and the GCC.
              </p>

              {/* Demo Switcher: Before (Static Cards) vs After (Services Stack) */}
              <div className="mt-7 flex justify-center">
                <div
                  role="tablist"
                  aria-label="Services section layout comparison"
                  className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.1] bg-[#f4f5f7] p-1.5 shadow-xs"
                >
                  <button
                    type="button"
                    role="tab"
                    id="tab-services-before"
                    aria-selected={view === "before"}
                    aria-controls="panel-services-demo"
                    onClick={() => setView("before")}
                    className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-[13px] font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6b191b] ${
                      view === "before"
                        ? "text-white shadow-sm"
                        : "text-[#595956] hover:text-[#1a1a1a]"
                    }`}
                    style={
                      view === "before"
                        ? {
                            background: "var(--btn-primary-bg)",
                            boxShadow: "0 6px 16px rgba(120, 20, 20, 0.25)",
                          }
                        : undefined
                    }
                  >
                    <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Before (Static Cards)</span>
                  </button>

                  <button
                    type="button"
                    role="tab"
                    id="tab-services-after"
                    aria-selected={view === "after"}
                    aria-controls="panel-services-demo"
                    onClick={() => setView("after")}
                    className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-[13px] font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6b191b] ${
                      view === "after"
                        ? "text-white shadow-sm"
                        : "text-[#595956] hover:text-[#1a1a1a]"
                    }`}
                    style={
                      view === "after"
                        ? {
                            background: "var(--btn-primary-bg)",
                            boxShadow: "0 6px 16px rgba(120, 20, 20, 0.25)",
                          }
                        : undefined
                    }
                  >
                    <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>After (Services Stack)</span>
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      <div
        id="panel-services-demo"
        role="tabpanel"
        aria-labelledby={view === "before" ? "tab-services-before" : "tab-services-after"}
      >
        {view === "before" ? (
          <div className="content-section !pt-2 !pb-4">
            <div className="section-container">
              <ServiceCards />
            </div>
          </div>
        ) : (
          <ServicesStack />
        )}
      </div>

      <div className="content-section !pt-10">
        <div className="section-container">
          <Reveal delay={0.1}>
            <div style={{ textAlign: "center" }}>
              <Link href="/services/" className="btn btn-primary">
                Explore All {SERVICES_ALL_COUNT} Services &rarr;
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
