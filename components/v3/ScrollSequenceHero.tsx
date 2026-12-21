"use client";

import React, { useEffect, useRef, useState, useCallback, useMemo } from "react";
import Link from "next/link";

// ── Shared Frame Count Constants ─────────────────────────────────────────────
export const TOTAL_FRAMES = 300;
export const MOBILE_TOTAL_FRAMES = 300;

// ── Tunable Hero Scroll & Release Constants ─────────────────────────────────
// Phase A (80%): 3 equal stages (frames 1–240 of 300)
// Phase B (20%): cinematic tail scrub (frames 241–300 of 300)
// Phase C: hero stays pinned on final frame while #about rises 100% over hero
export const DESKTOP_SCROLL_VH = 375; // 100vh per stage × 3 + 75vh tail
export const MOBILE_SCROLL_SVH = 480; // 130svh per stage × 3 + 90svh tail
export const RELEASE_ZONE_VH = 100;

export const PHASE_A_END = 0.8;
export const STAGE_SPAN = PHASE_A_END / 3; // 0.266666... per stage

export type ProgressRange = readonly [number, number, number, number];

// Map local stage-relative window fractions [0..1] to global normalized progress [0..1]
function stageRange(stageIndex: 0 | 1 | 2, local: ProgressRange): ProgressRange {
  const start = stageIndex * STAGE_SPAN;
  return [
    start + local[0] * STAGE_SPAN,
    start + local[1] * STAGE_SPAN,
    start + local[2] * STAGE_SPAN,
    start + local[3] * STAGE_SPAN,
  ] as const;
}

// ── Single Normalized Progress Timeline Table (Single Source of Truth) ───────
// Format: [fadeInStart, fullyVisible, fadeOutStart, gone] in normalized progress (0 to 1)
// Phase A (0.000–0.800) split equally into 3 stages (0.2667 each):
//   Stage 1: 0.0000 – 0.2667 (frames 1–80 of 300; gone cleanly by frame 80)
//   Stage 2: 0.2667 – 0.5333 (frames 81–160 of 300; all Stage 2 cards fully visible by frame 92 = 0.3067)
//   Stage 3: 0.5333 – 0.8000 (frames 161–240 of 300)
// Phase B (0.800–1.000): continuous tail scrub (frames 241–300 of 300), no new cards
export const TIMELINE = {
  stage1: {
    // Pure fractions of progress: cards stay full 1–36, then exit sequentially 37–50, 51–64, 65–78
    slider: [0.00, 0.00, 36 / 300, 49 / 300] as ProgressRange,
    stats: [0.00, 0.00, 50 / 300, 63 / 300] as ProgressRange,
    panel: [0.00, 0.00, 64 / 300, 77 / 300] as ProgressRange,
  },
  stage2: {
    panel: stageRange(1, [0.00, 0.13, 0.88, 1.00]),
    card1: stageRange(1, [0.00, 0.13, 0.88, 1.00]),
    card2: stageRange(1, [0.00, 0.13, 0.88, 1.00]),
    card3: stageRange(1, [0.00, 0.13, 0.88, 1.00]),
  },
  stage3: {
    panel: stageRange(2, [0.00, 0.15, 0.90, 1.00]),
    endCtas: [0.88, 0.93, 2, 2] as const, // Existing CTA row stays visible through frame 300 & release
  },
};

export const MOBILE_TIMELINE = {
  stage1_slider: [0.00, 0.00, 36 / 300, 49 / 300] as ProgressRange,
  stage1_stats: [0.00, 0.00, 50 / 300, 63 / 300] as ProgressRange,
  stage1_topPanel: [0.00, 0.00, 64 / 300, 77 / 300] as ProgressRange,
  stage2_topPanel: stageRange(1, [0.00, 0.13, 0.88, 1.00]),
  stage2_cardDeck: stageRange(1, [0.00, 0.13, 0.88, 1.00]),
  stage3_topPanel: stageRange(2, [0.00, 0.15, 0.90, 1.00]),
  stage3_endPoster: [0.86, 0.91, 2, 2] as const,
  stage3_endCtas: [0.86, 0.91, 2, 2] as const,
};

// ── Math & Easing Helpers ───────────────────────────────────────────────────
function clamp(val: number, min = 0, max = 1) {
  return Math.max(min, Math.min(max, val));
}

export interface CardMotion {
  opacity: number;
  x: number;
  y: number;
  scale: number;
  visible: boolean;
}

export interface ExitMotionOptions {
  exitX?: number;
  exitY?: number;
  exitScale?: number;
}

// Pure function computing opacity, translate and scale for any normalized progress (0..1)
export function getCardMotion(
  progress: number,
  range: ProgressRange,
  slideDistance = 24,
  exitOptions?: ExitMotionOptions
): CardMotion {
  const [inStart, inFull, outStart, outGone] = range;
  const exitX = exitOptions?.exitX ?? 0;
  const exitY = exitOptions?.exitY ?? -Math.round(slideDistance * 0.6);
  const exitScale = exitOptions?.exitScale ?? 1;

  // 1. Before entrance
  if (progress < inStart) {
    return { opacity: 0, x: 0, y: slideDistance, scale: 1, visible: false };
  }
  // 2. Fading in (handles immediate start when inStart === inFull)
  if (progress <= inFull) {
    if (inStart === inFull) {
      return { opacity: 1, x: 0, y: 0, scale: 1, visible: true };
    }
    const t = clamp((progress - inStart) / (inFull - inStart), 0, 1);
    const ease = 1 - Math.pow(1 - t, 3);
    const opacity = Number(ease.toFixed(3));
    return {
      opacity,
      x: 0,
      y: Math.round(slideDistance * (1 - ease)),
      scale: 1,
      visible: opacity > 0.005,
    };
  }
  // 3. Fully visible hold range
  if (progress < outStart) {
    return { opacity: 1, x: 0, y: 0, scale: 1, visible: true };
  }
  // 4. Fading out
  if (progress <= outGone) {
    if (outStart === outGone) {
      return { opacity: 0, x: exitX, y: exitY, scale: exitScale, visible: false };
    }
    const t = clamp((progress - outStart) / (outGone - outStart), 0, 1);
    const ease = t * t * (3 - 2 * t);
    const opacity = Number(Math.max(0, 1 - ease).toFixed(3));
    return {
      opacity,
      x: Number((exitX * ease).toFixed(1)),
      y: Number((exitY * ease).toFixed(1)),
      scale: Number((1 + (exitScale - 1) * ease).toFixed(4)),
      visible: opacity > 0.005,
    };
  }
  // 5. After exit
  return { opacity: 0, x: exitX, y: exitY, scale: exitScale, visible: false };
}

// ── Manifest Configuration ──────────────────────────────────────────────────
const DESKTOP_CONFIG = {
  count: TOTAL_FRAMES,
  width: 1600,
  height: 900,
  fps: 30,
  prefix: "frame_",
  ext: ".webp",
  path: "/hero-v3",
  version: "3",
};

const MOBILE_CONFIG = {
  count: MOBILE_TOTAL_FRAMES,
  width: 720,
  height: 960,
  fps: 30,
  prefix: "frame_",
  ext: ".webp",
  path: "/hero-v3/mobile",
  version: "4",
};

export type DrawableFrame = ImageBitmap | HTMLImageElement;

export const SHOWCASE_SLIDES = [
  {
    index: 0,
    tag: "INDUSTRIAL SERVICES",
    name: "Industrial",
    type: "image" as const,
    src: "/homevideos/homebannerimage.jpg",
    thumb: "/homevideos/homebannerimage.jpg",
    alt: "Industrial Services",
    panelPill: "TEXAS TECHNICAL SERVICES CO.",
    panelHeading: "Welcome to Texas Technical Services Company",
    panelDesc:
      "In quality, we believe. Providing flow measurement, inspection, and automation solutions for the world's most demanding industrial environments.",
    panelCtaLabel: "About Us",
    panelCtaHref: "/about-us/",
  },
  {
    index: 1,
    tag: "AUTOMATION",
    name: "Automation",
    type: "video" as const,
    src: "/homevideos/Automated-1-2.mp4",
    poster: "/homevideos/Automated-1-2-poster.jpg",
    thumb: "/homevideos/Automated-1-2-poster.jpg",
    alt: "Automation",
    panelPill: "FLOW MEASUREMENT & AUTOMATION",
    panelHeading: "Flow Measurement & Control System Solutions",
    panelDesc:
      "Where flow measurement challenges meet solutions. Expert metering consultants with in-depth knowledge of API, AGA, and custody metering standards.",
    panelCtaLabel: "Know More",
    panelCtaHref: "/services/#sub-flow-measurement-services",
  },
  {
    index: 2,
    tag: "METERING",
    name: "Metering",
    type: "video" as const,
    src: "/homevideos/newproduct.mp4",
    poster: "/homevideos/newproduct-poster.jpg",
    thumb: "/homevideos/newproduct-poster.jpg",
    alt: "Metering",
    panelPill: "INSPECTION & TESTING",
    panelHeading: "Inspection and Testing",
    panelDesc:
      "Your partner in inspecting excellence and testing confidence. ISO 14001:2015, ISO 45001:2018, and ISO 9001:2015 certified inspection and NDT services.",
    panelCtaLabel: "Know More",
    panelCtaHref: "/services/#inspection-testing",
  },
  {
    index: 3,
    tag: "NDT & TESTING",
    name: "NDT & Test",
    type: "image" as const,
    src: "/homevideos/INSPECTION-AND-TESTING1.jpg",
    thumb: "/homevideos/INSPECTION-AND-TESTING1.jpg",
    alt: "NDT and Testing",
    panelPill: "INDUSTRIAL AUTOMATION",
    panelHeading: "Industrial Process Automation Solutions",
    panelDesc:
      "Empowering industries through industrial automation. PLC SCADA systems, control integration, and commissioning for oil & gas, manufacturing, and power generation.",
    panelCtaLabel: "Know More",
    panelCtaHref: "/services/#sub-industrial-automation-services",
  },
];

const SERVICE_ITEMS = [
  {
    number: "01",
    title: "Flow Measurement & Control",
    href: "/services/#sub-flow-measurement-services",
    desc: "Custody transfer fiscal metering, ultrasonic flow computers & automated skids.",
    rotation: -2.5,
    offsetX: 0,
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Inspection & Testing",
    href: "/services/#inspection-testing",
    desc: "Certified NDT, advanced ultrasonic, statutory crane & lifting compliance.",
    rotation: 0,
    offsetX: 0,
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
        <line x1="12" y1="9" x2="12" y2="13" />
        <line x1="12" y1="17" x2="12.01" y2="17" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Industrial Automation",
    href: "/services/#sub-industrial-automation-services",
    desc: "Turnkey PLC/SCADA systems, telemetry, HMI & Mitsubishi Electric engineering.",
    rotation: 2.5,
    offsetX: 0,
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <rect x="9" y="9" width="6" height="6" />
        <line x1="9" y1="2" x2="9" y2="4" />
        <line x1="15" y1="2" x2="15" y2="4" />
        <line x1="9" y1="20" x2="9" y2="23" />
        <line x1="15" y1="20" x2="15" y2="23" />
      </svg>
    ),
  },
];

// Exactly 3 Stages navigation dots - targeting the entry of each Phase A stage
const CHAPTER_DOTS = [
  { progress: 0, label: "Overview" },
  { progress: STAGE_SPAN + 0.14 * STAGE_SPAN, label: "Solutions" },
  { progress: STAGE_SPAN * 2 + 0.16 * STAGE_SPAN, label: "Excellence" },
];

function isAppleSafari(): boolean {
  if (typeof window === "undefined" || typeof navigator === "undefined") return false;
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
  return isIOS || isSafari;
}

