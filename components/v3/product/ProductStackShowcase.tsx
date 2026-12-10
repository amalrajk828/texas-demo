"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ProductShowcaseConfig,
  DEFAULT_CLOSING_STAT_CARDS,
  StackShowcaseCard,
} from "./showcase-configs";

const FAN_POSES = [
  { y: -3, r: -9 },
  { y: 4, r: -3 },
  { y: -1, r: 4 },
  { y: 5, r: -5 },
  { y: -4, r: 8 },
];

interface ProductStackShowcaseProps {
  config: ProductShowcaseConfig;
}

function renderDockIcon(card: StackShowcaseCard) {
  if (card.dockSvg) return card.dockSvg;

  switch (card.dockIcon) {
    case "liquid":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 3c3.5 4.2 6 7 6 10.2A6 6 0 0 1 6 13.2C6 10 8.5 7.2 12 3z" />
        </svg>
      );
    case "gas":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="3" y="4" width="18" height="12" rx="2" />
          <path d="M8 20h8M12 16v4M7 12l3-3 3 2 4-4" />
        </svg>
      );
    case "flare":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
        </svg>
      );
    case "cems":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M4 21h16M7 21V9l6-4v16M11 5v4M17 13v8" />
          <path d="M14 9h3a2 2 0 0 1 2 2v2" />
        </svg>
      );
    case "dust":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="3" />
          <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.93 4.93l2.12 2.12M16.95 16.95l2.12 2.12M4.93 19.07l2.12-2.12M16.95 7.05l2.12-2.12" />
        </svg>
      );
    default:
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
  }
}

