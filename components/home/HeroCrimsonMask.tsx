"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import CrimsonSculpture3D from "@/components/home/CrimsonSculpture3D";
import {
  CRIMSON_MINI_SECTIONS,
  HeroMediaLayers,
  HeroStoryOverlay,
  clamp,
  easeInOutCubic,
  easeOutCubic,
  lerp,
  updateStoryMiniSections,
  useAutoplayVideo,
  useCrimsonHeroVideo,
} from "@/components/home/crimsonHeroShared";

/**
 * Editorial centered-ellipse hero for the Crimson showcase:
 * 1. Rest: studio-white centered typography with a large elliptical video capsule, spotlight & 3D crimson slabs
 * 2. Scroll Phase A (0.00 -> 0.28): ellipse mask expands to 100% full-bleed while PRECISION pushes left & BEYOND MEASURE pushes right
 * 3. Scroll Phase B (0.29 -> 1.00): directional cinematic mask + 3 bottom-left editorial mini-sections
 */
export default function HeroCrimsonMask() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const copyRef = useRef<HTMLDivElement | null>(null);
  const topWordRef = useRef<HTMLSpanElement | null>(null);
  const bottomWordRef = useRef<HTMLSpanElement | null>(null);
  const metaTopRef = useRef<HTMLDivElement | null>(null);
  const metaBottomRef = useRef<HTMLDivElement | null>(null);
  const capsuleAnchorRef = useRef<HTMLSpanElement | null>(null);
  const capsuleRimRef = useRef<HTMLDivElement | null>(null);
  const spotlightRef = useRef<HTMLDivElement | null>(null);
  const ringOuterRef = useRef<HTMLDivElement | null>(null);
  const ringInnerRef = useRef<HTMLDivElement | null>(null);
  const cascadeRef = useRef<SVGSVGElement | null>(null);
  const maskWrapRef = useRef<HTMLDivElement | null>(null);
  const mediaLayerRef = useRef<HTMLDivElement | null>(null);
  const scrimRef = useRef<HTMLDivElement | null>(null);
  const fullMaskRef = useRef<HTMLDivElement | null>(null);
  const storyWrapRef = useRef<HTMLDivElement | null>(null);
  const counterRef = useRef<HTMLSpanElement | null>(null);
  const activeIdxRef = useRef(0);
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([null, null, null]);
  const dotFillRefs = useRef<(HTMLSpanElement | null)[]>([null, null, null]);
  const dotBtnRefs = useRef<(HTMLButtonElement | null)[]>([null, null, null]);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const pausedByVisibilityRef = useRef(false);

  const { mode, isReducedMotion, isPosterOnly, activeSrc, activePoster, activePreload, onVideoError } =
    useCrimsonHeroVideo();

  useAutoplayVideo(videoRef, pausedByVisibilityRef, mode, isPosterOnly, onVideoError);

  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    const copy = copyRef.current;
    const topWord = topWordRef.current;
    const bottomWord = bottomWordRef.current;
    const metaTop = metaTopRef.current;
    const metaBottom = metaBottomRef.current;
    const anchor = capsuleAnchorRef.current;
    const rim = capsuleRimRef.current;
    const spotlight = spotlightRef.current;
    const ringOuter = ringOuterRef.current;
    const ringInner = ringInnerRef.current;
    const cascade = cascadeRef.current;
    const maskWrap = maskWrapRef.current;
    const mediaLayer = mediaLayerRef.current;
    const scrim = scrimRef.current;
    const fullMask = fullMaskRef.current;
    const storyWrap = storyWrapRef.current;
    if (!track || !stage || !anchor || !maskWrap || !mediaLayer) return;

    let rafId = 0;
    let initialized = false;
    let curRaw = 0;

    const getTargetRaw = () => {
      if (isReducedMotion) return 0;
      const stageH = stage.clientHeight || window.innerHeight;
      const trackRect = track.getBoundingClientRect();
      const totalTravel = Math.max(1, track.offsetHeight - stageH);
      return clamp(-trackRect.top / totalTravel);
    };

    const applyFrame = (raw: number) => {
      const stageRect = stage.getBoundingClientRect();
      const stageW = stageRect.width || window.innerWidth;
      const stageH = stageRect.height || window.innerHeight;

      // Phase A (0 -> 0.28): Expand bigger stadium capsule to 100% full-bleed video
      const maskP = easeInOutCubic(clamp(raw / 0.28));
      const copyP = easeOutCubic(clamp(raw / 0.2));

      const anchorRect = anchor.getBoundingClientRect();
      const startTop = Math.max(0, anchorRect.top - stageRect.top);
      const startLeft = Math.max(0, anchorRect.left - stageRect.left);
      const startRight = Math.max(0, stageRect.right - anchorRect.right);
      const startBottom = Math.max(0, stageRect.bottom - anchorRect.bottom);
      const startRx = Math.max(40, anchorRect.width * 0.5);
      const startRy = Math.max(24, anchorRect.height * 0.5);
      const startCx = startLeft + startRx;
      const startCy = startTop + startRy;
      const startRadius = Math.max(28, anchorRect.height * 0.5);

      const top = lerp(startTop, 0, maskP);
      const right = lerp(startRight, 0, maskP);
      const bottom = lerp(startBottom, 0, maskP);
      const left = lerp(startLeft, 0, maskP);
      const radius = lerp(startRadius, 0, maskP);

      maskWrap.style.opacity = "1";
      maskWrap.style.clipPath =
        maskP >= 0.995
          ? "none"
          : `inset(${top.toFixed(2)}px ${right.toFixed(2)}px ${bottom.toFixed(2)}px ${left.toFixed(2)}px round ${radius.toFixed(1)}px)`;

      const offsetX = lerp(startCx - stageW * 0.5, 0, maskP);
      const offsetY = lerp(startCy - stageH * 0.5, 0, maskP);
      const miniScale = Math.max(
        (anchorRect.width / Math.max(1, stageW)) * 1.15,
        (anchorRect.height / Math.max(1, stageH)) * 1.4,
        0.28,
      );
      const mediaScale = lerp(miniScale, 1, maskP);
      mediaLayer.style.transform = `translate3d(${offsetX.toFixed(2)}px, ${offsetY.toFixed(2)}px, 0) scale(${mediaScale.toFixed(4)})`;

      if (rim) {
        const rimAlpha = Math.max(0, 1 - maskP * 1.45);
        rim.style.opacity = String(rimAlpha);
        rim.style.top = `${top.toFixed(2)}px`;
        rim.style.right = `${right.toFixed(2)}px`;
        rim.style.bottom = `${bottom.toFixed(2)}px`;
        rim.style.left = `${left.toFixed(2)}px`;
        rim.style.borderRadius = `${radius.toFixed(1)}px`;
      }

      const auraAlpha = Math.max(0, 1 - maskP * 1.4);
      if (spotlight) {
        spotlight.style.opacity = String(auraAlpha);
        spotlight.style.setProperty("--ellipse-x", `${startCx.toFixed(1)}px`);
        spotlight.style.setProperty("--ellipse-y", `${startCy.toFixed(1)}px`);
      }
      if (ringInner) {
        const irx = startRx + lerp(16, 48, maskP);
        const iry = startRy + lerp(14, 38, maskP);
        ringInner.style.opacity = String(auraAlpha);
        ringInner.style.left = `${(startCx - irx).toFixed(2)}px`;
        ringInner.style.top = `${(startCy - iry).toFixed(2)}px`;
        ringInner.style.width = `${(irx * 2).toFixed(2)}px`;
        ringInner.style.height = `${(iry * 2).toFixed(2)}px`;
        ringInner.style.borderRadius = `${iry.toFixed(1)}px`;
      }
      if (ringOuter) {
        const orx = startRx + lerp(36, 92, maskP);
        const ory = startRy + lerp(30, 74, maskP);
        ringOuter.style.opacity = String(auraAlpha);
        ringOuter.style.left = `${(startCx - orx).toFixed(2)}px`;
        ringOuter.style.top = `${(startCy - ory).toFixed(2)}px`;
        ringOuter.style.width = `${(orx * 2).toFixed(2)}px`;
        ringOuter.style.height = `${(ory * 2).toFixed(2)}px`;
        ringOuter.style.borderRadius = `${ory.toFixed(1)}px`;
      }

      if (scrim) {
        scrim.style.opacity = String(lerp(0.1, 0.28, maskP));
      }

      const shiftX = Math.min(stageW * 0.44, 520) * copyP;
      const wordAlpha = Math.max(0, 1 - copyP * 1.2);
      const metaAlpha = Math.max(0, 1 - copyP * 1.55);

      if (topWord) {
        topWord.style.transform = `translate3d(${(-shiftX).toFixed(2)}px, 0, 0)`;
        topWord.style.opacity = String(wordAlpha);
      }
      if (bottomWord) {
        bottomWord.style.transform = `translate3d(${shiftX.toFixed(2)}px, 0, 0)`;
        bottomWord.style.opacity = String(wordAlpha);
      }
      if (metaTop) {
        metaTop.style.transform = `translate3d(0, ${(-16 * copyP).toFixed(2)}px, 0)`;
        metaTop.style.opacity = String(metaAlpha);
      }
      if (metaBottom) {
        metaBottom.style.transform = `translate3d(0, ${(20 * copyP).toFixed(2)}px, 0)`;
        metaBottom.style.opacity = String(metaAlpha);
      }
      if (copy) {
        copy.style.pointerEvents = copyP > 0.45 ? "none" : "auto";
      }

      if (cascade) {
        const cShiftX = 48 * maskP;
        const cScale = lerp(1, 1.07, maskP);
        const cOpacity = Math.max(0, 1 - maskP * 1.2);
        cascade.style.transform = `translate3d(${cShiftX.toFixed(2)}px, 0, 0) scale(${cScale.toFixed(4)})`;
        cascade.style.opacity = String(cOpacity);
      }

      // Phase B (0.26 -> 1.00): Directional editorial gradient mask + 3 bottom-left mini-sections
      const storyActiveP = clamp((raw - 0.25) / 0.11);
      if (fullMask) {
        fullMask.style.opacity = String(storyActiveP);
      }

      if (storyWrap) {
        storyWrap.style.opacity = String(storyActiveP);
        storyWrap.style.pointerEvents = storyActiveP > 0.4 ? "auto" : "none";
      }

      activeIdxRef.current = updateStoryMiniSections(
        raw,
        CRIMSON_MINI_SECTIONS,
        sectionRefs.current,
        dotFillRefs.current,
        dotBtnRefs.current,
        counterRef.current,
      );
    };

    const tick = () => {
      rafId = 0;
      const targetRaw = getTargetRaw();

      if (!initialized || isReducedMotion) {
        initialized = true;
        curRaw = targetRaw;
        applyFrame(curRaw);
        return;
      }

      curRaw += (targetRaw - curRaw) * 0.14;
      const settled = Math.abs(targetRaw - curRaw) < 0.0004;
      if (settled) curRaw = targetRaw;

      applyFrame(curRaw);

      if (!settled) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    };

    tick();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined" && copy) {
      ro = new ResizeObserver(schedule);
      ro.observe(copy);
    }

    if (typeof document !== "undefined" && "fonts" in document) {
      document.fonts.ready.then(schedule).catch(() => {});
    }

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      ro?.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [isReducedMotion, mode]);

  const scrollToFraction = (fraction: number) => {
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!track || !stage) return;
    const targetY = track.offsetTop + (track.offsetHeight - stage.clientHeight) * fraction;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  const stepSection = (delta: -1 | 1) => {
    const next = clamp(activeIdxRef.current + delta, 0, CRIMSON_MINI_SECTIONS.length - 1);
    const sec = CRIMSON_MINI_SECTIONS[next];
    scrollToFraction((sec.start + sec.end) * 0.5);
  };

  return (
    <section
      id="hero"
      ref={trackRef}
      aria-label="Texas Technical Services Showcase"
      className="hero-crimson-track hero-crimson-ellipse-track"
      data-video-mode={mode ?? "ssr"}
    >
      <div ref={stageRef} className="hero-crimson-stage">
        <div className="hero-crimson-backdrop" aria-hidden="true" />

        <CrimsonSculpture3D
          variant="light-cascade"
          svgRef={cascadeRef}
          className="hero-crimson-ellipse-cascade-svg"
        />

        <div className="hero-crimson-center-veil" aria-hidden="true" />
        <div ref={spotlightRef} className="hero-crimson-spotlight" aria-hidden="true" />
        <div
          ref={ringOuterRef}
          className="hero-crimson-ellipse-ring hero-crimson-ellipse-ring-outer"
          aria-hidden="true"
        />
        <div
          ref={ringInnerRef}
          className="hero-crimson-ellipse-ring hero-crimson-ellipse-ring-inner"
          aria-hidden="true"
        />

        <div ref={copyRef} className="hero-crimson-editorial">
          <div ref={metaTopRef} className="hero-crimson-eyebrow will-change-transform">
            Texas Technical Services &middot; Est. 2008
          </div>

          <h1 className="hero-crimson-title hero-crimson-ellipse-title">
            <span ref={topWordRef} className="block will-change-transform">
              PRECISION
            </span>
            <span className="hero-crimson-capsule-line">
              <span
                ref={capsuleAnchorRef}
                className="hero-crimson-capsule-slot"
                aria-hidden="true"
              />
            </span>
            <span ref={bottomWordRef} className="block hero-crimson-title-accent will-change-transform">
              BEYOND MEASURE
            </span>
          </h1>

          <div ref={metaBottomRef} className="flex flex-col items-center will-change-transform">
            <p className="hero-crimson-subtitle">
              Turnkey Custody Metering, SIL-3 Automation &amp; ISO-Accredited Inspection powering
              energy leaders across Kuwait, the UAE, and the GCC.
            </p>

            <div className="hero-crimson-actions">
              <Link href="/services/" className="btn btn-primary hero-crimson-cta">
                <span>Explore Services</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/contacts/" className="hero-crimson-secondary-btn">
                <span>Discuss a Project</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="hero-crimson-metrics">
              <div className="hero-crimson-metric">
                <span className="hero-crimson-metric-val">18+</span>
                <span className="hero-crimson-metric-lbl">Years in GCC</span>
              </div>
              <div className="hero-crimson-metric hero-crimson-metric-bordered">
                <span className="hero-crimson-metric-val">&plusmn;0.15%</span>
                <span className="hero-crimson-metric-lbl">Fiscal Accuracy</span>
              </div>
              <div className="hero-crimson-metric">
                <span className="hero-crimson-metric-val">200+</span>
                <span className="hero-crimson-metric-lbl">Skid Packages</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => scrollToFraction(0.4)}
              className="hero-crimson-scroll-hint"
            >
              <span>Scroll to expand film</span>
            </button>
          </div>
        </div>

        <div ref={maskWrapRef} className="hero-crimson-ellipse-mask-wrap">
          <HeroMediaLayers
            mode={mode}
            isPosterOnly={isPosterOnly}
            activeSrc={activeSrc}
            activePoster={activePoster}
            activePreload={activePreload}
            mediaLayerRef={mediaLayerRef}
            videoRef={videoRef}
            scrimRef={scrimRef}
            onVideoError={onVideoError}
          >
            <div ref={fullMaskRef} className="hero-crimson-full-mask" aria-hidden="true" />
          </HeroMediaLayers>
        </div>

        <div ref={capsuleRimRef} className="hero-crimson-ellipse-rim" aria-hidden="true" />

        <HeroStoryOverlay
          sections={CRIMSON_MINI_SECTIONS}
          storyWrapRef={storyWrapRef}
          counterRef={counterRef}
          sectionRefs={sectionRefs}
          dotFillRefs={dotFillRefs}
          dotBtnRefs={dotBtnRefs}
          onSelectFraction={scrollToFraction}
          onStep={stepSection}
        />
      </div>
    </section>
  );
}
