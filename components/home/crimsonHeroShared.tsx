"use client";

import React, { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

export type VideoMode = "desktop" | "mobile";

interface NetworkInformationLike {
  saveData?: boolean;
  effectiveType?: string;
}

export interface MiniSectionSpec {
  num: string;
  label: string;
  title: string;
  description: string;
  href: string;
  cta: string;
  start: number;
  end: number;
}

export const CRIMSON_MINI_SECTIONS: readonly MiniSectionSpec[] = [
  {
    num: "01",
    label: "Flow Measurement",
    title: "Custody Transfer & Flow Metering",
    description:
      "API MPMS & OIML compliant ultrasonic, Coriolis, and bi-directional prover skid packages engineered for fiscal accuracy.",
    href: "/service/flow-measurement-solutions/",
    cta: "Explore Flow Measurement",
    start: 0.29,
    end: 0.54,
  },
  {
    num: "02",
    label: "Automation",
    title: "PLC, SCADA & Safety Systems",
    description:
      "Redundant process control architectures, Mitsubishi Electric & ICONICS SCADA integration, and SIL-3 safety systems.",
    href: "/service/industrial-automation/",
    cta: "Explore Industrial Automation",
    start: 0.52,
    end: 0.77,
  },
  {
    num: "03",
    label: "NDT & Testing",
    title: "Inspection & Non-Destructive Testing",
    description:
      "UASL-accredited UT, PAUT, radiographic, magnetic particle, and metallurgical PMI verification for critical assets.",
    href: "/service/inspection-testing/",
    cta: "Explore Inspection & Testing",
    start: 0.75,
    end: 1.02,
  },
];

export const CASCADE_MINI_SECTIONS: readonly MiniSectionSpec[] = [
  {
    ...CRIMSON_MINI_SECTIONS[0],
    start: 0.65,
    end: 0.77,
  },
  {
    ...CRIMSON_MINI_SECTIONS[1],
    start: 0.75,
    end: 0.88,
  },
  {
    ...CRIMSON_MINI_SECTIONS[2],
    start: 0.86,
    end: 1.02,
  },
];

export const PORTAL_MINI_SECTIONS: readonly MiniSectionSpec[] = [
  {
    ...CRIMSON_MINI_SECTIONS[0],
    start: 0.73,
    end: 0.83,
  },
  {
    ...CRIMSON_MINI_SECTIONS[1],
    start: 0.81,
    end: 0.91,
  },
  {
    ...CRIMSON_MINI_SECTIONS[2],
    start: 0.89,
    end: 1.02,
  },
];

export const MOBILE_MEDIA_QUERY = "(max-width: 767px) and (orientation: portrait)";
export const REDUCED_MEDIA_QUERY = "(prefers-reduced-motion: reduce)";
export const DESKTOP_VIDEO_SRC = "/videos/texas-hero-desktop.mp4?v=5";
export const MOBILE_VIDEO_SRC = "/videos/texas-hero-mobile.mp4?v=2";
export const DESKTOP_POSTER_SRC = "/videos/texas-hero-desktop-poster.jpg?v=5";
export const MOBILE_POSTER_SRC = "/videos/texas-hero-mobile-poster.jpg?v=2";

export const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
export const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
export const easeInOutCubic = (p: number) =>
  p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
export const easeInOutSine = (p: number) => -(Math.cos(Math.PI * p) - 1) / 2;
export const easeOutCubic = (p: number) => 1 - Math.pow(1 - p, 3);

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

/**
 * Shared responsive video/autoplay hook for the Crimson & Cascade showcase heroes.
 */
export function useCrimsonHeroVideo() {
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
  const activeSrc =
    mode === "mobile" ? MOBILE_VIDEO_SRC : mode === "desktop" ? DESKTOP_VIDEO_SRC : undefined;
  const activePoster = mode === "mobile" ? MOBILE_POSTER_SRC : DESKTOP_POSTER_SRC;
  const activePreload: "metadata" | "auto" = mode === "mobile" ? "metadata" : "auto";

  return {
    mode,
    isReducedMotion,
    isPosterOnly,
    activeSrc,
    activePoster,
    activePreload,
    onVideoError: () => setVideoFallback(true),
  };
}

/**
 * Attaches continuous muted autoplay + visibility pause/resume handling to a video ref.
 */
export function useAutoplayVideo(
  videoRef: React.RefObject<HTMLVideoElement | null>,
  pausedByVisibilityRef: React.MutableRefObject<boolean>,
  mode: VideoMode | null,
  isPosterOnly: boolean,
  onFallback: () => void,
) {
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
          if (!cancelled) onFallback();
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
  }, [videoRef, pausedByVisibilityRef, mode, isPosterOnly, onFallback]);
}

