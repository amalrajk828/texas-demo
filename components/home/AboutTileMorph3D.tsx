"use client";

import React, { useEffect, useId, useRef, useSyncExternalStore } from "react";

type Pt = readonly [number, number];
type Quad = readonly [Pt, Pt, Pt, Pt];

interface MorphTileSpec {
  id: string;
  depth: number;
  startColor: string;
  midColor: string;
  endColor: string;
  startOpacity: number;
  midOpacity: number;
  endOpacity: number;
  bevelStart: string;
  bevelMid: string;
  bevelEnd: string;
  shadowX: number;
  shadowY: number;
  keyframes: {
    entry: Quad;
    mid: Quad;
    exit: Quad;
  };
  radii: readonly [number, number, number];
  bevels: readonly [number, number, number];
}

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

function sampleTriple(values: readonly [number, number, number], p: number): number {
  if (p <= 0.5) {
    return lerp(values[0], values[1], easeInOutCubic(p * 2));
  }
  return lerp(values[1], values[2], easeInOutCubic((p - 0.5) * 2));
}

function sampleQuad(kf: MorphTileSpec["keyframes"], p: number): [Pt, Pt, Pt, Pt] {
  const from = p <= 0.5 ? kf.entry : kf.mid;
  const to = p <= 0.5 ? kf.mid : kf.exit;
  const localP = easeInOutCubic(p <= 0.5 ? p * 2 : (p - 0.5) * 2);
  return [
    [lerp(from[0][0], to[0][0], localP), lerp(from[0][1], to[0][1], localP)],
    [lerp(from[1][0], to[1][0], localP), lerp(from[1][1], to[1][1], localP)],
    [lerp(from[2][0], to[2][0], localP), lerp(from[2][1], to[2][1], localP)],
    [lerp(from[3][0], to[3][0], localP), lerp(from[3][1], to[3][1], localP)],
  ];
}

/** Offsets a convex clockwise quadrilateral inward by `inset` px along vertex bisectors. */
function insetQuad(pts: readonly [Pt, Pt, Pt, Pt], inset: number): [Pt, Pt, Pt, Pt] {
  const cx = (pts[0][0] + pts[1][0] + pts[2][0] + pts[3][0]) * 0.25;
  const cy = (pts[0][1] + pts[1][1] + pts[2][1] + pts[3][1]) * 0.25;

  return pts.map((curr, i) => {
    const prev = pts[(i + 3) % 4];
    const next = pts[(i + 1) % 4];

    const v1x = prev[0] - curr[0];
    const v1y = prev[1] - curr[1];
    const l1 = Math.hypot(v1x, v1y) || 1;

    const v2x = next[0] - curr[0];
    const v2y = next[1] - curr[1];
    const l2 = Math.hypot(v2x, v2y) || 1;

    let bx = v1x / l1 + v2x / l2;
    let by = v1y / l1 + v2y / l2;
    const bl = Math.hypot(bx, by);
    if (bl < 0.05) {
      bx = cx - curr[0];
      by = cy - curr[1];
      const cl = Math.hypot(bx, by) || 1;
      return [curr[0] + (bx / cl) * inset, curr[1] + (by / cl) * inset] as Pt;
    }
    return [curr[0] + (bx / bl) * inset * 1.35, curr[1] + (by / bl) * inset * 1.35] as Pt;
  }) as [Pt, Pt, Pt, Pt];
}

function buildFilletedPath(pts: readonly Pt[], radius = 20): string {
  const n = pts.length;
  if (n < 3) return "";
  const segments: string[] = [];
  for (let i = 0; i < n; i++) {
    const prev = pts[(i - 1 + n) % n];
    const curr = pts[i];
    const next = pts[(i + 1) % n];

    const dxIn = prev[0] - curr[0];
    const dyIn = prev[1] - curr[1];
    const lenIn = Math.hypot(dxIn, dyIn) || 1;

    const dxOut = next[0] - curr[0];
    const dyOut = next[1] - curr[1];
    const lenOut = Math.hypot(dxOut, dyOut) || 1;

    const r = Math.min(radius, lenIn * 0.42, lenOut * 0.42);
    const p1x = curr[0] + (dxIn / lenIn) * r;
    const p1y = curr[1] + (dyIn / lenIn) * r;
    const p2x = curr[0] + (dxOut / lenOut) * r;
    const p2y = curr[1] + (dyOut / lenOut) * r;

    segments.push(
      i === 0
        ? `M ${p1x.toFixed(1)} ${p1y.toFixed(1)}`
        : `L ${p1x.toFixed(1)} ${p1y.toFixed(1)}`,
    );
    segments.push(
      `Q ${curr[0].toFixed(1)} ${curr[1].toFixed(1)} ${p2x.toFixed(1)} ${p2y.toFixed(1)}`,
    );
  }
  segments.push("Z");
  return segments.join(" ");
}

