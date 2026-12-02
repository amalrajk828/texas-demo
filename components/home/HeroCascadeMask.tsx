"use client";

import React, { useEffect, useRef } from "react";
import CrimsonSculpture3D from "@/components/home/CrimsonSculpture3D";
import {
  CASCADE_MINI_SECTIONS,
  HeroLeftEditorial,
  HeroMediaLayers,
  HeroStoryOverlay,
  clamp,
  easeInOutCubic,
  easeInOutSine,
  lerp,
  updateStoryMiniSections,
  useAutoplayVideo,
  useCrimsonHeroVideo,
} from "@/components/home/crimsonHeroShared";

// Phase A: all 7 slabs enlarge & sweep across to blanket the entire viewport in layered 3D crimson glass
const CASCADE_COVER_MOTION: readonly { dx: number; dy: number; rot: number; scale: number }[] = [
  { dx: -960, dy: -220, rot: 14, scale: 1.52 },
  { dx: -990, dy: -115, rot: 19, scale: 1.48 },
  { dx: -940, dy: -160, rot: 24, scale: 1.54 },
  { dx: -890, dy: -165, rot: 29, scale: 1.56 },
  { dx: -920, dy: -195, rot: 34, scale: 1.52 },
  { dx: -680, dy: -270, rot: -38, scale: 1.54 },
  { dx: -1260, dy: -420, rot: -34, scale: 1.64 },
];

/**
 * Left-aligned Cascade Fill-Then-Wipe Hero:
 * 1. Rest (0.00): Studio white + left-aligned editorial typography + right-side 3D crimson crystal cascade (no video)
 * 2. Phase A (0.00 -> 0.32): Typography recedes left while all 7 3D crimson cascade slabs enlarge & sweep across to fill the entire screen
 * 3. Phase B (0.30 -> 0.62): After the cascades blanket the viewport, they glide cleanly left and melt open, smoothly towing the full-bleed cinema video into place
 * 4. Phase C (0.62 -> 1.00): Directional gradient mask + 3 bottom-left story mini-sections
 */
