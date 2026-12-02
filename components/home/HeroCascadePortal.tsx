"use client";

import React, { useEffect, useId, useRef } from "react";
import CrimsonSculpture3D, {
  LIGHT_CASCADE_PLATES,
  buildRoundedRectPath,
} from "@/components/home/CrimsonSculpture3D";
import {
  HeroLeftEditorial,
  HeroMediaLayers,
  HeroStoryOverlay,
  PORTAL_MINI_SECTIONS,
  clamp,
  easeInOutCubic,
  easeInOutSine,
  lerp,
  updateStoryMiniSections,
  useAutoplayVideo,
  useCrimsonHeroVideo,
} from "@/components/home/crimsonHeroShared";

const BORDER_PLATE_INDEX = 3;
const BORDER_PLATE = LIGHT_CASCADE_PLATES[BORDER_PLATE_INDEX];

// Precompute rotated center of the focal cascade plate inside the 1440x900 SVG coordinate space
const BORDER_PLATE_RAD = (BORDER_PLATE.rotate * Math.PI) / 180;
const BORDER_PLATE_SVG_CX =
  BORDER_PLATE.x +
  BORDER_PLATE.w * 0.5 * Math.cos(BORDER_PLATE_RAD) -
  BORDER_PLATE.h * 0.5 * Math.sin(BORDER_PLATE_RAD);
const BORDER_PLATE_SVG_CY =
  BORDER_PLATE.y +
  BORDER_PLATE.w * 0.5 * Math.sin(BORDER_PLATE_RAD) +
  BORDER_PLATE.h * 0.5 * Math.cos(BORDER_PLATE_RAD);

// Background plates sweep left & enlarge to blanket the viewport behind the promoted border tile
const CASCADE_COVER_MOTION: readonly { dx: number; dy: number; rot: number; scale: number }[] = [
  { dx: -960, dy: -220, rot: 14, scale: 1.52 },
  { dx: -990, dy: -115, rot: 19, scale: 1.48 },
  { dx: -940, dy: -160, rot: 24, scale: 1.54 },
  { dx: 0, dy: 0, rot: 0, scale: 1 },
  { dx: -920, dy: -195, rot: 34, scale: 1.52 },
  { dx: -680, dy: -270, rot: -38, scale: 1.54 },
  { dx: -1260, dy: -420, rot: -34, scale: 1.64 },
];

/**
 * Left-aligned Cascade Tile-Border Portal Hero:
 * 1. Rest (0.00): Studio white + left-aligned minimal editorial typography + 7 3D crimson cascade tiles
 * 2. Phase A (0.00 -> 0.25): Typography glides outward; all cascade tiles enlarge & blanket the viewport as Tile #3 swells into a large foreground ruby slab
 * 3. Phase B (0.24 -> 0.48): Tile #3 gently settles into a centered square border while its ruby glass pane slowly dissolves open into the live video
 * 4. Phase C (0.52 -> 0.71): The 3D Crimson Tile Border itself expands past all 4 edges, driving the full-screen mask transition
 * 5. Phase D (0.73 -> 1.00): Directional gradient mask + 3 bottom-left story mini-sections
 */
