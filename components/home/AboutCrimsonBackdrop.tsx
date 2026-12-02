"use client";

import React, { useEffect, useRef, useSyncExternalStore } from "react";
import CrimsonSculpture3D from "@/components/home/CrimsonSculpture3D";
import AboutTileMorph3D from "@/components/home/AboutTileMorph3D";
import { useHeroDemoTheme } from "@/components/home/HeroThemeContext";

const REDUCED_MEDIA_QUERY = "(prefers-reduced-motion: reduce)";

const subscribeReduced = (cb: () => void) => {
  const mq = window.matchMedia(REDUCED_MEDIA_QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

/**
 * Custom-designed 3D crimson continuation flowing into the #about section from the sides.
 * Uses rAF-damped scroll progress so both sculptures ease smoothly inward from off-canvas
 * left/right margins as #about enters the viewport (zero React re-renders on scroll).
 */
export default function AboutCrimsonBackdrop() {
  const heroTheme = useHeroDemoTheme();
  const isBeforeTheme = heroTheme === "before";
  const isCrimsonTiles = heroTheme === "crimson" || heroTheme === "cascade" || heroTheme === "portal";
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const topRef = useRef<SVGSVGElement | null>(null);
  const bottomRef = useRef<SVGSVGElement | null>(null);

  const isReducedMotion = useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia(REDUCED_MEDIA_QUERY).matches,
    () => false,
  );

  useEffect(() => {
    if (isBeforeTheme || isCrimsonTiles) return;
    const wrap = wrapRef.current;
    const topEl = topRef.current;
    const bottomEl = bottomRef.current;
    if (!wrap || !topEl || !bottomEl) return;

    if (isReducedMotion) {
      topEl.style.transform = "translate3d(0, 0, 0)";
      bottomEl.style.transform = "translate3d(0, 0, 0)";
      topEl.style.setProperty("--about-crimson-alpha", "1");
      bottomEl.style.setProperty("--about-crimson-alpha", "1");
      return;
    }

    let raf = 0;
    let initialized = false;
    let curTopEnter = 0;
    let curBotEnter = 0;
    let curFlow = 0;

    const computeTargets = () => {
      const section = wrap.parentElement;
      if (!section) return { topEnter: 0, botEnter: 0, flow: 0 };
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 900;

      // Smooth side entrance as #about rises into the viewport
      const topEnter = clamp((vh * 0.96 - rect.top) / (vh * 0.64));
      const botEnter = clamp((vh * 0.82 - rect.top) / (vh * 0.66));
      // Gentle ongoing parallax across the full section scroll span
      const flow = clamp((vh - rect.top) / (vh + rect.height));
      return { topEnter, botEnter, flow };
    };

    const applyTransforms = (topEnter: number, botEnter: number, flow: number) => {
      const topEased = easeInOutCubic(topEnter);
      const botEased = easeInOutCubic(botEnter);
      const flowEased = easeOutCubic(flow);

      // Upper-right ribbon glides in smoothly from the right edge (+280px -> 0 -> subtle -26px drift)
      const topX = lerp(280, 0, topEased) + lerp(0, -26, flowEased);
      const topY = lerp(-48, 0, topEased) + lerp(0, 34, flowEased);
      const topRot = lerp(9, 0, topEased) + lerp(0, -3.5, flowEased);
      const topScale = lerp(0.9, 1, topEased) + lerp(0, 0.03, flowEased);
      const topAlpha = clamp(topEased * 1.18);

      // Lower-left ribbon glides in smoothly from the left edge (-280px -> 0 -> subtle +24px drift)
      const botX = lerp(-280, 0, botEased) + lerp(0, 24, flowEased);
      const botY = lerp(52, 0, botEased) + lerp(0, -28, flowEased);
      const botRot = lerp(-9, 0, botEased) + lerp(0, 3, flowEased);
      const botScale = lerp(0.9, 1, botEased) + lerp(0, 0.03, flowEased);
      const botAlpha = clamp(botEased * 1.18);

      topEl.style.transform = `translate3d(${topX.toFixed(2)}px, ${topY.toFixed(2)}px, 0) rotate(${topRot.toFixed(2)}deg) scale(${topScale.toFixed(4)})`;
      topEl.style.setProperty("--about-crimson-alpha", topAlpha.toFixed(3));

      bottomEl.style.transform = `translate3d(${botX.toFixed(2)}px, ${botY.toFixed(2)}px, 0) rotate(${botRot.toFixed(2)}deg) scale(${botScale.toFixed(4)})`;
      bottomEl.style.setProperty("--about-crimson-alpha", botAlpha.toFixed(3));
    };

    const tick = () => {
      raf = 0;
      const target = computeTargets();

      if (!initialized) {
        initialized = true;
        curTopEnter = target.topEnter;
        curBotEnter = target.botEnter;
        curFlow = target.flow;
        applyTransforms(curTopEnter, curBotEnter, curFlow);
        return;
      }

      // Exponential smoothing for silky ease even on stepped scroll wheels
      const k = 0.14;
      curTopEnter += (target.topEnter - curTopEnter) * k;
      curBotEnter += (target.botEnter - curBotEnter) * k;
      curFlow += (target.flow - curFlow) * k;

      const settled =
        Math.abs(target.topEnter - curTopEnter) < 0.001 &&
        Math.abs(target.botEnter - curBotEnter) < 0.001 &&
        Math.abs(target.flow - curFlow) < 0.001;

      if (settled) {
        curTopEnter = target.topEnter;
        curBotEnter = target.botEnter;
        curFlow = target.flow;
      }

      applyTransforms(curTopEnter, curBotEnter, curFlow);

      if (!settled) {
        raf = window.requestAnimationFrame(tick);
      }
    };

    const schedule = () => {
      if (!raf) raf = window.requestAnimationFrame(tick);
    };

    tick();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [isReducedMotion, isBeforeTheme, isCrimsonTiles]);

  if (isBeforeTheme) {
    return null;
  }

  if (isCrimsonTiles) {
    return (
      <div
        className="about-crimson-backdrop about-crimson-backdrop-tiles"
        aria-hidden="true"
      >
        <AboutTileMorph3D />
        <div className="about-crimson-veil about-crimson-veil-tiles" />
      </div>
    );
  }

  return (
    <div ref={wrapRef} className="about-crimson-backdrop" aria-hidden="true">
      {/* Upper-right continuation ribbon entering smoothly from the right */}
      <CrimsonSculpture3D
        variant="about-top"
        svgRef={topRef}
        className="about-crimson-svg about-crimson-svg-top"
      />
      {/* Lower-left architectural counter-ribbon entering smoothly from the left */}
      <CrimsonSculpture3D
        variant="about-bottom"
        svgRef={bottomRef}
        className="about-crimson-svg about-crimson-svg-bottom"
      />
      {/* Soft top studio gradient veil keeping centered headline text razor-sharp */}
      <div className="about-crimson-veil" />
    </div>
  );
}
