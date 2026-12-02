"use client";

import React, { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import CrimsonSculpture3D from "@/components/home/CrimsonSculpture3D";

type MarqueeSlide = {
  id: string;
  num: string;
  label: string;
  headline: string;
  subline: string;
  video: string;
  poster: string;
  mobileVideo?: string;
  mobilePoster?: string;
  href: string;
};

const SLIDES: MarqueeSlide[] = [
  {
    id: "turnkey",
    num: "01",
    label: "Texas Technical",
    headline: "Built for critical scale.",
    subline: "Serving Kuwait, the UAE, and GCC energy leaders since 2008.",
    video: "/videos/texas-hero-desktop.mp4?v=5",
    poster: "/videos/texas-hero-desktop-poster.jpg?v=5",
    mobileVideo: "/videos/texas-hero-mobile.mp4?v=2",
    mobilePoster: "/videos/texas-hero-mobile-poster.jpg?v=2",
    href: "/about-us/",
  },
  {
    id: "metering",
    num: "02",
    label: "Flow Measurement",
    headline: "Precision in every drop.",
    subline: "Custody transfer metering skids engineered to API MPMS & OIML standards.",
    video: "/videos/flow-measurement.mp4",
    poster: "/videos/flow-measurement.jpg",
    href: "/service/flow-measurement-solutions/",
  },
  {
    id: "automation",
    num: "03",
    label: "Industrial Automation",
    headline: "Control without pause.",
    subline: "Redundant PLC, ICONICS SCADA, and SIL-3 safety architectures across the GCC.",
    video: "/videos/industrial-automation.mp4",
    poster: "/videos/industrial-automation.jpg",
    href: "/service/industrial-automation/",
  },
  {
    id: "inspection",
    num: "04",
    label: "NDT & Inspection",
    headline: "Verified at every weld.",
    subline: "UASL-accredited ultrasonic, radiographic, and metallurgical testing.",
    video: "/videos/inspection-testing.mp4",
    poster: "/videos/inspection-testing.jpg",
    href: "/service/inspection-testing/",
  },
];

const MARQUEE_TEXT =
  "PRECISION IN MOTION \u00B7 TEXAS TECHNICAL SERVICES \u00B7 BEYOND MEASURE \u00B7 ";

const MARQUEE_TRACES: { d: string; tone: "crimson" | "slate"; duration: string; delay: string }[] = [
  { d: "M 0 282 H 390 L 435 242 H 1005 L 1050 282 H 1440", tone: "crimson", duration: "8.2s", delay: "0s" },
  { d: "M 1440 496 H 1020 L 975 536 H 465 L 420 496 H 0", tone: "slate", duration: "8.8s", delay: "1.6s" },
  { d: "M 0 185 H 230 L 280 235 V 282", tone: "slate", duration: "7.4s", delay: "2.5s" },
  { d: "M 1440 598 H 1210 L 1160 548 V 496", tone: "crimson", duration: "7.6s", delay: "0.9s" },
];

const MARQUEE_NODES: [x: number, y: number, crimson: boolean][] = [
  [230, 185, false],
  [280, 235, false],
  [280, 282, true],
  [390, 282, false],
  [435, 242, true],
  [1005, 242, false],
  [1050, 282, true],
  [420, 496, false],
  [465, 536, true],
  [975, 536, false],
  [1020, 496, true],
  [1160, 496, false],
  [1160, 548, true],
  [1210, 598, false],
];

const MOBILE_MEDIA_QUERY = "(max-width: 767px) and (orientation: portrait)";
const REDUCED_MEDIA_QUERY = "(prefers-reduced-motion: reduce)";

const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const easeInOutCubic = (p: number) =>
  p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
const easeOutCubic = (p: number) => 1 - Math.pow(1 - p, 3);

interface NetworkInformationLike {
  saveData?: boolean;
  effectiveType?: string;
}

function isConstrainedConnection(): boolean {
  if (typeof navigator === "undefined") return false;
  const nav = navigator as Navigator & {
    connection?: NetworkInformationLike;
    mozConnection?: NetworkInformationLike;
    webkitConnection?: NetworkInformationLike;
  };
  const conn = nav.connection || nav.mozConnection || nav.webkitConnection;
  if (!conn) return false;
  if (conn.saveData === true) return true;
  const effective = conn.effectiveType?.toLowerCase();
  return effective === "2g" || effective === "slow-2g";
}

const subscribeMedia = (query: string) => (cb: () => void) => {
  const mq = window.matchMedia(query);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

const subscribeMobile = subscribeMedia(MOBILE_MEDIA_QUERY);
const subscribeReduced = subscribeMedia(REDUCED_MEDIA_QUERY);
const subscribeNoop = () => () => {};

export default function HeroMarqueeScale() {
  const [active, setActive] = useState(0);
  const [videoFallback, setVideoFallback] = useState(false);

  const trackRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const sculptureRef = useRef<SVGSVGElement | null>(null);
  const nodesRef = useRef<HTMLDivElement | null>(null);
  const marqueeRef = useRef<HTMLDivElement | null>(null);
  const bottomLeftRef = useRef<HTMLDivElement | null>(null);
  const bottomRightRef = useRef<HTMLDivElement | null>(null);
  const expandBtnRef = useRef<HTMLButtonElement | null>(null);
  const shellRef = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const isMobile = useSyncExternalStore(
    subscribeMobile,
    () => window.matchMedia(MOBILE_MEDIA_QUERY).matches,
    () => false,
  );
  const isReducedMotion = useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia(REDUCED_MEDIA_QUERY).matches,
    () => false,
  );
  const isDataSaver = useSyncExternalStore(
    subscribeNoop,
    () => isConstrainedConnection(),
    () => false,
  );

  const isPosterOnly = isDataSaver || videoFallback;
  const slide = SLIDES[active];
  const activeVideo = isMobile && slide.mobileVideo ? slide.mobileVideo : slide.video;
  const activePoster = isMobile && slide.mobilePoster ? slide.mobilePoster : slide.poster;

  const prevSlide = useCallback(() => {
    setActive((i) => (i - 1 + SLIDES.length) % SLIDES.length);
  }, []);

  const nextSlide = useCallback(() => {
    setActive((i) => (i + 1) % SLIDES.length);
  }, []);

  // Trigger autoplay whenever slide or responsive source changes
  useEffect(() => {
    if (isPosterOnly) return;
    const video = videoRef.current;
    if (!video) return;
    let cancelled = false;
    video.defaultMuted = true;
    video.muted = true;
    const p = video.play();
    if (p && typeof p.catch === "function") {
      p.catch(() => {
        if (!cancelled) setVideoFallback(true);
      });
    }
    return () => {
      cancelled = true;
    };
  }, [active, activeVideo, isPosterOnly]);

  // Smooth scroll-driven scale: centered card scales over the running marquee & 3D crimson form
  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    const sculpture = sculptureRef.current;
    const marquee = marqueeRef.current;
    const bottomLeft = bottomLeftRef.current;
    const bottomRight = bottomRightRef.current;
    const expandBtn = expandBtnRef.current;
    const shell = shellRef.current;
    const frame = frameRef.current;
    if (!track || !stage || !shell || !frame) return;

    if (isReducedMotion) {
      shell.style.transform = "translate3d(0, 0, 0) scale(1)";
      shell.style.filter = "none";
      frame.style.clipPath = "inset(0% 0% 0% 0% round 0px)";
      if (marquee) marquee.style.opacity = "0";
      if (sculpture) sculpture.style.opacity = "0";
      if (expandBtn) expandBtn.style.opacity = "0";
      return;
    }

    let raf = 0;

    const update = () => {
      raf = 0;
      const rect = track.getBoundingClientRect();
      const stageW = stage.clientWidth || window.innerWidth;
      const stageH = stage.clientHeight || window.innerHeight;
      const totalTravel = Math.max(1, track.offsetHeight - stageH);
      const raw = clamp(-rect.top / totalTravel);

      const scaleP = easeInOutCubic(clamp(raw / 0.86));
      const uiP = easeOutCubic(clamp(raw / 0.55));

      const isPortrait = stageH > stageW;
      const startScale = isPortrait ? 0.78 : stageW < 1100 ? 0.52 : 0.44;
      const startY = isPortrait ? -stageH * 0.08 : -stageH * 0.055;
      const radius = lerp(isPortrait ? 14 : 18, 0, scaleP);

      const targetAspectH = isPortrait ? stageW * 0.72 : stageW * 0.56;
      const clampedTargetH = Math.min(stageH, targetAspectH);
      const baseClipPct = clamp(((stageH - clampedTargetH) / (2 * stageH)) * 100, 0, 32);
      const clipPct = lerp(baseClipPct, 0, scaleP);

      const scale = lerp(startScale, 1, scaleP);
      const y = lerp(startY, 0, scaleP);

      shell.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
      frame.style.clipPath = `inset(${clipPct.toFixed(2)}% 0% ${clipPct.toFixed(2)}% 0% round ${radius.toFixed(1)}px)`;

      if (sculpture) {
        const scFade = 1 - clamp((raw - 0.35) / 0.5);
        sculpture.style.opacity = String(scFade);
        sculpture.style.transform = `translate3d(${(-34 * scaleP).toFixed(2)}px, ${(88 * scaleP).toFixed(2)}px, 0) scale(${lerp(1, 1.05, scaleP).toFixed(4)})`;
      }

      if (marquee) {
        marquee.style.opacity = String(Math.max(0, 1 - uiP * 1.15));
        marquee.style.transform = `translate3d(0, -56%, 0) scale(${lerp(1, 1.08, uiP).toFixed(4)})`;
      }
      if (nodesRef.current) {
        nodesRef.current.style.opacity = String(Math.max(0, 1 - uiP * 1.25));
      }

      const uiOpacity = String(Math.max(0, 1 - uiP * 1.25));
      const uiY = (24 * uiP).toFixed(2);
      if (bottomLeft) {
        bottomLeft.style.opacity = uiOpacity;
        bottomLeft.style.transform = `translate3d(0, ${uiY}px, 0)`;
        bottomLeft.style.pointerEvents = uiP > 0.6 ? "none" : "auto";
      }
      if (bottomRight) {
        bottomRight.style.opacity = uiOpacity;
        bottomRight.style.transform = `translate3d(0, ${uiY}px, 0)`;
        bottomRight.style.pointerEvents = uiP > 0.6 ? "none" : "auto";
      }
      if (expandBtn) {
        const btnOpacity = Math.max(0, 1 - scaleP * 2.4);
        expandBtn.style.opacity = String(btnOpacity);
        expandBtn.style.bottom = `calc(${clipPct.toFixed(2)}% + 28px)`;
        expandBtn.style.pointerEvents = btnOpacity < 0.2 ? "none" : "auto";
      }
    };

    const schedule = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [isReducedMotion, isMobile]);

  const handleExpandScroll = () => {
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!track || !stage) return;
    const targetY = track.offsetTop + (track.offsetHeight - stage.clientHeight) * 0.88;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      ref={trackRef}
      aria-label="Texas Technical Services Motion Showcase"
      className="hero-marquee-track"
    >
      <div
        ref={stageRef}
        className="hero-marquee-stage"
        onPointerMove={(e) => {
          if (isReducedMotion) return;
          const rect = e.currentTarget.getBoundingClientRect();
          const x = `${(((e.clientX - rect.left) / rect.width) * 100).toFixed(1)}%`;
          const y = `${(((e.clientY - rect.top) / rect.height) * 100).toFixed(1)}%`;
          e.currentTarget.style.setProperty("--mx", x);
          e.currentTarget.style.setProperty("--my", y);
        }}
      >
        {/* Clean matte studio gallery grey-white canvas */}
        <div className="hero-marquee-backdrop" aria-hidden="true" />

        {/* Toned-down interactive telemetry nodes along the marquee lane */}
        <div ref={nodesRef} className="hero-marquee-nodes-wrap" aria-hidden="true">
          <svg
            className="hero-marquee-nodes-svg"
            viewBox="0 0 1440 900"
            preserveAspectRatio="xMidYMid slice"
          >
            {MARQUEE_TRACES.map((trace, i) => (
              <g key={i}>
                <path
                  d={trace.d}
                  fill="none"
                  strokeWidth={1}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="hero-marquee-node-track"
                />
                <path
                  d={trace.d}
                  fill="none"
                  pathLength={100}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={`hero-marquee-beam hero-marquee-beam-${trace.tone}`}
                  style={{
                    animationDuration: trace.duration,
                    animationDelay: trace.delay,
                  }}
                />
              </g>
            ))}
            {MARQUEE_NODES.map(([cx, cy, crimson], i) => (
              <g key={i}>
                <circle
                  cx={cx}
                  cy={cy}
                  r={4.8}
                  fill="none"
                  strokeWidth={0.9}
                  className={crimson ? "hero-marquee-node-halo-crimson" : "hero-marquee-node-halo-slate"}
                />
                <circle
                  cx={cx}
                  cy={cy}
                  r={1.7}
                  className={crimson ? "hero-marquee-node-core-crimson" : "hero-marquee-node-core-slate"}
                />
              </g>
            ))}
          </svg>

          <svg
            className="hero-marquee-nodes-svg hero-marquee-nodes-reactive"
            viewBox="0 0 1440 900"
            preserveAspectRatio="xMidYMid slice"
          >
            {MARQUEE_TRACES.map((trace, i) => (
              <path
                key={i}
                d={trace.d}
                fill="none"
                strokeWidth={1.5}
                strokeLinecap="round"
                strokeLinejoin="round"
                className={
                  trace.tone === "crimson"
                    ? "hero-marquee-reactive-beam-crimson"
                    : "hero-marquee-reactive-beam-slate"
                }
              />
            ))}
            {MARQUEE_NODES.map(([cx, cy, crimson], i) => (
              <g key={i}>
                <circle
                  cx={cx}
                  cy={cy}
                  r={8}
                  fill="none"
                  strokeWidth={1}
                  className={
                    crimson
                      ? "hero-marquee-reactive-halo-crimson"
                      : "hero-marquee-reactive-halo-slate"
                  }
                />
                <circle
                  cx={cx}
                  cy={cy}
                  r={2.4}
                  className={
                    crimson
                      ? "hero-marquee-reactive-core-crimson"
                      : "hero-marquee-reactive-core-slate"
                  }
                />
              </g>
            ))}
          </svg>
        </div>

        {/* Giant continuously running typography tucked cleanly behind the 3D form & video */}
        <div ref={marqueeRef} className="hero-bg-marquee-wrap" aria-hidden="true">
          <div className="hero-bg-marquee-track">
            <span className="hero-bg-marquee-text">{MARQUEE_TEXT}</span>
            <span className="hero-bg-marquee-text">{MARQUEE_TEXT}</span>
          </div>
          <div className="hero-bg-marquee-glow" />
        </div>

        {/* 3D Faceted Ruby + Frosted Neo-Glass Crystal Sculpture */}
        <CrimsonSculpture3D
          variant="hero"
          svgRef={sculptureRef}
          className="hero-marquee-sculpture"
        />

        {/* Centered floating video card that scales into the whole page on scroll */}
        <div ref={shellRef} className="hero-marquee-frame-shell">
          <div className="hero-marquee-frame-shadow" aria-hidden="true" />
          <div ref={frameRef} className="hero-marquee-frame">
            <AnimatePresence mode="sync" initial={false}>
              <motion.div
                key={slide.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
                className="absolute inset-0"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={activePoster}
                  alt={slide.label}
                  className="h-full w-full object-cover"
                  fetchPriority="high"
                />
                {!isPosterOnly && (
                  <video
                    key={activeVideo}
                    ref={videoRef}
                    src={activeVideo}
                    poster={activePoster}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="auto"
                    aria-hidden="true"
                    onError={() => setVideoFallback(true)}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                )}
              </motion.div>
            </AnimatePresence>

            <div className="hero-scale-frame-scrim" aria-hidden="true" />

            <button
              ref={expandBtnRef}
              type="button"
              onClick={handleExpandScroll}
              className="hero-marquee-expand-btn"
            >
              <ArrowUpRight className="h-6 w-6" aria-hidden="true" />
              <span>Expand Video</span>
            </button>
          </div>
        </div>

        {/* Bottom-left minimal caption */}
        <div ref={bottomLeftRef} className="hero-marquee-bottom-left">
          <span className="hero-marquee-eyebrow">
            {slide.label} &middot; {slide.num}
          </span>
          <h1 className="hero-marquee-headline">{slide.headline}</h1>
          <p className="hero-marquee-subline">{slide.subline}</p>
          <div className="mt-4 flex items-center gap-5">
            <Link
              href={slide.href}
              className="hero-marquee-link hero-marquee-link-primary inline-flex items-center gap-1.5"
            >
              <span>Explore</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <Link href="/contacts/" className="hero-marquee-link">
              Contact Us
            </Link>
          </div>
        </div>

        {/* Bottom-right frosted tray with arrow controls + numbered thumbnails */}
        <div ref={bottomRightRef} className="hero-marquee-bottom-right">
          <div className="hero-marquee-tray">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous video"
                className="hero-marquee-ctrl-btn hero-marquee-ctrl-btn-solid"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next video"
                className="hero-marquee-ctrl-btn"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex items-center gap-2">
              {SLIDES.map((item, i) => {
                const isActive = i === active;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActive(i)}
                    aria-label={`Select ${item.label}`}
                    aria-current={isActive ? "true" : undefined}
                    className={`relative h-12 w-16 cursor-pointer overflow-hidden rounded-lg border transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#181a1f] sm:h-14 sm:w-20 ${
                      isActive
                        ? "border-[#9b1a1a] ring-1 ring-[#9b1a1a]/50 opacity-100 shadow-md"
                        : "border-black/15 opacity-75 hover:border-black/40 hover:opacity-100"
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.poster} alt="" className="h-full w-full object-cover" />
                    <span className="absolute top-1 left-1 rounded bg-black/70 px-1 py-0.5 font-mono text-[9px] font-bold text-white">
                      {item.num}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