export default function HeroCascadeMask() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const copyRef = useRef<HTMLDivElement | null>(null);
  const topWordRef = useRef<HTMLSpanElement | null>(null);
  const bottomWordRef = useRef<HTMLSpanElement | null>(null);
  const metaTopRef = useRef<HTMLDivElement | null>(null);
  const metaBottomRef = useRef<HTMLDivElement | null>(null);
  const cascadeWrapRef = useRef<HTMLDivElement | null>(null);
  const cascadeGlassBgRef = useRef<HTMLDivElement | null>(null);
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
    const cascadeWrap = cascadeWrapRef.current;
    const cascadeGlassBg = cascadeGlassBgRef.current;
    const cascade = cascadeRef.current;
    const cascadePlates = cascade
      ? Array.from(cascade.querySelectorAll<SVGGElement>("[data-cascade-plate]"))
      : [];
    const maskWrap = maskWrapRef.current;
    const mediaLayer = mediaLayerRef.current;
    const scrim = scrimRef.current;
    const fullMask = fullMaskRef.current;
    const storyWrap = storyWrapRef.current;
    if (!track || !stage || !maskWrap || !mediaLayer || !cascadeWrap) return;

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

      // Left-aligned editorial copy yields smoothly leftward before cascades fill the viewport
      const copyP = easeInOutSine(clamp(raw / 0.22));
      const copyAlpha = Math.max(0, 1 - easeInOutCubic(clamp((raw - 0.03) / 0.19)));

      if (topWord) {
        topWord.style.transform = `translate3d(${(-96 * copyP).toFixed(2)}px, 0, 0)`;
        topWord.style.opacity = String(copyAlpha);
      }
      if (bottomWord) {
        bottomWord.style.transform = `translate3d(${(-64 * copyP).toFixed(2)}px, 0, 0)`;
        bottomWord.style.opacity = String(copyAlpha);
      }
      if (metaTop) {
        metaTop.style.transform = `translate3d(${(-48 * copyP).toFixed(2)}px, 0, 0)`;
        metaTop.style.opacity = String(copyAlpha);
      }
      if (metaBottom) {
        metaBottom.style.transform = `translate3d(${(-56 * copyP).toFixed(2)}px, 0, 0)`;
        metaBottom.style.opacity = String(copyAlpha);
      }
      if (copy) {
        copy.style.pointerEvents = copyP > 0.45 ? "none" : "auto";
      }

      // Phase A (0.00 -> 0.32): Enlarge & sweep all 7 cascade tiles across to fill the entire screen
      const coverP = easeInOutSine(clamp(raw / 0.32));
      // Phase B (0.30 -> 0.62): After screen is filled, glide cascade smoothly left to unveil video
      const wipeP = easeInOutSine(clamp((raw - 0.3) / 0.32));

      if (cascade) {
        cascadePlates.forEach((plateEl, idx) => {
          const m = CASCADE_COVER_MOTION[idx];
          if (!m) return;
          const px = m.dx * coverP;
          const py = m.dy * coverP;
          const prot = m.rot * coverP;
          const pscale = lerp(1, m.scale, coverP);
          plateEl.style.transform = `translate3d(${px.toFixed(2)}px, ${py.toFixed(2)}px, 0) rotate(${prot.toFixed(2)}deg) scale(${pscale.toFixed(4)})`;
        });

        // Smooth onward leftward glide across the viewport once the cascade fills the screen
        const svgScale = Math.max(stageW / 1440, stageH / 900);
        const exitShiftX = -(stageW + 760 * svgScale) * wipeP;
        const exitScale = lerp(1, 1.08, wipeP);
        const exitFade = 1 - easeInOutSine(clamp((wipeP - 0.65) / 0.35));
        cascade.style.transform = `translate3d(${exitShiftX.toFixed(2)}px, 0, 0) scale(${exitScale.toFixed(4)})`;
        cascade.style.opacity = String(exitFade);
      }

      // Frosted ruby glass backdrop fills screen during Phase A, then melts gently into video in Phase B
      if (cascadeGlassBg) {
        const bgIn = easeInOutSine(clamp((raw - 0.08) / 0.22));
        const bgOut = 1 - easeInOutSine(clamp((raw - 0.32) / 0.24));
        cascadeGlassBg.style.opacity = String(bgIn * bgOut);
      }
      cascadeWrap.style.opacity = String(Math.max(0, 1 - easeInOutCubic(clamp((wipeP - 0.8) / 0.2))));

      // Video only appears AFTER the cascades fill up the screen (0.31 -> 0.62), dragged right -> left
      const videoRevealAlpha = easeInOutSine(clamp((raw - 0.31) / 0.14));
      const seamTopX = lerp(112, -4, wipeP);
      const seamBotX = lerp(100, -16, wipeP);

      maskWrap.style.opacity = String(videoRevealAlpha);
      maskWrap.style.clipPath =
        wipeP >= 0.995
          ? "none"
          : `polygon(${seamTopX.toFixed(2)}% 0%, 100% 0%, 100% 100%, ${seamBotX.toFixed(2)}% 100%)`;

      const pullX = lerp(Math.min(stageW * 0.09, 108), 0, easeInOutCubic(wipeP));
      const mediaScale = lerp(1.06, 1, easeInOutCubic(wipeP));
      mediaLayer.style.transform = `translate3d(${pullX.toFixed(2)}px, 0, 0) scale(${mediaScale.toFixed(4)})`;

      if (scrim) {
        scrim.style.opacity = String(lerp(0.14, 0.28, wipeP));
      }

      // Phase C (0.62 -> 1.00): Directional editorial gradient mask + 3 bottom-left mini-sections
      const storyActiveP = easeInOutSine(clamp((raw - 0.62) / 0.08));
      if (fullMask) {
        fullMask.style.opacity = String(storyActiveP);
      }

      if (storyWrap) {
        storyWrap.style.opacity = String(storyActiveP);
        storyWrap.style.pointerEvents = storyActiveP > 0.4 ? "auto" : "none";
      }

      activeIdxRef.current = updateStoryMiniSections(
        raw,
        CASCADE_MINI_SECTIONS,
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

      curRaw += (targetRaw - curRaw) * 0.095;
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

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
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
    const next = clamp(activeIdxRef.current + delta, 0, CASCADE_MINI_SECTIONS.length - 1);
    const sec = CASCADE_MINI_SECTIONS[next];
    scrollToFraction((sec.start + sec.end) * 0.5);
  };

  return (
    <section
      id="hero"
      ref={trackRef}
      aria-label="Texas Technical Services Showcase"
      className="hero-crimson-track"
      data-video-mode={mode ?? "ssr"}
    >
      <div ref={stageRef} className="hero-crimson-stage">
        <div className="hero-crimson-backdrop" aria-hidden="true" />

        <HeroLeftEditorial
          copyRef={copyRef}
          metaTopRef={metaTopRef}
          topWordRef={topWordRef}
          bottomWordRef={bottomWordRef}
          metaBottomRef={metaBottomRef}
          scrollFraction={0.68}
          onScrollTo={scrollToFraction}
        />

        {/* Video stays hidden until the 3D crimson cascade fills the viewport, then wipes smoothly into full-bleed */}
        <div ref={maskWrapRef} className="hero-crimson-mask-wrap hero-cascade-mask-wrap">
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
          />
        </div>

        <div ref={cascadeWrapRef} className="hero-crimson-cascade-wrap" aria-hidden="true">
          <div ref={cascadeGlassBgRef} className="hero-crimson-cascade-glass-bg" />
          <CrimsonSculpture3D
            variant="light-cascade"
            svgRef={cascadeRef}
            className="hero-crimson-cascade-svg"
          />
        </div>

        <div ref={fullMaskRef} className="hero-crimson-full-mask" aria-hidden="true" />

        <HeroStoryOverlay
          sections={CASCADE_MINI_SECTIONS}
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
