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
    panel: stageRange(0, [0.00, 0.00, 0.88, 0.98]),
    slider: stageRange(0, [0.00, 0.00, 0.88, 0.98]),
    stats: stageRange(0, [0.00, 0.00, 0.88, 0.98]),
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
  stage1_topPanel: stageRange(0, [0.00, 0.00, 0.88, 0.98]),
  stage1_slider: stageRange(0, [0.333, 0.433, 0.88, 0.98]),
  stage1_stats: stageRange(0, [0.667, 0.767, 0.88, 0.98]),
  stage2_topPanel: stageRange(1, [0.00, 0.13, 0.88, 1.00]),
  stage2_cardDeck: stageRange(1, [0.00, 0.13, 0.88, 1.00]),
  stage3_topPanel: stageRange(2, [0.00, 0.15, 0.90, 1.00]),
  stage3_endCtas: [0.88, 0.93, 2, 2] as const,
};

// ── Math & Easing Helpers ───────────────────────────────────────────────────
function clamp(val: number, min = 0, max = 1) {
  return Math.max(min, Math.min(max, val));
}

export interface CardMotion {
  opacity: number;
  y: number;
  visible: boolean;
}

// Pure function computing opacity and translateY for any normalized progress (0..1)
export function getCardMotion(
  progress: number,
  range: ProgressRange,
  slideDistance = 24
): CardMotion {
  const [inStart, inFull, outStart, outGone] = range;

  // 1. Before entrance
  if (progress < inStart) {
    return { opacity: 0, y: slideDistance, visible: false };
  }
  // 2. Fading in (handles immediate start when inStart === inFull)
  if (progress <= inFull) {
    if (inStart === inFull) {
      return { opacity: 1, y: 0, visible: true };
    }
    const t = clamp((progress - inStart) / (inFull - inStart), 0, 1);
    const ease = 1 - Math.pow(1 - t, 3);
    const opacity = Number(ease.toFixed(3));
    return {
      opacity,
      y: Math.round(slideDistance * (1 - ease)),
      visible: opacity > 0.005,
    };
  }
  // 3. Fully visible hold range
  if (progress < outStart) {
    return { opacity: 1, y: 0, visible: true };
  }
  // 4. Fading out
  if (progress <= outGone) {
    if (outStart === outGone) {
      return { opacity: 0, y: -Math.round(slideDistance * 0.6), visible: false };
    }
    const t = clamp((progress - outStart) / (outGone - outStart), 0, 1);
    const ease = t * t * (3 - 2 * t);
    const opacity = Number(Math.max(0, 1 - ease).toFixed(3));
    return {
      opacity,
      y: Math.round(-slideDistance * 0.6 * ease),
      visible: opacity > 0.005,
    };
  }
  // 5. After exit
  return { opacity: 0, y: -Math.round(slideDistance * 0.6), visible: false };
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
  },
  {
    index: 3,
    tag: "NDT & TESTING",
    name: "NDT & Test",
    type: "image" as const,
    src: "/homevideos/INSPECTION-AND-TESTING1.jpg",
    thumb: "/homevideos/INSPECTION-AND-TESTING1.jpg",
    alt: "NDT and Testing",
  },
];