function buildCausticEdge(pts: readonly [Pt, Pt, Pt, Pt]): string {
  const midLeft: Pt = [
    lerp(pts[3][0], pts[0][0], 0.42),
    lerp(pts[3][1], pts[0][1], 0.42),
  ];
  const midTop: Pt = [
    lerp(pts[0][0], pts[1][0], 0.58),
    lerp(pts[0][1], pts[1][1], 0.58),
  ];
  return `M ${midLeft[0].toFixed(1)} ${midLeft[1].toFixed(1)} L ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)} L ${midTop[0].toFixed(1)} ${midTop[1].toFixed(1)}`;
}

const MORPH_TILES: readonly MorphTileSpec[] = [
  // --- UPPER-RIGHT TILE FAN (3 interlocking morphing glass tiles) ---
  {
    id: "ur-back",
    depth: 0.6,
    startColor: "#ffffff",
    midColor: "#fecdd3",
    endColor: "#fb7185",
    startOpacity: 0.16,
    midOpacity: 0.25,
    endOpacity: 0.36,
    bevelStart: "#ffffff",
    bevelMid: "#fda4af",
    bevelEnd: "#e11d48",
    shadowX: -10,
    shadowY: 12,
    keyframes: {
      entry: [[1320, -40], [1640, -130], [1640, 120], [1360, 195]],
      mid: [[1135, -30], [1620, -90], [1620, 290], [1165, 250]],
      exit: [[1090, 40], [1620, 10], [1620, 390], [1060, 310]],
    },
    radii: [12, 30, 18],
    bevels: [8, 12, 9],
  },
  {
    id: "ur-mid",
    depth: 0.9,
    startColor: "#ffe4e6",
    midColor: "#fb7185",
    endColor: "#e11d48",
    startOpacity: 0.2,
    midOpacity: 0.34,
    endOpacity: 0.46,
    bevelStart: "#ffffff",
    bevelMid: "#f43f5e",
    bevelEnd: "#9f1239",
    shadowX: -13,
    shadowY: 14,
    keyframes: {
      entry: [[1305, 95], [1650, -30], [1650, 240], [1350, 345]],
      mid: [[1168, 125], [1640, 58], [1640, 435], [1195, 420]],
      exit: [[1145, 225], [1640, 245], [1640, 565], [1110, 485]],
    },
    radii: [12, 28, 18],
    bevels: [9, 13, 10],
  },
  {
    id: "ur-front",
    depth: 1.2,
    startColor: "#fecdd3",
    midColor: "#e11d48",
    endColor: "#881337",
    startOpacity: 0.24,
    midOpacity: 0.42,
    endOpacity: 0.56,
    bevelStart: "#ffffff",
    bevelMid: "#ff3d4d",
    bevelEnd: "#6b191b",
    shadowX: -14,
    shadowY: 14,
    keyframes: {
      entry: [[1345, 260], [1660, 175], [1660, 440], [1395, 495]],
      mid: [[1245, 252], [1660, 355], [1660, 625], [1220, 535]],
      exit: [[1265, 360], [1660, 520], [1660, 720], [1165, 595]],
    },
    radii: [14, 24, 18],
    bevels: [10, 14, 10],
  },

  // --- LOWER-LEFT TILE FAN (3 interlocking morphing glass tiles) ---
  {
    id: "ll-back",
    depth: 0.6,
    startColor: "#ffffff",
    midColor: "#fecdd3",
    endColor: "#fb7185",
    startOpacity: 0.16,
    midOpacity: 0.25,
    endOpacity: 0.36,
    bevelStart: "#ffffff",
    bevelMid: "#fda4af",
    bevelEnd: "#e11d48",
    shadowX: 10,
    shadowY: -10,
    keyframes: {
      entry: [[-220, 420], [90, 495], [50, 760], [-220, 700]],
      mid: [[-220, 320], [210, 360], [165, 675], [-220, 620]],
      exit: [[-220, 265], [275, 230], [235, 540], [-220, 560]],
    },
    radii: [12, 30, 18],
    bevels: [8, 12, 9],
  },
  {
    id: "ll-mid",
    depth: 0.9,
    startColor: "#ffe4e6",
    midColor: "#fb7185",
    endColor: "#e11d48",
    startOpacity: 0.2,
    midOpacity: 0.34,
    endOpacity: 0.46,
    bevelStart: "#ffffff",
    bevelMid: "#f43f5e",
    bevelEnd: "#9f1239",
    shadowX: 12,
    shadowY: -11,
    keyframes: {
      entry: [[-220, 515], [105, 600], [65, 845], [-220, 795]],
      mid: [[-220, 445], [258, 468], [215, 765], [-220, 750]],
      exit: [[-220, 405], [315, 360], [285, 650], [-220, 705]],
    },
    radii: [12, 28, 18],
    bevels: [9, 13, 10],
  },
  {
    id: "ll-front",
    depth: 1.2,
    startColor: "#fecdd3",
    midColor: "#e11d48",
    endColor: "#7f1d1d",
    startOpacity: 0.24,
    midOpacity: 0.44,
    endOpacity: 0.58,
    bevelStart: "#ffffff",
    bevelMid: "#ff3d4d",
    bevelEnd: "#5c0a12",
    shadowX: 13,
    shadowY: -12,
    keyframes: {
      entry: [[-220, 610], [70, 700], [20, 880], [-220, 860]],
      mid: [[-220, 560], [218, 535], [280, 815], [-220, 840]],
      exit: [[-220, 540], [265, 460], [345, 725], [-220, 815]],
    },
    radii: [14, 24, 18],
    bevels: [10, 14, 10],
  },
];