export default function ProductStackShowcase({ config }: ProductStackShowcaseProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const panelRefs = useRef<(HTMLElement | null)[]>([]);
  const liquidCardRef = useRef<HTMLDivElement>(null);
  const liquidLayerRef = useRef<HTMLDivElement>(null);
  const progRef = useRef<HTMLElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [activeCard, setActiveCard] = useState<number>(0);
  const [tappedCard, setTappedCard] = useState<number | null>(null);

  const { cards, closing, navAriaLabel, bottomBarText, bottomBarCtaText = "Contact", bottomBarCtaHref = "/contacts/" } = config;
  const statCards = closing.statCards || DEFAULT_CLOSING_STAT_CARDS;
  const N = cards.length;
  const maxP = N - 1 + 0.35;

  // Outside tap reset for touch devices
  useEffect(() => {
    function handlePointerDown(e: PointerEvent) {
      if (!(e.target as HTMLElement)?.closest(".flow-fan-card")) {
        setTappedCard(null);
      }
    }
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, []);

  // Scroll listener for the stacked cards
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const panels = Array.from(track.querySelectorAll<HTMLElement>(".flow-panel"));
    const prog = progRef.current;
    const bar = barRef.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const stage = track.querySelector<HTMLElement>(".flow-stage");
    const mobileMq = window.matchMedia("(max-width: 768px)");

    function clamp(v: number, a: number, b: number) {
      return Math.max(a, Math.min(b, v));
    }
    function ease(t: number) {
      return 1 - Math.pow(1 - t, 3); // easeOutCubic
    }
    function easeIO(t: number) {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; // easeInOutCubic
    }

    function update() {
      if (!track) return;

      if (mobileMq.matches) {
        const stickyTop = 96;
        let currentActive = 0;

        panels.forEach((el, i) => {
          if (!el) return;
          el.style.visibility = "visible";
          el.style.zIndex = String(10 + i);

          const curRect = el.getBoundingClientRect();
          if (curRect.top <= stickyTop + 48) {
            currentActive = i;
          }

          if (reduce || i === N - 1) {
            el.style.opacity = "1";
            el.style.filter = "none";
            el.style.transform = "translateZ(0)";
            return;
          }

          const nextEl = panels[i + 1];
          const nextRect = nextEl?.getBoundingClientRect();
          const travel = Math.max(1, el.offsetHeight || curRect.height);
          const cover = nextRect
            ? clamp((stickyTop + travel - nextRect.top) / travel, 0, 1)
            : 0;

          const thirdEl = panels[i + 2];
          const thirdRect = thirdEl?.getBoundingClientRect();
          const thirdTravel = nextEl ? Math.max(1, nextEl.offsetHeight || nextRect?.height || travel) : travel;
          const secondCover = thirdRect
            ? clamp((stickyTop + thirdTravel - thirdRect.top) / thirdTravel, 0, 1)
            : 0;

          const scale = 1 - cover * 0.06;
          const opacity = secondCover > 0 ? 0.4 * (1 - secondCover) : 1 - cover * 0.6;
          const brightness = 1 - cover * 0.12;

          el.style.transform = `translateZ(0) scale(${scale.toFixed(4)})`;
          el.style.opacity = opacity.toFixed(4);
          el.style.filter = cover > 0 ? `brightness(${brightness.toFixed(4)})` : "none";
        });

        setActiveCard(currentActive);
        if (stage) {
          stage.style.minHeight = "";
        }
        return;
      }

      const vh = window.innerHeight;
      const rect = track.getBoundingClientRect();
      const range = track.offsetHeight - vh;
      if (range <= 0) return;
      const navH = 110;
      const p = clamp((navH - rect.top) / range, 0, 1) * maxP;

      panels.forEach((el, i) => {
        if (!el) return;
        el.style.filter = "";
        const t = p - i; // <-1 waiting, -1..0 entering, 0..1 leaving
        const isLast = i === N - 1;

        if (reduce) {
          el.style.visibility = "visible";
          el.style.opacity = "1";
          el.style.transform = "none";
          return;
        }

        if (t <= -1) {
          el.style.visibility = "hidden";
          return;
        }
        el.style.visibility = "visible";
        el.style.zIndex = String(10 + i);

        if (t < 0) {
          // entering from below, slightly tilted
          const e = easeIO(1 + t);
          const y = (1 - e) * 110; // vh
          const rx = (1 - e) * 16;
          el.style.opacity = "1";
          el.style.transform = `translate3d(0,${y}vh,0) rotateX(${rx}deg)`;
        } else if (!isLast) {
          // leaving: folds back and slides up
          const q = ease(clamp(t, 0, 1));
          const ty = -q * 34; // vh
          const rx2 = q * 52;
          const sc = 1 - q * 0.1;
          el.style.opacity = t >= 1 ? "0" : String(1 - q * 0.25);
          el.style.transform = `translate3d(0,${ty}vh,0) rotateX(${rx2}deg) scale(${sc})`;
          if (t >= 1) el.style.visibility = "hidden";
        } else {
          // Last card resting in center
          el.style.opacity = "1";
          el.style.transform = "none";
        }
      });

      // Dock active indicator
      const activeIdx = clamp(Math.round(p), 0, N - 1);
      setActiveCard(activeIdx);

      // Progress bar
      if (prog) {
        prog.style.height = `${clamp(p / (N - 1), 0, 1) * 100}%`;
      }

      // Bottom floating bar fades out near the end of the stack
      if (bar) {
        bar.style.opacity = p >= N - 1.2 ? "0" : "1";
        bar.style.pointerEvents = p >= N - 1.2 ? "none" : "auto";
      }
    }

    let ticking = false;
    function onScroll() {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(() => {
          update();
          ticking = false;
        });
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", update);
    mobileMq.addEventListener("change", update);
    update();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", update);
      mobileMq.removeEventListener("change", update);
    };
  }, [N, maxP]);

  // Smooth scroll to card index
  const scrollToCard = (idx: number) => {
    if (!trackRef.current) return;
    if (window.matchMedia("(max-width: 768px)").matches) {
      const stage = trackRef.current.querySelector<HTMLElement>(".flow-stage");
      if (!stage) return;
      const stageCs = getComputedStyle(stage);
      const padTop = parseFloat(stageCs.paddingTop) || 0;
      const gap = parseFloat(stageCs.rowGap) || 0;
      let offset = padTop;
      for (let k = 0; k < idx; k++) {
        offset += (panelRefs.current[k]?.offsetHeight || 0) + gap;
      }
      const stageTop = stage.getBoundingClientRect().top + window.pageYOffset;
      const stickyTop = 96;
      window.scrollTo({ top: Math.max(0, stageTop + offset - stickyTop), behavior: "smooth" });
      return;
    }
    const vh = window.innerHeight;
    const range = trackRef.current.offsetHeight - vh;
    const trackTop = trackRef.current.getBoundingClientRect().top + window.pageYOffset;
    const navH = 110;
    const targetY = trackTop - navH + (idx / maxP) * range;
    window.scrollTo({ top: Math.max(0, targetY), behavior: "smooth" });
  };

  // Keyboard navigation
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (window.matchMedia("(max-width: 768px)").matches) return;
      if (["ArrowDown", "ArrowRight", "ArrowUp", "ArrowLeft"].includes(e.key)) {
        if (!trackRef.current) return;
        const rect = trackRef.current.getBoundingClientRect();
        if (rect.top <= window.innerHeight && rect.bottom >= 0) {
          const vh = window.innerHeight;
          const range = trackRef.current.offsetHeight - vh;
          if (range <= 0) return;
          const navH = 110;
          const cur = Math.max(0, Math.min(1, (navH - rect.top) / range)) * maxP;
          const delta = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : -1;
          const next = Math.max(0, Math.min(N - 1, Math.round(cur) + delta));
          const trackTop = rect.top + window.pageYOffset;
          window.scrollTo({ top: Math.max(0, trackTop - navH + (next / maxP) * range), behavior: "smooth" });
          e.preventDefault();
        }
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [N, maxP]);

  // Calm, realistic SVG water-drop flow + pointer ripple strictly for card 01 ("liquid")
  useEffect(() => {
    const card = liquidCardRef.current;
    const layer = liquidLayerRef.current;
    if (!card || !layer) return;

    const reducedMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMq.matches) return;

    const SVG_NS = "http://www.w3.org/2000/svg";
    const rand = (a: number, b: number) => a + Math.random() * (b - a);
    const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

    // Remove any leftover overlay nodes from previous renders/StrictMode mounts
    layer.querySelectorAll(".lq-run, .lq-svg, .lq-canvas, .lq-drop, .lq-bead").forEach((n) => n.remove());

    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("class", "lq-svg");
    svg.setAttribute("aria-hidden", "true");

    const defs = document.createElementNS(SVG_NS, "defs");

    const addGradStop = (
      grad: SVGElement,
      offset: string,
      color: string,
      opacity?: string
    ) => {
      const stop = document.createElementNS(SVG_NS, "stop");
      stop.setAttribute("offset", offset);
      stop.setAttribute("stop-color", color);
      if (opacity !== undefined) stop.setAttribute("stop-opacity", opacity);
      grad.appendChild(stop);
    };

    // Translucent water dome radial tint
    const bodyGrad = document.createElementNS(SVG_NS, "radialGradient");
    bodyGrad.setAttribute("id", "lq-drop-body-grad");
    bodyGrad.setAttribute("cx", "34%");
    bodyGrad.setAttribute("cy", "30%");
    bodyGrad.setAttribute("fx", "28%");
    bodyGrad.setAttribute("fy", "22%");
    bodyGrad.setAttribute("r", "74%");
    addGradStop(bodyGrad, "0%", "#fff2f0", "0.34");
    addGradStop(bodyGrad, "42%", "#ffd8d2", "0.14");
    addGradStop(bodyGrad, "78%", "#730a0a", "0.24");
    addGradStop(bodyGrad, "100%", "#320000", "0.45");
    defs.appendChild(bodyGrad);

    // Tall vertical specular highlight gradient along left side of drop
    const hlGrad = document.createElementNS(SVG_NS, "linearGradient");
    hlGrad.setAttribute("id", "lq-drop-hl-grad");
    hlGrad.setAttribute("x1", "0%");
    hlGrad.setAttribute("y1", "0%");
    hlGrad.setAttribute("x2", "0%");
    hlGrad.setAttribute("y2", "100%");
    addGradStop(hlGrad, "0%", "#ffffff", "0.18");
    addGradStop(hlGrad, "30%", "#ffffff", "0.90");
    addGradStop(hlGrad, "78%", "#ffffff", "0.86");
    addGradStop(hlGrad, "100%", "#ffffff", "0.16");
    defs.appendChild(hlGrad);

    // Dark-red rim along bottom-right edge only
    const rimGrad = document.createElementNS(SVG_NS, "linearGradient");
    rimGrad.setAttribute("id", "lq-drop-rim-grad");
    rimGrad.setAttribute("x1", "85%");
    rimGrad.setAttribute("y1", "10%");
    rimGrad.setAttribute("x2", "30%");
    rimGrad.setAttribute("y2", "100%");
    addGradStop(rimGrad, "0%", "#4e0000", "0.14");
    addGradStop(rimGrad, "45%", "#3e0000", "0.52");
    addGradStop(rimGrad, "100%", "#280000", "0.68");
    defs.appendChild(rimGrad);

    // Soft surface drop shadow filter
    const shadowFilter = document.createElementNS(SVG_NS, "filter");
    shadowFilter.setAttribute("id", "lq-drop-shadow");
    shadowFilter.setAttribute("x", "-60%");
    shadowFilter.setAttribute("y", "-60%");
    shadowFilter.setAttribute("width", "220%");
    shadowFilter.setAttribute("height", "220%");
    const shadowBlur = document.createElementNS(SVG_NS, "feGaussianBlur");
    shadowBlur.setAttribute("stdDeviation", "2.1");
    shadowFilter.appendChild(shadowBlur);
    defs.appendChild(shadowFilter);

    // Soft optical blur for highlight & bottom bounce glow
    const softFilter = document.createElementNS(SVG_NS, "filter");
    softFilter.setAttribute("id", "lq-drop-soft");
    softFilter.setAttribute("x", "-60%");
    softFilter.setAttribute("y", "-60%");
    softFilter.setAttribute("width", "220%");
    softFilter.setAttribute("height", "220%");
    const softBlur = document.createElementNS(SVG_NS, "feGaussianBlur");
    softBlur.setAttribute("stdDeviation", "0.85");
    softFilter.appendChild(softBlur);
    defs.appendChild(softFilter);

    svg.appendChild(defs);
    layer.appendChild(svg);

    let cardW = Math.max(1, card.offsetWidth);
    let cardH = Math.max(1, card.offsetHeight);
    const updateSize = () => {
      cardW = Math.max(1, card.offsetWidth);
      cardH = Math.max(1, card.offsetHeight);
    };
    const ro = new ResizeObserver(updateSize);
    ro.observe(card);

    interface SpinePt {
      x: number;
      y: number;
      tx: number;
      ty: number;
      cS: number;
      lS: number;
      rS: number;
    }

    interface SvgDropRun {
      spine: SpinePt[];
      cTotal: number;
      lTotal: number;
      rTotal: number;
      sHang: number;
      s: number;
      v: number;
      stretch: number;
      angle: number;
      phase: "grow" | "tremble" | "slide" | "fade";
      t: number;
      growDur: number;
      trembleDur: number;
      runDur: number;
      slideT: number;
      burstActive: boolean;
      phaseTimer: number;
      fadeT: number;
      vCruise: number;
      groupEl: SVGGElement;
      trailGroupEl: SVGGElement;
      headGroupEl: SVGGElement;
      centerPathEl: SVGPathElement;
      leftPathEl: SVGPathElement;
      rightPathEl: SVGPathElement;
    }

    const runs: SvgDropRun[] = [];
    const fallbackTimers = new Set<number>();
    let disposed = false;
    let isVisible = true;
    let isTabHidden = document.hidden;
    let rafId: number | null = null;
    let spawnTimer: number | null = null;
    let lastTime = performance.now();

    const isPaused = () => disposed || !isVisible || isTabHidden || reducedMq.matches;
    const maxDrops = () => (window.innerWidth < 768 ? 1 : 2);

    const buildMeanderingSpine = (
      x0: number,
      w: number,
      h: number,
      halfRidge: number
    ) => {
      const ctrl: [number, number][] = [
        [x0, 0],
        [x0 + rand(-2.5, 2.5), Math.min(48, h * 0.14)],
      ];
      let x = ctrl[1][0];
      let y = ctrl[1][1];
      let vx = rand(-6, 6);
      let sweep = 0;

      while (y < h + 4) {
        if (!sweep && Math.random() < 0.22) {
          sweep = Math.floor(rand(2, 4)) * (Math.random() < 0.5 ? -1 : 1);
        }
        if (sweep) {
          vx = clamp(vx + Math.sign(sweep) * rand(6, 12), -24, 24);
          sweep -= Math.sign(sweep);
        } else {
          vx = clamp(vx * 0.52 + rand(-10, 10), -18, 18);
        }
        y += rand(56, 86);
        x = clamp(x + vx, 24, Math.max(36, w - 24));
        ctrl.push([x, Math.min(y, h + 4)]);
      }

      const raw: [number, number][] = [];
      const sub = 22;
      for (let i = 0; i < ctrl.length - 1; i++) {
        const p0 = ctrl[i - 1] || ctrl[i];
        const p1 = ctrl[i];
        const p2 = ctrl[i + 1];
        const p3 = ctrl[i + 2] || p2;
        const c1x = p1[0] + (p2[0] - p0[0]) / 6;
        const c1y = p1[1] + (p2[1] - p0[1]) / 6;
        const c2x = p2[0] - (p3[0] - p1[0]) / 6;
        const c2y = p2[1] - (p3[1] - p1[1]) / 6;

        for (let k = 0; k < (i === ctrl.length - 2 ? sub + 1 : sub); k++) {
          const u = k / sub;
          const inv = 1 - u;
          const px =
            inv * inv * inv * p1[0] +
            3 * inv * inv * u * c1x +
            3 * inv * u * u * c2x +
            u * u * u * p2[0];
          const py =
            inv * inv * inv * p1[1] +
            3 * inv * inv * u * c1y +
            3 * inv * u * u * c2y +
            u * u * u * p2[1];
          raw.push([px, py]);
        }
      }

      const spine: SpinePt[] = [];
      let cTotal = 0;
      let lTotal = 0;
      let rTotal = 0;
      let cD = "";
      let lD = "";
      let rD = "";
      let prevLx = 0;
      let prevLy = 0;
      let prevRx = 0;
      let prevRy = 0;

      for (let i = 0; i < raw.length; i++) {
        const [px, py] = raw[i];
        const prev = raw[Math.max(0, i - 1)];
        const next = raw[Math.min(raw.length - 1, i + 1)];
        const dx = next[0] - prev[0];
        const dy = next[1] - prev[1];
        const mag = Math.max(1e-5, Math.hypot(dx, dy));
        const tx = dx / mag;
        const ty = dy / mag;
        // Downward tangent (0, 1) -> screen-left (-1, 0), screen-right (+1, 0)
        const lx = px - ty * halfRidge;
        const ly = py + tx * halfRidge;
        const rx = px + ty * halfRidge;
        const ry = py - tx * halfRidge;

        if (i > 0) {
          cTotal += Math.hypot(px - raw[i - 1][0], py - raw[i - 1][1]);
          lTotal += Math.hypot(lx - prevLx, ly - prevLy);
          rTotal += Math.hypot(rx - prevRx, ry - prevRy);
        }
        prevLx = lx;
        prevLy = ly;
        prevRx = rx;
        prevRy = ry;

        const cmd = i === 0 ? "M" : "L";
        cD += `${cmd}${px.toFixed(2)} ${py.toFixed(2)} `;
        lD += `${cmd}${lx.toFixed(2)} ${ly.toFixed(2)} `;
        rD += `${cmd}${rx.toFixed(2)} ${ry.toFixed(2)} `;

        spine.push({ x: px, y: py, tx, ty, cS: cTotal, lS: lTotal, rS: rTotal });
      }

      return { spine, cTotal, lTotal, rTotal, cD, lD, rD };
    };

    const sampleSpine = (spine: SpinePt[], sQuery: number) => {
      const targetS = clamp(sQuery, 0, spine[spine.length - 1].cS);
      let lo = 0;
      let hi = spine.length - 1;
      while (lo + 1 < hi) {
        const mid = (lo + hi) >> 1;
        if (spine[mid].cS <= targetS) lo = mid;
        else hi = mid;
      }
      const a = spine[lo];
      const b = spine[hi];
      const span = Math.max(1e-5, b.cS - a.cS);
      const t = clamp((targetS - a.cS) / span, 0, 1);
      return {
        x: a.x + (b.x - a.x) * t,
        y: a.y + (b.y - a.y) * t,
        tx: a.tx + (b.tx - a.tx) * t,
        ty: a.ty + (b.ty - a.ty) * t,
        lS: a.lS + (b.lS - a.lS) * t,
        rS: a.rS + (b.rS - a.rS) * t,
      };
    };

    const createTeardropHead = (rx: number): SVGGElement => {
      const head = document.createElementNS(SVG_NS, "g");
      head.setAttribute("opacity", "0");

      // Fat teardrop silhouette: round bottom, slightly narrower rounded top, NO thin tail/neck
      const bodyD = [
        `M 0 ${(-1.46 * rx).toFixed(2)}`,
        `C ${(0.36 * rx).toFixed(2)} ${(-1.46 * rx).toFixed(2)}, ${(0.58 * rx).toFixed(2)} ${(-1.00 * rx).toFixed(2)}, ${(0.74 * rx).toFixed(2)} ${(-0.44 * rx).toFixed(2)}`,
        `C ${(0.93 * rx).toFixed(2)} ${(0.08 * rx).toFixed(2)}, ${(1.04 * rx).toFixed(2)} ${(0.34 * rx).toFixed(2)}, ${(0.98 * rx).toFixed(2)} ${(0.64 * rx).toFixed(2)}`,
        `C ${(0.88 * rx).toFixed(2)} ${(1.00 * rx).toFixed(2)}, ${(0.50 * rx).toFixed(2)} ${(1.16 * rx).toFixed(2)}, 0 ${(1.16 * rx).toFixed(2)}`,
        `C ${(-0.50 * rx).toFixed(2)} ${(1.16 * rx).toFixed(2)}, ${(-0.88 * rx).toFixed(2)} ${(1.00 * rx).toFixed(2)}, ${(-0.98 * rx).toFixed(2)} ${(0.64 * rx).toFixed(2)}`,
        `C ${(-1.04 * rx).toFixed(2)} ${(0.34 * rx).toFixed(2)}, ${(-0.93 * rx).toFixed(2)} ${(0.08 * rx).toFixed(2)}, ${(-0.74 * rx).toFixed(2)} ${(-0.44 * rx).toFixed(2)}`,
        `C ${(-0.58 * rx).toFixed(2)} ${(-1.00 * rx).toFixed(2)}, ${(-0.36 * rx).toFixed(2)} ${(-1.46 * rx).toFixed(2)}, 0 ${(-1.46 * rx).toFixed(2)} Z`,
      ].join(" ");

      const shadowEl = document.createElementNS(SVG_NS, "path");
      shadowEl.setAttribute("d", bodyD);
      shadowEl.setAttribute("transform", "translate(1.8 2.6)");
      shadowEl.setAttribute("fill", "rgba(32, 0, 0, 0.36)");
      shadowEl.setAttribute("filter", "url(#lq-drop-shadow)");
      head.appendChild(shadowEl);

      const bodyEl = document.createElementNS(SVG_NS, "path");
      bodyEl.setAttribute("d", bodyD);
      bodyEl.setAttribute("fill", "url(#lq-drop-body-grad)");
      head.appendChild(bodyEl);

      // Tall narrow white highlight on the left (~22% of width, ~55% of height)
      const hlEl = document.createElementNS(SVG_NS, "path");
      hlEl.setAttribute(
        "d",
        `M ${(-0.46 * rx).toFixed(2)} ${(-0.68 * rx).toFixed(2)} Q ${(-0.75 * rx).toFixed(2)} ${(0.04 * rx).toFixed(2)} ${(-0.52 * rx).toFixed(2)} ${(0.74 * rx).toFixed(2)}`
      );
      hlEl.setAttribute("fill", "none");
      hlEl.setAttribute("stroke", "url(#lq-drop-hl-grad)");
      hlEl.setAttribute("stroke-width", (0.36 * rx).toFixed(2));
      hlEl.setAttribute("stroke-linecap", "round");
      hlEl.setAttribute("filter", "url(#lq-drop-soft)");
      head.appendChild(hlEl);

      // Faint bright caustic bounce glow at the bottom edge
      const causticEl = document.createElementNS(SVG_NS, "ellipse");
      causticEl.setAttribute("cx", (0.04 * rx).toFixed(2));
      causticEl.setAttribute("cy", (0.94 * rx).toFixed(2));
      causticEl.setAttribute("rx", (0.44 * rx).toFixed(2));
      causticEl.setAttribute("ry", (0.15 * rx).toFixed(2));
      causticEl.setAttribute("fill", "rgba(255, 246, 242, 0.56)");
      causticEl.setAttribute("filter", "url(#lq-drop-soft)");
      head.appendChild(causticEl);

      // Dark red rim along bottom-right edge only
      const rimEl = document.createElementNS(SVG_NS, "path");
      rimEl.setAttribute(
        "d",
        [
          `M ${(0.74 * rx).toFixed(2)} ${(-0.44 * rx).toFixed(2)}`,
          `C ${(0.93 * rx).toFixed(2)} ${(0.08 * rx).toFixed(2)}, ${(1.04 * rx).toFixed(2)} ${(0.34 * rx).toFixed(2)}, ${(0.98 * rx).toFixed(2)} ${(0.64 * rx).toFixed(2)}`,
          `C ${(0.88 * rx).toFixed(2)} ${(1.00 * rx).toFixed(2)}, ${(0.50 * rx).toFixed(2)} ${(1.16 * rx).toFixed(2)}, ${(-0.14 * rx).toFixed(2)} ${(1.15 * rx).toFixed(2)}`,
        ].join(" ")
      );
      rimEl.setAttribute("fill", "none");
      rimEl.setAttribute("stroke", "url(#lq-drop-rim-grad)");
      rimEl.setAttribute("stroke-width", "1.4");
      rimEl.setAttribute("stroke-linecap", "round");
      head.appendChild(rimEl);

      return head;
    };

    const spawnRun = () => {
      if (cardW < 60 || cardH < 60) return;

      const dropW = rand(15, 21.5); // 14-22px wide fat teardrop
      const rx = dropW * 0.5;
      const ridgeW = dropW * 0.45; // constant wet ridge (~45% of drop width)
      const halfRidge = ridgeW * 0.48;
      const x0 = rand(28, Math.max(40, cardW - 28));
      const sHang = rand(10, 14); // short wet band above top-edge hanging drop

      const { spine, cTotal, lTotal, rTotal, cD, lD, rD } = buildMeanderingSpine(
        x0,
        cardW,
        cardH,
        halfRidge
      );

      const groupEl = document.createElementNS(SVG_NS, "g");
      const trailGroupEl = document.createElementNS(SVG_NS, "g");
      trailGroupEl.setAttribute("opacity", "0");

      const centerPathEl = document.createElementNS(SVG_NS, "path");
      centerPathEl.setAttribute("d", cD);
      centerPathEl.setAttribute("fill", "none");
      centerPathEl.setAttribute("stroke", "rgba(255, 224, 218, 0.16)");
      centerPathEl.setAttribute("stroke-width", ridgeW.toFixed(2));
      centerPathEl.setAttribute("stroke-linecap", "round");
      centerPathEl.setAttribute("stroke-linejoin", "round");
      centerPathEl.setAttribute("stroke-dasharray", `${(cTotal + 12).toFixed(2)} ${(cTotal + 24).toFixed(2)}`);
      centerPathEl.setAttribute("stroke-dashoffset", (cTotal + 12 - sHang).toFixed(2));

      const leftPathEl = document.createElementNS(SVG_NS, "path");
      leftPathEl.setAttribute("d", lD);
      leftPathEl.setAttribute("fill", "none");
      leftPathEl.setAttribute("stroke", "rgba(255, 240, 238, 0.28)");
      leftPathEl.setAttribute("stroke-width", "1.1");
      leftPathEl.setAttribute("stroke-linecap", "round");
      leftPathEl.setAttribute("stroke-linejoin", "round");
      leftPathEl.setAttribute("stroke-dasharray", `${(lTotal + 12).toFixed(2)} ${(lTotal + 24).toFixed(2)}`);

      const rightPathEl = document.createElementNS(SVG_NS, "path");
      rightPathEl.setAttribute("d", rD);
      rightPathEl.setAttribute("fill", "none");
      rightPathEl.setAttribute("stroke", "rgba(50, 0, 0, 0.46)");
      rightPathEl.setAttribute("stroke-width", "1.2");
      rightPathEl.setAttribute("stroke-linecap", "round");
      rightPathEl.setAttribute("stroke-linejoin", "round");
      rightPathEl.setAttribute("stroke-dasharray", `${(rTotal + 12).toFixed(2)} ${(rTotal + 24).toFixed(2)}`);

      const initSample = sampleSpine(spine, sHang);
      leftPathEl.setAttribute("stroke-dashoffset", (lTotal + 12 - initSample.lS).toFixed(2));
      rightPathEl.setAttribute("stroke-dashoffset", (rTotal + 12 - initSample.rS).toFixed(2));

      trailGroupEl.appendChild(centerPathEl);
      trailGroupEl.appendChild(leftPathEl);
      trailGroupEl.appendChild(rightPathEl);

      const headGroupEl = createTeardropHead(rx);
      headGroupEl.setAttribute(
        "transform",
        `translate(${initSample.x.toFixed(2)} ${initSample.y.toFixed(2)}) scale(0.60)`
      );

      groupEl.appendChild(trailGroupEl);
      groupEl.appendChild(headGroupEl);
      svg.appendChild(groupEl);

      const runDur = rand(8.0, 12.0);
      runs.push({
        spine,
        cTotal,
        lTotal,
        rTotal,
        sHang,
        s: sHang,
        v: 0,
        stretch: 0,
        angle: 0,
        phase: "grow",
        t: 0,
        growDur: rand(1.0, 1.5),
        trembleDur: 0.3,
        runDur,
        slideT: 0,
        burstActive: true,
        phaseTimer: rand(0.6, 1.4),
        fadeT: 0,
        vCruise: Math.max(12, (cTotal - sHang) / runDur / 0.56),
        groupEl,
        trailGroupEl,
        headGroupEl,
        centerPathEl,
        leftPathEl,
        rightPathEl,
      });
    };

    const clearSpawnTimer = () => {
      if (spawnTimer !== null) {
        window.clearTimeout(spawnTimer);
        spawnTimer = null;
      }
    };

    const scheduleSpawn = (delayMs: number) => {
      clearSpawnTimer();
      if (isPaused()) return;
      spawnTimer = window.setTimeout(() => {
        spawnTimer = null;
        if (isPaused()) return;
        const activeCount = runs.filter((r) => r.phase !== "fade").length;
        if (activeCount < maxDrops()) {
          spawnRun();
        }
        scheduleSpawn(rand(4500, 8000));
      }, delayMs);
    };

    const stepAndRenderRun = (r: SvgDropRun, dt: number): boolean => {
      r.t += dt;

      let sx = 1;
      let sy = 1;
      let headOpacity = 1;
      let trailOpacity = 1;
      let trembleX = 0;
      let trembleRot = 0;

      if (r.phase === "grow") {
        const u = clamp(r.t / r.growDur, 0, 1);
        const eased = 1 - Math.pow(1 - u, 3);
        const scale = 0.60 + 0.40 * eased;
        sx = scale;
        sy = scale;
        headOpacity = clamp(r.t / 0.28, 0, 1);
        trailOpacity = clamp(r.t / 0.35, 0, 1);
        if (r.t >= r.growDur) {
          r.phase = "tremble";
          r.t = 0;
        }
      } else if (r.phase === "tremble") {
        trembleX = Math.sin(r.t * 64) * 0.85;
        trembleRot = Math.sin(r.t * 50) * 1.6;
        sx = 0.98;
        sy = 1.03;
        if (r.t >= r.trembleDur) {
          r.phase = "slide";
          r.t = 0;
        }
      } else if (r.phase === "slide") {
        r.slideT += dt;
        r.phaseTimer -= dt;
        if (r.phaseTimer <= 0) {
          r.burstActive = !r.burstActive;
          if (r.burstActive) {
            r.phaseTimer = rand(0.6, 1.4);
          } else {
            // Keep final approach calm without stalling past target run window
            r.phaseTimer = r.slideT > r.runDur * 0.90 ? rand(0.25, 0.5) : rand(0.5, 1.2);
          }
        }

        const progress = clamp((r.s - r.sHang) / Math.max(1, r.cTotal - r.sHang), 0, 1);
        const targetSpeed = r.burstActive ? r.vCruise * (0.86 + 0.30 * progress) : 0;
        r.v += (targetSpeed - r.v) * Math.min(1, dt * 4.2);
        r.s = Math.min(r.cTotal, r.s + r.v * dt);

        const stretchTarget = r.burstActive ? clamp(r.v / Math.max(1e-5, r.vCruise), 0, 1) : 0;
        r.stretch += (stretchTarget - r.stretch) * Math.min(1, dt * 5.0);

        const sizeGrow = 1 + 0.20 * progress;
        // Stretch taller when sliding, relax back to plump drop when stopped
        sx = sizeGrow * (1.02 - 0.10 * r.stretch);
        sy = sizeGrow * (0.97 + 0.21 * r.stretch);

        if (r.s >= r.cTotal) {
          r.phase = "fade";
          r.fadeT = 0;
        }
      } else {
        r.fadeT += dt;
        const sizeGrow = 1.20;
        sx = sizeGrow * 1.02;
        sy = sizeGrow * 0.97;
        headOpacity = clamp(1 - r.fadeT / 0.45, 0, 1);
        // Trail stays ~3 seconds, then fades evenly over ~3 seconds (opacity only)
        trailOpacity = r.fadeT <= 3.0 ? 1 : clamp(1 - (r.fadeT - 3.0) / 3.0, 0, 1);
        if (r.fadeT >= 6.0) {
          r.groupEl.remove();
          return false;
        }
      }

      const pt = sampleSpine(r.spine, r.s);
      const targetAngle = clamp(Math.atan2(pt.ty, pt.tx) * (180 / Math.PI) - 90, -28, 28);
      r.angle += (targetAngle - r.angle) * Math.min(1, dt * 6.5);

      r.centerPathEl.setAttribute("stroke-dashoffset", (r.cTotal + 12 - r.s).toFixed(2));
      r.leftPathEl.setAttribute("stroke-dashoffset", (r.lTotal + 12 - pt.lS).toFixed(2));
      r.rightPathEl.setAttribute("stroke-dashoffset", (r.rTotal + 12 - pt.rS).toFixed(2));

      r.trailGroupEl.setAttribute("opacity", trailOpacity.toFixed(3));
      r.headGroupEl.setAttribute("opacity", headOpacity.toFixed(3));
      r.headGroupEl.setAttribute(
        "transform",
        `translate(${(pt.x + trembleX).toFixed(2)} ${pt.y.toFixed(2)}) rotate(${(r.angle + trembleRot).toFixed(2)}) scale(${sx.toFixed(3)} ${sy.toFixed(3)})`
      );

      return true;
    };

    const tick = (now: number) => {
      if (isPaused()) {
        rafId = null;
        return;
      }
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      for (let i = runs.length - 1; i >= 0; i--) {
        if (!stepAndRenderRun(runs[i], dt)) {
          runs.splice(i, 1);
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const updatePausedState = () => {
      const paused = isPaused();
      layer.classList.toggle("lq-paused", paused);
      if (paused) {
        clearSpawnTimer();
        if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
      } else {
        if (rafId === null) {
          lastTime = performance.now();
          rafId = window.requestAnimationFrame(tick);
        }
        if (spawnTimer === null) {
          scheduleSpawn(runs.length === 0 ? rand(600, 1200) : rand(4500, 8000));
        }
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]) {
          isVisible = entries[0].isIntersecting;
          updatePausedState();
        }
      },
      { threshold: 0.05 }
    );
    io.observe(card);

    const onVisibilityChange = () => {
      isTabHidden = document.hidden;
      updatePausedState();
    };
    const onReducedMotionChange = () => {
      updatePausedState();
      if (reducedMq.matches) {
        runs.forEach((r) => r.groupEl.remove());
        runs.splice(0, runs.length);
        svg.remove();
      }
    };

    document.addEventListener("visibilitychange", onVisibilityChange);
    reducedMq.addEventListener?.("change", onReducedMotionChange);
    updatePausedState();

    const createRipple = (clientX: number, clientY: number) => {
      if (disposed || reducedMq.matches) return;
      const rect = card.getBoundingClientRect();
      const el = document.createElement("span");
      el.className = "lq-ripple";
      el.style.left = `${clientX - rect.left}px`;
      el.style.top = `${clientY - rect.top}px`;
      el.addEventListener("animationend", () => el.remove(), { once: true });
      const safetyId = window.setTimeout(() => {
        fallbackTimers.delete(safetyId);
        el.remove();
      }, 1000);
      fallbackTimers.add(safetyId);
      layer.appendChild(el);
    };

    const onPointerEnter = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      createRipple(e.clientX, e.clientY);
    };
    const onPointerDown = (e: PointerEvent) => {
      createRipple(e.clientX, e.clientY);
    };

    card.addEventListener("pointerenter", onPointerEnter);
    card.addEventListener("pointerdown", onPointerDown);

    return () => {
      disposed = true;
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      reducedMq.removeEventListener?.("change", onReducedMotionChange);
      clearSpawnTimer();
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      fallbackTimers.forEach((id) => window.clearTimeout(id));
      fallbackTimers.clear();
      card.removeEventListener("pointerenter", onPointerEnter);
      card.removeEventListener("pointerdown", onPointerDown);
      runs.forEach((r) => r.groupEl.remove());
      runs.splice(0, runs.length);
      layer.querySelectorAll(".lq-svg, .lq-ripple").forEach((node) => node.remove());
    };
  }, []);

  return (
    <div className="flow-showcase-container">
      {/* ── 1. STACKED CARDS SHOWCASE (Sticky Stage) ── */}
      <section id="sub-categories" ref={trackRef} className="flow-track">
        <div className="flow-stage">
          {/* ===== fixed UI chrome ===== */}
          <div className="flow-chrome">
            {/* Left Icon Dock */}
            <nav className="flow-dock" aria-label={navAriaLabel}>
              {cards.map((card, idx) => (
                <button
                  key={card.id}
                  type="button"
                  data-tip={card.dockTip}
                  aria-label={card.dockTip}
                  className={activeCard === idx ? "on" : ""}
                  onClick={() => scrollToCard(idx)}
                >
                  {renderDockIcon(card)}
                </button>
              ))}
            </nav>

            {/* Right Progress Line */}
            <div className="flow-progress" aria-hidden="true">
              <i ref={progRef} />
            </div>

            {/* Bottom Center Floating Bar */}
            <div ref={barRef} className="flow-bar">
              <span>{bottomBarText}</span>
              <Link href={bottomBarCtaHref}>
                {bottomBarCtaText}
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
            </div>
          </div>

          {/* ===== Stacked Cards ===== */}
          {cards.map((card, i) => (
            <article
              key={card.id}
              ref={(el) => {
                panelRefs.current[i] = el;
              }}
              className="flow-panel"
              style={{ zIndex: 10 + i }}
            >
              <div
                ref={card.id === "liquid" ? liquidCardRef : undefined}
                className="flow-card"
                style={{ backgroundColor: card.bgColor }}
                data-card-03={card.num === "(03)" ? "true" : undefined}
                data-card-liquid={card.id === "liquid" ? "true" : undefined}
              >
                {card.id === "liquid" && (
                  <div
                    ref={liquidLayerRef}
                    className="lq-layer"
                    aria-hidden="true"
                  />
                )}
                <h2>{card.title}</h2>
                <div className="flow-num">{card.num}</div>
                <p className="flow-desc">{card.desc}</p>

                {/* Bottom-left meta (flush with title and desc left padding) */}
                <div className="flow-meta">
                  <div>
                    <b>{card.label}</b>
                    <span>{card.sublabel}</span>
                  </div>
                </div>

                {/* Bottom-right side */}
                <div className="flow-side">
                  <div className="flow-thumbs">
                    {card.thumbs.map((thumb, tIdx) => (
                      <div key={tIdx} className="flow-thumb">
                        <Image
                          src={thumb.src}
                          alt={thumb.alt}
                          width={200}
                          height={150}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                  </div>

                  <Link href={card.btnHref} className="flow-btn">
                    {card.btnText}
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ── 2. CLOSING CTA SECTION (Min-height, content decides height, generous bottom padding) ── */}
      <section className="flow-trusted-section" aria-label="Expert Guidance & Technical Support">
        <div className="flow-trusted-wrap">
          {/* Centered Heading, Paragraph & Buttons */}
          <div className="flow-trusted-header">
            <h2 className="flow-trusted-title">{closing.title}</h2>
            <p className="flow-trusted-sub">{closing.subtitle}</p>

            <div className="flow-trusted-actions">
              <Link href={closing.primaryCtaHref} className="flow-cta-red">
                {closing.primaryCtaText}
                <svg
                  className="w-3.5 h-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
              <Link href={closing.secondaryCtaHref} className="flow-cta-white">
                {closing.secondaryCtaText}
                <svg
                  className="w-3.5 h-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
            </div>
          </div>

          {/* Row of Stat Cards Centered Under the Buttons (At least 56px gap) */}
          <div className="flow-cards-fan" role="region" aria-label="Company Statistics and Accreditations">
            {statCards.map((fc, k) => {
              const isTapped = tappedCard === k;
              return (
                <div
                  key={k}
                  tabIndex={0}
                  role="button"
                  aria-pressed={isTapped}
                  onClick={(e) => {
                    e.stopPropagation();
                    setTappedCard((prev) => (prev === k ? null : k));
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setTappedCard((prev) => (prev === k ? null : k));
                    }
                  }}
                  className={`flow-fan-card ${fc.dark ? "dark" : ""} ${fc.cert ? "cert" : ""} ${isTapped ? "active-tap" : ""}`}
                  style={{
                    "--rot": `${FAN_POSES[k % FAN_POSES.length].r}deg`,
                    "--ty": `${FAN_POSES[k % FAN_POSES.length].y}px`,
                    zIndex: isTapped ? 30 : k + 1,
                  } as React.CSSProperties}
                >
                  {fc.cert ? (
                    <>
                      <div className="flow-seal">
                        <i>ISO<br />9001</i>
                      </div>
                      <div className="flow-lab">CERTIFIED QUALITY</div>
                    </>
                  ) : (
                    <>
                      <div className="flow-big">{fc.big}</div>
                      <div className="flow-lab">{fc.label}</div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <style
        dangerouslySetInnerHTML={{
          __html: `
        :root, .flow-track {
          --nav-h: 110px;
        }

        .flow-showcase-container {
          position: relative;
          width: 100%;
          background: #ffffff;
          margin: 0;
          padding: 0;
        }

        /* ---------- Scroll Track ---------- */
        .flow-track {
          position: relative;
          height: ${Math.max(300, cards.length * 115)}vh;
          background: #ffffff;
          scroll-margin-top: var(--nav-h);
        }
        .flow-stage {
          position: sticky;
          top: var(--nav-h);
          height: calc(100vh - var(--nav-h));
          overflow: hidden;
          background: #ffffff;
          perspective: 1700px;
          perspective-origin: 50% 40%;
        }

        /* ---------- fixed UI chrome ---------- */
        .flow-chrome {
          position: absolute;
          inset: 0;
          z-index: 50;
          pointer-events: none;
        }
        .flow-chrome > * {
          pointer-events: auto;
        }

        .flow-dock {
          position: absolute;
          left: 26px;
          top: 50%;
          transform: translateY(-50%);
          display: flex;
          flex-direction: column;
          gap: 12px;
          background: rgba(255, 255, 255, 0.6);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          padding: 10px;
          border-radius: 20px;
          box-shadow: 0 14px 34px -14px rgba(0, 0, 0, 0.25);
          z-index: 55;
        }
        .flow-dock button {
          width: 46px;
          height: 46px;
          border: none;
          border-radius: 14px;
          cursor: pointer;
          background: transparent;
          color: #6a6764;
          display: grid;
          place-items: center;
          transition: background 0.25s, color 0.25s, transform 0.25s;
          position: relative;
        }
        .flow-dock button svg {
          width: 20px;
          height: 20px;
        }
        @media (any-hover: hover) {
          .flow-dock button:hover {
            transform: scale(1.08);
          }

          .flow-dock button:hover::after {
            opacity: 1;
            transform: translateY(-50%) translateX(0);
          }
        }

        .flow-dock button:focus-visible {
          outline: 2px solid #8a302f;
          outline-offset: 2px;
        }

        .flow-dock button:focus-visible::after {
          opacity: 1;
          transform: translateY(-50%) translateX(0);
        }

        .flow-dock button:active {
          transform: scale(0.95);
        }

        .flow-bar {
          position: absolute;
          left: 50%;
          bottom: 22px;
          transform: translateX(-50%);
          display: flex;
          align-items: center;
          gap: 18px;
          background: rgba(255, 255, 255, 0.85);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          padding: 7px 7px 7px 22px;
          border-radius: 999px;
          box-shadow: 0 14px 34px -12px rgba(0, 0, 0, 0.25);
          font-size: 13px;
          color: #5a5754;
          font-weight: 500;
          white-space: nowrap;
          font-family: var(--font-body, "Inter", sans-serif);
          border: 1px solid rgba(255, 255, 255, 0.6);
          transition: opacity 0.25s;
        }
        .flow-bar a {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: linear-gradient(100deg, #a31b1b, #6e1515);
          color: #ffffff;
          text-decoration: none;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          padding: 10px 18px;
          border-radius: 999px;
          box-shadow: 0 8px 16px -4px rgba(139, 30, 30, 0.4);
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .flow-bar a:hover,
        .flow-bar a:focus-visible {
          transform: translateY(-1px);
          box-shadow: 0 12px 20px -4px rgba(139, 30, 30, 0.5);
        }

        .flow-bar a:active {
          transform: scale(0.98);
        }
        .flow-bar a svg {
          width: 14px;
          height: 14px;
        }

        .flow-progress {
          position: absolute;
          right: 24px;
          top: 50%;
          transform: translateY(-50%);
          width: 3px;
          height: 120px;
          border-radius: 3px;
          background: rgba(0, 0, 0, 0.1);
          overflow: hidden;
        }
        .flow-progress i {
          display: block;
          width: 100%;
          height: 0;
          background: #8b1e1e;
          border-radius: 3px;
          transition: height 0.05s linear;
        }

        /* ---------- panels ---------- */
        .flow-panel {
          position: absolute;
          left: 50%;
          top: 50%;
          width: min(1120px, calc(100vw - 240px));
          height: min(66vh, 640px);
          margin-left: calc(min(1120px, calc(100vw - 240px)) / -2);
          margin-top: calc(min(66vh, 640px) / -2 - 10px);
          border-radius: 22px;
          transform-origin: 50% 100%;
          will-change: transform, opacity;
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
        }
        .flow-panel:not(:first-child) {
          visibility: hidden;
        }
        .flow-card {
          color: #ffffff;
          padding: 40px 46px 36px;
          display: grid;
          grid-template-columns: 1.05fr 1fr;
          grid-template-rows: auto 1fr auto;
          column-gap: 40px;
          box-shadow: 0 40px 80px -30px rgba(0, 0, 0, 0.45), 0 2px 0 rgba(255, 255, 255, 0.18) inset;
          overflow: hidden;
          height: 100%;
          border-radius: 22px;
          position: relative;
          box-sizing: border-box;
        }
        .flow-card[data-card-03="true"] {
          background-color: var(--card-03-color, #1F6F6B);
          background-image: var(--card-03-bg, linear-gradient(135deg, #2E8A85 0%, var(--card-03-color, #1F6F6B) 35%, #175A57 100%));
          box-shadow: 0 40px 80px -30px var(--card-03-shadow, rgba(15, 63, 61, 0.30)), 0 2px 0 var(--card-03-border-top, rgba(255, 255, 255, 0.18)) inset;
        }
        .flow-card[data-card-03="true"] .flow-thumb {
          background: var(--card-03-tile-bg, #0F3F3D);
        }
        .flow-card::before {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: inherit;
          pointer-events: none;
          background: radial-gradient(90% 70% at 15% 0%, rgba(255, 255, 255, 0.14), transparent 60%);
        }

        /* Water-drop glass overlay strictly for card 01 ("liquid") */
        .flow-card[data-card-liquid="true"] {
          isolation: isolate;
        }
        .flow-card[data-card-liquid="true"] > :not(.lq-layer):not(.flow-num) {
          position: relative;
          z-index: 1;
        }
        .flow-card[data-card-liquid="true"] > .flow-num {
          z-index: 1;
        }
        .lq-layer {
          position: absolute;
          inset: 0;
          border-radius: inherit;
          overflow: hidden;
          pointer-events: none;
          z-index: 0;
        }
        /* Non-repeating realistic water droplets + vertical wet streaks overlay */
        .lq-layer::before {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: inherit;
          pointer-events: none;
          background-image: url("/images/liquid-droplets-overlay.webp");
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          opacity: 0.96;
        }
        /* Slow gentle shimmer drifting across the card */
        .lq-layer::after {
          content: "";
          position: absolute;
          inset: 0;
          left: -60%;
          width: 220%;
          border-radius: inherit;
          pointer-events: none;
          background: linear-gradient(
            115deg,
            transparent 38%,
            rgba(255, 255, 255, 0.10) 50%,
            transparent 62%
          );
          will-change: transform, opacity;
          animation: lq-shimmer 8s linear infinite;
        }
        @keyframes lq-shimmer {
          0% {
            transform: translate3d(-45%, 0, 0);
            opacity: 0.7;
          }
          50% {
            opacity: 1;
          }
          100% {
            transform: translate3d(45%, 0, 0);
            opacity: 0.7;
          }
        }
        .lq-layer.lq-paused::after,
        .lq-layer.lq-paused .lq-ripple {
          animation-play-state: paused;
        }
        .lq-svg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          overflow: hidden;
        }
        .lq-ripple {
          position: absolute;
          width: 20px;
          height: 20px;
          margin: -10px 0 0 -10px;
          border-radius: 50%;
          border: 2px solid rgba(255, 255, 255, 0.55);
          opacity: 0.85;
          will-change: transform, opacity;
          animation: lq-ripple 0.8s ease-out forwards;
        }
        @keyframes lq-ripple {
          0% {
            transform: scale(0.8);
            opacity: 0.85;
          }
          100% {
            transform: scale(10);
            opacity: 0;
          }
        }

        .flow-card h2 {
          grid-column: 1;
          grid-row: 1;
          font-family: var(--font-heading, "Sora", sans-serif);
          font-weight: 600;
          font-size: clamp(28px, 3.6vw, 48px);
          letter-spacing: -0.035em;
          line-height: 1.04;
          max-width: 560px;
          color: #ffffff;
        }
        .flow-num {
          grid-column: 2;
          grid-row: 1;
          justify-self: end;
          font-family: var(--font-heading, "Sora", sans-serif);
          font-size: 15px;
          font-weight: 500;
          opacity: 0.55;
          letter-spacing: 0.02em;
          color: #ffffff;
        }
        .flow-desc {
          grid-column: 1;
          grid-row: 2;
          align-self: start;
          margin-top: 16px;
          font-family: var(--font-body, "Inter", sans-serif);
          font-size: clamp(12.5px, 1.05vw, 14.5px);
          line-height: 1.65;
          opacity: 0.82;
          max-width: 430px;
          color: #ffffff;
        }
        .flow-meta {
          grid-column: 1;
          grid-row: 3;
          align-self: end;
        }
        .flow-meta b {
          display: block;
          font-size: 13px;
          font-weight: 700;
          color: #ffffff;
          font-family: var(--font-heading, "Sora", sans-serif);
        }
        .flow-meta span {
          display: block;
          font-size: 11px;
          opacity: 0.75;
          color: #ffffff;
          font-family: var(--font-body, "Inter", sans-serif);
          margin-top: 2px;
        }

        .flow-side {
          grid-column: 2;
          grid-row: 2 / 4;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          align-items: flex-end;
          gap: 22px;
        }
        .flow-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #ffffff;
          color: #171717;
          text-decoration: none;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          padding: 12px 18px;
          border-radius: 10px;
          box-shadow: 0 12px 24px -10px rgba(0, 0, 0, 0.45);
          transition: transform 0.2s, box-shadow 0.2s;
          font-family: var(--font-body, "Inter", sans-serif);
        }
        .flow-btn:hover,
        .flow-btn:focus-visible {
          transform: translateY(-2px);
          box-shadow: 0 16px 28px -10px rgba(0, 0, 0, 0.55);
        }
        .flow-btn:active {
          transform: scale(0.98);
        }
        .flow-btn svg {
          width: 12px;
          height: 12px;
        }

        .flow-thumbs {
          display: flex;
          gap: 12px;
          width: 100%;
          justify-content: flex-end;
        }
        .flow-thumb {
          flex: 1;
          max-width: 190px;
          aspect-ratio: 4 / 3;
          border-radius: 12px;
          overflow: hidden;
          background: rgba(0, 0, 0, 0.3);
          border: 3px solid rgba(255, 255, 255, 0.92);
          box-shadow: 0 18px 30px -14px rgba(0, 0, 0, 0.6);
          transition: transform 0.35s cubic-bezier(0.22, 0.8, 0.2, 1), box-shadow 0.25s ease;
        }
        .flow-thumb:nth-child(1) {
          transform: rotate(-2.5deg);
        }
        .flow-thumb:nth-child(2) {
          transform: translateY(-8px) rotate(1deg);
        }
        .flow-thumb:nth-child(3) {
          transform: rotate(3deg);
        }
        @media (any-hover: hover) {
          .flow-thumb:hover {
            transform: translateY(-8px) rotate(0deg) scale(1.05);
          }
        }

        /* ---------- CLOSING "TRUSTED" SECTION (EXTENDED, MIN-HEIGHT, SEAMLESS) ---------- */
        .flow-trusted-section {
          position: relative;
          width: 100%;
          background: #ffffff;
          min-height: calc(100vh - var(--nav-h));
          scroll-margin-top: var(--nav-h);
          padding-top: calc(var(--nav-h) + clamp(24px, 4vh, 48px));
          padding-bottom: clamp(120px, 16vh, 200px);
          margin: 0;
          overflow-x: clip;
          overflow-y: visible;
          box-sizing: border-box;
        }
        .flow-trusted-wrap {
          width: 100%;
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          padding: 0 24px;
          box-sizing: border-box;
        }
        .flow-trusted-header {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          max-width: 900px;
          width: 100%;
        }
        .flow-trusted-title {
          font-family: var(--font-heading, "Sora", sans-serif);
          font-weight: 600;
          font-size: clamp(34px, 4.6vw, 64px);
          letter-spacing: -0.04em;
          line-height: 1.05;
          color: #171717;
          text-align: center;
          max-width: 900px;
          margin: 0 auto;
        }
        .flow-trusted-title span {
          color: #9b9794;
        }
        .flow-trusted-sub {
          font-family: var(--font-body, "Inter", sans-serif);
          font-size: 15px;
          color: #6a6764;
          line-height: 1.6;
          max-width: 580px;
          margin: 18px auto 0;
          text-align: center;
        }
        .flow-trusted-actions {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 16px;
          margin-top: 28px;
        }
        .flow-cta-red {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: linear-gradient(100deg, #a31b1b, #6e1515);
          color: #ffffff;
          text-decoration: none;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          padding: 14px 24px;
          border-radius: 999px;
          box-shadow: 0 14px 28px -8px rgba(139, 30, 30, 0.45);
          transition: transform 0.2s, box-shadow 0.2s;
          font-family: var(--font-body, "Inter", sans-serif);
        }
        .flow-cta-red:hover,
        .flow-cta-red:focus-visible {
          transform: translateY(-2px);
          box-shadow: 0 18px 34px -8px rgba(139, 30, 30, 0.55);
        }
        .flow-cta-red:active {
          transform: scale(0.98);
        }
        .flow-cta-white {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #ffffff;
          color: #171717;
          text-decoration: none;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          padding: 14px 24px;
          border-radius: 999px;
          border: 1px solid #cfccc9;
          box-shadow: 0 8px 20px -8px rgba(0, 0, 0, 0.15);
          transition: transform 0.2s, box-shadow 0.2s, border-color 0.2s;
          font-family: var(--font-body, "Inter", sans-serif);
        }
        .flow-cta-white:hover,
        .flow-cta-white:focus-visible {
          transform: translateY(-2px);
          border-color: #a31b1b;
        }
        .flow-cta-white:active {
          transform: scale(0.98);
        }

        /* ---------- Stat Cards Fan (At least 56px gap from buttons, full visibility) ---------- */
        .flow-cards-fan {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-top: clamp(56px, 7.5vh, 80px);
          padding-top: 32px; /* space for hanging string and pin */
          padding-bottom: 24px; /* padding so card swing & shadow are never cut */
          width: 100%;
        }
        .flow-fan-card {
          position: relative;
          width: 215px;
          padding: 24px 20px 22px;
          border-radius: 20px;
          background: #ffffff;
          color: #171717;
          box-shadow: 0 18px 40px -18px rgba(0, 0, 0, 0.25);
          border-top: 5px solid #8b2a2a;
          transform-origin: top center;
          transform: translateY(var(--ty, 0px)) rotate(var(--rot, 0deg));
          transition: transform 0.5s cubic-bezier(0.22, 0.8, 0.2, 1), box-shadow 0.3s ease;
          cursor: pointer;
          outline: none;
          user-select: none;
        }
        .flow-fan-card:not(:first-child) {
          margin-left: -48px;
        }

        /* String (::before) and Pin (::after) - shown only on hover/focus/tap */
        .flow-fan-card::before {
          content: "";
          position: absolute;
          left: 50%;
          top: -24px;
          width: 1px;
          height: 24px;
          background: #b5b2af;
          transform: translateX(-50%);
          opacity: 0;
          transition: opacity 0.2s ease;
          pointer-events: none;
          z-index: 25;
        }
        .flow-fan-card::after {
          content: "";
          position: absolute;
          left: 50%;
          top: -5px;
          width: 14px;
          height: 10px;
          background: #cfccc9;
          border: 1px solid #b5b2af;
          border-radius: 3px;
          transform: translateX(-50%);
          opacity: 0;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12);
          transition: opacity 0.2s ease;
          pointer-events: none;
          z-index: 26;
        }
        .flow-fan-card:hover::before,
        .flow-fan-card:hover::after,
        .flow-fan-card:focus-visible::before,
        .flow-fan-card:focus-visible::after,
        .flow-fan-card.active-tap::before,
        .flow-fan-card.active-tap::after {
          opacity: 1;
        }

        /* Hover, Focus, Tap active state */
        .flow-fan-card:hover,
        .flow-fan-card:focus-visible,
        .flow-fan-card.active-tap {
          z-index: 30 !important;
          box-shadow: 0 28px 50px -14px rgba(0, 0, 0, 0.35);
          animation: cardSwing 0.9s ease forwards;
        }

        @keyframes cardSwing {
          0% {
            transform: translateY(-24px) scale(1.06) rotate(0deg);
          }
          28% {
            transform: translateY(-24px) scale(1.06) rotate(3deg);
          }
          65% {
            transform: translateY(-24px) scale(1.06) rotate(-2deg);
          }
          100% {
            transform: translateY(-24px) scale(1.06) rotate(0deg);
          }
        }

        .flow-fan-card .flow-big {
          font-family: var(--font-heading, "Sora", sans-serif);
          font-weight: 700;
          font-size: clamp(34px, 3.2vw, 48px);
          letter-spacing: -0.04em;
          color: #8b1e1e;
          line-height: 1;
          text-align: center;
        }
        .flow-fan-card .flow-lab {
          margin-top: 10px;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #4f4c49;
          font-family: var(--font-body, "Inter", sans-serif);
          text-align: center;
        }
        .flow-fan-card.dark {
          background: #2b2826;
          color: #ffffff;
          border-top-color: #c25757;
        }
        .flow-fan-card.dark .flow-big {
          color: #ffffff;
        }
        .flow-fan-card.dark .flow-lab {
          color: #d7d3cf;
        }
        .flow-fan-card.cert {
          background: #f8f6f3;
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .flow-seal {
          width: 54px;
          height: 54px;
          border-radius: 50%;
          margin-bottom: 10px;
          background: repeating-conic-gradient(#d11f26 0 10deg, #b5191f 10deg 20deg);
          display: grid;
          place-items: center;
        }
        .flow-seal i {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: #ffffff;
          display: grid;
          place-items: center;
          font-style: normal;
          font-size: 8.5px;
          font-weight: 800;
          color: #b5191f;
          text-align: center;
          line-height: 1.1;
        }

        /* Reduced motion preference: keep non-motion shadow/border highlight */
        @media (prefers-reduced-motion: reduce) {
          .flow-fan-card:hover,
          .flow-fan-card:focus-visible,
          .flow-fan-card.active-tap {
            animation: none !important;
            transform: rotate(var(--rot, 0deg)) !important;
            box-shadow: 0 28px 50px -14px rgba(0, 0, 0, 0.35), 0 0 0 2px #8a302f;
          }
        }

        /* Responsive styles */
        @media (max-width: 1024px) {
          .flow-dock {
            display: none !important;
          }
          .flow-panel {
            width: min(920px, calc(100vw - 96px));
            margin-left: calc(min(920px, calc(100vw - 96px)) / -2);
            height: min(620px, 64vh);
            margin-top: calc(min(620px, 64vh) / -2 - 10px);
          }
        }

        @media (max-width: 900px) {
          :root, .flow-track {
            --nav-h: 80px;
          }
          .flow-panel {
            width: min(640px, calc(100vw - 48px));
            margin-left: calc(min(640px, calc(100vw - 48px)) / -2);
            height: min(640px, 70vh);
            margin-top: calc(min(640px, 70vh) / -2);
          }
          .flow-card {
            grid-template-columns: 1fr;
            grid-template-rows: auto auto 1fr auto;
            padding: 28px 28px 26px;
            column-gap: 0;
            row-gap: 12px;
          }
          .flow-card h2 {
            grid-column: 1;
            font-size: 26px;
          }
          .flow-num {
            grid-column: 1;
            grid-row: 1;
            position: absolute;
            top: 26px;
            right: 22px;
          }
          .flow-desc {
            grid-row: 2;
            font-size: 12.5px;
            margin-top: 10px;
          }
          .flow-meta {
            grid-row: 4;
            margin-top: 14px;
          }
          .flow-side {
            grid-column: 1;
            grid-row: 3;
            align-items: flex-start;
            justify-content: flex-end;
            gap: 14px;
          }
          .flow-thumbs {
            justify-content: flex-start;
            gap: 10px;
          }
          .flow-thumb {
            max-width: 160px;
          }
          .flow-bar {
            display: none !important;
          }
          .flow-progress {
            display: none !important;
          }
          .flow-trusted-section {
            padding-top: calc(var(--nav-h) + 28px);
            padding-bottom: clamp(100px, 14vh, 160px);
          }
          .flow-trusted-title {
            font-size: clamp(26px, 6.5vw, 36px);
          }
          .flow-trusted-sub {
            font-size: 13.5px;
            margin-top: 14px;
          }
          .flow-cards-fan {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            gap: 16px 12px;
            max-width: 340px;
            margin-top: 36px;
            padding-top: 26px;
          }
          .flow-fan-card {
            width: 150px;
            padding: 16px 12px 14px;
            border-radius: 16px;
            margin-left: 0 !important;
            transform: translateY(var(--ty, 0px)) rotate(calc(var(--rot, 0deg) * 0.4));
          }
          .flow-fan-card:not(:first-child) {
            margin-left: 0 !important;
          }
          .flow-fan-card .flow-big {
            font-size: 26px;
          }
          .flow-fan-card .flow-lab {
            font-size: 9px;
          }
          .flow-seal {
            width: 44px;
            height: 44px;
            margin-bottom: 6px;
          }
          .flow-seal i {
            width: 32px;
            height: 32px;
            font-size: 7.5px;
          }
        }

        @media (max-width: 768px) {
          .flow-showcase-container,
          .flow-track,
          .flow-stage,
          .flow-chrome {
            overflow: visible;
          }
          .flow-track {
            height: auto;
          }
          .flow-stage {
            position: relative;
            top: auto;
            height: auto;
            perspective: none;
            perspective-origin: initial;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 80px;
            padding: 16px 16px 96px;
          }
          .flow-chrome {
            position: absolute;
            inset: 0;
            display: block;
          }
          .flow-panel {
            position: sticky;
            top: 96px;
            left: auto;
            right: auto;
            bottom: auto;
            width: 100%;
            max-width: 540px;
            margin-left: auto;
            margin-right: auto;
            height: auto;
            min-height: 0;
            margin-top: 0;
            margin-bottom: 0;
            transform-origin: top center;
            will-change: transform, opacity;
            transform: translateZ(0);
            backface-visibility: visible;
            -webkit-backface-visibility: visible;
            visibility: visible !important;
          }
          .flow-card {
            width: 100%;
            aspect-ratio: auto;
            height: auto;
            min-height: auto;
            overflow: hidden;
            display: grid;
            grid-template-columns: 1fr;
            grid-template-rows: auto auto auto auto;
            row-gap: 16px;
            align-content: start;
            padding: 24px 20px 22px;
          }
          .flow-card h2 {
            grid-column: 1;
            grid-row: 1;
            margin: 0;
            padding-right: 40px;
          }
          .flow-num {
            top: 20px;
            right: 18px;
          }
          .flow-desc {
            grid-column: 1;
            grid-row: 2;
            margin-top: 0;
            max-width: 100%;
          }
          .flow-side {
            grid-column: 1;
            grid-row: 3;
            width: 100%;
            display: flex;
            flex-direction: column;
            justify-content: flex-start;
            align-items: stretch;
            gap: 16px;
          }
          .flow-thumbs {
            width: 100%;
            display: flex;
            flex-wrap: nowrap;
            justify-content: space-between;
            align-items: stretch;
            gap: 8px;
          }
          .flow-thumb {
            flex: 1 1 0;
            min-width: 0;
            max-width: none;
            width: auto;
          }
          .flow-thumb:nth-child(2) {
            transform: translateY(-4px) rotate(1deg);
          }
          .flow-btn {
            width: 100%;
            justify-content: center;
            box-sizing: border-box;
          }
          .flow-meta {
            grid-column: 1;
            grid-row: 4;
            align-self: start;
            margin-top: 0;
            width: 100%;
          }
        }

        @media (max-width: 640px) {
          .flow-trusted-actions {
            flex-direction: column;
            width: 100%;
            gap: 12px;
          }
          .flow-cta-red,
          .flow-cta-white {
            width: 100%;
            max-width: 320px;
            justify-content: center;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .flow-thumb {
            transition-property: box-shadow, opacity, border-color;
            transition-duration: 120ms;
          }
          .flow-panel {
            transform: none !important;
            opacity: 1 !important;
          }
          .lq-layer::after,
          .lq-svg,
          .lq-ripple {
            animation: none !important;
            display: none !important;
          }
        }
      `,
        }}
      />
    </div>
  );
}
