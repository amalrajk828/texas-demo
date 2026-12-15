"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import "./clients-ribbon.css";

export interface RibbonClient {
  name: string;
  logo: string;
  url: string;
  external: boolean;
}

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lp = (a: number, b: number, t: number) => a + (b - a) * t;
const ez = (x: number) =>
  x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
const RAD_TO_DEG = 57.2957795;

export default function ClientsRibbonHero({ clients }: { clients: RibbonClient[] }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const heroBackdropRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const rosterHeadRef = useRef<HTMLDivElement>(null);
  const capRef = useRef<HTMLParagraphElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const wrap = wrapRef.current;
    const ring = ringRef.current;
    if (!wrap || !ring || clients.length === 0) return;

    const prefersReduced =
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    if (prefersReduced) {
      wrap.style.height = "";
      return;
    }

    const total = clients.length;
    const S = 350;
    const ROW_H = 198;
    const COL_W = 300;

    let layoutState = {
      vw: 1440,
      vh: 900,
      cols: 4,
      rows: Math.ceil(total / 4),
      sc: 1,
      dist: 1600,
      sw: 1170,
      mo: 720,
      ls: 1600,
      y0: -65,
      headY0: -322,
      restShift: -3.2,
    };

    const computeLayout = () => {
      const vw = document.documentElement.clientWidth || window.innerWidth || 1440;
      const vh = window.innerHeight || 900;
      const isMobile = vw < 700;
      const isTablet = vw >= 700 && vw < 1024;
      const cols = isMobile ? 2 : 4;
      const rows = Math.ceil(total / cols);
      const sc = cl(vw / 1350, 0.5, 1);

      // Keep all cards parked completely off-screen left at scroll = 0 (first card enters only once scrolling begins)
      const restShift = -((vw / (2 * sc) + 270) / S);

      // Clear floating GlassNavbar (~84px) + clean space before ROSTER OF EXCELLENCE across mobile/tablet/desktop
      const startTopPx = isMobile ? 110 : isTablet ? 124 : 132;
      const headToCardsPx = isMobile ? 216 : isTablet ? 190 : 174;
      const cardHalfH = 89;

      const headY0 = startTopPx - vh / 2;
      const y0 = (startTopPx + headToCardsPx - vh / 2) / sc + cardHalfH;
      const totalGridBottom = startTopPx + headToCardsPx + ((rows - 1) * ROW_H + 178) * sc;
      const dist = Math.max(0, (totalGridBottom - (vh - 56)) / sc);
      const sw = vh * 1.4;
      const mo = vh * 0.8;
      const ls = dist * sc;
      layoutState = { vw, vh, cols, rows, sc, dist, sw, mo, ls, y0, headY0, restShift };
      wrap.style.height = `${Math.round(vh * 1.2 + sw + mo + ls)}px`;
    };

    computeLayout();

    let rafId = 0;
    const renderFrame = (now: number) => {
      const rect = wrap.getBoundingClientRect();
      const px = Math.max(0, -rect.top);
      const { vw, vh, cols, sc, dist, sw, mo, ls, y0, headY0, restShift } = layoutState;

      // Scroll-only trigger: cards remain off-screen at px = 0 and immediately sweep in as the user scrolls
      const scrollT = cl(px / sw);
      const waveProgress = scrollT * 0.65 + (1 - Math.cos(scrollT * Math.PI)) * 0.5 * 0.35;
      const shift = lp(restShift, 8.2, waveProgress);
      const m = ez(cl((px - sw) / mo));
      const u = ls > 0 ? cl((px - sw - mo) / ls) : 0;
      const ph = now * 0.0004 + (px / vh) * 1.5;

      ring.style.transform = `scale(${sc})`;

      // Hero heading stays held in the sticky stage during the entire wave (m = 0), then lifts & hands off as the grid forms (m: 0 -> 1)
      if (heroBackdropRef.current) {
        const heroOpacity = cl(1 - m * 1.45).toFixed(3);
        const heroLiftY = (-m * 150).toFixed(1);
        heroBackdropRef.current.style.opacity = heroOpacity;
        heroBackdropRef.current.style.transform = `translate3d(0, ${heroLiftY}px, 0)`;
      }

      if (rosterHeadRef.current) {
        rosterHeadRef.current.style.opacity = m.toFixed(3);
        const headY = headY0 - u * dist * sc;
        rosterHeadRef.current.style.transform = `translate3d(0, ${headY.toFixed(1)}px, 0)`;
      }

      const heroChromeOpacity = cl(1 - m * 1.8).toFixed(3);
      if (capRef.current) capRef.current.style.opacity = heroChromeOpacity;
      if (hintRef.current) hintRef.current.style.opacity = heroChromeOpacity;

      const visHalfW = vw / (2 * sc) + 260;
      const visHalfH = vh / (2 * sc) + 240;

      for (let i = 0; i < total; i++) {
        const card = cardRefs.current[i];
        if (!card) continue;

        const q = Math.max(shift - i, restShift - 0.5);
        const a1 = q * 0.4 + ph;
        const a2 = q * 0.5 + ph;
        const rx = q * S;
        const ry = -q * 28 + Math.sin(a1) * 170;
        const rz = Math.cos(a2) * 180 - 40;
        const rY = -Math.atan2(-90 * Math.sin(a2), S) * RAD_TO_DEG;
        const rZ = Math.atan2(-28 + 68 * Math.cos(a1), S) * RAD_TO_DEG;

        const gx = ((i % cols) - (cols - 1) / 2) * COL_W;
        const gy = y0 + Math.floor(i / cols) * ROW_H - u * dist;

        const tx = lp(rx, gx, m);
        const ty = lp(ry, gy, m);
        const tz = lp(rz, 0, m);

        if (tx < -visHalfW || tx > visHalfW || ty < -visHalfH || ty > visHalfH) {
          card.style.visibility = "hidden";
          card.style.pointerEvents = "none";
        } else {
          card.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, ${tz.toFixed(2)}px) rotateY(${lp(rY, 0, m).toFixed(2)}deg) rotateZ(${lp(rZ, 0, m).toFixed(2)}deg)`;
          card.style.visibility = "visible";
          card.style.pointerEvents = "auto";
        }
      }

      const needsAmbientLoop = px > 0 && rect.bottom > 0 && m < 0.999;
      if (needsAmbientLoop) {
        rafId = window.requestAnimationFrame(renderFrame);
      } else {
        rafId = 0;
      }
    };

    const scheduleRender = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const onResize = () => {
      computeLayout();
      scheduleRender();
    };

    renderFrame(performance.now());
    window.addEventListener("scroll", scheduleRender, { passive: true });
    window.addEventListener("resize", onResize);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleRender);
      window.removeEventListener("resize", onResize);
    };
  }, [clients.length]);

  return (
    <section ref={wrapRef} className="clients-snake-wrap" aria-label="Featured clients and full roster">
      {/* Sticky 3D Wave -> Grid Stage (keeps Hero heading held until morph into grid) */}
      <div className="clients-snake-stage">
        <div ref={heroBackdropRef} className="clients-snake-hero-backdrop">
          <div className="clients-snake-eyebrow">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.08em] bg-[rgba(138,48,47,0.08)] text-[#8a302f] border border-[rgba(138,48,47,0.25)]">
              Enterprise Trust
            </span>
          </div>
          <h1 className="clients-snake-bg">
            <span>Trusted by</span>
            <em>Industry Leaders</em>
            <span>Across the GCC</span>
          </h1>
        </div>

        {/* Roster of Excellence heading reveals cleanly once the wave settles into the grid */}
        <div
          ref={rosterHeadRef}
          className="clients-snake-roster-head"
          style={{ opacity: 0 }}
        >
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-[0.08em] bg-[rgba(138,48,47,0.08)] text-[#8a302f] border border-[rgba(138,48,47,0.25)] mb-3">
            Roster of Excellence
          </span>
          <h2 className="font-heading text-[22px] sm:text-[30px] lg:text-[40px] font-extrabold tracking-[-0.025em] text-[#1a1a1a] leading-tight text-balance">
            46+ Enduring Client Partnerships
          </h2>
          <p className="mt-2 text-[13px] sm:text-[14.5px] text-[#595956] max-w-[580px] leading-relaxed text-balance">
            We serve the most demanding energy, infrastructure, and manufacturing operators across Kuwait, UAE, and the wider GCC region.
          </p>
        </div>

        <div className="clients-snake-view">
          <div ref={ringRef} className="clients-snake-ring">
            {clients.map((client, i) => {
              const cardInner = (
                <div className="clients-snake-card">
                  {client.external && (
                    <ExternalLink className="clients-snake-ext" aria-hidden="true" />
                  )}
                  <div className="clients-snake-logo-wrap">
                    <Image
                      src={client.logo}
                      alt={client.name}
                      width={140}
                      height={60}
                      unoptimized
                      draggable={false}
                      className="clients-snake-logo-img"
                      style={{
                        mixBlendMode: client.logo.includes("alkhorayef")
                          ? "multiply"
                          : undefined,
                      }}
                    />
                  </div>
                  <span className="clients-snake-title">{client.name}</span>
                </div>
              );

              return client.external ? (
                <a
                  key={client.name}
                  ref={(el) => {
                    cardRefs.current[i] = el;
                  }}
                  href={client.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  draggable={false}
                  className="clients-snake-slot"
                  style={{ transform: "translate3d(-2400px, 0px, 0px)", visibility: "hidden" }}
                >
                  {cardInner}
                </a>
              ) : (
                <div
                  key={client.name}
                  ref={(el) => {
                    cardRefs.current[i] = el;
                  }}
                  className="clients-snake-slot"
                  style={{ transform: "translate3d(-2400px, 0px, 0px)", visibility: "hidden" }}
                >
                  {cardInner}
                </div>
              );
            })}
          </div>
        </div>

        <p ref={capRef} className="clients-snake-cap">
          From national oil companies and government ministries to global EPC conglomerates, we provide trusted flow measurement, NDT inspection, and automation systems.
        </p>

        <div ref={hintRef} className="clients-snake-hint" aria-hidden="true">
          <i className="clients-snake-hint-line" />
          <span>Scroll to explore</span>
        </div>
      </div>
    </section>
  );
}