interface TileDomRefs {
  group: SVGGElement | null;
  shadow1: SVGPathElement | null;
  shadow2: SVGPathElement | null;
  bevel: SVGPathElement | null;
  pane: SVGPathElement | null;
  clipPath: SVGPathElement | null;
  sheen: SVGRectElement | null;
  caustic: SVGPathElement | null;
  outerRim: SVGPathElement | null;
  innerRim: SVGPathElement | null;
}

/**
 * Custom interactive & scroll-morphing 3D crimson glass tile architecture for #about
 * when the Crimson hero mode is active. Interpolates tile vertices, corner fillets,
 * bevel thickness, and glossy reflections inside a damped rAF loop.
 */
export default function AboutTileMorph3D() {
  const uid = useId().replace(/:/g, "");
  const svgRef = useRef<SVGSVGElement | null>(null);
  const tileRefs = useRef<TileDomRefs[]>(
    MORPH_TILES.map(() => ({
      group: null,
      shadow1: null,
      shadow2: null,
      bevel: null,
      pane: null,
      clipPath: null,
      sheen: null,
      caustic: null,
      outerRim: null,
      innerRim: null,
    })),
  );

  const isReducedMotion = useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia(REDUCED_MEDIA_QUERY).matches,
    () => false,
  );

  useEffect(() => {
    const svgEl = svgRef.current;
    if (!svgEl) return;
    const section = svgEl.closest("section");

    const applyMorphFrame = (scrollP: number, px: number, py: number) => {
      MORPH_TILES.forEach((tile, idx) => {
        const refs = tileRefs.current[idx];
        if (!refs) return;

        // Slight stagger across tile depths so back/mid/front fan apart organically
        const tileP = clamp(scrollP + (tile.depth - 0.9) * 0.08);
        const outerPts = sampleQuad(tile.keyframes, tileP);
        const radius = sampleTriple(tile.radii, tileP);
        const bevel = sampleTriple(tile.bevels, tileP);
        const innerPts = insetQuad(outerPts, bevel);

        const outerD = buildFilletedPath(outerPts, radius);
        const innerD = buildFilletedPath(innerPts, Math.max(4, radius - bevel * 0.55));
        const bevelRingD = `${outerD} ${innerD}`;
        const causticD = buildCausticEdge(outerPts);

        refs.shadow1?.setAttribute("d", outerD);
        refs.shadow2?.setAttribute("d", outerD);
        refs.bevel?.setAttribute("d", bevelRingD);
        refs.pane?.setAttribute("d", innerD);
        refs.clipPath?.setAttribute("d", innerD);
        refs.caustic?.setAttribute("d", causticD);
        refs.outerRim?.setAttribute("d", outerD);
        refs.innerRim?.setAttribute("d", innerD);

        if (refs.group) {
          const tx = px * 16 * tile.depth;
          const ty = py * 12 * tile.depth;
          refs.group.setAttribute("transform", `translate(${tx.toFixed(2)} ${ty.toFixed(2)})`);
        }

        if (refs.sheen) {
          const cx = (outerPts[0][0] + outerPts[2][0]) * 0.5;
          const cy = (outerPts[0][1] + outerPts[2][1]) * 0.5;
          const sweepX = (tileP - 0.5) * 140 + px * 54;
          const sweepAngle = 22 + (tileP - 0.5) * 14 + py * 5;
          refs.sheen.setAttribute("x", (cx - 85 + sweepX).toFixed(1));
          refs.sheen.setAttribute("y", (cy - 280).toFixed(1));
          refs.sheen.setAttribute(
            "transform",
            `rotate(${sweepAngle.toFixed(2)} ${(cx + sweepX).toFixed(1)} ${cy.toFixed(1)})`,
          );
        }
      });
    };

    if (isReducedMotion) {
      applyMorphFrame(0.5, 0, 0);
      return;
    }

    let raf = 0;
    let initialized = false;
    let curP = 0.5;
    let curPx = 0;
    let curPy = 0;
    let targetPx = 0;
    let targetPy = 0;

    const getScrollProgress = () => {
      if (!section) return 0.5;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      return clamp((vh - rect.top) / (vh + rect.height));
    };

    const tick = () => {
      raf = 0;
      const targetP = getScrollProgress();

      if (!initialized) {
        initialized = true;
        curP = targetP;
        curPx = targetPx;
        curPy = targetPy;
        applyMorphFrame(curP, curPx, curPy);
        return;
      }

      const k = 0.12;
      curP += (targetP - curP) * k;
      curPx += (targetPx - curPx) * k;
      curPy += (targetPy - curPy) * k;

      const settled =
        Math.abs(targetP - curP) < 0.0008 &&
        Math.abs(targetPx - curPx) < 0.001 &&
        Math.abs(targetPy - curPy) < 0.001;

      if (settled) {
        curP = targetP;
        curPx = targetPx;
        curPy = targetPy;
      }

      applyMorphFrame(curP, curPx, curPy);

      if (!settled) {
        raf = window.requestAnimationFrame(tick);
      }
    };

    const schedule = () => {
      if (!raf) raf = window.requestAnimationFrame(tick);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!section) return;
      const rect = section.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      targetPx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      targetPy = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      schedule();
    };

    const onPointerLeave = () => {
      targetPx = 0;
      targetPy = 0;
      schedule();
    };

    tick();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    section?.addEventListener("pointermove", onPointerMove, { passive: true });
    section?.addEventListener("pointerleave", onPointerLeave, { passive: true });

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      section?.removeEventListener("pointermove", onPointerMove);
      section?.removeEventListener("pointerleave", onPointerLeave);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [isReducedMotion]);

  const rimGradId = `${uid}-tile-rim`;
  const innerRimGradId = `${uid}-tile-inner-rim`;
  const softboxGradId = `${uid}-tile-softbox`;
  const causticGradId = `${uid}-tile-caustic`;

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 1440 760"
      preserveAspectRatio="xMidYMid slice"
      className="about-tile-morph-svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={rimGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.98" />
          <stop offset="40%" stopColor="#ffe4e8" stopOpacity="0.72" />
          <stop offset="76%" stopColor="#ff4d5a" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.82" />
        </linearGradient>
        <linearGradient id={innerRimGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.82" />
          <stop offset="50%" stopColor="#ffc2c8" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.62" />
        </linearGradient>
        <linearGradient id={softboxGradId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="30%" stopColor="#ffe4e8" stopOpacity="0.24" />
          <stop offset="52%" stopColor="#ffffff" stopOpacity="0.48" />
          <stop offset="68%" stopColor="#fda4af" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={causticGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.32" />
          <stop offset="50%" stopColor="#ffd4d8" stopOpacity="0.76" />
          <stop offset="100%" stopColor="#ff4d5a" stopOpacity="0.44" />
        </linearGradient>

        {MORPH_TILES.map((tile, idx) => (
          <React.Fragment key={`tile-defs-${tile.id}`}>
            <linearGradient
              id={`${uid}-pane-${idx}`}
              x1="6%"
              y1="8%"
              x2="90%"
              y2="88%"
            >
              <stop offset="0%" stopColor={tile.startColor} stopOpacity={tile.startOpacity} />
              <stop offset="46%" stopColor={tile.midColor} stopOpacity={tile.midOpacity} />
              <stop offset="100%" stopColor={tile.endColor} stopOpacity={tile.endOpacity} />
            </linearGradient>
            <linearGradient
              id={`${uid}-bevel-${idx}`}
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor={tile.bevelStart} stopOpacity="0.88" />
              <stop offset="30%" stopColor={tile.bevelMid} stopOpacity="0.72" />
              <stop offset="76%" stopColor={tile.bevelEnd} stopOpacity="0.8" />
              <stop offset="100%" stopColor="#4f0006" stopOpacity="0.85" />
            </linearGradient>
          </React.Fragment>
        ))}
      </defs>

      {MORPH_TILES.map((tile, idx) => {
        const clipId = `${uid}-clip-${idx}`;
        const initialOuter = buildFilletedPath(tile.keyframes.mid, tile.radii[1]);
        const initialInner = buildFilletedPath(
          insetQuad(tile.keyframes.mid, tile.bevels[1]),
          Math.max(4, tile.radii[1] - tile.bevels[1] * 0.55),
        );
        const initialRing = `${initialOuter} ${initialInner}`;
        const initialCaustic = buildCausticEdge(tile.keyframes.mid);

        return (
          <g
            key={tile.id}
            ref={(el) => {
              tileRefs.current[idx].group = el;
            }}
          >
            <defs>
              <clipPath id={clipId}>
                <path
                  ref={(el) => {
                    tileRefs.current[idx].clipPath = el;
                  }}
                  d={initialInner}
                />
              </clipPath>
            </defs>

            <path
              ref={(el) => {
                tileRefs.current[idx].shadow1 = el;
              }}
              d={initialOuter}
              fill="rgba(130, 10, 20, 0.045)"
              transform={`translate(${(tile.shadowX * 1.4).toFixed(1)} ${(tile.shadowY * 1.4).toFixed(1)})`}
            />
            <path
              ref={(el) => {
                tileRefs.current[idx].shadow2 = el;
              }}
              d={initialOuter}
              fill="rgba(130, 10, 20, 0.075)"
              transform={`translate(${(tile.shadowX * 0.7).toFixed(1)} ${(tile.shadowY * 0.7).toFixed(1)})`}
            />

            <path
              ref={(el) => {
                tileRefs.current[idx].bevel = el;
              }}
              d={initialRing}
              fill={`url(#${uid}-bevel-${idx})`}
              fillRule="evenodd"
            />

            <path
              ref={(el) => {
                tileRefs.current[idx].pane = el;
              }}
              d={initialInner}
              fill={`url(#${uid}-pane-${idx})`}
            />

            <g clipPath={`url(#${clipId})`}>
              <rect
                ref={(el) => {
                  tileRefs.current[idx].sheen = el;
                }}
                x={1200}
                y={100}
                width={170}
                height={560}
                fill={`url(#${softboxGradId})`}
              />
            </g>

            <path
              ref={(el) => {
                tileRefs.current[idx].caustic = el;
              }}
              d={initialCaustic}
              fill="none"
              stroke={`url(#${causticGradId})`}
              strokeWidth={3}
              strokeLinecap="round"
            />

            <path
              ref={(el) => {
                tileRefs.current[idx].outerRim = el;
              }}
              d={initialOuter}
              fill="none"
              stroke={`url(#${rimGradId})`}
              strokeWidth={1.75}
            />
            <path
              ref={(el) => {
                tileRefs.current[idx].innerRim = el;
              }}
              d={initialInner}
              fill="none"
              stroke={`url(#${innerRimGradId})`}
              strokeWidth={1.3}
            />
          </g>
        );
      })}
    </svg>
  );
}
