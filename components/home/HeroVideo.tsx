"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export interface HeroVideoProps {
  theme?: "dark" | "light";
  desktopSrc?: string;
  mobileSrc?: string;
  desktopPoster?: string;
  mobilePoster?: string;
}

type VideoMode = "desktop" | "mobile";

interface NetworkInformationLike {
  saveData?: boolean;
  effectiveType?: string;
}

const MOBILE_MEDIA_QUERY = "(max-width: 767px) and (orientation: portrait)";
const REDUCED_MEDIA_QUERY = "(prefers-reduced-motion: reduce)";
const DESKTOP_VIDEO_SRC = "/videos/texas-hero-desktop.mp4?v=5";
const MOBILE_VIDEO_SRC = "/videos/texas-hero-mobile.mp4?v=2";
const DESKTOP_POSTER_SRC = "/videos/texas-hero-desktop-poster.jpg?v=5";
const MOBILE_POSTER_SRC = "/videos/texas-hero-mobile-poster.jpg?v=2";

const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const easeInOutCubic = (p: number) =>
  p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
const easeOutCubic = (p: number) => 1 - Math.pow(1 - p, 3);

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

const HERO_TRACES: {
  d: string;
  tone: "crimson" | "steel";
  duration: string;
  delay: string;
}[] = [
  { d: "M 490 355 H 310 L 245 290 H 70", tone: "crimson", duration: "5.4s", delay: "0s" },
  { d: "M 470 450 H 215 L 155 510 H 35", tone: "steel", duration: "6.4s", delay: "1.3s" },
  { d: "M 490 545 H 325 L 260 615 H 95", tone: "crimson", duration: "5.8s", delay: "2.6s" },
  { d: "M 950 355 H 1130 L 1195 290 H 1370", tone: "steel", duration: "5.6s", delay: "0.7s" },
  { d: "M 970 450 H 1225 L 1285 390 H 1405", tone: "crimson", duration: "6.1s", delay: "2.1s" },
  { d: "M 950 545 H 1115 L 1180 615 H 1345", tone: "steel", duration: "5.2s", delay: "3.4s" },
  { d: "M 310 355 V 165 L 360 115", tone: "steel", duration: "6.8s", delay: "1.9s" },
  { d: "M 1130 545 V 735 L 1080 785", tone: "crimson", duration: "6.5s", delay: "0.4s" },
];

const HERO_NODES: [x: number, y: number, crimson: boolean][] = [
  [310, 355, true],
  [245, 290, false],
  [70, 290, false],
  [215, 450, false],
  [155, 510, true],
  [35, 510, false],
  [325, 545, false],
  [260, 615, true],
  [95, 615, false],
  [1130, 355, false],
  [1195, 290, true],
  [1370, 290, false],
  [1225, 450, true],
  [1285, 390, false],
  [1405, 390, false],
  [1115, 545, false],
  [1180, 615, true],
  [1345, 615, false],
  [360, 115, false],
  [1080, 785, true],
];