export default function HeroCascadePortal() {
  const uid = useId().replace(/:/g, "");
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
  const borderSvgRef = useRef<SVGSVGElement | null>(null);
  const borderShadowOuterRef = useRef<SVGPathElement | null>(null);
  const borderShadowInnerRef = useRef<SVGPathElement | null>(null);
  const borderBevelRef = useRef<SVGPathElement | null>(null);
  const borderPaneGroupRef = useRef<SVGGElement | null>(null);
  const borderPanePathRef = useRef<SVGPathElement | null>(null);
  const borderInnerClipPathRef = useRef<SVGPathElement | null>(null);
  const borderSheenMainRef = useRef<SVGRectElement | null>(null);
  const borderSheenSlimRef = useRef<SVGRectElement | null>(null);
  const borderCausticRef = useRef<SVGPathElement | null>(null);
  const borderOuterStrokeRef = useRef<SVGPathElement | null>(null);
  const borderInnerStrokeRef = useRef<SVGPathElement | null>(null);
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
    const borderSvg = borderSvgRef.current;
    const borderShadowOuter = borderShadowOuterRef.current;
    const borderShadowInner = borderShadowInnerRef.current;
    const borderBevel = borderBevelRef.current;
    const borderPaneGroup = borderPaneGroupRef.current;
    const borderPanePath = borderPanePathRef.current;
    const borderInnerClipPath = borderInnerClipPathRef.current;
    const borderSheenMain = borderSheenMainRef.current;
    const borderSheenSlim = borderSheenSlimRef.current;
    const borderCaustic = borderCausticRef.current;
    const borderOuterStroke = borderOuterStrokeRef.current;
    const borderInnerStroke = borderInnerStrokeRef.current;
    const maskWrap = maskWrapRef.current;
    const mediaLayer = mediaLayerRef.current;
    const scrim = scrimRef.current;
    const fullMask = fullMaskRef.current;
    const storyWrap = storyWrapRef.current;
    if (!track || !stage || !maskWrap || !mediaLayer || !cascadeWrap || !borderSvg) return;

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

      const copyP = easeInOutSine(clamp(raw / 0.2));
      const shiftX = Math.min(stageW * 0.42, 480) * copyP;
      const wordAlpha = Math.max(0, 1 - easeInOutCubic(clamp((raw - 0.03) / 0.17)));
      const metaAlpha = Math.max(0, 1 - easeInOutCubic(clamp(raw / 0.14)));

      if (topWord) {
        topWord.style.transform = `translate3d(${(-shiftX).toFixed(2)}px, 0, 0)`;
        topWord.style.opacity = String(wordAlpha);
      }
      if (bottomWord) {
        bottomWord.style.transform = `translate3d(${shiftX.toFixed(2)}px, 0, 0)`;
        bottomWord.style.opacity = String(wordAlpha);
      }
      if (metaTop) {
        metaTop.style.transform = `translate3d(0, ${(-18 * copyP).toFixed(2)}px, 0)`;
        metaTop.style.opacity = String(metaAlpha);
      }
      if (metaBottom) {
        metaBottom.style.transform = `translate3d(0, ${(22 * copyP).toFixed(2)}px, 0)`;
        metaBottom.style.opacity = String(metaAlpha);
      }
      if (copy) {
        copy.style.pointerEvents = copyP > 0.45 ? "none" : "auto";
      }

      const svgScale = Math.max(stageW / 1440, stageH / 900);
      const svgOriginX = stageW - 1440 * svgScale;
      const svgOriginY = (stageH - 900 * svgScale) * 0.5;
      const startCx = svgOriginX + BORDER_PLATE_SVG_CX * svgScale;
      const startCy = svgOriginY + BORDER_PLATE_SVG_CY * svgScale;
      const startOuterW = BORDER_PLATE.w * svgScale;
      const startOuterH = BORDER_PLATE.h * svgScale;
      const startBevel = BORDER_PLATE.bevelWidth * svgScale;
      const startOuterRx = BORDER_PLATE.rx * svgScale;

      const coverP = easeInOutSine(clamp(raw / 0.28));
      const enlargeP = easeInOutSine(clamp(raw / 0.24));
      const settleP = easeInOutSine(clamp((raw - 0.22) / 0.18));
      const expandP = easeInOutCubic(clamp((raw - 0.52) / 0.19));

      if (cascade) {
        cascade.style.opacity = "1";
        cascadePlates.forEach((plateEl) => {
          const plateIdxAttr = plateEl.getAttribute("data-cascade-plate");
          const plateIdx = plateIdxAttr ? Number(plateIdxAttr) : -1;
          const m = CASCADE_COVER_MOTION[plateIdx];
          if (!m) return;
          const px = m.dx * coverP;
          const py = m.dy * coverP;
          const prot = m.rot * coverP;
          const pscale = lerp(1, m.scale, coverP) * lerp(1, 1.18, expandP);
          plateEl.style.transform = `translate3d(${px.toFixed(2)}px, ${py.toFixed(2)}px, 0) rotate(${prot.toFixed(2)}deg) scale(${pscale.toFixed(4)})`;
        });
      }

      if (cascadeGlassBg) {
        const bgAlpha =
          easeInOutSine(clamp((raw - 0.08) / 0.18)) * Math.max(0, 1 - expandP * 1.15);
        cascadeGlassBg.style.opacity = String(bgAlpha);
      }
      cascadeWrap.style.opacity = String(Math.max(0, 1 - expandP * 1.15));

      const isPortrait = stageH > stageW;
      const enlargedOuterW = isPortrait
        ? Math.min(stageW * 0.94, 440)
        : Math.min(stageW * 0.84, 1060);
      const enlargedOuterH = isPortrait
        ? Math.min(stageH * 0.62, 520)
        : Math.min(stageH * 0.76, 680);
      const enlargedBevel = isPortrait ? 20 : 28;

      const winInnerSize = isPortrait
        ? Math.min(stageW * 0.84, stageH * 0.45, 344)
        : Math.min(stageW * 0.52, stageH * 0.6, 500);
      const winBevel = isPortrait ? 15 : 22;
      const winOuterW = winInnerSize + winBevel * 2;
      const winOuterH = winInnerSize + winBevel * 2;
      const winOuterRx = isPortrait ? 24 : 30;

      const bigCx = lerp(startCx, stageW * 0.5, enlargeP);
      const bigCy = lerp(startCy, stageH * 0.5, enlargeP);
      const bigOuterW = lerp(startOuterW, enlargedOuterW, enlargeP);
      const bigOuterH = lerp(startOuterH, enlargedOuterH, enlargeP);
      const bigBevel = lerp(startBevel, enlargedBevel, enlargeP);
      const bigOuterRx = lerp(startOuterRx, isPortrait ? 26 : 34, enlargeP);
      const bigRot = lerp(BORDER_PLATE.rotate, -4, enlargeP);

      const settledCx = lerp(bigCx, stageW * 0.5, settleP);
      const settledCy = lerp(bigCy, stageH * 0.5, settleP);
      const settledOuterW = lerp(bigOuterW, winOuterW, settleP);
      const settledOuterH = lerp(bigOuterH, winOuterH, settleP);
      const settledBevel = lerp(bigBevel, winBevel, settleP);
      const settledOuterRx = lerp(bigOuterRx, winOuterRx, settleP);
      const curRot = lerp(bigRot, 0, settleP);

      const fullBevel = winBevel * 1.35;
      const fullOuterW = stageW + fullBevel * 2 + 6;
      const fullOuterH = stageH + fullBevel * 2 + 6;

      const curCx = lerp(settledCx, stageW * 0.5, expandP);
      const curCy = lerp(settledCy, stageH * 0.5, expandP);
      const curOuterW = lerp(settledOuterW, fullOuterW, expandP);
      const curOuterH = lerp(settledOuterH, fullOuterH, expandP);
      const curBevel = lerp(settledBevel, fullBevel, expandP);

      const innerW = Math.max(4, curOuterW - curBevel * 2);
      const innerH = Math.max(4, curOuterH - curBevel * 2);
      const curInnerRx = lerp(Math.max(6, settledOuterRx - settledBevel * 0.55), 0, expandP);
      const curOuterRx = lerp(settledOuterRx, 0, expandP);

      const outerD = buildRoundedRectPath(0, 0, curOuterW, curOuterH, curOuterRx);
      const innerD = buildRoundedRectPath(curBevel, curBevel, innerW, innerH, curInnerRx);
      const bevelRingD = `${outerD} ${innerD}`;

      const borderExitFade = Math.max(0, 1 - Math.max(0, expandP - 0.85) / 0.15);
      borderSvg.setAttribute("viewBox", `0 0 ${curOuterW.toFixed(1)} ${curOuterH.toFixed(1)}`);
      borderSvg.style.width = `${curOuterW.toFixed(1)}px`;
      borderSvg.style.height = `${curOuterH.toFixed(1)}px`;
      borderSvg.style.transform = `translate3d(${(curCx - curOuterW * 0.5).toFixed(2)}px, ${(curCy - curOuterH * 0.5).toFixed(2)}px, 0) rotate(${curRot.toFixed(2)}deg)`;
      borderSvg.style.opacity = String(borderExitFade);

      if (borderShadowOuter) {
        borderShadowOuter.setAttribute("d", outerD);
        borderShadowOuter.setAttribute(
          "transform",
          `translate(${(BORDER_PLATE.shadowX * 1.4).toFixed(1)} ${(BORDER_PLATE.shadowY * 1.4).toFixed(1)})`,
        );
      }
      if (borderShadowInner) {
        borderShadowInner.setAttribute("d", outerD);
        borderShadowInner.setAttribute(
          "transform",
          `translate(${(BORDER_PLATE.shadowX * 0.7).toFixed(1)} ${(BORDER_PLATE.shadowY * 0.7).toFixed(1)})`,
        );
      }
      if (borderBevel) {
        borderBevel.setAttribute("d", bevelRingD);
      }
      if (borderOuterStroke) {
        borderOuterStroke.setAttribute("d", outerD);
      }
      if (borderInnerStroke) {
        borderInnerStroke.setAttribute("d", innerD);
      }
      if (borderPanePath) {
        borderPanePath.setAttribute("d", innerD);
      }
      if (borderInnerClipPath) {
        borderInnerClipPath.setAttribute("d", innerD);
      }

      if (borderSheenMain && borderSheenSlim) {
        const sheenAnchorX = curBevel + innerW * 0.24;
        borderSheenMain.setAttribute("x", sheenAnchorX.toFixed(1));
        borderSheenMain.setAttribute("y", (curBevel - 90).toFixed(1));
        borderSheenMain.setAttribute("width", Math.max(40, innerW * 0.16).toFixed(1));
        borderSheenMain.setAttribute("height", (curOuterH + 220).toFixed(1));
        borderSheenMain.setAttribute(
          "transform",
          `rotate(24 ${sheenAnchorX.toFixed(1)} ${curBevel.toFixed(1)})`,
        );

        const slimX = sheenAnchorX + Math.max(70, innerW * 0.21);
        borderSheenSlim.setAttribute("x", slimX.toFixed(1));
        borderSheenSlim.setAttribute("y", (curBevel - 90).toFixed(1));
        borderSheenSlim.setAttribute("width", Math.max(14, innerW * 0.045).toFixed(1));
        borderSheenSlim.setAttribute("height", (curOuterH + 220).toFixed(1));
        borderSheenSlim.setAttribute("transform", `rotate(24 ${slimX.toFixed(1)} ${curBevel.toFixed(1)})`);
      }

      if (borderCaustic) {
        const cInset = Math.max(4, curBevel * 0.45);
        const cR = Math.max(4, curOuterRx - 2);
        borderCaustic.setAttribute(
          "d",
          `M ${cInset.toFixed(1)} ${(curOuterH * 0.62).toFixed(1)} L ${cInset.toFixed(1)} ${cR.toFixed(1)} Q ${cInset.toFixed(1)} ${cInset.toFixed(1)} ${cR.toFixed(1)} ${cInset.toFixed(1)} L ${(curOuterW * 0.55).toFixed(1)} ${cInset.toFixed(1)}`,
        );
      }

      const videoRevealAlpha = easeInOutSine(clamp((raw - 0.3) / 0.18));
      const paneFadeOut = easeInOutSine(clamp((raw - 0.28) / 0.2));
      if (borderPaneGroup) {
        borderPaneGroup.style.opacity = String(Math.max(0, 1 - paneFadeOut));
      }

      const inTop = Math.max(0, curCy - innerH * 0.5);
      const inLeft = Math.max(0, curCx - innerW * 0.5);
      const inRight = Math.max(0, stageW - (inLeft + innerW));
      const inBottom = Math.max(0, stageH - (inTop + innerH));

      maskWrap.style.opacity = String(videoRevealAlpha);
      maskWrap.style.clipPath =
        expandP >= 0.995
          ? "none"
          : `inset(${inTop.toFixed(2)}px ${inRight.toFixed(2)}px ${inBottom.toFixed(2)}px ${inLeft.toFixed(2)}px round ${curInnerRx.toFixed(1)}px)`;

      const squareMediaScale = Math.max(
        (winInnerSize / Math.max(1, stageW)) * 1.18,
        (winInnerSize / Math.max(1, stageH)) * 1.12,
        0.54,
      );
      const mediaScale = lerp(squareMediaScale * lerp(0.92, 1, videoRevealAlpha), 1, expandP);
      mediaLayer.style.transform = `translate3d(0, 0, 0) scale(${mediaScale.toFixed(4)})`;

      if (scrim) {
        scrim.style.opacity = String(lerp(0.14, 0.28, expandP));
      }

      const storyActiveP = easeInOutSine(clamp((raw - 0.7) / 0.09));
      if (fullMask) {
        fullMask.style.opacity = String(storyActiveP);
      }

      if (storyWrap) {
        storyWrap.style.opacity = String(storyActiveP);
        storyWrap.style.pointerEvents = storyActiveP > 0.4 ? "auto" : "none";
      }

      activeIdxRef.current = updateStoryMiniSections(
        raw,
        PORTAL_MINI_SECTIONS,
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

      curRaw += (targetRaw - curRaw) * 0.085;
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
    const next = clamp(activeIdxRef.current + delta, 0, PORTAL_MINI_SECTIONS.length - 1);
    const sec = PORTAL_MINI_SECTIONS[next];
    scrollToFraction((sec.start + sec.end) * 0.5);
  };

  const borderPaneGradId = `${uid}-tile-pane`;
  const borderBevelGradId = `${uid}-tile-bevel`;
  const borderRimGradId = `${uid}-tile-rim`;
  const borderInnerRimGradId = `${uid}-tile-inner-rim`;
  const borderSoftboxGradId = `${uid}-tile-softbox`;
  const borderCausticGradId = `${uid}-tile-caustic`;
  const borderWinClipId = `${uid}-tile-winclip`;

  return (
    <section
      id="hero"
      ref={trackRef}
      aria-label="Texas Technical Services Showcase"
      className="hero-crimson-track hero-portal-track"
      data-video-mode={mode ?? "ssr"}
    >
      <div ref={stageRef} className="hero-crimson-stage">
        <div className="hero-crimson-backdrop" aria-hidden="true" />

        <div ref={cascadeWrapRef} className="hero-portal-cascade-wrap" aria-hidden="true">
          <div ref={cascadeGlassBgRef} className="hero-portal-cascade-bg" />
          <CrimsonSculpture3D
            variant="light-cascade"
            hidePlateIndex={BORDER_PLATE_INDEX}
            svgRef={cascadeRef}
            className="hero-crimson-cascade-svg"
          />
        </div>

        <div ref={maskWrapRef} className="hero-crimson-mask-wrap hero-portal-mask-wrap">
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

        <svg ref={borderSvgRef} className="hero-portal-border-svg" aria-hidden="true">
          <defs>
            <linearGradient id={borderPaneGradId} x1="6%" y1="8%" x2="90%" y2="88%">
              <stop offset="0%" stopColor={BORDER_PLATE.startColor} stopOpacity={BORDER_PLATE.startOpacity} />
              <stop offset="44%" stopColor={BORDER_PLATE.midColor} stopOpacity={BORDER_PLATE.midOpacity} />
              <stop offset="100%" stopColor={BORDER_PLATE.endColor} stopOpacity={BORDER_PLATE.endOpacity} />
            </linearGradient>
            <linearGradient id={borderBevelGradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={BORDER_PLATE.bevelStart} stopOpacity="0.92" />
              <stop offset="28%" stopColor={BORDER_PLATE.bevelMid} stopOpacity="0.78" />
              <stop offset="76%" stopColor={BORDER_PLATE.bevelEnd} stopOpacity="0.86" />
              <stop offset="100%" stopColor="#4f0006" stopOpacity="0.88" />
            </linearGradient>
            <linearGradient id={borderRimGradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.98" />
              <stop offset="38%" stopColor="#ffe4e8" stopOpacity="0.72" />
              <stop offset="74%" stopColor="#ff4d5a" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.84" />
            </linearGradient>
            <linearGradient id={borderInnerRimGradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.86" />
              <stop offset="50%" stopColor="#ffc2c8" stopOpacity="0.38" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.64" />
            </linearGradient>
            <linearGradient id={borderSoftboxGradId} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
              <stop offset="30%" stopColor="#ffe4e8" stopOpacity="0.22" />
              <stop offset="52%" stopColor="#ffffff" stopOpacity="0.48" />
              <stop offset="68%" stopColor="#fda4af" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>
            <linearGradient id={borderCausticGradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.32" />
              <stop offset="52%" stopColor="#ffd4d8" stopOpacity="0.76" />
              <stop offset="100%" stopColor="#ff4d5a" stopOpacity="0.48" />
            </linearGradient>
            <clipPath id={borderWinClipId}>
              <path ref={borderInnerClipPathRef} d="" />
            </clipPath>
          </defs>

          <path ref={borderShadowOuterRef} d="" fill="rgba(130, 10, 20, 0.05)" />
          <path ref={borderShadowInnerRef} d="" fill="rgba(130, 10, 20, 0.085)" />
          <path ref={borderBevelRef} d="" fill={`url(#${borderBevelGradId})`} fillRule="evenodd" />

          <g ref={borderPaneGroupRef}>
            <path ref={borderPanePathRef} d="" fill={`url(#${borderPaneGradId})`} />
            <g clipPath={`url(#${borderWinClipId})`}>
              <rect ref={borderSheenMainRef} x="0" y="0" width="120" height="500" fill={`url(#${borderSoftboxGradId})`} />
              <rect ref={borderSheenSlimRef} x="0" y="0" width="32" height="500" fill="rgba(255, 255, 255, 0.22)" />
            </g>
          </g>

          <path
            ref={borderCausticRef}
            d=""
            fill="none"
            stroke={`url(#${borderCausticGradId})`}
            strokeWidth={3.2}
            strokeLinecap="round"
          />
          <path ref={borderOuterStrokeRef} d="" fill="none" stroke={`url(#${borderRimGradId})`} strokeWidth={1.8} />
          <path ref={borderInnerStrokeRef} d="" fill="none" stroke={`url(#${borderInnerRimGradId})`} strokeWidth={1.35} />
        </svg>

        <HeroLeftEditorial
          copyRef={copyRef}
          metaTopRef={metaTopRef}
          topWordRef={topWordRef}
          bottomWordRef={bottomWordRef}
          metaBottomRef={metaBottomRef}
          scrollFraction={0.49}
          onScrollTo={scrollToFraction}
          className="hero-portal-editorial"
        />

        <div ref={fullMaskRef} className="hero-crimson-full-mask" aria-hidden="true" />

        <HeroStoryOverlay
          sections={PORTAL_MINI_SECTIONS}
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