export default function ScrollSequenceHero() {
  const trackRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Viewport / device mode
  const [isMobile, setIsMobile] = useState(false);
  const isMobileRef = useRef(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [showDebug, setShowDebug] = useState(false);

  // Frames & Preload storage
  const desktopFrames = useRef<(DrawableFrame | null)[]>([]);
  const mobileFrames = useRef<(DrawableFrame | null)[]>([]);
  const isVisible = useRef(true);
  const isDestroyed = useRef(false);
  const wakeRafRef = useRef<(() => void) | null>(null);

  // Scroll tracking: single smoothed progress value (0 to 1), release progress (0 to 1), & integer frame
  const currentProgress = useRef(0);
  const currentRelease = useRef(0);
  const lastDrawnFrame = useRef(-1);
  const lastStateFrame = useRef(1);
  const lastStateProgress = useRef(0);
  const lastStateRelease = useRef(0);

  // Single Shared State driving both Canvas & Cards
  const [frame, setFrame] = useState(1);
  const [progressVal, setProgressVal] = useState(0);
  const [releaseVal, setReleaseVal] = useState(0);

  // Static final hero stats (always rendered immediately; never resets to 0)
  const countYears = 18;
  const countIndustries = 8;
  const countClients = 200;
  const countVendors = 16;

  // Showcase Slider state
  const [showcaseIndex, setShowcaseIndex] = useState(0);
  const [prevShowcaseIndex, setPrevShowcaseIndex] = useState<number | null>(null);
  const [panelTransitionSeq, setPanelTransitionSeq] = useState(0);
  const prevShowcaseRef = useRef(0);
  const panelCrossfadeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isSliderPaused = useRef(false);
  const autoPlayTimer = useRef<NodeJS.Timeout | null>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  // Mobile Stage 2 Stacked Deck & Dynamic Navbar Height (--nav-h)
  const deckStageRef = useRef<HTMLDivElement | null>(null);
  const [deckStageHeight, setDeckStageHeight] = useState(220);
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const activeServiceRef = useRef(0);
  const [deckDrag, setDeckDrag] = useState<{ y: number; dragging: boolean }>({ y: 0, dragging: false });
  const [deckTransition, setDeckTransition] = useState<
    | null
    | {
      mode: "next-fly" | "next-settle" | "prev-prep" | "prev-animate" | "spring-down" | "spring-down-reset";
      cardIdx: number;
      startY?: number;
      startOpacity?: number;
      startRotate?: number;
      fromPropT?: number;
    }
  >(null);
  const isDeckAnimatingRef = useRef(false);
  const queuedDeckStepsRef = useRef<("next" | "prev")[]>([]);
  const [showDeckNudge, setShowDeckNudge] = useState(false);
  const [hasInteractedDeck, setHasInteractedDeck] = useState(false);
  const hasNudgedDeckRef = useRef(false);
  const prevProgressForDeckRef = useRef(0);
  const deckTimersRef = useRef<number[]>([]);
  const deckRafsRef = useRef<number[]>([]);
  const pointerStateRef = useRef<{
    active: boolean;
    pointerId: number | null;
    startY: number;
    lastY: number;
    lastTime: number;
    vy: number;
    captured: boolean;
    wasDrag: boolean;
  }>({
    active: false,
    pointerId: null,
    startY: 0,
    lastY: 0,
    lastTime: 0,
    vy: 0,
    captured: false,
    wasDrag: false,
  });

  // Measure real navbar pill + top offset for mobile safe positioning (--nav-h)
  useEffect(() => {
    if (typeof window === "undefined") return;

    const measureNav = () => {
      const header = document.querySelector<HTMLElement>('header[role="banner"]');
      const navPill = header?.querySelector<HTMLElement>("nav") ?? header;
      if (!navPill) {
        document.documentElement.style.setProperty("--nav-h", "72px");
        return;
      }
      const rect = navPill.getBoundingClientRect();
      const headerTop = header ? parseFloat(window.getComputedStyle(header).top || "12") || 12 : 12;
      // Compute height + top offset independent of hide-on-scroll translateY transform
      const navBottom = Math.max(56, Math.round(headerTop + rect.height));
      document.documentElement.style.setProperty("--nav-h", `${navBottom}px`);
    };

    measureNav();
    const header = document.querySelector<HTMLElement>('header[role="banner"]');
    const navPill = header?.querySelector<HTMLElement>("nav");
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measureNav) : null;
    if (ro && header) ro.observe(header);
    if (ro && navPill) ro.observe(navPill);
    window.addEventListener("resize", measureNav, { passive: true });
    window.addEventListener("orientationchange", measureNav, { passive: true });

    return () => {
      ro?.disconnect();
      window.removeEventListener("resize", measureNav);
      window.removeEventListener("orientationchange", measureNav);
    };
  }, []);

  const clearDeckTimers = useCallback(() => {
    deckTimersRef.current.forEach((id) => window.clearTimeout(id));
    deckTimersRef.current = [];
    deckRafsRef.current.forEach((id) => window.cancelAnimationFrame(id));
    deckRafsRef.current = [];
  }, []);

  useEffect(() => clearDeckTimers, [clearDeckTimers]);

  const setActiveDeckIdx = useCallback((nextIdx: number) => {
    activeServiceRef.current = nextIdx;
    setActiveServiceIdx(nextIdx);
  }, []);

  const stepDeckRef = useRef<((direction: "next" | "prev", releaseDragY?: number) => void) | null>(null);

  const stepDeck = useCallback(
    (direction: "next" | "prev", releaseDragY = 0) => {
      // Queue gesture cleanly if a previous swipe animation is currently running
      if (isDeckAnimatingRef.current) {
        queuedDeckStepsRef.current.push(direction);
        return;
      }

      clearDeckTimers();
      setHasInteractedDeck(true);
      setShowDeckNudge(false);

      const count = SERVICE_ITEMS.length;
      const curIdx = activeServiceRef.current;
      const nextIdx = direction === "next" ? (curIdx + 1) % count : (curIdx - 1 + count) % count;

      const finishAndDrainQueue = () => {
        setDeckTransition(null);
        isDeckAnimatingRef.current = false;
        const queued = queuedDeckStepsRef.current.shift();
        if (queued) {
          stepDeckRef.current?.(queued, 0);
        }
      };

      if (prefersReducedMotion) {
        setDeckTransition(null);
        setActiveDeckIdx(nextIdx);
        isDeckAnimatingRef.current = false;
        const queued = queuedDeckStepsRef.current.shift();
        if (queued) stepDeckRef.current?.(queued, 0);
        return;
      }

      isDeckAnimatingRef.current = true;

      if (direction === "next") {
        // Swipe UP: outgoing card flies up off front, then tucks into back slot behind
        setActiveDeckIdx(nextIdx);
        setDeckTransition({ mode: "next-fly", cardIdx: curIdx });
        const t1 = window.setTimeout(() => {
          setDeckTransition({ mode: "next-settle", cardIdx: curIdx });
        }, 175);
        const t2 = window.setTimeout(finishAndDrainQueue, 325);
        deckTimersRef.current.push(t1, t2);
      } else {
        // Swipe DOWN: incoming back card prepares above stack with top z-index and NO transition,
        // forces paint/reflow, then glides smoothly down into slot 0 over 300ms while others shift back
        const stageH = deckStageRef.current?.clientHeight || 220;
        const aboveY = -Math.round(stageH * 1.1);
        const fromDrag = releaseDragY > 8;
        const startY = fromDrag ? Math.min(0, aboveY + releaseDragY * 1.1) : aboveY;
        const dragProgress = fromDrag ? clamp((releaseDragY - 8) / 140, 0, 1) : 0;
        const startOpacity = fromDrag ? Number((0.2 + dragProgress * 0.8).toFixed(3)) : 0.2;
        const startRotate = fromDrag ? Math.min(2, releaseDragY / 55) : 1.2;
        const fromPropT = fromDrag ? Math.min(1, releaseDragY / 140) * 0.5 : 0;

        setActiveDeckIdx(nextIdx);
        setDeckTransition({
          mode: "prev-prep",
          cardIdx: nextIdx,
          startY,
          startOpacity,
          startRotate,
          fromPropT,
        });

        const r1 = window.requestAnimationFrame(() => {
          void deckStageRef.current?.offsetHeight;
          const r2 = window.requestAnimationFrame(() => {
            setDeckTransition({ mode: "prev-animate", cardIdx: nextIdx });
            const t1 = window.setTimeout(finishAndDrainQueue, 320);
            deckTimersRef.current.push(t1);
          });
          deckRafsRef.current.push(r2);
        });
        deckRafsRef.current.push(r1);
      }
    },
    [clearDeckTimers, prefersReducedMotion, setActiveDeckIdx]
  );

  useEffect(() => {
    stepDeckRef.current = stepDeck;
  }, [stepDeck]);

  useEffect(() => {
    const el = deckStageRef.current;
    if (!el) return;
    const syncHeight = () => {
      if (el.clientHeight) setDeckStageHeight(el.clientHeight);
    };
    syncHeight();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(syncHeight) : null;
    ro?.observe(el);
    return () => ro?.disconnect();
  }, []);

  const bringDeckCardToFront = useCallback(
    (targetIdx: number) => {
      clearDeckTimers();
      queuedDeckStepsRef.current = [];
      isDeckAnimatingRef.current = false;
      setHasInteractedDeck(true);
      setShowDeckNudge(false);
      setDeckTransition(null);
      setActiveDeckIdx(targetIdx);
    },
    [clearDeckTimers, setActiveDeckIdx]
  );

  const handleDeckPointerDown = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    const now = performance.now();
    pointerStateRef.current = {
      active: true,
      pointerId: e.pointerId,
      startY: e.clientY,
      lastY: e.clientY,
      lastTime: now,
      vy: 0,
      captured: false,
      wasDrag: false,
    };
  }, []);

  const handleDeckPointerMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    const st = pointerStateRef.current;
    if (!st.active || st.pointerId !== e.pointerId) return;

    const rawDy = e.clientY - st.startY;
    if (!st.captured && Math.abs(rawDy) > 6) {
      st.captured = true;
      st.wasDrag = true;
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch { }
    }
    if (!st.captured) return;

    const now = performance.now();
    const dt = Math.max(4, now - st.lastTime);
    const instantVy = (e.clientY - st.lastY) / dt;
    st.vy = st.vy * 0.4 + instantVy * 0.6;
    st.lastY = e.clientY;
    st.lastTime = now;

    // Do not interrupt an in-flight transition with drag offsets; finished swipe will queue
    if (isDeckAnimatingRef.current) return;

    // Rubber-band resistance past 115px drag
    const maxLinear = 115;
    const dampedDy =
      Math.abs(rawDy) <= maxLinear
        ? rawDy
        : Math.sign(rawDy) * (maxLinear + (Math.abs(rawDy) - maxLinear) * 0.28);

    setDeckDrag({ y: dampedDy, dragging: true });
  }, []);

  const finishDeckDrag = useCallback(
    (e: React.PointerEvent<HTMLDivElement>, cancelled = false) => {
      const st = pointerStateRef.current;
      if (!st.active || st.pointerId !== e.pointerId) return;

      if (st.captured) {
        try {
          if (e.currentTarget.hasPointerCapture(e.pointerId)) {
            e.currentTarget.releasePointerCapture(e.pointerId);
          }
        } catch { }
      }

      const rawDy = e.clientY - st.startY;
      const vy = st.vy;
      const stageH = deckStageRef.current?.clientHeight || 220;
      const maxLinear = 115;
      const dragDy =
        Math.abs(rawDy) <= maxLinear
          ? rawDy
          : Math.sign(rawDy) * (maxLinear + (Math.abs(rawDy) - maxLinear) * 0.28);

      st.active = false;
      st.pointerId = null;

      setDeckDrag((prev) => (prev.dragging || prev.y !== 0 ? { y: 0, dragging: false } : prev));

      if (cancelled || !st.captured) return;

      const animating = isDeckAnimatingRef.current;
      if (rawDy < -48 || vy < -0.4) {
        stepDeck("next", animating ? 0 : dragDy);
      } else if (rawDy > 48 || vy > 0.4) {
        stepDeck("prev", animating ? 0 : dragDy);
      } else if (rawDy > 8 && !prefersReducedMotion && !animating) {
        // Spring incoming back card cleanly back above top before silently restoring slot 2
        const backIdx = (activeServiceRef.current - 1 + SERVICE_ITEMS.length) % SERVICE_ITEMS.length;
        const aboveY = -Math.round(stageH * 1.1);
        isDeckAnimatingRef.current = true;
        setDeckTransition({ mode: "spring-down", cardIdx: backIdx, startY: aboveY });
        const t1 = window.setTimeout(() => {
          setDeckTransition({ mode: "spring-down-reset", cardIdx: backIdx });
          const r1 = window.requestAnimationFrame(() => {
            void deckStageRef.current?.offsetHeight;
            const r2 = window.requestAnimationFrame(() => {
              setDeckTransition(null);
              isDeckAnimatingRef.current = false;
              const queued = queuedDeckStepsRef.current.shift();
              if (queued) {
                stepDeck(queued, 0);
              }
            });
            deckRafsRef.current.push(r2);
          });
          deckRafsRef.current.push(r1);
        }, 265);
        deckTimersRef.current.push(t1);
      }
    },
    [prefersReducedMotion, stepDeck]
  );

  const handleDeckKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.key === "ArrowUp") {
        e.preventDefault();
        stepDeck("next", 0);
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        stepDeck("prev", 0);
      }
    },
    [stepDeck]
  );

  // ── 0. Debug Param Check ──────────────────────────────────────────────────
  useEffect(() => {
    if (typeof window !== "undefined") {
      setShowDebug(new URLSearchParams(window.location.search).get("debug") === "1");
    }
  }, []);

  // ── 1. Breakpoint & Resize Detection ───────────────────────────────────────
  useEffect(() => {
    if (typeof window === "undefined") return;

    const checkReduced = () => {
      setPrefersReducedMotion(
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      );
    };
    checkReduced();

    const updateDimensions = () => {
      const isPortrait = window.innerHeight >= window.innerWidth;
      const mobile = window.innerWidth <= 768 && isPortrait;
      if (mobile !== isMobileRef.current) {
        isMobileRef.current = mobile;
        setIsMobile(mobile);
        lastDrawnFrame.current = -1;
      }
      wakeRafRef.current?.();
    };
    updateDimensions();

    let resizeTimer: NodeJS.Timeout;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        updateDimensions();
        checkReduced();
      }, 100);
    };

    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("orientationchange", onResize, { passive: true });
    return () => {
      clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("orientationchange", onResize);
    };
  }, []);

  // ── 2. Showcase Slider (Controlled Visibility & Reset) ────────────────────
  const isSliderVisible =
    progressVal >= TIMELINE.stage1.slider[0] && progressVal < TIMELINE.stage1.slider[3];
  const sliderSwipeRef = useRef<{ active: boolean; startX: number; startY: number }>({
    active: false,
    startX: 0,
    startY: 0,
  });

  const resetSliderTimer = useCallback(() => {
    if (autoPlayTimer.current) clearInterval(autoPlayTimer.current);
    if (!isSliderVisible) return;

    autoPlayTimer.current = setInterval(() => {
      if (!isSliderPaused.current && isVisible.current && typeof document !== "undefined" && !document.hidden) {
        setShowcaseIndex((prev) => (prev + 1) % SHOWCASE_SLIDES.length);
      }
    }, 5000);
  }, [isSliderVisible]);

  // When slider goes out of range: reset to slide 1 (index 0) and stop timer
  useEffect(() => {
    if (!isSliderVisible) {
      if (panelCrossfadeTimerRef.current) clearTimeout(panelCrossfadeTimerRef.current);
      panelCrossfadeTimerRef.current = null;
      prevShowcaseRef.current = 0;
      setPrevShowcaseIndex(null);
      setShowcaseIndex(0);
      if (autoPlayTimer.current) clearInterval(autoPlayTimer.current);
      autoPlayTimer.current = null;
      return;
    }

    resetSliderTimer();
    return () => {
      if (autoPlayTimer.current) clearInterval(autoPlayTimer.current);
    };
  }, [isSliderVisible, resetSliderTimer]);

  // Synchronized Stage 1 panel text crossfade (no entrance animation on initial mount)
  useEffect(() => {
    const prev = prevShowcaseRef.current;
    if (!isSliderVisible || prev === showcaseIndex) {
      prevShowcaseRef.current = showcaseIndex;
      return;
    }
    prevShowcaseRef.current = showcaseIndex;
    if (panelCrossfadeTimerRef.current) {
      clearTimeout(panelCrossfadeTimerRef.current);
    }
    setPrevShowcaseIndex(prev);
    setPanelTransitionSeq((n) => n + 1);
    panelCrossfadeTimerRef.current = setTimeout(() => {
      panelCrossfadeTimerRef.current = null;
      setPrevShowcaseIndex(null);
    }, 290);
  }, [showcaseIndex, isSliderVisible]);

  useEffect(() => {
    return () => {
      if (panelCrossfadeTimerRef.current) clearTimeout(panelCrossfadeTimerRef.current);
    };
  }, []);

  const handlePrevSlide = useCallback(() => {
    setShowcaseIndex((prev) => (prev - 1 + SHOWCASE_SLIDES.length) % SHOWCASE_SLIDES.length);
    resetSliderTimer();
  }, [resetSliderTimer]);

  const handleNextSlide = useCallback(() => {
    setShowcaseIndex((prev) => (prev + 1) % SHOWCASE_SLIDES.length);
    resetSliderTimer();
  }, [resetSliderTimer]);

  const handleSliderKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        handleNextSlide();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        handlePrevSlide();
      }
    },
    [handleNextSlide, handlePrevSlide]
  );

  const handleMobileSliderPointerDown = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    isSliderPaused.current = true;
    sliderSwipeRef.current = { active: true, startX: e.clientX, startY: e.clientY };
  }, []);

  const handleMobileSliderPointerEnd = useCallback(
    (e: React.PointerEvent<HTMLDivElement>, cancelled = false) => {
      const st = sliderSwipeRef.current;
      isSliderPaused.current = false;
      if (!st.active) return;
      st.active = false;
      if (cancelled) return;

      const dx = e.clientX - st.startX;
      const dy = e.clientY - st.startY;
      if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        if (dx < 0) handleNextSlide();
        else handlePrevSlide();
      }
    },
    [handleNextSlide, handlePrevSlide]
  );

  const handleSelectSlide = useCallback((idx: number) => {
    setShowcaseIndex(idx);
    resetSliderTimer();
  }, [resetSliderTimer]);

  const activeStage1Slide = SHOWCASE_SLIDES[showcaseIndex] ?? SHOWCASE_SLIDES[0];
  const outgoingStage1Slide = prevShowcaseIndex !== null ? SHOWCASE_SLIDES[prevShowcaseIndex] ?? null : null;

  // Video sync
  useEffect(() => {
    videoRefs.current.forEach((vid, i) => {
      if (!vid) return;
      if (i === showcaseIndex && isSliderVisible && isVisible.current) {
        vid.currentTime = 0;
        vid.play().catch(() => { });
      } else {
        vid.pause();
      }
    });
  }, [showcaseIndex, isSliderVisible]);

  // ── 3. Frame Image Loader ─────────────────────────────────────────────────
  const loadSingleFrame = useCallback((url: string): Promise<DrawableFrame> => {
    const useAppleFallback = isAppleSafari();

    if (!useAppleFallback && typeof window !== "undefined" && typeof window.createImageBitmap === "function") {
      return fetch(url)
        .then((res) => {
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          return res.blob();
        })
        .then((blob) => createImageBitmap(blob))
        .catch(() => {
          return new Promise<HTMLImageElement>((resolve, reject) => {
            const img = new Image();
            img.crossOrigin = "anonymous";
            img.decoding = "async";
            img.onload = () => resolve(img);
            img.onerror = () => reject(new Error(`Failed to load: ${url}`));
            img.src = url;
          });
        });
    }

    return new Promise<HTMLImageElement>((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.decoding = "async";
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error(`Failed to load: ${url}`));
      img.src = url;
    });
  }, []);

  const getFrameUrl = useCallback((mobile: boolean, index: number) => {
    const config = mobile ? MOBILE_CONFIG : DESKTOP_CONFIG;
    const padIndex = String(index + 1).padStart(3, "0");
    return `${config.path}/${config.prefix}${padIndex}${config.ext}?v=${config.version}`;
  }, []);

  // Track in-flight single-frame loads to avoid duplicate fetches on jumps
  const pendingLoads = useRef<Set<string>>(new Set());

  const ensureFrameRangeLoaded = useCallback((mobile: boolean, centerIdx: number) => {
    const store = mobile ? mobileFrames.current : desktopFrames.current;
    const total = mobile ? MOBILE_TOTAL_FRAMES : TOTAL_FRAMES;
    const start = Math.max(0, centerIdx - 3);
    const end = Math.min(total - 1, centerIdx + 8);
    for (let i = start; i <= end; i++) {
      if (!store[i]) {
        const key = `${mobile ? "m" : "d"}_${i}`;
        if (pendingLoads.current.has(key)) continue;
        pendingLoads.current.add(key);
        const url = getFrameUrl(mobile, i);
        loadSingleFrame(url).then((drawable) => {
          pendingLoads.current.delete(key);
          if (!isDestroyed.current) {
            store[i] = drawable;
            if (lastDrawnFrame.current === i && isMobileRef.current === mobile) {
              lastDrawnFrame.current = -1;
              wakeRafRef.current?.();
            }
          }
        }).catch(() => {
          pendingLoads.current.delete(key);
        });
      }
    }
  }, [getFrameUrl, loadSingleFrame]);

  // ── 4. Frame Priority Preloading ──────────────────────────────────────────
  useEffect(() => {
    desktopFrames.current = Array.from({ length: TOTAL_FRAMES }, () => null);
    mobileFrames.current = Array.from({ length: MOBILE_TOTAL_FRAMES }, () => null);
    pendingLoads.current.clear();
    isDestroyed.current = false;

    // Load first 15 frames immediately (priority 1)
    const priorityCount = 15;
    for (let i = 0; i < priorityCount; i++) {
      if (i < TOTAL_FRAMES) {
        const dUrl = getFrameUrl(false, i);
        loadSingleFrame(dUrl).then((drawable) => {
          if (!isDestroyed.current) {
            desktopFrames.current[i] = drawable;
            if (!isMobileRef.current && (lastDrawnFrame.current === -1 || lastDrawnFrame.current === 0)) {
              lastDrawnFrame.current = -1;
              wakeRafRef.current?.();
            }
          }
        }).catch(() => { });
      }

      if (i < MOBILE_TOTAL_FRAMES) {
        const mUrl = getFrameUrl(true, i);
        loadSingleFrame(mUrl).then((drawable) => {
          if (!isDestroyed.current) {
            mobileFrames.current[i] = drawable;
            if (isMobileRef.current && (lastDrawnFrame.current === -1 || lastDrawnFrame.current === 0)) {
              lastDrawnFrame.current = -1;
              wakeRafRef.current?.();
            }
          }
        }).catch(() => { });
      }
    }

    // Load remaining frames in deferred batches
    let currentBatch = priorityCount;
    const batchSize = 15;
    let idleTimer: ReturnType<typeof setTimeout> | null = null;
    const loadRemaining = () => {
      if (isDestroyed.current) return;
      const targetMobile = isMobileRef.current;
      const store = targetMobile ? mobileFrames.current : desktopFrames.current;
      const totalCount = targetMobile ? MOBILE_TOTAL_FRAMES : TOTAL_FRAMES;

      const end = Math.min(totalCount, currentBatch + batchSize);
      for (let i = currentBatch; i < end; i++) {
        if (!store[i]) {
          const url = getFrameUrl(targetMobile, i);
          loadSingleFrame(url).then((drawable) => {
            if (!isDestroyed.current) {
              store[i] = drawable;
            }
          }).catch(() => { });
        }
      }
      currentBatch = end;
      if (currentBatch < totalCount) {
        if ("requestIdleCallback" in window) {
          (window as unknown as { requestIdleCallback: (cb: () => void) => void }).requestIdleCallback(loadRemaining);
        } else {
          idleTimer = setTimeout(loadRemaining, 50);
        }
      }
    };

    idleTimer = setTimeout(loadRemaining, 150);

    return () => {
      isDestroyed.current = true;
      if (idleTimer) clearTimeout(idleTimer);
    };
  }, [getFrameUrl, loadSingleFrame]);

  // Nearest frame fallback
  const getNearestFrame = useCallback((store: (DrawableFrame | null)[], targetIdx: number, total: number): DrawableFrame | null => {
    if (store[targetIdx]) return store[targetIdx];
    let step = 1;
    while (targetIdx - step >= 0 || targetIdx + step < total) {
      if (targetIdx - step >= 0 && store[targetIdx - step]) return store[targetIdx - step];
      if (targetIdx + step < total && store[targetIdx + step]) return store[targetIdx + step];
      step++;
    }
    return null;
  }, []);

  // ── 5. Canvas Drawing ─────────────────────────────────────────────────────
  const drawCanvas = useCallback((frameIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const mobile = isMobileRef.current;
    const store = mobile ? mobileFrames.current : desktopFrames.current;
    const total = mobile ? MOBILE_TOTAL_FRAMES : TOTAL_FRAMES;

    const frameIdx = Math.max(0, Math.min(total - 1, frameIndex));
    if (frameIdx === lastDrawnFrame.current && canvas.dataset.drawn === "true") {
      return;
    }

    if (!store[frameIdx]) {
      ensureFrameRangeLoaded(mobile, frameIdx);
    }
    const frameImg = getNearestFrame(store, frameIdx, total);
    if (!frameImg) return;

    const stage = stageRef.current;
    const rect = canvas.getBoundingClientRect();
    const stageW = rect.width || (stage ? stage.clientWidth : window.innerWidth);
    const stageH = rect.height || (stage ? stage.clientHeight : window.innerHeight);

    const dpr = Math.min(typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1, 2);
    const targetW = Math.round(stageW * dpr);
    const targetH = Math.round(stageH * dpr);

    if (targetW === 0 || targetH === 0) return;

    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    const imgW = (frameImg as ImageBitmap).width || (frameImg as HTMLImageElement).naturalWidth;
    const imgH = (frameImg as ImageBitmap).height || (frameImg as HTMLImageElement).naturalHeight;

    if (!imgW || !imgH) return;

    // Cover scale centered
    const scale = Math.max(targetW / imgW, targetH / imgH);
    const sw = targetW / scale;
    const sh = targetH / scale;
    const sx = (imgW - sw) * 0.5;
    const sy = (imgH - sh) * 0.5;

    ctx.drawImage(frameImg, sx, sy, sw, sh, 0, 0, targetW, targetH);
    lastDrawnFrame.current = frameIdx;
    canvas.dataset.drawn = "true";
    canvas.style.opacity = "1";

    // Development frame number logging (as requested in outpu.md)
    console.log(`Frame: ${frameIdx + 1} | public\\hero-v3${mobile ? "\\mobile" : ""}\\frame_${String(frameIdx + 1).padStart(3, "0")}.webp`);
  }, [ensureFrameRangeLoaded, getNearestFrame]);

  // ── 6. Single Scroll & rAF Engine (Phase A / B / C, Canvas & Cards Locked) ─
  useEffect(() => {
    if (typeof window === "undefined") return;

    let rafId = 0;
    let isRafRunning = false;
    const EASE = 0.16;

    const getTrackMeasurements = () => {
      const track = trackRef.current;
      const stage = stageRef.current;
      if (!track) return null;
      const rect = track.getBoundingClientRect();
      const trackH = track.offsetHeight;
      const stageH = stage ? stage.offsetHeight : window.innerHeight;
      const pinRange = Math.max(1, trackH - stageH);
      const scrollUnits = isMobileRef.current ? MOBILE_SCROLL_SVH : DESKTOP_SCROLL_VH;
      const animRange = pinRange * (scrollUnits / (scrollUnits + RELEASE_ZONE_VH));
      const releaseRange = Math.max(1, pinRange - animRange);
      const scrolled = -rect.top;
      const rawP = clamp(scrolled / animRange, 0, 1);
      const releaseP = scrolled > animRange ? clamp((scrolled - animRange) / releaseRange, 0, 1) : 0;
      return { rect, trackH, stageH, animRange, releaseRange, scrolled, rawP, releaseP };
    };

    const syncState = (p: number, releaseP: number, immediateFrame?: number) => {
      const mobile = isMobileRef.current;
      const count = mobile ? MOBILE_TOTAL_FRAMES : TOTAL_FRAMES;
      const frameIdx = immediateFrame !== undefined
        ? clamp(immediateFrame - 1, 0, count - 1)
        : (p >= 0.999
          ? count - 1
          : Math.max(0, Math.min(count - 1, Math.round(p * (count - 1)))));

      drawCanvas(frameIdx);

      const currentFrameNum = frameIdx + 1;
      const pChanged =
        Math.abs(p - lastStateProgress.current) >= 0.001 ||
        (p === 0 && lastStateProgress.current !== 0) ||
        (p === 1 && lastStateProgress.current !== 1);
      const rChanged =
        Math.abs(releaseP - lastStateRelease.current) >= 0.002 ||
        (releaseP === 0 && lastStateRelease.current !== 0) ||
        (releaseP === 1 && lastStateRelease.current !== 1);

      if (currentFrameNum !== lastStateFrame.current) {
        lastStateFrame.current = currentFrameNum;
        setFrame(currentFrameNum);
      }
      if (pChanged) {
        lastStateProgress.current = p;
        setProgressVal(p);
      }
      if (rChanged) {
        lastStateRelease.current = releaseP;
        setReleaseVal(releaseP);
      }
    };

    // Initial immediate sync (handles mid-page browser scroll restoration on load)
    const m0 = getTrackMeasurements();
    if (m0) {
      currentProgress.current = m0.rawP;
      currentRelease.current = m0.releaseP;
      syncState(m0.rawP, m0.releaseP);
      const mobile = isMobileRef.current;
      const count = mobile ? MOBILE_TOTAL_FRAMES : TOTAL_FRAMES;
      ensureFrameRangeLoaded(mobile, Math.round(m0.rawP * (count - 1)));
    }

    const tick = () => {
      if (isDestroyed.current || !isVisible.current || document.hidden) {
        isRafRunning = false;
        rafId = 0;
        return;
      }

      const m = getTrackMeasurements();
      if (!m || m.rect.bottom < 0) {
        isRafRunning = false;
        rafId = 0;
        return;
      }

      const diff = m.rawP - currentProgress.current;
      let settled = false;
      if (Math.abs(diff) < 0.0004) {
        currentProgress.current = m.rawP;
        settled = true;
      } else {
        currentProgress.current += diff * EASE;
      }

      currentRelease.current = m.releaseP;
      syncState(currentProgress.current, m.releaseP);

      const canvasReady = canvasRef.current?.dataset.drawn === "true";
      if (settled && canvasReady) {
        isRafRunning = false;
        rafId = 0;
      } else {
        rafId = requestAnimationFrame(tick);
      }
    };

    const startRaf = () => {
      if (isDestroyed.current || isRafRunning || !isVisible.current || document.hidden) return;
      isRafRunning = true;
      rafId = requestAnimationFrame(tick);
    };

    wakeRafRef.current = startRaf;

    // Pause work completely when hero scrolls out of viewport
    let io: IntersectionObserver | null = null;
    if (trackRef.current && typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          const visible = Boolean(entry?.isIntersecting);
          isVisible.current = visible;
          if (visible) {
            startRaf();
          } else if (rafId) {
            cancelAnimationFrame(rafId);
            rafId = 0;
            isRafRunning = false;
          }
        },
        { threshold: 0 }
      );
      io.observe(trackRef.current);
    }

    const onVisibilityChange = () => {
      if (!document.hidden && isVisible.current) {
        startRaf();
      } else if (document.hidden && rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
        isRafRunning = false;
      }
    };

    const onScroll = () => {
      startRaf();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);

    // Expose programmatic test setters for exact verification
    const w = window as unknown as {
      __setHeroFrame?: (f: number) => void;
      __setHeroRelease?: (r: number) => void;
      __getHeroMetrics?: () => unknown;
    };

    w.__setHeroFrame = (f: number) => {
      const m = getTrackMeasurements();
      const mobile = isMobileRef.current;
      const count = mobile ? MOBILE_TOTAL_FRAMES : TOTAL_FRAMES;
      const clampedF = Math.round(clamp(f, 1, count));
      const p = count > 1 ? (clampedF - 1) / (count - 1) : 0;
      if (m && trackRef.current) {
        const trackTop = m.rect.top + (window.scrollY || window.pageYOffset);
        const targetY = trackTop + p * m.animRange;
        const lenis = (window as unknown as { __lenis?: { scrollTo: (y: number, opts?: unknown) => void } }).__lenis;
        if (lenis) {
          lenis.scrollTo(targetY, { immediate: true });
        } else {
          window.scrollTo(0, targetY);
        }
      }
      currentProgress.current = p;
      currentRelease.current = 0;
      lastDrawnFrame.current = -1;
      syncState(p, 0, clampedF);
    };

    w.__setHeroRelease = (r: number) => {
      const m = getTrackMeasurements();
      const clampedR = clamp(r, 0, 1);
      const mobile = isMobileRef.current;
      const count = mobile ? MOBILE_TOTAL_FRAMES : TOTAL_FRAMES;
      if (m && trackRef.current) {
        const trackTop = m.rect.top + (window.scrollY || window.pageYOffset);
        const targetY = trackTop + m.animRange + clampedR * m.releaseRange;
        const lenis = (window as unknown as { __lenis?: { scrollTo: (y: number, opts?: unknown) => void } }).__lenis;
        if (lenis) {
          lenis.scrollTo(targetY, { immediate: true });
        } else {
          window.scrollTo(0, targetY);
        }
      }
      currentProgress.current = 1;
      currentRelease.current = clampedR;
      lastDrawnFrame.current = -1;
      syncState(1, clampedR, count);
    };

    w.__getHeroMetrics = () => {
      const m = getTrackMeasurements();
      return {
        isMobile: isMobileRef.current,
        count: isMobileRef.current ? MOBILE_TOTAL_FRAMES : TOTAL_FRAMES,
        progress: currentProgress.current,
        release: currentRelease.current,
        frame: lastStateFrame.current,
        animRange: m?.animRange ?? 0,
        releaseRange: m?.releaseRange ?? 0,
        scrolled: m?.scrolled ?? 0,
      };
    };

    startRaf();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      io?.disconnect();
      wakeRafRef.current = null;
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      delete w.__setHeroFrame;
      delete w.__setHeroRelease;
      delete w.__getHeroMetrics;
    };
  }, [drawCanvas, ensureFrameRangeLoaded]);

  // Chapter jump handler (progress 0..1 inside Phase A)
  const scrollToProgress = useCallback((targetProgress: number) => {
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!track) return;
    const trackH = track.offsetHeight;
    const stageH = stage ? stage.offsetHeight : window.innerHeight;
    const pinRange = Math.max(1, trackH - stageH);
    const scrollUnits = isMobileRef.current ? MOBILE_SCROLL_SVH : DESKTOP_SCROLL_VH;
    const animRange = pinRange * (scrollUnits / (scrollUnits + RELEASE_ZONE_VH));
    const trackTop = track.getBoundingClientRect().top + (window.scrollY || window.pageYOffset);
    const targetY = trackTop + clamp(targetProgress, 0, 1) * animRange;

    const mobile = isMobileRef.current;
    const count = mobile ? MOBILE_TOTAL_FRAMES : TOTAL_FRAMES;
    ensureFrameRangeLoaded(mobile, Math.round(clamp(targetProgress, 0, 1) * (count - 1)));

    const lenis = (window as unknown as { __lenis?: { scrollTo: (y: number, opts?: unknown) => void } }).__lenis;
    if (lenis) {
      lenis.scrollTo(targetY);
    } else {
      window.scrollTo({
        top: targetY,
        behavior: "smooth",
      });
    }
  }, [ensureFrameRangeLoaded]);

  // ── 7. Pure Card Motions Derived from Single Normalized Progress ──────────
  const desktopMotions = useMemo(() => {
    return {
      s1Panel: getCardMotion(progressVal, TIMELINE.stage1.panel, 24, {
        exitX: -24,
        exitY: 0,
        exitScale: 1,
      }),
      s1Slider: getCardMotion(progressVal, TIMELINE.stage1.slider, 24, {
        exitX: 24,
        exitY: 0,
        exitScale: 0.98,
      }),
      s1Stats: getCardMotion(progressVal, TIMELINE.stage1.stats, 20, {
        exitX: 0,
        exitY: 24,
        exitScale: 1,
      }),
      s2Panel: getCardMotion(progressVal, TIMELINE.stage2.panel, 24),
      s2Card1: getCardMotion(progressVal, TIMELINE.stage2.card1, 24),
      s2Card2: getCardMotion(progressVal, TIMELINE.stage2.card2, 24),
      s2Card3: getCardMotion(progressVal, TIMELINE.stage2.card3, 24),
      s3Panel: getCardMotion(progressVal, TIMELINE.stage3.panel, 24),
      s3EndCtas: getCardMotion(progressVal, TIMELINE.stage3.endCtas, 20),
    };
  }, [progressVal]);

  const mobileMotions = useMemo(() => {
    return {
      s1TopPanel: getCardMotion(progressVal, MOBILE_TIMELINE.stage1_topPanel, 16, {
        exitX: 0,
        exitY: -10,
        exitScale: 1,
      }),
      s1Slider: getCardMotion(progressVal, MOBILE_TIMELINE.stage1_slider, 16, {
        exitX: 24,
        exitY: 0,
        exitScale: 0.98,
      }),
      s1Stats: getCardMotion(progressVal, MOBILE_TIMELINE.stage1_stats, 16, {
        exitX: 0,
        exitY: 24,
        exitScale: 1,
      }),
      s2TopPanel: getCardMotion(progressVal, MOBILE_TIMELINE.stage2_topPanel, 16),
      s2CardDeck: getCardMotion(progressVal, MOBILE_TIMELINE.stage2_cardDeck, 16),
      s3TopPanel: getCardMotion(progressVal, MOBILE_TIMELINE.stage3_topPanel, 16),
      s3EndPoster: getCardMotion(progressVal, MOBILE_TIMELINE.stage3_endPoster, 14),
    };
  }, [progressVal]);

  // One-time 12px up-down nudge when Mobile Stage 2 deck first appears
  useEffect(() => {
    if (!isMobile || prefersReducedMotion || hasNudgedDeckRef.current) return;
    if (mobileMotions.s2CardDeck.opacity >= 0.85) {
      hasNudgedDeckRef.current = true;
      setShowDeckNudge(true);
      const timer = window.setTimeout(() => {
        setShowDeckNudge(false);
      }, 780);
      return () => window.clearTimeout(timer);
    }
  }, [isMobile, prefersReducedMotion, mobileMotions.s2CardDeck.opacity]);

  // Reset front card to 01 when entering Stage 2 from Stage 1 (top)
  useEffect(() => {
    const prev = prevProgressForDeckRef.current;
    prevProgressForDeckRef.current = progressVal;
    if (prev < STAGE_SPAN && progressVal >= STAGE_SPAN && progressVal < STAGE_SPAN * 2) {
      clearDeckTimers();
      queuedDeckStepsRef.current = [];
      isDeckAnimatingRef.current = false;
      setDeckTransition(null);
      setActiveDeckIdx(0);
    }
  }, [progressVal, clearDeckTimers, setActiveDeckIdx]);

  // Current stage (1, 2, or 3 — stays 3 during Phase B and Phase C) & Phase (A / B / C)
  const currentStage = useMemo(() => {
    if (progressVal < STAGE_SPAN) return 1;
    if (progressVal < STAGE_SPAN * 2) return 2;
    return 3;
  }, [progressVal]);

  const currentPhase = useMemo<"A" | "B" | "C">(() => {
    if (releaseVal > 0.001) return "C";
    if (progressVal > PHASE_A_END) return "B";
    return "A";
  }, [progressVal, releaseVal]);

  const activeTotalFrames = isMobile ? MOBILE_TOTAL_FRAMES : TOTAL_FRAMES;

  // ── Reduced Motion Fallback ───────────────────────────────────────────────
  if (prefersReducedMotion) {
    return (
      <section className="relative w-full bg-[#111622] text-white py-20 px-4 sm:px-8">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="rounded-[24px] bg-white/10 backdrop-blur-md p-8 border border-white/20">
            <span className="text-[12px] font-mono uppercase tracking-widest text-[#8a302f] font-bold block mb-2">
              FLOW MEASUREMENT &amp; AUTOMATION
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
              Flow Measurement &amp; Control System Solutions
            </h1>
            <p className="mt-4 text-neutral-300 max-w-2xl text-base leading-relaxed">
              Where flow measurement challenges meet solutions. Expert metering consultants with in-depth knowledge of API, AGA, and custody metering standards.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <Link href="/services/" className="btn btn-primary">Know More &rarr;</Link>
              <Link href="/products/" className="btn btn-secondary">OUR PRODUCTS</Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // ── Render Normal Scroll Sequence ─────────────────────────────────────────
  return (
    <section
      ref={trackRef}
      id="hero-track"
      className="relative w-full bg-[#0b0f19] select-none"
      style={{
        height: isMobile
          ? `calc(${MOBILE_SCROLL_SVH}svh + ${RELEASE_ZONE_VH}svh + 100dvh)`
          : `${DESKTOP_SCROLL_VH + RELEASE_ZONE_VH + 100}vh`,
      }}
      aria-label="Interactive Texas Technical Services presentation"
    >
      {/* ── Debug Overlay (?debug=1) ──────────────────────────────────────── */}
      {showDebug && (
        <aside
          className="fixed top-24 left-4 z-50 bg-black/92 text-white font-mono text-xs p-3.5 rounded-xl border border-white/20 shadow-2xl pointer-events-none space-y-1.5 backdrop-blur-md"
          aria-label="Hero Animation Debug Overlay"
        >
          <div className="text-yellow-400 font-bold text-sm tracking-wide">HERO DEBUG (?debug=1)</div>
          <div className="text-neutral-300">
            Frame: <span className="text-emerald-400 font-black text-sm">{frame}</span> / {activeTotalFrames}
            <span className="text-neutral-400 ml-2">p: {progressVal.toFixed(3)}</span>
          </div>
          <div className="text-neutral-300">
            Stage: <span className="text-cyan-400 font-bold">Stage {currentStage}</span>
            {" · "}
            <span className="text-amber-300 font-bold">Phase {currentPhase}</span>
            <span className="text-neutral-500 ml-2">({isMobile ? "Mobile" : "Desktop"})</span>
          </div>
          {currentPhase === "C" && (
            <div className="text-emerald-300 text-[11px]">
              Release: {Math.round(releaseVal * 100)}% (Pinned Frame {frame})
            </div>
          )}
          <div className="border-t border-white/20 pt-1.5 text-[11px] space-y-0.5 text-neutral-300">
            {!isMobile ? (
              <>
                <div>S1 Panel: <span className="text-yellow-300">{desktopMotions.s1Panel.opacity}</span> (y: {desktopMotions.s1Panel.y})</div>
                <div>S1 Slider: <span className="text-yellow-300">{desktopMotions.s1Slider.opacity}</span> (slide: {showcaseIndex + 1})</div>
                <div>S1 Stats: <span className="text-yellow-300">{desktopMotions.s1Stats.opacity}</span> ({countYears}y / {countIndustries}ind)</div>
                <div>S2 Panel: <span className="text-yellow-300">{desktopMotions.s2Panel.opacity}</span></div>
                <div>S2 C1/C2/C3: <span className="text-yellow-300">{desktopMotions.s2Card1.opacity} / {desktopMotions.s2Card2.opacity} / {desktopMotions.s2Card3.opacity}</span></div>
                <div>S3 Panel: <span className="text-yellow-300">{desktopMotions.s3Panel.opacity}</span></div>
                <div>S3 End CTAs: <span className="text-yellow-300">{desktopMotions.s3EndCtas.opacity}</span></div>
              </>
            ) : (
              <>
                <div>S1 Top: <span className="text-yellow-300">{mobileMotions.s1TopPanel.opacity}</span></div>
                <div>S1 Slider: <span className="text-yellow-300">{mobileMotions.s1Slider.opacity}</span></div>
                <div>S1 Stats: <span className="text-yellow-300">{mobileMotions.s1Stats.opacity}</span></div>
                <div>S2 Top: <span className="text-yellow-300">{mobileMotions.s2TopPanel.opacity}</span></div>
                <div>S2 Deck: <span className="text-yellow-300">{mobileMotions.s2CardDeck.opacity}</span> (card {activeServiceIdx + 1}/3)</div>
                <div>S3 Top: <span className="text-yellow-300">{mobileMotions.s3TopPanel.opacity}</span></div>
                <div>End Poster: <span className="text-yellow-300">{mobileMotions.s3EndPoster.opacity}</span></div>
              </>
            )}
          </div>
        </aside>
      )}

      {/* ── Sticky Full-Screen Stage ─────────────────────────────────────── */}
      <div
        ref={stageRef}
        id="hero-stage"
        className="sticky top-0 left-0 w-full overflow-hidden"
        style={{
          height: isMobile ? "100dvh" : "100vh",
          minHeight: isMobile ? "100svh" : "100vh",
        }}
      >
        {/* LCP Poster (Frame 1): Instant paint before canvas runs */}
        <picture className="absolute inset-0 w-full h-full pointer-events-none z-0">
          <source
            media="(max-width: 768px) and (orientation: portrait)"
            srcSet="/hero-v3/mobile/frame_001.webp?v=4"
            type="image/webp"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/hero-v3/frame_001.webp?v=3"
            alt="Texas Technical Services Operations Showcase"
            className="w-full h-full object-cover"
            style={{
              objectPosition: "50% 50%",
              height: "100%",
            }}
            loading="eager"
            fetchPriority="high"
          />
        </picture>

        {/* ── Background Canvas ─────────────────────────────────────────── */}
        <canvas
          ref={canvasRef}
          id="hero-canvas"
          className="absolute inset-0 w-full h-full block z-[1] pointer-events-none"
          role="img"
          aria-label="Scroll-driven visual journey of industrial automation and flow metering"
          style={{
            height: "100%",
            opacity: 0,
          }}
        />

        {/* Soft dark-to-transparent gradient on left side for text contrast */}
        <div
          className="absolute inset-0 pointer-events-none z-[2]"
          style={{
            background: isMobile
              ? "linear-gradient(180deg, rgba(0,0,0,0.06) 0%, transparent 22%, transparent 78%, rgba(0,0,0,0.1) 100%)"
              : "linear-gradient(90deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.25) 30%, rgba(0,0,0,0.05) 55%, transparent 70%)",
          }}
          aria-hidden="true"
        />

        {/* Mobile End Poster Dark Crossfade Scrim (suppresses cropped canvas text behind poster) */}
        {isMobile && mobileMotions.s3EndPoster.visible && (
          <div
            className="mobile-end-scrim absolute inset-0 pointer-events-none z-[4]"
            style={{
              opacity: mobileMotions.s3EndPoster.opacity,
              background:
                "linear-gradient(180deg, rgba(8,10,15,0.88) 0%, rgba(8,10,15,0.95) 45%, rgba(8,10,15,0.92) 100%)",
              backdropFilter: "blur(6px)",
              WebkitBackdropFilter: "blur(6px)",
            }}
            aria-hidden="true"
          />
        )}

        {/* ── Overlay Layer: Cards & Placement ───────────────────────────── */}
        <div className="absolute inset-0 z-10 pointer-events-none overflow-x-clip">

          {/* ================================================================
              DESKTOP VIEWPORT LAYOUT (window.innerWidth > 768px)
              Designed for 1880x810, scaling cleanly across 1024 to 2560
              ================================================================ */}
          {!isMobile && (
            <>
              {/* ── STAGE 1: Centered container max-w-[min(1420px,86vw)] ────────── */}
              <div
                className="absolute left-1/2 -translate-x-1/2 top-[46%] -translate-y-1/2 w-[min(1420px,86vw)] z-20 flex items-stretch justify-between gap-8"
                style={{
                  maxHeight: "calc(100vh - 220px)",
                  visibility: (desktopMotions.s1Panel.visible || desktopMotions.s1Slider.visible) ? "visible" : "hidden",
                }}
              >
                {/* Left Panel: ~45% width */}
                <div
                  id="hero-desktop-s1-panel"
                  className="w-[45%] flex"
                  inert={desktopMotions.s1Panel.opacity <= 0.005}
                  style={{
                    opacity: desktopMotions.s1Panel.opacity,
                    transform: `translate3d(${desktopMotions.s1Panel.x}px, ${desktopMotions.s1Panel.y}px, 0)`,
                    pointerEvents: desktopMotions.s1Panel.opacity >= 0.999 ? "auto" : "none",
                    visibility: desktopMotions.s1Panel.visible ? "visible" : "hidden",
                  }}
                >
                  <div className="hero-glass-card hero-stage-card card-accent shadow-2xl w-full bg-white/94 backdrop-blur-xl border border-black/[0.08] rounded-[20px] p-6 sm:p-8 !max-h-none flex flex-col justify-between">
                    <div className="hero-card-content hero-s1-crossfade-stack">
                      {outgoingStage1Slide && (
                        <div
                          key={`desk-exit-${panelTransitionSeq}-${outgoingStage1Slide.index}`}
                          className="hero-s1-crossfade-layer is-exiting"
                          aria-hidden="true"
                        >
                          <div className="hero-badge inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#8a302f]/10 text-[#8a302f] text-xs font-bold uppercase tracking-wider">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#8a302f]" />
                            <span>{outgoingStage1Slide.panelPill}</span>
                          </div>
                          <div className="hero-title mt-4 text-2xl sm:text-[32px] font-extrabold leading-tight text-[#1a1a1a]">
                            {outgoingStage1Slide.panelHeading}
                          </div>
                          <p className="hero-desc mt-3.5 text-sm sm:text-base text-neutral-600 leading-relaxed">
                            {outgoingStage1Slide.panelDesc}
                          </p>
                        </div>
                      )}
                      <div
                        key={`desk-enter-${panelTransitionSeq}-${activeStage1Slide.index}`}
                        className={`hero-s1-crossfade-layer${panelTransitionSeq > 0 ? " is-entering" : ""}`}
                      >
                        <div className="hero-badge inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#8a302f]/10 text-[#8a302f] text-xs font-bold uppercase tracking-wider">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#8a302f]" />
                          <span>{activeStage1Slide.panelPill}</span>
                        </div>
                        <h1 className="hero-title mt-4 text-2xl sm:text-[32px] font-extrabold leading-tight text-[#1a1a1a]">
                          {activeStage1Slide.panelHeading}
                        </h1>
                        <p className="hero-desc mt-3.5 text-sm sm:text-base text-neutral-600 leading-relaxed">
                          {activeStage1Slide.panelDesc}
                        </p>
                      </div>
                    </div>
                    <div className="hero-cta-group mt-auto pt-4 flex items-center gap-3.5">
                      <Link href={activeStage1Slide.panelCtaHref} className="btn btn-primary" id="hero-btn-know-more">
                        <span
                          key={`desk-cta-${panelTransitionSeq}-${activeStage1Slide.index}`}
                          className={panelTransitionSeq > 0 ? "hero-s1-crossfade-layer is-entering inline-flex items-center gap-1.5" : "inline-flex items-center gap-1.5"}
                        >
                          <span>{activeStage1Slide.panelCtaLabel}</span>
                          <span aria-hidden="true">&rarr;</span>
                        </span>
                      </Link>
                      <Link href="/products/" className="btn btn-secondary" id="hero-btn-products">
                        OUR PRODUCTS
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Right Slider Card: ~52% width, starts on slide 1 (Industrial) */}
                <div
                  id="hero-desktop-s1-slider"
                  className="w-[52%] flex flex-col justify-center"
                  inert={desktopMotions.s1Slider.opacity <= 0.005}
                  style={{
                    opacity: desktopMotions.s1Slider.opacity,
                    transform: `translate3d(${desktopMotions.s1Slider.x}px, ${desktopMotions.s1Slider.y}px, 0) scale(${desktopMotions.s1Slider.scale})`,
                    pointerEvents: desktopMotions.s1Slider.opacity >= 0.999 ? "auto" : "none",
                    visibility: desktopMotions.s1Slider.visible ? "visible" : "hidden",
                  }}
                  onMouseEnter={() => { isSliderPaused.current = true; }}
                  onMouseLeave={() => { isSliderPaused.current = false; }}
                >
                  <div
                    className="hero-showcase-card shadow-2xl rounded-[24px] overflow-hidden bg-[#111622] border border-white/12 h-[380px] relative"
                    id="hero-showcase"
                    onKeyDown={handleSliderKeyDown}
                  >
                    {/* Top bar: Pill on left, ISO certifications on right */}
                    <div className="showcase-top-bar">
                      <div className="showcase-tag-pill">
                        <span className="play-icon">&#9658;</span>
                        <span>{SHOWCASE_SLIDES[showcaseIndex].tag}</span>
                      </div>
                      <div className="showcase-certs">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="/about/cert-iso9001.png" alt="ISO 9001" className="showcase-cert-icon" />
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="/about/cert-iso14001.png" alt="ISO 14001" className="showcase-cert-icon" />
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="/about/cert-iso45001.png" alt="ISO 45001" className="showcase-cert-icon" />
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="/about/cert-uasl.png" alt="UASL" className="showcase-cert-icon" />
                      </div>
                    </div>

                    {/* Media stage (images & video) */}
                    <div className="showcase-media-stage">
                      {SHOWCASE_SLIDES.map((slide, i) => {
                        const isActive = i === showcaseIndex;
                        if (slide.type === "video") {
                          return (
                            <video
                              key={slide.index}
                              ref={(el) => { videoRefs.current[i] = el; }}
                              src={slide.src}
                              poster={slide.poster}
                              className={`showcase-media-item ${isActive ? "active" : ""}`}
                              muted
                              loop
                              playsInline
                              preload="metadata"
                            />
                          );
                        }
                        return (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            key={slide.index}
                            src={slide.src}
                            alt={slide.alt}
                            className={`showcase-media-item ${isActive ? "active" : ""}`}
                          />
                        );
                      })}
                    </div>

                    {/* Category tabs anchored vertically to the right side */}
                    <div className="showcase-tabs" role="tablist">
                      {SHOWCASE_SLIDES.map((slide, i) => {
                        const isActive = i === showcaseIndex;
                        return (
                          <button
                            key={slide.index}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            className={`showcase-tab ${isActive ? "active" : ""}`}
                            onClick={() => handleSelectSlide(i)}
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={slide.thumb} alt={slide.name} className="tab-thumb" />
                            <span>{slide.name}</span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Slide navigation pill (← 01 / 04 NEXT →) anchored to bottom-right */}
                    <div className="showcase-nav-bar">
                      <button
                        type="button"
                        className="showcase-arrow"
                        onClick={handlePrevSlide}
                        aria-label="Previous slide"
                      >
                        &larr;
                      </button>
                      <span className="showcase-counter">
                        {String(showcaseIndex + 1).padStart(2, "0")} / {String(SHOWCASE_SLIDES.length).padStart(2, "0")}
                      </span>
                      <button
                        type="button"
                        className="showcase-next-btn"
                        onClick={handleNextSlide}
                        aria-label="Next slide"
                      >
                        <span>NEXT</span>
                        <span>&rarr;</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Stage 1 Stats Bar: bottom 3vh, full container width, solid legible glass */}
              <div
                id="hero-desktop-s1-stats"
                className="hero-stats-strip absolute bottom-[clamp(16px,3vh,32px)] left-0 right-0 mx-auto w-[min(1420px,86vw)] z-20 shadow-2xl bg-white/94 backdrop-blur-xl border border-black/[0.08] rounded-[20px] px-8 py-4.5 grid grid-cols-4 gap-6"
                inert={desktopMotions.s1Stats.opacity <= 0.005}
                style={{
                  opacity: desktopMotions.s1Stats.opacity,
                  transform: `translate3d(${desktopMotions.s1Stats.x}px, ${desktopMotions.s1Stats.y}px, 0)`,
                  pointerEvents: desktopMotions.s1Stats.opacity >= 0.999 ? "auto" : "none",
                  visibility: desktopMotions.s1Stats.visible ? "visible" : "hidden",
                }}
              >
                <div className="stat-strip-item flex flex-col">
                  <span className="stat-strip-prefix font-mono text-xs font-bold text-[#8a302f] uppercase tracking-wider">/01</span>
                  <span className="stat-strip-num text-2xl font-black text-[#111622]">{countYears}+</span>
                  <span className="stat-strip-label text-xs font-semibold text-neutral-600 uppercase">Years Experience</span>
                </div>
                <div className="stat-strip-item flex flex-col">
                  <span className="stat-strip-prefix font-mono text-xs font-bold text-[#8a302f] uppercase tracking-wider">/02</span>
                  <span className="stat-strip-num text-2xl font-black text-[#111622]">{countIndustries}</span>
                  <span className="stat-strip-label text-xs font-semibold text-neutral-600 uppercase">Industries Served</span>
                </div>
                <div className="stat-strip-item flex flex-col">
                  <span className="stat-strip-prefix font-mono text-xs font-bold text-[#8a302f] uppercase tracking-wider">/03</span>
                  <span className="stat-strip-num text-2xl font-black text-[#111622]">{countClients}+</span>
                  <span className="stat-strip-label text-xs font-semibold text-neutral-600 uppercase">Approved Clients</span>
                </div>
                <div className="stat-strip-item flex flex-col">
                  <span className="stat-strip-prefix font-mono text-xs font-bold text-[#8a302f] uppercase tracking-wider">/04</span>
                  <span className="stat-strip-num text-2xl font-black text-[#111622]">{countVendors}+</span>
                  <span className="stat-strip-label text-xs font-semibold text-neutral-600 uppercase">Global Vendors</span>
                </div>
              </div>

              {/* ── STAGE 2: Left Panel at left: 4vw, Right Stack at right: 5vw ── */}
              <div
                id="hero-desktop-s2-panel"
                className="absolute left-[4vw] top-1/2 -translate-y-1/2 w-[clamp(340px,24vw,440px)] z-20"
                style={{
                  opacity: desktopMotions.s2Panel.opacity,
                  transform: `translateY(${desktopMotions.s2Panel.y}px)`,
                  pointerEvents: desktopMotions.s2Panel.opacity > 0.5 ? "auto" : "none",
                  visibility: desktopMotions.s2Panel.visible ? "visible" : "hidden",
                  maxHeight: "calc(100vh - 180px)",
                }}
              >
                <div className="what-we-do-left hero-stage-card card-accent shadow-2xl bg-white/94 backdrop-blur-xl border border-black/[0.08] rounded-[24px] p-7 sm:p-8">
                  <div className="what-we-do-eyebrow mb-3 flex items-center gap-2">
                    <span className="eyebrow-bar w-5 h-0.5 bg-[#8a302f]" />
                    <span className="text-xs font-mono font-bold tracking-widest text-[#8a302f]">WHAT WE DO</span>
                    <span className="eyebrow-bar w-5 h-0.5 bg-[#8a302f]" />
                  </div>
                  <h2 className="what-we-do-title text-2xl sm:text-[32px] font-extrabold text-[#1a1a1a] leading-tight">
                    Precision solutions for critical industries
                  </h2>
                  <p className="what-we-do-desc mt-3.5 text-[14px] text-neutral-600 leading-relaxed">
                    Precision-engineered turnkey architectures across flow measurement, in-situ inspection, and industrial automation — trusted by leading operators since 2008.
                  </p>
                </div>
              </div>

              {/* Stage 2 Right Stack: 3 Tilted Cards (all arrive together by frame 92) */}
              <div
                className="absolute right-[5vw] top-1/2 -translate-y-1/2 w-[clamp(260px,17vw,320px)] flex flex-col gap-3.5 z-20"
                style={{
                  maxHeight: "calc(100vh - 180px)",
                  visibility: (desktopMotions.s2Card1.visible || desktopMotions.s2Card2.visible || desktopMotions.s2Card3.visible) ? "visible" : "hidden",
                }}
              >
                {/* Card 01: Flow Measurement */}
                <Link
                  href={SERVICE_ITEMS[0].href}
                  className="solution-card card-interactive is-clickable bg-white/94 backdrop-blur-md rounded-[20px] p-5 border border-black/[0.08] shadow-xl hover:-translate-y-1 transition-transform block relative overflow-hidden !min-h-0 !h-auto"
                  style={{
                    opacity: desktopMotions.s2Card1.opacity,
                    transform: `translateY(${desktopMotions.s2Card1.y}px) rotate(${SERVICE_ITEMS[0].rotation}deg) translateX(${SERVICE_ITEMS[0].offsetX}px)`,
                    pointerEvents: desktopMotions.s2Card1.opacity > 0.5 ? "auto" : "none",
                    visibility: desktopMotions.s2Card1.visible ? "visible" : "hidden",
                  }}
                >
                  <div className="solution-card-top flex items-center justify-between mb-2">
                    <div className="solution-icon-wrap w-8 h-8 rounded-full border border-dashed border-[#8a302f]/40 bg-[#8a302f]/10 text-[#8a302f] flex items-center justify-center shrink-0">
                      {SERVICE_ITEMS[0].icon}
                    </div>
                    <span className="solution-badge font-mono font-bold text-xs text-[#8a302f]">
                      {SERVICE_ITEMS[0].number}
                    </span>
                  </div>
                  <h3 className="solution-title font-bold text-base text-[#1a1a1a]">
                    {SERVICE_ITEMS[0].title}
                  </h3>
                  <div className="solution-link mt-3 text-xs font-bold text-[#8a302f] flex items-center gap-1">
                    <span>EXPLORE</span>
                    <span className="chevron">&rsaquo;</span>
                  </div>
                  <span className="solution-watermark">{SERVICE_ITEMS[0].number}</span>
                </Link>

                {/* Card 02: Inspection & Testing */}
                <Link
                  href={SERVICE_ITEMS[1].href}
                  className="solution-card card-interactive is-clickable bg-white/94 backdrop-blur-md rounded-[20px] p-5 border border-black/[0.08] shadow-xl hover:-translate-y-1 transition-transform block relative overflow-hidden !min-h-0 !h-auto"
                  style={{
                    opacity: desktopMotions.s2Card2.opacity,
                    transform: `translateY(${desktopMotions.s2Card2.y}px) rotate(${SERVICE_ITEMS[1].rotation}deg) translateX(${SERVICE_ITEMS[1].offsetX}px)`,
                    pointerEvents: desktopMotions.s2Card2.opacity > 0.5 ? "auto" : "none",
                    visibility: desktopMotions.s2Card2.visible ? "visible" : "hidden",
                  }}
                >
                  <div className="solution-card-top flex items-center justify-between mb-2">
                    <div className="solution-icon-wrap w-8 h-8 rounded-full border border-dashed border-[#8a302f]/40 bg-[#8a302f]/10 text-[#8a302f] flex items-center justify-center shrink-0">
                      {SERVICE_ITEMS[1].icon}
                    </div>
                    <span className="solution-badge font-mono font-bold text-xs text-[#8a302f]">
                      {SERVICE_ITEMS[1].number}
                    </span>
                  </div>
                  <h3 className="solution-title font-bold text-base text-[#1a1a1a]">
                    {SERVICE_ITEMS[1].title}
                  </h3>
                  <div className="solution-link mt-3 text-xs font-bold text-[#8a302f] flex items-center gap-1">
                    <span>EXPLORE</span>
                    <span className="chevron">&rsaquo;</span>
                  </div>
                  <span className="solution-watermark">{SERVICE_ITEMS[1].number}</span>
                </Link>

                {/* Card 03: Industrial Automation */}
                <Link
                  href={SERVICE_ITEMS[2].href}
                  className="solution-card card-interactive is-clickable bg-white/94 backdrop-blur-md rounded-[20px] p-5 border border-black/[0.08] shadow-xl hover:-translate-y-1 transition-transform block relative overflow-hidden !min-h-0 !h-auto"
                  style={{
                    opacity: desktopMotions.s2Card3.opacity,
                    transform: `translateY(${desktopMotions.s2Card3.y}px) rotate(${SERVICE_ITEMS[2].rotation}deg) translateX(${SERVICE_ITEMS[2].offsetX}px)`,
                    pointerEvents: desktopMotions.s2Card3.opacity > 0.5 ? "auto" : "none",
                    visibility: desktopMotions.s2Card3.visible ? "visible" : "hidden",
                  }}
                >
                  <div className="solution-card-top flex items-center justify-between mb-2">
                    <div className="solution-icon-wrap w-8 h-8 rounded-full border border-dashed border-[#8a302f]/40 bg-[#8a302f]/10 text-[#8a302f] flex items-center justify-center shrink-0">
                      {SERVICE_ITEMS[2].icon}
                    </div>
                    <span className="solution-badge font-mono font-bold text-xs text-[#8a302f]">
                      {SERVICE_ITEMS[2].number}
                    </span>
                  </div>
                  <h3 className="solution-title font-bold text-base text-[#1a1a1a]">
                    {SERVICE_ITEMS[2].title}
                  </h3>
                  <div className="solution-link mt-3 text-xs font-bold text-[#8a302f] flex items-center gap-1">
                    <span>EXPLORE</span>
                    <span className="chevron">&rsaquo;</span>
                  </div>
                  <span className="solution-watermark">{SERVICE_ITEMS[2].number}</span>
                </Link>
              </div>

              {/* ── STAGE 3: Left Panel at left: 3vw ──────── */}
              <div
                className="absolute left-[3vw] top-1/2 -translate-y-1/2 w-[clamp(340px,24vw,440px)] z-20"
                style={{
                  opacity: desktopMotions.s3Panel.opacity,
                  transform: `translateY(${desktopMotions.s3Panel.y}px)`,
                  pointerEvents: desktopMotions.s3Panel.opacity > 0.5 ? "auto" : "none",
                  visibility: desktopMotions.s3Panel.visible ? "visible" : "hidden",
                  maxHeight: "calc(100vh - 180px)",
                }}
              >
                <div className="hero-glass-card hero-stage-card card-accent shadow-2xl w-full bg-white/94 backdrop-blur-xl border border-black/[0.08] rounded-[24px] p-7 sm:p-8 !max-h-none !h-auto">
                  <div className="hero-card-content">
                    <div className="what-we-do-eyebrow mb-3 flex items-center gap-2">
                      <span className="eyebrow-bar w-5 h-0.5 bg-[#8a302f]" />
                      <span className="text-xs font-mono font-bold tracking-widest text-[#8a302f]">WHAT WE DO</span>
                      <span className="eyebrow-bar w-5 h-0.5 bg-[#8a302f]" />
                    </div>
                    <h2 className="hero-title mt-4 text-2xl sm:text-[30px] font-extrabold leading-tight text-[#1a1a1a]">
                      Engineered Excellence in Custody Metering &amp; Automation
                    </h2>
                    <p className="hero-desc mt-3.5 text-sm text-neutral-600 leading-relaxed">
                      Custody metering, industrial automation, and inspection &amp; testing — backed by strategic OEM partnerships across oil &amp; gas, power, and commercial sectors.
                    </p>
                  </div>
                  <div className="hero-cta-group mt-6 flex items-center gap-3.5">
                    <Link href="/contacts/" className="btn btn-primary" id="hero-stage3-btn-contact">
                      Contact Us &rarr;
                    </Link>
                    <Link href="/services/" className="btn btn-secondary" id="hero-stage3-btn-services">
                      OUR SERVICES &rsaquo;
                    </Link>
                  </div>
                </div>
              </div>

              {/* Phase B Tail Centered Two-Button Row at 72vh */}
              <div
                className="absolute top-[72vh] left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex items-center justify-center gap-4 pointer-events-auto"
                style={{
                  opacity: desktopMotions.s3EndCtas.opacity,
                  transform: `translate(-50%, calc(-50% + ${desktopMotions.s3EndCtas.y}px))`,
                  pointerEvents: desktopMotions.s3EndCtas.opacity > 0.5 ? "auto" : "none",
                  visibility: desktopMotions.s3EndCtas.visible ? "visible" : "hidden",
                }}
              >
                <Link
                  href="/contacts/"
                  className="btn btn-primary px-8 py-4 text-base font-bold shadow-2xl hover:scale-105 active:scale-95 transition-transform"
                  id="hero-end-btn-contact"
                >
                  Contact Us &rarr;
                </Link>
                <Link
                  href="/services/"
                  className="btn btn-secondary px-8 py-4 text-base font-bold shadow-2xl hover:scale-105 active:scale-95 transition-transform bg-white/20 hover:bg-white/30 text-white border border-white/30"
                  id="hero-end-btn-services"
                >
                  OUR SERVICES &rsaquo;
                </Link>
              </div>
            </>
          )}

          {/* ── Right-Edge Chapter Navigation Dots (3 Stages - Desktop & Mobile) ── */}
          <nav
            className="absolute right-2 sm:right-[20px] top-1/2 -translate-y-1/2 flex flex-col gap-2.5 sm:gap-3 z-30 pointer-events-auto"
            aria-label="Hero navigation chapters"
          >
            {CHAPTER_DOTS.map((dot, idx) => {
              const isActive = currentStage === (idx + 1);
              return (
                <button
                  key={dot.label}
                  type="button"
                  onClick={() => scrollToProgress(dot.progress)}
                  aria-label={`Jump to stage ${idx + 1}: ${dot.label}`}
                  className="group flex items-center justify-end gap-1.5 p-1 focus:outline-none"
                >
                  <span className="text-[11px] font-mono text-white/70 opacity-0 group-hover:opacity-100 transition-opacity bg-black/60 px-2 py-0.5 rounded hidden sm:inline-block">
                    {dot.label}
                  </span>
                  <span
                    className={`block rounded-full transition-all duration-300 ${isActive
                      ? "w-2 sm:w-2.5 h-5.5 sm:h-6 bg-[#8a302f]"
                      : isMobile
                        ? "w-2 h-2 bg-black/35"
                        : "w-2.5 h-2.5 bg-white/40 group-hover:bg-white"
                      }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* ================================================================
              MOBILE VIEWPORT LAYOUT (window.innerWidth <= 768px portrait)
              Top Card + Center 3D Frame Viewport + Bottom Component Area
              ================================================================ */}
          {isMobile && (
            <>
              {/* ── MOBILE STAGE 1: Shared Top Panel + Bottom Slider & 4-Col Stats ── */}
              <div
                id="hero-mobile-s1-top"
                className="mobile-hero-top-panel"
                inert={mobileMotions.s1TopPanel.opacity <= 0.005}
                style={{
                  opacity: mobileMotions.s1TopPanel.opacity,
                  transform: `translate3d(${mobileMotions.s1TopPanel.x}px, ${mobileMotions.s1TopPanel.y}px, 0)`,
                  pointerEvents: mobileMotions.s1TopPanel.opacity >= 0.999 ? "auto" : "none",
                  visibility: mobileMotions.s1TopPanel.visible ? "visible" : "hidden",
                }}
              >
                <div className="hero-s1-crossfade-stack">
                  {outgoingStage1Slide && (
                    <div
                      key={`mob-exit-${panelTransitionSeq}-${outgoingStage1Slide.index}`}
                      className="hero-s1-crossfade-layer is-exiting"
                      aria-hidden="true"
                    >
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#8a302f]/10 text-[#8a302f] text-[10px] font-bold uppercase tracking-wider mb-1.5 whitespace-nowrap">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#8a302f]" />
                        <span>{outgoingStage1Slide.panelPill}</span>
                      </div>
                      <div className="mobile-hero-top-title">
                        {outgoingStage1Slide.panelHeading}
                      </div>
                      <p className="mobile-hero-top-desc">
                        {outgoingStage1Slide.panelDesc}
                      </p>
                    </div>
                  )}
                  <div
                    key={`mob-enter-${panelTransitionSeq}-${activeStage1Slide.index}`}
                    className={`hero-s1-crossfade-layer${panelTransitionSeq > 0 ? " is-entering" : ""}`}
                  >
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#8a302f]/10 text-[#8a302f] text-[10px] font-bold uppercase tracking-wider mb-1.5 whitespace-nowrap">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#8a302f]" />
                      <span>{activeStage1Slide.panelPill}</span>
                    </div>
                    <h1 className="mobile-hero-top-title">
                      {activeStage1Slide.panelHeading}
                    </h1>
                    <p className="mobile-hero-top-desc">
                      {activeStage1Slide.panelDesc}
                    </p>
                  </div>
                </div>
                <div className="mobile-hero-btn-row">
                  <Link href={activeStage1Slide.panelCtaHref} className="btn btn-primary mobile-hero-btn">
                    <span
                      key={`mob-cta-${panelTransitionSeq}-${activeStage1Slide.index}`}
                      className={panelTransitionSeq > 0 ? "hero-s1-crossfade-layer is-entering inline-flex items-center gap-1.5" : "inline-flex items-center gap-1.5"}
                    >
                      <span>{activeStage1Slide.panelCtaLabel}</span>
                      <span aria-hidden="true">&rarr;</span>
                    </span>
                  </Link>
                  <Link href="/products/" className="btn btn-secondary mobile-hero-btn">
                    OUR PRODUCTS
                  </Link>
                </div>
              </div>

              {/* Bottom Area: Compact Horizontal Slider + 1-Row 4-Col Stats Bar (safe above WhatsApp) */}
              <div
                className="mobile-s1-bottom"
                style={{
                  visibility: (mobileMotions.s1Slider.visible || mobileMotions.s1Stats.visible) ? "visible" : "hidden",
                }}
              >
                {/* Full-Bleed Mobile Slider Card */}
                <div
                  id="hero-showcase-mobile"
                  className="mobile-s1-slider"
                  inert={mobileMotions.s1Slider.opacity <= 0.005}
                  style={{
                    opacity: mobileMotions.s1Slider.opacity,
                    transform: `translate3d(${mobileMotions.s1Slider.x}px, ${mobileMotions.s1Slider.y}px, 0) scale(${mobileMotions.s1Slider.scale})`,
                    pointerEvents: mobileMotions.s1Slider.opacity >= 0.999 ? "auto" : "none",
                    visibility: mobileMotions.s1Slider.visible ? "visible" : "hidden",
                  }}
                  onKeyDown={handleSliderKeyDown}
                  onMouseEnter={() => { isSliderPaused.current = true; }}
                  onMouseLeave={() => { isSliderPaused.current = false; }}
                  onPointerDown={handleMobileSliderPointerDown}
                  onPointerUp={(e) => handleMobileSliderPointerEnd(e, false)}
                  onPointerCancel={(e) => handleMobileSliderPointerEnd(e, true)}
                >
                  <div className="mobile-s1-slider-media">
                    {SHOWCASE_SLIDES.map((slide, i) => {
                      const isActive = i === showcaseIndex;
                      if (slide.type === "video") {
                        return (
                          <video
                            key={slide.index}
                            ref={(el) => { videoRefs.current[i] = el; }}
                            src={slide.src}
                            poster={slide.poster}
                            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-400 ${isActive ? "opacity-100" : "opacity-0 pointer-events-none"}`}
                            muted
                            loop
                            playsInline
                            preload="metadata"
                          />
                        );
                      }
                      return (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          key={slide.index}
                          src={slide.src}
                          alt={slide.alt}
                          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-400 ${isActive ? "opacity-100" : "opacity-0 pointer-events-none"}`}
                        />
                      );
                    })}
                  </div>

                  {/* Top & Bottom Dark Readability Scrim */}
                  <div className="mobile-s1-slider-scrim" aria-hidden="true" />

                  {/* Foreground Overlaid Header, Title, Dots & Controls */}
                  <div className="mobile-s1-slider-overlay">
                    {/* Top Row: Slide Tag Pill Left + Certifications Right */}
                    <div className="flex items-center justify-between gap-2 min-w-0">
                      <div className="mobile-s1-slider-tag inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-white text-[10.5px] font-bold uppercase tracking-wider whitespace-nowrap shrink-0">
                        <span className="text-[#e05250] text-[9px] leading-none">&#9658;</span>
                        <span>{SHOWCASE_SLIDES[showcaseIndex].tag}</span>
                      </div>
                      <div className="mobile-s1-slider-certs flex items-center gap-1 shrink-0">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="/about/cert-iso9001.png" alt="ISO 9001" className="h-[18px] sm:h-[20px] w-auto object-contain" />
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="/about/cert-iso14001.png" alt="ISO 14001" className="h-[18px] sm:h-[20px] w-auto object-contain" />
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="/about/cert-iso45001.png" alt="ISO 45001" className="h-[18px] sm:h-[20px] w-auto object-contain" />
                      </div>
                    </div>

                    {/* Bottom Row: Full Title + 4 Tappable Dots Left, Control Pill Bottom-Right */}
                    <div className="flex items-end justify-between gap-2 min-w-0">
                      <div className="flex-1 min-w-0 flex flex-col justify-end">
                        <h3 className="mobile-s1-slider-title-full text-[14px] sm:text-[15px] font-bold text-white leading-tight line-clamp-2 drop-shadow-sm">
                          {SHOWCASE_SLIDES[showcaseIndex].alt}
                        </h3>
                        <div className="mt-1.5 flex items-center gap-1.5" role="tablist" aria-label="Showcase slide selectors">
                          {SHOWCASE_SLIDES.map((slide, i) => {
                            const isActive = i === showcaseIndex;
                            return (
                              <button
                                key={slide.index}
                                type="button"
                                role="tab"
                                aria-selected={isActive}
                                aria-label={slide.alt}
                                onClick={() => handleSelectSlide(i)}
                                className="py-1 px-0.5 flex items-center justify-center focus:outline-none cursor-pointer"
                              >
                                <span
                                  className={`block h-1.5 rounded-full transition-all duration-300 ${isActive
                                    ? "w-5 bg-[#e05250] shadow-sm"
                                    : "w-1.5 bg-white/55 hover:bg-white/85"
                                    }`}
                                />
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="mobile-s1-slider-controls inline-flex items-center rounded-full bg-white text-[#111622] shadow-lg h-[40px] px-0.5 shrink-0 whitespace-nowrap">
                        <button
                          type="button"
                          onClick={handlePrevSlide}
                          aria-label="Previous slide"
                          className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center text-[12px] font-bold hover:text-[#8a302f] cursor-pointer"
                        >
                          &larr;
                        </button>
                        <span className="mobile-s1-slider-counter font-mono font-bold text-[10.5px] tabular-nums px-0.5">
                          {String(showcaseIndex + 1).padStart(2, "0")} / {String(SHOWCASE_SLIDES.length).padStart(2, "0")}
                        </span>
                        <button
                          type="button"
                          onClick={handleNextSlide}
                          aria-label="Next slide"
                          className="min-w-[40px] min-h-[40px] px-2 inline-flex items-center justify-center gap-1 text-[10.5px] font-bold hover:text-[#8a302f] cursor-pointer whitespace-nowrap"
                        >
                          <span>NEXT</span>
                          <span>&rarr;</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Single-Row 4 Mini-Column Stats Bar (Always immediate final values) */}
                <div
                  id="hero-mobile-stats"
                  className="mobile-s1-stats"
                  inert={mobileMotions.s1Stats.opacity <= 0.005}
                  style={{
                    opacity: mobileMotions.s1Stats.opacity,
                    transform: `translate3d(${mobileMotions.s1Stats.x}px, ${mobileMotions.s1Stats.y}px, 0)`,
                    pointerEvents: mobileMotions.s1Stats.opacity >= 0.999 ? "auto" : "none",
                    visibility: mobileMotions.s1Stats.visible ? "visible" : "hidden",
                  }}
                >
                  <div className="mobile-s1-stat-item">
                    <span className="mobile-s1-stat-idx text-[8px] font-mono font-bold text-[#8a302f] leading-none mb-0.5">/01</span>
                    <span className="mobile-s1-stat-num">{countYears}+</span>
                    <span className="mobile-s1-stat-label">YEARS EXPERIENCE</span>
                  </div>
                  <div className="mobile-s1-stat-item">
                    <span className="mobile-s1-stat-idx text-[8px] font-mono font-bold text-[#8a302f] leading-none mb-0.5">/02</span>
                    <span className="mobile-s1-stat-num">{countIndustries}</span>
                    <span className="mobile-s1-stat-label">INDUSTRIES SERVED</span>
                  </div>
                  <div className="mobile-s1-stat-item">
                    <span className="mobile-s1-stat-idx text-[8px] font-mono font-bold text-[#8a302f] leading-none mb-0.5">/03</span>
                    <span className="mobile-s1-stat-num">{countClients}+</span>
                    <span className="mobile-s1-stat-label">APPROVED CLIENTS</span>
                  </div>
                  <div className="mobile-s1-stat-item">
                    <span className="mobile-s1-stat-idx text-[8px] font-mono font-bold text-[#8a302f] leading-none mb-0.5">/04</span>
                    <span className="mobile-s1-stat-num">{countVendors}+</span>
                    <span className="mobile-s1-stat-label">GLOBAL VENDORS</span>
                  </div>
                </div>
              </div>

              {/* ── MOBILE STAGE 2: Shared Top Panel + Square Swipeable Carousel ── */}
              <div
                id="hero-mobile-s2-top"
                className="mobile-hero-top-panel"
                style={{
                  opacity: mobileMotions.s2TopPanel.opacity,
                  transform: `translateY(${mobileMotions.s2TopPanel.y}px)`,
                  pointerEvents: mobileMotions.s2TopPanel.opacity > 0.5 ? "auto" : "none",
                  visibility: mobileMotions.s2TopPanel.visible ? "visible" : "hidden",
                }}
              >
                <div className="text-[10px] font-mono font-bold tracking-widest text-[#8a302f] flex items-center gap-1.5 mb-1.5">
                  <span className="w-3.5 h-0.5 bg-[#8a302f]" />
                  <span>WHAT WE DO</span>
                  <span className="w-3.5 h-0.5 bg-[#8a302f]" />
                </div>
                <h2 className="mobile-hero-top-title">
                  Precision solutions for critical industries
                </h2>
                <p className="mobile-hero-top-desc">
                  Precision-engineered turnkey architectures across flow measurement, in-situ inspection, and industrial automation — trusted by leading operators since 2008.
                </p>
              </div>

              {/* Bottom Area: Cyclic Vertical-Swipe Stacked Service Deck + Dots + Swipe Hint */}
              <div
                id="hero-mobile-s2-deck-wrap"
                className={`mobile-s2-deck-wrap ${showDeckNudge ? "mobile-deck-nudge" : ""}`}
                style={{
                  opacity: mobileMotions.s2CardDeck.opacity,
                  transform: `translateY(${mobileMotions.s2CardDeck.y}px)`,
                  pointerEvents: mobileMotions.s2CardDeck.opacity > 0.5 ? "auto" : "none",
                  visibility: mobileMotions.s2CardDeck.visible ? "visible" : "hidden",
                }}
              >
                <div
                  ref={deckStageRef}
                  id="hero-mobile-s2-deck"
                  role="group"
                  aria-roledescription="carousel"
                  aria-label="Core service areas stacked deck"
                  tabIndex={0}
                  onKeyDown={handleDeckKeyDown}
                  onPointerDown={handleDeckPointerDown}
                  onPointerMove={handleDeckPointerMove}
                  onPointerUp={(e) => finishDeckDrag(e, false)}
                  onPointerCancel={(e) => finishDeckDrag(e, true)}
                  onClickCapture={(e) => {
                    if (pointerStateRef.current.wasDrag) {
                      pointerStateRef.current.wasDrag = false;
                      e.preventDefault();
                      e.stopPropagation();
                    }
                  }}
                  className="mobile-s2-deck-stage"
                >
                  {SERVICE_ITEMS.map((service, idx) => {
                    const count = SERVICE_ITEMS.length;
                    const slot = (idx - activeServiceIdx + count) % count; // 0 = front, 1 = middle, 2 = back
                    const isFront = slot === 0;

                    let translateY = slot === 0 ? 0 : slot === 1 ? 13 : 26;
                    let scale = slot === 0 ? 1 : slot === 1 ? 0.95 : 0.9;
                    let opacity = slot === 0 ? 1 : slot === 1 ? 0.9 : 0.8;
                    let rotate = 0;
                    let zIndex = slot === 0 ? 30 : slot === 1 ? 20 : 10;
                    let transition = prefersReducedMotion
                      ? "opacity 220ms ease"
                      : "transform 300ms cubic-bezier(0.22, 1, 0.36, 1), opacity 280ms ease";

                    const stageH = deckStageHeight || 220;
                    const aboveY = -Math.round(stageH * 1.1);

                    if (deckDrag.dragging && deckDrag.y !== 0) {
                      transition = "none";
                      const dy = deckDrag.y;
                      const tilt = prefersReducedMotion
                        ? 0
                        : Math.max(-2, Math.min(2, dy / 55));

                      if (dy < 0) {
                        const dragT = Math.min(1, Math.abs(dy) / 140) * 0.55;
                        if (slot === 0) {
                          translateY = dy;
                          rotate = tilt;
                          opacity = Math.max(0.48, 1 - Math.abs(dy) / 320);
                          zIndex = 35;
                        } else if (slot === 1) {
                          translateY = 13 * (1 - dragT);
                          scale = 0.95 + 0.05 * dragT;
                          opacity = 0.9 + 0.1 * dragT;
                        } else {
                          translateY = 26 - 13 * dragT;
                          scale = 0.9 + 0.05 * dragT;
                          opacity = 0.8 + 0.1 * dragT;
                        }
                      } else if (dy > 8) {
                        const dragProgress = clamp((dy - 8) / 140, 0, 1);
                        const propT = Math.min(1, dy / 140) * 0.5;
                        if (slot === 2) {
                          // Incoming back card tracks finger down from above deck with top z-index
                          translateY = Math.min(0, aboveY + dy * 1.1);
                          scale = 1;
                          rotate = tilt;
                          opacity = 0.2 + dragProgress * 0.8;
                          zIndex = 35;
                        } else if (slot === 0) {
                          translateY = 13 * propT;
                          scale = 1 - 0.05 * propT;
                          opacity = 1 - 0.1 * propT;
                          zIndex = 20;
                        } else {
                          translateY = 13 + 13 * propT;
                          scale = 0.95 - 0.05 * propT;
                          opacity = 0.9 - 0.1 * propT;
                          zIndex = 10;
                        }
                      }
                    } else if (deckTransition) {
                      if (deckTransition.mode === "next-fly" && deckTransition.cardIdx === idx) {
                        translateY = -125;
                        scale = 0.96;
                        rotate = -1.5;
                        opacity = 0.22;
                        zIndex = 35;
                        transition = "transform 175ms cubic-bezier(0.22, 1, 0.36, 1), opacity 175ms ease";
                      } else if (deckTransition.mode === "next-settle" && deckTransition.cardIdx === idx) {
                        zIndex = 10;
                        transition = "transform 160ms cubic-bezier(0.22, 1, 0.36, 1), opacity 160ms ease";
                      } else if (deckTransition.mode === "prev-prep") {
                        // Set incoming start pose & ALL final z-indexes WITHOUT transition before animating
                        transition = "none";
                        if (idx === deckTransition.cardIdx) {
                          translateY = deckTransition.startY ?? aboveY;
                          scale = 1;
                          rotate = deckTransition.startRotate ?? 1.2;
                          opacity = deckTransition.startOpacity ?? 0.2;
                          zIndex = 30;
                        } else if (slot === 1) {
                          const propT = deckTransition.fromPropT ?? 0;
                          translateY = 13 * propT;
                          scale = 1 - 0.05 * propT;
                          opacity = 1 - 0.1 * propT;
                          zIndex = 20;
                        } else {
                          const propT = deckTransition.fromPropT ?? 0;
                          translateY = 13 + 13 * propT;
                          scale = 0.95 - 0.05 * propT;
                          opacity = 0.9 - 0.1 * propT;
                          zIndex = 10;
                        }
                      } else if (deckTransition.mode === "prev-animate") {
                        // Z-index already matches final order (30 / 20 / 10); glide cleanly into rest slots
                        transition = prefersReducedMotion
                          ? "opacity 220ms ease"
                          : "transform 300ms cubic-bezier(0.22, 1, 0.36, 1), opacity 280ms ease";
                      } else if (deckTransition.mode === "spring-down") {
                        if (idx === deckTransition.cardIdx) {
                          translateY = deckTransition.startY ?? aboveY;
                          scale = 1;
                          rotate = 0;
                          opacity = 0;
                          zIndex = 35;
                          transition = "transform 260ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms ease";
                        } else {
                          transition = "transform 260ms cubic-bezier(0.22, 1, 0.36, 1), opacity 240ms ease";
                        }
                      } else if (deckTransition.mode === "spring-down-reset") {
                        transition = "none";
                      }
                    }

                    const slotClass =
                      slot === 0 ? "is-front" : slot === 1 ? "is-middle" : "is-back";

                    return (
                      <Link
                        key={service.number}
                        href={service.href}
                        data-service-index={idx}
                        data-slot={slot}
                        aria-hidden={!isFront}
                        tabIndex={isFront ? 0 : -1}
                        onClick={(e) => {
                          if (!isFront) {
                            e.preventDefault();
                            bringDeckCardToFront(idx);
                          }
                        }}
                        className={`mobile-s2-deck-card ${slotClass}`}
                        style={{
                          transform: `translate3d(0, ${translateY}px, 0) scale(${scale}) rotate(${rotate}deg)`,
                          opacity,
                          zIndex,
                          transition,
                        }}
                      >
                        <div className="flex items-start justify-between gap-2 relative z-10">
                          <div className="w-8 h-8 rounded-full border border-dashed border-[#8a302f]/40 bg-[#8a302f]/10 text-[#8a302f] flex items-center justify-center shrink-0">
                            {service.icon}
                          </div>
                          <span className="font-mono font-bold text-xs text-[#8a302f]">
                            {service.number}
                          </span>
                        </div>

                        <h3 className="font-extrabold text-[15.5px] sm:text-[16.5px] text-[#1a1a1a] leading-snug relative z-10 my-auto py-1">
                          {service.title}
                        </h3>

                        <div className="text-[11px] font-bold tracking-wide text-[#8a302f] flex items-center gap-1 relative z-10">
                          <span>EXPLORE</span>
                          <span>&rsaquo;</span>
                        </div>

                        <span className="absolute right-3 bottom-1 text-[46px] font-black leading-none text-black/[0.045] select-none pointer-events-none">
                          {service.number}
                        </span>
                      </Link>
                    );
                  })}
                </div>

                {/* 3 Tappable Deck Indicator Dots */}
                <div className="mt-8 flex items-center justify-center gap-1.5" role="tablist" aria-label="Service card indicators">
                  {SERVICE_ITEMS.map((service, idx) => {
                    const isActive = idx === activeServiceIdx;
                    return (
                      <button
                        key={service.number}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={`Show card ${service.number}: ${service.title}`}
                        onClick={() => bringDeckCardToFront(idx)}
                        className="p-1 flex items-center justify-center focus:outline-none cursor-pointer"
                      >
                        <span
                          className={`block h-1.5 rounded-full transition-all duration-300 ${isActive
                            ? "w-5 bg-[#8a302f] shadow-sm"
                            : "w-1.5 bg-white/55 hover:bg-white/80"
                            }`}
                        />
                      </button>
                    );
                  })}
                </div>

                {/* Subtle Swipe Hint under Dots (fades after first interaction) */}
                <div
                  id="hero-mobile-s2-swipe-hint"
                  className="mt-0.5 flex items-center justify-center gap-1 text-[10px] font-medium tracking-wider uppercase text-white/75 pointer-events-none transition-opacity duration-300"
                  style={{ opacity: hasInteractedDeck ? 0 : 1 }}
                  aria-hidden="true"
                >
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m7 15 5 5 5-5" />
                    <path d="m7 9 5-5 5 5" />
                  </svg>
                  <span>Swipe</span>
                </div>
              </div>

              {/* ── MOBILE STAGE 3: Shared Top Panel ── */}
              <div
                id="hero-mobile-s3-top"
                className="mobile-hero-top-panel"
                style={{
                  opacity: mobileMotions.s3TopPanel.opacity,
                  transform: `translateY(${mobileMotions.s3TopPanel.y}px)`,
                  pointerEvents: mobileMotions.s3TopPanel.opacity > 0.5 ? "auto" : "none",
                  visibility: mobileMotions.s3TopPanel.visible ? "visible" : "hidden",
                }}
              >
                <div className="text-[10px] font-mono font-bold tracking-widest text-[#8a302f] flex items-center gap-1.5 mb-1.5">
                  <span className="w-3.5 h-0.5 bg-[#8a302f]" />
                  <span>WHAT WE DO</span>
                  <span className="w-3.5 h-0.5 bg-[#8a302f]" />
                </div>
                <h2 className="mobile-hero-top-title">
                  Engineered Excellence in Custody Metering &amp; Automation
                </h2>
                <p className="mobile-hero-top-desc">
                  Custody metering, industrial automation, and inspection &amp; testing — backed by strategic OEM partnerships across oil &amp; gas, power, and commercial sectors.
                </p>
                <div className="mobile-hero-btn-row">
                  <Link href="/contacts/" className="btn btn-primary mobile-hero-btn">
                    Contact Us &rarr;
                  </Link>
                  <Link href="/services/" className="btn btn-secondary mobile-hero-btn">
                    <span>OUR SERVICES</span>
                    <span className="hidden min-[360px]:inline">&rsaquo;</span>
                  </Link>
                </div>
              </div>

              {/* ── MOBILE END POSTER (Clean HTML Poster Replacing Cropped Frame Poster) ── */}
              <div
                id="hero-mobile-end-poster"
                className="mobile-end-poster"
                style={{
                  opacity: mobileMotions.s3EndPoster.opacity,
                  transform: `translateY(calc(-50% + ${mobileMotions.s3EndPoster.y}px))`,
                  pointerEvents: mobileMotions.s3EndPoster.opacity > 0.5 ? "auto" : "none",
                  visibility: mobileMotions.s3EndPoster.visible ? "visible" : "hidden",
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/logo.svg"
                  alt="Texas Technical Services Co."
                  className="w-16 h-16 max-[359px]:w-14 max-[359px]:h-14 object-contain drop-shadow-[0_6px_18px_rgba(0,0,0,0.65)]"
                />
                <h2 className="mt-3.5 text-[21px] min-[400px]:text-[24px] leading-[1.15] font-extrabold tracking-tight text-white">
                  TEXAS TECHNICAL<br />SERVICES CO.
                </h2>
                <p className="mt-2.5 text-[13px] sm:text-[14px] leading-snug text-neutral-300 max-w-[330px]">
                  Complete Automation &bull; Metering &bull; Instrumentation &bull; Digitalization Solutions.
                </p>
                <div className="mobile-hero-btn-row mt-5 max-w-[340px]">
                  <Link
                    href="/contacts/"
                    className="btn btn-primary mobile-hero-btn shadow-lg"
                    id="hero-mobile-end-contact"
                  >
                    Contact Us &rarr;
                  </Link>
                  <Link
                    href="/services/"
                    className="btn btn-secondary mobile-hero-btn mobile-end-btn-secondary shadow-lg"
                    id="hero-mobile-end-services"
                  >
                    <span>OUR SERVICES</span>
                    <span className="hidden min-[360px]:inline">&rsaquo;</span>
                  </Link>
                </div>
              </div>
            </>
          )}

        </div>
      </div>
    </section>
  );
}