export default function HeroVideo({
  theme = "dark",
  desktopSrc = DESKTOP_VIDEO_SRC,
  mobileSrc = MOBILE_VIDEO_SRC,
  desktopPoster = DESKTOP_POSTER_SRC,
  mobilePoster = MOBILE_POSTER_SRC,
}: HeroVideoProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const topTextRef = useRef<HTMLDivElement | null>(null);
  const bottomTextRef = useRef<HTMLDivElement | null>(null);
  const leftFlankRef = useRef<HTMLDivElement | null>(null);
  const rightFlankRef = useRef<HTMLDivElement | null>(null);
  const nodesRef = useRef<SVGSVGElement | null>(null);
  const shellRef = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const pausedByVisibilityRef = useRef(false);

  const mode = useSyncExternalStore<VideoMode | null>(
    subscribeMobile,
    () => (window.matchMedia(MOBILE_MEDIA_QUERY).matches ? "mobile" : "desktop"),
    () => null,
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
  const [videoFallback, setVideoFallback] = useState(false);

  const isPosterOnly = isDataSaver || videoFallback;

  // Continuous muted autoplay on mount and tab return
  useEffect(() => {
    if (mode === null || isPosterOnly) return;
    const video = videoRef.current;
    if (!video) return;

    let cancelled = false;
    video.defaultMuted = true;
    video.muted = true;

    const attemptPlay = () => {
      if (cancelled || document.hidden) {
        pausedByVisibilityRef.current = document.hidden;
        return;
      }
      const p = video.play();
      if (p && typeof p.catch === "function") {
        p.catch(() => {
          if (!cancelled) setVideoFallback(true);
        });
      }
    };

    attemptPlay();

    const onVisibilityChange = () => {
      if (cancelled) return;
      if (document.hidden) {
        if (!video.paused) {
          pausedByVisibilityRef.current = true;
          video.pause();
        }
      } else if (pausedByVisibilityRef.current) {
        pausedByVisibilityRef.current = false;
        attemptPlay();
      }
    };

    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      cancelled = true;
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [mode, isPosterOnly]);

  // Scroll choreography:
  // - Centered video smoothly scales up to fill 100% of the viewport
  // - Upper display & left flank push left; lower display & right flank push right
  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    const topText = topTextRef.current;
    const bottomText = bottomTextRef.current;
    const leftFlank = leftFlankRef.current;
    const rightFlank = rightFlankRef.current;
    const nodes = nodesRef.current;
    const shell = shellRef.current;
    const frame = frameRef.current;
    if (!track || !stage || !topText || !bottomText || !shell || !frame) return;

    if (isReducedMotion) {
      topText.style.opacity = "1";
      topText.style.transform = "translate3d(0, 0, 0)";
      bottomText.style.opacity = "1";
      bottomText.style.transform = "translate3d(0, 0, 0)";
      if (leftFlank) {
        leftFlank.style.opacity = "1";
        leftFlank.style.transform = "translate3d(0, -50%, 0)";
      }
      if (rightFlank) {
        rightFlank.style.opacity = "1";
        rightFlank.style.transform = "translate3d(0, -50%, 0)";
      }
      if (nodes) nodes.style.opacity = "1";
      shell.style.transform = "translate3d(0, 0, 0) scale(1)";
      shell.style.filter = "none";
      frame.style.clipPath = "inset(0% 0% 0% 0% round 0px)";
      return;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const rect = track.getBoundingClientRect();
      const stageW = stage.clientWidth || window.innerWidth;
      const stageH = stage.clientHeight || window.innerHeight;
      const totalTravel = Math.max(1, track.offsetHeight - stageH);
      const raw = clamp(-rect.top / totalTravel);

      const scaleP = easeInOutCubic(clamp(raw / 0.86));
      const textP = easeOutCubic(clamp(raw / 0.6));

      const isPortrait = stageH > stageW;
      const startScale = isPortrait ? 0.76 : stageW < 1100 ? 0.54 : 0.48;
      const startY = isPortrait ? 0 : stageH * 0.015;
      const radius = lerp(isPortrait ? 14 : 16, 0, scaleP);

      const targetAspectH = isPortrait ? stageW * 0.64 : stageH;
      const baseClipPct = isPortrait
        ? clamp(((stageH - targetAspectH) / (2 * stageH)) * 100, 0, 35)
        : 0;
      const clipPct = lerp(baseClipPct, 0, scaleP);

      const scale = lerp(startScale, 1, scaleP);
      const y = lerp(startY, 0, scaleP);
      const shadowAlpha = lerp(theme === "dark" ? 0.75 : 0.24, 0, scaleP);
      const shiftX = Math.min(stageW * 0.56, 720) * textP;
      const flankShift = Math.min(stageW * 0.25, 280) * textP;
      const textOpacity = Math.max(0, 1 - textP * 1.15);

      shell.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
      shell.style.filter =
        shadowAlpha > 0.02
          ? `drop-shadow(0 36px 76px rgba(0, 0, 0, ${shadowAlpha.toFixed(3)}))`
          : "none";
      frame.style.clipPath = `inset(${clipPct.toFixed(2)}% 0% ${clipPct.toFixed(2)}% 0% round ${radius.toFixed(1)}px)`;

      topText.style.transform = `translate3d(${(-shiftX).toFixed(2)}px, 0, 0)`;
      topText.style.opacity = String(textOpacity);

      bottomText.style.transform = `translate3d(${shiftX.toFixed(2)}px, 0, 0)`;
      bottomText.style.opacity = String(textOpacity);
      bottomText.style.pointerEvents = textP > 0.6 ? "none" : "auto";

      if (leftFlank) {
        leftFlank.style.transform = `translate3d(${(-flankShift).toFixed(2)}px, -50%, 0)`;
        leftFlank.style.opacity = String(textOpacity);
      }
      if (rightFlank) {
        rightFlank.style.transform = `translate3d(${flankShift.toFixed(2)}px, -50%, 0)`;
        rightFlank.style.opacity = String(textOpacity);
      }
      if (nodes) {
        nodes.style.opacity = String(Math.max(0, 1 - textP * 1.25));
      }
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [isReducedMotion, mode, theme]);

  const activeSrc = mode === "mobile" ? mobileSrc : mode === "desktop" ? desktopSrc : undefined;
  const activePoster = mode === "mobile" ? mobilePoster : desktopPoster;
  const activePreload = mode === "mobile" ? "metadata" : "auto";

  return (
    <section
      id="hero"
      ref={trackRef}
      aria-label="Texas Technical Services Showcase"
      className={`hero-scale-track ${theme === "light" ? "is-light" : "is-dark"}`}
      data-video-mode={mode ?? "ssr"}
      data-hero-theme={theme}
    >
      <div ref={stageRef} className="hero-scale-stage">
        {/* Studio crimson-obsidian backdrop + architectural grid + travelling telemetry light nodes */}
        <div className="hero-scale-backdrop" aria-hidden="true">
          <div className="hero-scale-grid" />
          <svg
            ref={nodesRef}
            className="hero-scale-nodes"
            viewBox="0 0 1440 900"
            preserveAspectRatio="xMidYMid slice"
          >
            {HERO_TRACES.map((trace, i) => (
              <g key={i}>
                <path
                  d={trace.d}
                  fill="none"
                  strokeWidth={1.15}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="hero-node-track"
                />
                <path
                  d={trace.d}
                  fill="none"
                  pathLength={100}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={`hero-node-beam hero-node-beam-${trace.tone}`}
                  style={{
                    animationDuration: trace.duration,
                    animationDelay: trace.delay,
                  }}
                />
              </g>
            ))}
            {HERO_NODES.map(([cx, cy, crimson], i) => (
              <g key={i}>
                <circle
                  cx={cx}
                  cy={cy}
                  r={6.5}
                  fill="none"
                  strokeWidth={1}
                  className={`hero-node-halo ${crimson ? "hero-node-halo-crimson" : "hero-node-halo-steel"}`}
                  style={{ animationDelay: `${(i * 0.35) % 4}s` }}
                />
                <circle
                  cx={cx}
                  cy={cy}
                  r={2.2}
                  className={crimson ? "hero-node-core-crimson" : "hero-node-core-steel"}
                />
              </g>
            ))}
          </svg>
          <div className="hero-scale-vignette" />
        </div>

        {/* Accessible semantic heading */}
        <h1 className="sr-only">
          Texas Technical Services — Precision Beyond Measure. Flow Measurement, Industrial
          Automation, and Inspection across Kuwait and the GCC.
        </h1>

        {/* Top Display Word — glides left on scroll */}
        <div ref={topTextRef} className="hero-scale-word-top" aria-hidden="true">
          <span className="hero-scale-kicker">Texas Technical Services Co.</span>
          <span className="hero-scale-display">PRECISION</span>
        </div>

        {/* Left Architectural Flank (Desktop) — glides left on scroll */}
        <div ref={leftFlankRef} className="hero-scale-flank hero-scale-flank-left" aria-hidden="true">
          <span className="hero-scale-flank-rule" />
          <span className="hero-scale-flank-label">01 &nbsp; Custody Metering</span>
          <span className="hero-scale-flank-label">02 &nbsp; PLC &amp; SCADA</span>
          <span className="hero-scale-flank-label">03 &nbsp; NDT &amp; Testing</span>
        </div>

        {/* Right Architectural Flank (Desktop) — glides right on scroll */}
        <div ref={rightFlankRef} className="hero-scale-flank hero-scale-flank-right" aria-hidden="true">
          <span className="hero-scale-flank-rule" />
          <span className="hero-scale-flank-stat">18+ Years &middot; Est. 2008</span>
          <span className="hero-scale-flank-stat">&plusmn;0.15% Fiscal Accuracy</span>
          <span className="hero-scale-flank-stat">Kuwait &middot; UAE &middot; GCC</span>
        </div>

        {/* Centered Video Stage — scales up to 100% viewport on scroll */}
        <div ref={shellRef} className="hero-scale-frame-shell">
          <div ref={frameRef} className="hero-scale-frame">
            <div className="hero-scale-frame-accent" aria-hidden="true" />
            <div className="hero-scale-frame-border" aria-hidden="true" />

            <picture className="hero-video-poster-picture">
              <source media={MOBILE_MEDIA_QUERY} srcSet={mobilePoster} />
              <img
                src={desktopPoster}
                alt="Texas Technical Services — Complete Automation, Metering, Instrumentation, and Digitalization Solutions"
                className="hero-video-poster"
                fetchPriority="high"
              />
            </picture>

            {mode !== null && !isPosterOnly && activeSrc && (
              <video
                ref={videoRef}
                src={activeSrc}
                poster={activePoster}
                autoPlay
                loop
                muted
                playsInline
                preload={activePreload}
                aria-hidden="true"
                onError={() => setVideoFallback(true)}
                className="hero-video-media"
              />
            )}

            <div className="hero-scale-frame-scrim" aria-hidden="true" />
          </div>
        </div>

        {/* Bottom Display Line + Minimal Editorial Actions — glides right on scroll */}
        <div ref={bottomTextRef} className="hero-scale-word-bottom">
          <span className="hero-scale-display hero-scale-display-bottom" aria-hidden="true">
            BEYOND <span className="hero-scale-display-accent">MEASURE</span>
          </span>

          <div className="hero-scale-links">
            <Link href="/services/" className="hero-scale-link">
              <span>Explore Services</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <span className="hero-scale-link-sep" aria-hidden="true">/</span>
            <Link href="/contacts/" className="hero-scale-link hero-scale-link-primary">
              <span>Discuss a Project</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