const SERVICE_ITEMS = [
  {
    number: "01",
    title: "Flow Measurement & Control",
    href: "/service/flow-measurement-solutions/",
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
    href: "/service/inspection-testing/",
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
    href: "/service/industrial-automation/",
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
  const isSliderPaused = useRef(false);
  const autoPlayTimer = useRef<NodeJS.Timeout | null>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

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
  const isSliderVisible = progressVal >= TIMELINE.stage1.slider[0] && progressVal < STAGE_SPAN;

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

  const handlePrevSlide = useCallback(() => {
    setShowcaseIndex((prev) => (prev - 1 + SHOWCASE_SLIDES.length) % SHOWCASE_SLIDES.length);
    resetSliderTimer();
  }, [resetSliderTimer]);

  const handleNextSlide = useCallback(() => {
    setShowcaseIndex((prev) => (prev + 1) % SHOWCASE_SLIDES.length);
    resetSliderTimer();
  }, [resetSliderTimer]);

  const handleSelectSlide = useCallback((idx: number) => {
    setShowcaseIndex(idx);
    resetSliderTimer();
  }, [resetSliderTimer]);

  // Video sync
  useEffect(() => {
    videoRefs.current.forEach((vid, i) => {
      if (!vid) return;
      if (i === showcaseIndex && isSliderVisible && isVisible.current) {
        vid.currentTime = 0;
        vid.play().catch(() => {});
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
        }).catch(() => {});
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
        }).catch(() => {});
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
          }).catch(() => {});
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
      s1Panel: getCardMotion(progressVal, TIMELINE.stage1.panel, 24),
      s1Slider: getCardMotion(progressVal, TIMELINE.stage1.slider, 24),
      s1Stats: getCardMotion(progressVal, TIMELINE.stage1.stats, 20),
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
      s1TopPanel: getCardMotion(progressVal, MOBILE_TIMELINE.stage1_topPanel, 16),
      s1Slider: getCardMotion(progressVal, MOBILE_TIMELINE.stage1_slider, 16),
      s1Stats: getCardMotion(progressVal, MOBILE_TIMELINE.stage1_stats, 16),
      s2TopPanel: getCardMotion(progressVal, MOBILE_TIMELINE.stage2_topPanel, 16),
      s2CardDeck: getCardMotion(progressVal, MOBILE_TIMELINE.stage2_cardDeck, 16),
      s3TopPanel: getCardMotion(progressVal, MOBILE_TIMELINE.stage3_topPanel, 16),
      s3EndCtas: getCardMotion(progressVal, MOBILE_TIMELINE.stage3_endCtas, 16),
    };
  }, [progressVal]);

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
                <div>S2 Rows: <span className="text-yellow-300">{mobileMotions.s2CardDeck.opacity}</span> (all 3)</div>
                <div>S3 Top: <span className="text-yellow-300">{mobileMotions.s3TopPanel.opacity}</span></div>
                <div>S3 End CTAs: <span className="text-yellow-300">{mobileMotions.s3EndCtas.opacity}</span></div>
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

        {/* ── Overlay Layer: Cards & Placement ───────────────────────────── */}
        <div className="absolute inset-0 z-10 pointer-events-none">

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
                  className="w-[45%] flex"
                  style={{
                    opacity: desktopMotions.s1Panel.opacity,
                    transform: `translateY(${desktopMotions.s1Panel.y}px)`,
                    pointerEvents: desktopMotions.s1Panel.opacity > 0.5 ? "auto" : "none",
                    visibility: desktopMotions.s1Panel.visible ? "visible" : "hidden",
                  }}
                >
                  <div className="hero-glass-card hero-stage-card card-accent shadow-2xl w-full bg-white/94 backdrop-blur-xl border border-black/[0.08] rounded-[20px] p-6 sm:p-8 !max-h-none flex flex-col justify-between">
                    <div className="hero-card-content">
                      <div className="hero-badge inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#8a302f]/10 text-[#8a302f] text-xs font-bold uppercase tracking-wider">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#8a302f]" />
                        <span>FLOW MEASUREMENT &amp; AUTOMATION</span>
                      </div>
                      <h1 className="hero-title mt-4 text-2xl sm:text-[32px] font-extrabold leading-tight text-[#1a1a1a]">
                        Flow Measurement &amp;<br />Control System Solutions
                      </h1>
                      <p className="hero-desc mt-3.5 text-sm sm:text-base text-neutral-600 leading-relaxed">
                        Where flow measurement challenges meet solutions. Expert metering consultants with in-depth knowledge of API, AGA, and custody metering standards.
                      </p>
                    </div>
                    <div className="hero-cta-group mt-auto pt-4 flex items-center gap-3.5">
                      <Link href="/services/" className="btn btn-primary" id="hero-btn-know-more">
                        Know More &rarr;
                      </Link>
                      <Link href="/products/" className="btn btn-secondary" id="hero-btn-products">
                        OUR PRODUCTS
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Right Slider Card: ~52% width, starts on slide 1 (Industrial) */}
                <div
                  className="w-[52%] flex flex-col justify-center"
                  style={{
                    opacity: desktopMotions.s1Slider.opacity,
                    transform: `translateY(${desktopMotions.s1Slider.y}px)`,
                    pointerEvents: desktopMotions.s1Slider.opacity > 0.5 ? "auto" : "none",
                    visibility: desktopMotions.s1Slider.visible ? "visible" : "hidden",
                  }}
                  onMouseEnter={() => { isSliderPaused.current = true; }}
                  onMouseLeave={() => { isSliderPaused.current = false; }}
                >
                  <div
                    className="hero-showcase-card shadow-2xl rounded-[24px] overflow-hidden bg-[#111622] border border-white/12 h-[380px] relative"
                    id="hero-showcase"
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
                className="hero-stats-strip absolute bottom-[clamp(16px,3vh,32px)] left-0 right-0 mx-auto w-[min(1420px,86vw)] z-20 shadow-2xl bg-white/94 backdrop-blur-xl border border-black/[0.08] rounded-[20px] px-8 py-4.5 grid grid-cols-4 gap-6"
                style={{
                  opacity: desktopMotions.s1Stats.opacity,
                  transform: `translateY(${desktopMotions.s1Stats.y}px)`,
                  pointerEvents: desktopMotions.s1Stats.opacity > 0.5 ? "auto" : "none",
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
                    className={`block rounded-full transition-all duration-300 ${
                      isActive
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
              {/* ── MOBILE STAGE 1: Top Card + Bottom Slider & Stats ───────── */}
              {/* Top Card (sub-step 1): Flow Measurement & Control System Solutions */}
              <div
                className="absolute top-[72px] sm:top-[76px] left-3.5 right-3.5 sm:left-4 sm:right-4 z-20 bg-white/95 backdrop-blur-xl rounded-[22px] p-4 sm:p-5 border border-black/[0.08] border-t-2 border-t-[#8a302f] shadow-xl"
                style={{
                  opacity: mobileMotions.s1TopPanel.opacity,
                  transform: `translateY(${mobileMotions.s1TopPanel.y}px)`,
                  pointerEvents: mobileMotions.s1TopPanel.opacity > 0.5 ? "auto" : "none",
                  visibility: mobileMotions.s1TopPanel.visible ? "visible" : "hidden",
                }}
              >
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#8a302f]/10 text-[#8a302f] text-[10px] font-bold uppercase tracking-wider mb-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#8a302f]" />
                  <span>FLOW MEASUREMENT &amp; AUTOMATION</span>
                </div>
                <h1 className="text-[18px] sm:text-[21px] font-extrabold text-[#1a1a1a] leading-tight">
                  Flow Measurement &amp; Control System Solutions
                </h1>
                <p className="text-[11px] sm:text-[12px] text-neutral-600 mt-1.5 leading-relaxed line-clamp-3">
                  Where flow measurement challenges meet solutions. Expert metering consultants with in-depth knowledge of API, AGA, and custody metering standards.
                </p>
                <div className="flex gap-2.5 mt-3 pt-0.5">
                  <Link
                    href="/services/"
                    className="btn btn-primary py-2 px-4 text-[12px] font-bold rounded-full shadow-md text-center flex-1"
                  >
                    Know More &rarr;
                  </Link>
                  <Link
                    href="/products/"
                    className="btn btn-secondary py-2 px-4 text-[12px] font-bold rounded-full bg-white text-neutral-800 border border-neutral-300 text-center flex-1"
                  >
                    OUR PRODUCTS
                  </Link>
                </div>
              </div>

              {/* Bottom Area: Slider Card (sub-step 2) + Stats Card (sub-step 3) */}
              <div
                className="absolute bottom-2.5 left-3.5 right-3.5 sm:left-4 sm:right-4 z-20 flex flex-col gap-2 pointer-events-none"
                style={{
                  visibility: (mobileMotions.s1Slider.visible || mobileMotions.s1Stats.visible) ? "visible" : "hidden",
                }}
              >
                {/* Showcase Slider Card (sub-step 2 of Stage 1) */}
                <div
                  className="hero-showcase-card shadow-2xl rounded-[18px] overflow-hidden bg-[#141820]/95 backdrop-blur-xl border border-white/12 h-[190px] sm:h-[210px] relative text-white"
                  id="hero-showcase-mobile"
                  style={{
                    opacity: mobileMotions.s1Slider.opacity,
                    transform: `translateY(${mobileMotions.s1Slider.y}px)`,
                    pointerEvents: mobileMotions.s1Slider.opacity > 0.5 ? "auto" : "none",
                    visibility: mobileMotions.s1Slider.visible ? "visible" : "hidden",
                  }}
                  onMouseEnter={() => { isSliderPaused.current = true; }}
                  onMouseLeave={() => { isSliderPaused.current = false; }}
                >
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
                    </div>
                  </div>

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

                {/* Stats Card: 2x2 Clean Grid (sub-step 3 of Stage 1) */}
                <div
                  className="bg-white/95 backdrop-blur-xl rounded-[18px] p-2.5 px-4 border border-black/[0.08] shadow-lg grid grid-cols-2 gap-x-4 gap-y-1"
                  style={{
                    opacity: mobileMotions.s1Stats.opacity,
                    transform: `translateY(${mobileMotions.s1Stats.y}px)`,
                    pointerEvents: mobileMotions.s1Stats.opacity > 0.5 ? "auto" : "none",
                    visibility: mobileMotions.s1Stats.visible ? "visible" : "hidden",
                  }}
                >
                  <div className="flex flex-col">
                    <span className="text-[15px] font-black text-[#111622] leading-none">{countYears}+</span>
                    <span className="text-[8.5px] font-bold text-neutral-500 uppercase tracking-tight mt-0.5">Years Experience</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[15px] font-black text-[#111622] leading-none">{countIndustries}</span>
                    <span className="text-[8.5px] font-bold text-neutral-500 uppercase tracking-tight mt-0.5">Industries Served</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[15px] font-black text-[#111622] leading-none">{countClients}+</span>
                    <span className="text-[8.5px] font-bold text-neutral-500 uppercase tracking-tight mt-0.5">Approved Clients</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[15px] font-black text-[#111622] leading-none">{countVendors}+</span>
                    <span className="text-[8.5px] font-bold text-neutral-500 uppercase tracking-tight mt-0.5">Global Vendors</span>
                  </div>
                </div>
              </div>

              {/* ── MOBILE STAGE 2: Top Card + 3 Compact Service Rows (01, 02, 03) ── */}
              <div
                className="absolute top-[72px] sm:top-[76px] left-3.5 right-3.5 sm:left-4 sm:right-4 z-20 bg-white/95 backdrop-blur-xl rounded-[22px] p-3.5 sm:p-4 border border-black/[0.08] border-t-2 border-t-[#8a302f] shadow-xl"
                style={{
                  opacity: mobileMotions.s2TopPanel.opacity,
                  transform: `translateY(${mobileMotions.s2TopPanel.y}px)`,
                  pointerEvents: mobileMotions.s2TopPanel.opacity > 0.5 ? "auto" : "none",
                  visibility: mobileMotions.s2TopPanel.visible ? "visible" : "hidden",
                }}
              >
                <div className="text-[10px] font-mono font-bold tracking-widest text-[#8a302f] flex items-center gap-1.5 mb-1">
                  <span className="w-3.5 h-0.5 bg-[#8a302f]" />
                  <span>WHAT WE DO</span>
                  <span className="w-3.5 h-0.5 bg-[#8a302f]" />
                </div>
                <h2 className="text-[17px] sm:text-[20px] font-extrabold text-[#1a1a1a] leading-tight">
                  Precision solutions for critical industries
                </h2>
                <p className="text-[11px] sm:text-[12px] text-neutral-600 mt-1 leading-snug line-clamp-3">
                  Precision-engineered turnkey architectures across flow measurement, in-situ inspection, and industrial automation — trusted by leading operators since 2008.
                </p>
              </div>

              {/* Bottom Area: All 3 Service Cards in Compact Rows (01, 02, 03) */}
              <div
                className="absolute bottom-3 left-3.5 right-3.5 sm:left-4 sm:right-4 z-20 flex flex-col gap-1.5"
                style={{
                  opacity: mobileMotions.s2CardDeck.opacity,
                  transform: `translateY(${mobileMotions.s2CardDeck.y}px)`,
                  pointerEvents: mobileMotions.s2CardDeck.opacity > 0.5 ? "auto" : "none",
                  visibility: mobileMotions.s2CardDeck.visible ? "visible" : "hidden",
                }}
              >
                {SERVICE_ITEMS.map((service) => (
                  <Link
                    key={service.number}
                    href={service.href}
                    className="mobile-s2-row bg-white/95 backdrop-blur-xl rounded-[15px] px-3.5 py-2 border border-black/[0.08] shadow-lg flex items-center justify-between gap-2.5 relative overflow-hidden"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-7 h-7 rounded-full border border-dashed border-[#8a302f]/40 bg-[#8a302f]/10 text-[#8a302f] flex items-center justify-center shrink-0">
                        {service.icon}
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-extrabold text-[13px] sm:text-[14px] text-[#1a1a1a] leading-tight truncate">
                          {service.title}
                        </h3>
                        <div className="text-[10.5px] font-bold text-[#8a302f] flex items-center gap-1 mt-0.5">
                          <span className="font-mono">{service.number}</span>
                          <span>&middot;</span>
                          <span>EXPLORE</span>
                          <span>&rsaquo;</span>
                        </div>
                      </div>
                    </div>
                    <span className="font-mono font-bold text-xs text-[#8a302f]/80 shrink-0 pr-12 sm:pr-0">
                      {service.number}
                    </span>
                    <span className="absolute right-2 -bottom-1 text-[34px] font-black text-black/[0.04] select-none pointer-events-none">
                      {service.number}
                    </span>
                  </Link>
                ))}
              </div>

              {/* ── MOBILE STAGE 3: Top Card ─────────── */}
              <div
                className="absolute top-[72px] sm:top-[76px] left-3.5 right-3.5 sm:left-4 sm:right-4 z-20 bg-white/95 backdrop-blur-xl rounded-[22px] p-4 sm:p-5 border border-black/[0.08] border-t-2 border-t-[#8a302f] shadow-xl"
                style={{
                  opacity: mobileMotions.s3TopPanel.opacity,
                  transform: `translateY(${mobileMotions.s3TopPanel.y}px)`,
                  pointerEvents: mobileMotions.s3TopPanel.opacity > 0.5 ? "auto" : "none",
                  visibility: mobileMotions.s3TopPanel.visible ? "visible" : "hidden",
                }}
              >
                <div className="text-[10.5px] font-mono font-bold tracking-widest text-[#8a302f] flex items-center gap-1.5 mb-1.5">
                  <span className="w-3.5 h-0.5 bg-[#8a302f]" />
                  <span>WHAT WE DO</span>
                  <span className="w-3.5 h-0.5 bg-[#8a302f]" />
                </div>
                <h2 className="text-[18px] sm:text-[21px] font-extrabold text-[#1a1a1a] leading-tight">
                  Engineered Excellence in Custody Metering &amp; Automation
                </h2>
                <p className="text-[11px] sm:text-[12px] text-neutral-600 mt-1.5 leading-relaxed line-clamp-3">
                  Custody metering, industrial automation, and inspection &amp; testing — backed by strategic OEM partnerships across oil &amp; gas, power, and commercial sectors.
                </p>
                <div className="flex gap-2.5 mt-3 pt-0.5">
                  <Link
                    href="/contacts/"
                    className="btn btn-primary py-2 px-4 text-[12px] font-bold rounded-full shadow-md text-center flex-1"
                  >
                    Contact Us &rarr;
                  </Link>
                  <Link
                    href="/services/"
                    className="btn btn-secondary py-2 px-4 text-[12px] font-bold rounded-full bg-white text-neutral-800 border border-neutral-300 text-center flex-1"
                  >
                    OUR SERVICES &rsaquo;
                  </Link>
                </div>
              </div>

              {/* Mobile End-of-Animation Two-Button CTA Row (no new card added) */}
              <div
                className="absolute bottom-20 left-4 right-4 z-20 flex items-center justify-center gap-3 max-w-sm mx-auto"
                style={{
                  opacity: mobileMotions.s3EndCtas.opacity,
                  transform: `translateY(${mobileMotions.s3EndCtas.y}px)`,
                  pointerEvents: mobileMotions.s3EndCtas.opacity > 0.5 ? "auto" : "none",
                  visibility: mobileMotions.s3EndCtas.visible ? "visible" : "hidden",
                }}
              >
                <Link
                  href="/contacts/"
                  className="btn btn-primary flex-1 py-2.5 text-[12px] text-center font-bold shadow-lg"
                  id="hero-mobile-end-contact"
                >
                  Contact Us &rarr;
                </Link>
                <Link
                  href="/services/"
                  className="btn btn-secondary flex-1 py-2.5 text-[12px] text-center font-bold shadow-lg bg-white/20 text-white border border-white/30"
                  id="hero-mobile-end-services"
                >
                  OUR SERVICES &rsaquo;
                </Link>
              </div>
            </>
          )}

        </div>
      </div>
    </section>
  );
}