/**
 * Updates visibility and horizontal slide/progress state for the 3 bottom-left chapters.
 */
export function updateStoryMiniSections(
  raw: number,
  sections: readonly MiniSectionSpec[],
  sectionEls: (HTMLDivElement | null)[],
  dotFillEls: (HTMLSpanElement | null)[],
  dotBtnEls: (HTMLButtonElement | null)[],
  counterEl: HTMLSpanElement | null,
): number {
  let bestIdx = 0;
  let bestVis = -1;

  sections.forEach((sec, i) => {
    const el = sectionEls[i];
    const dotFill = dotFillEls[i];
    const dotBtn = dotBtnEls[i];
    const span = sec.end - sec.start;
    const local = clamp((raw - sec.start) / span);

    const enter = easeOutCubic(clamp(local / 0.24));
    const exit = i === sections.length - 1 ? 0 : easeInOutCubic(clamp((local - 0.76) / 0.24));
    const vis = clamp(enter * (1 - exit));

    if (vis > bestVis) {
      bestVis = vis;
      bestIdx = i;
    }

    if (el) {
      const x = lerp(42, 0, enter) + lerp(0, -48, exit);
      el.style.opacity = String(vis);
      el.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0)`;
      el.style.pointerEvents = vis > 0.45 ? "auto" : "none";
    }

    if (dotFill) {
      const barFill = raw < sec.start ? 0 : raw > sec.end ? 1 : local;
      dotFill.style.transform = `scaleX(${barFill.toFixed(3)})`;
    }

    if (dotBtn) {
      dotBtn.setAttribute("data-active", vis > 0.4 ? "true" : "false");
    }
  });

  if (counterEl) {
    counterEl.textContent = `${sections[bestIdx].num} / 0${sections.length}`;
  }

  return bestIdx;
}

export interface HeroMediaLayersProps {
  mode: VideoMode | null;
  isPosterOnly: boolean;
  activeSrc: string | undefined;
  activePoster: string;
  activePreload: "metadata" | "auto";
  mediaLayerRef: React.RefObject<HTMLDivElement | null>;
  videoRef: React.RefObject<HTMLVideoElement | null>;
  scrimRef: React.RefObject<HTMLDivElement | null>;
  onVideoError: () => void;
  children?: React.ReactNode;
}

/**
 * Shared poster + muted background video + optical scrim stack.
 */
export function HeroMediaLayers({
  mode,
  isPosterOnly,
  activeSrc,
  activePoster,
  activePreload,
  mediaLayerRef,
  videoRef,
  scrimRef,
  onVideoError,
  children,
}: HeroMediaLayersProps) {
  return (
    <>
      <div ref={mediaLayerRef} className="hero-crimson-media-layer">
        <picture className="hero-video-poster-picture">
          <source media={MOBILE_MEDIA_QUERY} srcSet={MOBILE_POSTER_SRC} />
          <img
            src={DESKTOP_POSTER_SRC}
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
            onError={onVideoError}
            className="hero-video-media"
          />
        )}
      </div>

      <div ref={scrimRef} className="hero-scale-frame-scrim" aria-hidden="true" />
      {children}
    </>
  );
}

interface HeroLeftEditorialProps {
  copyRef: React.RefObject<HTMLDivElement | null>;
  metaTopRef: React.RefObject<HTMLDivElement | null>;
  topWordRef: React.RefObject<HTMLSpanElement | null>;
  bottomWordRef: React.RefObject<HTMLSpanElement | null>;
  metaBottomRef: React.RefObject<HTMLDivElement | null>;
  scrollFraction: number;
  onScrollTo: (fraction: number) => void;
  className?: string;
}

/**
 * Shared left-aligned minimal editorial hero header for Cascade & Portal tabs.
 */
export function HeroLeftEditorial({
  copyRef,
  metaTopRef,
  topWordRef,
  bottomWordRef,
  metaBottomRef,
  scrollFraction,
  onScrollTo,
  className = "",
}: HeroLeftEditorialProps) {
  return (
    <div ref={copyRef} className={`hero-crimson-editorial hero-cascade-editorial ${className}`.trim()}>
      <div ref={metaTopRef} className="hero-crimson-eyebrow hero-cascade-eyebrow will-change-transform">
        Texas Technical Services &middot; Est. 2008
      </div>

      <h1 className="hero-crimson-title hero-cascade-title">
        <span ref={topWordRef} className="block will-change-transform">
          PRECISION
        </span>
        <span ref={bottomWordRef} className="block hero-crimson-title-accent will-change-transform">
          BEYOND MEASURE
        </span>
      </h1>

      <div ref={metaBottomRef} className="flex flex-col items-start will-change-transform">
        <div className="hero-crimson-actions hero-cascade-actions">
          <Link href="/services/" className="btn btn-primary hero-crimson-cta">
            <span>Explore Services</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link href="/contacts/" className="hero-crimson-secondary-btn">
            <span>Discuss a Project</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="hero-crimson-metrics hero-cascade-metrics">
          <div className="hero-crimson-metric hero-cascade-metric">
            <span className="hero-crimson-metric-val">18+</span>
            <span className="hero-crimson-metric-lbl">Years in GCC</span>
          </div>
          <div className="hero-crimson-metric hero-crimson-metric-bordered hero-cascade-metric">
            <span className="hero-crimson-metric-val">&plusmn;0.15%</span>
            <span className="hero-crimson-metric-lbl">Fiscal Accuracy</span>
          </div>
          <div className="hero-crimson-metric hero-cascade-metric">
            <span className="hero-crimson-metric-val">200+</span>
            <span className="hero-crimson-metric-lbl">Skid Packages</span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onScrollTo(scrollFraction)}
          className="hero-crimson-scroll-hint hero-cascade-scroll-hint"
        >
          <span>Scroll to reveal film</span>
        </button>
      </div>
    </div>
  );
}

interface HeroStoryOverlayProps {
  sections: readonly MiniSectionSpec[];
  storyWrapRef: React.RefObject<HTMLDivElement | null>;
  counterRef: React.RefObject<HTMLSpanElement | null>;
  sectionRefs: React.MutableRefObject<(HTMLDivElement | null)[]>;
  dotFillRefs: React.MutableRefObject<(HTMLSpanElement | null)[]>;
  dotBtnRefs: React.MutableRefObject<(HTMLButtonElement | null)[]>;
  onSelectFraction: (fraction: number) => void;
  onStep: (delta: -1 | 1) => void;
}

/**
 * Shared bottom-left editorial mini-sections and bottom-right chapter controls.
 */
export function HeroStoryOverlay({
  sections,
  storyWrapRef,
  counterRef,
  sectionRefs,
  dotFillRefs,
  dotBtnRefs,
  onSelectFraction,
  onStep,
}: HeroStoryOverlayProps) {
  return (
    <div ref={storyWrapRef} className="hero-crimson-story-wrap">
      <div className="hero-crimson-story-stage">
        {sections.map((sec, idx) => (
          <div
            key={sec.num}
            ref={(el) => {
              sectionRefs.current[idx] = el;
            }}
            className="hero-crimson-story-slide"
          >
            <div className="hero-crimson-story-eyebrow-row">
              <span className="hero-crimson-story-rule" aria-hidden="true" />
              <span className="hero-crimson-story-eyebrow">
                {sec.num} &middot; {sec.label}
              </span>
            </div>

            <h2 className="hero-crimson-story-title">{sec.title}</h2>
            <p className="hero-crimson-story-desc">{sec.description}</p>

            <div className="hero-crimson-story-links">
              <Link href={sec.href} className="hero-crimson-story-link-primary">
                <span>{sec.cta}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link href="/contacts/" className="hero-crimson-story-link">
                Discuss a Project
              </Link>
            </div>
          </div>
        ))}
      </div>

      <div className="hero-crimson-story-controls" role="navigation" aria-label="Hero showcase chapters">
        <div className="hero-crimson-story-nav-row">
          <span ref={counterRef} className="hero-crimson-story-counter">
            01 / 03
          </span>
          <div className="hero-crimson-story-arrows">
            <button
              type="button"
              onClick={() => onStep(-1)}
              aria-label="Previous section"
              className="hero-crimson-story-arrow-btn"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onStep(1)}
              aria-label="Next section"
              className="hero-crimson-story-arrow-btn"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="hero-crimson-story-rail">
          {sections.map((sec, idx) => (
            <button
              key={sec.num}
              ref={(el) => {
                dotBtnRefs.current[idx] = el;
              }}
              type="button"
              data-active="false"
              onClick={() => onSelectFraction((sec.start + sec.end) * 0.5)}
              className="hero-crimson-story-pill"
            >
              <span className="hero-crimson-story-pill-num">{sec.num}</span>
              <span className="hero-crimson-story-pill-track">
                <span
                  ref={(el) => {
                    dotFillRefs.current[idx] = el;
                  }}
                  className="hero-crimson-story-pill-fill"
                />
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
