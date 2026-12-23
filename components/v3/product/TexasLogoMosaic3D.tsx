"use client";

import React, { useEffect, useRef } from "react";
import type { MotionValue } from "framer-motion";

interface TexasLogoMosaic3DProps {
  /** Scroll progress (0 = dispersed 3D mosaic field, 1 = assembled Texas Logo) */
  progress?: MotionValue<number>;
  /** Fixed progress override (e.g. for reduced motion) */
  staticProgress?: number;
  className?: string;
}

type Pt = readonly [number, number];

// Exact polygon coordinates from public/logo.svg (Group_145 emblem bounds x:1.14..77.41, y:0..85.75)
const LOGO_FACETS: readonly {
  pts: readonly Pt[];
  colorTop: readonly [number, number, number];
  colorSide: readonly [number, number, number];
  specular: number;
  zOffset: number;
}[] = [
  // Left wing (brightest crimson facing key light)
  {
    pts: [
      [1.14, 14.63],
      [39.28, 0.0],
      [39.28, 25.83],
      [1.14, 37.53],
    ],
    colorTop: [228, 28, 39],
    colorSide: [148, 12, 23],
    specular: 0.34,
    zOffset: 12,
  },
  // Right wing (deep crimson angled away from key light)
  {
    pts: [
      [39.28, 0.0],
      [77.41, 14.63],
      [77.41, 37.53],
      [39.28, 25.83],
    ],
    colorTop: [168, 14, 27],
    colorSide: [98, 10, 18],
    specular: 0.2,
    zOffset: 12,
  },
  // Left stem (vibrant ruby crimson)
  {
    pts: [
      [20.92, 36.12],
      [39.28, 30.87],
      [39.28, 83.84],
      [20.92, 77.28],
    ],
    colorTop: [212, 22, 33],
    colorSide: [130, 11, 21],
    specular: 0.3,
    zOffset: 10,
  },
  // Right stem (architectural deep crimson)
  {
    pts: [
      [39.28, 30.87],
      [57.64, 36.12],
      [57.64, 77.28],
      [39.28, 83.84],
    ],
    colorTop: [142, 11, 23],
    colorSide: [74, 8, 15],
    specular: 0.16,
    zOffset: 10,
  },
];

// Slight recessed rear bevel edge matching Path_81..Path_84
const SHADOW_FACETS: readonly (readonly Pt[])[] = [
  [
    [1.14, 16.54],
    [39.28, 1.91],
    [39.28, 27.74],
    [1.14, 39.44],
  ],
  [
    [39.28, 1.91],
    [77.41, 16.54],
    [77.41, 39.44],
    [39.28, 27.74],
  ],
  [
    [20.92, 38.03],
    [39.28, 32.78],
    [39.28, 85.75],
    [20.92, 79.19],
  ],
  [
    [39.28, 32.78],
    [57.64, 38.03],
    [57.64, 79.19],
    [39.28, 85.75],
  ],
];

function pointInPoly(px: number, py: number, poly: readonly Pt[]): boolean {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0];
    const yi = poly[i][1];
    const xj = poly[j][0];
    const yj = poly[j][1];
    const intersect =
      yi > py !== yj > py &&
      px < ((xj - xi) * (py - yi)) / (yj - yi + 1e-9) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

function seededRandom(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function easeOutCubic(t: number): number {
  const c = Math.min(1, Math.max(0, t));
  return 1 - Math.pow(1 - c, 3);
}

function clamp(v: number, min = 0, max = 1): number {
  return Math.min(max, Math.max(min, v));
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

interface MosaicTile {
  tx: number;
  ty: number;
  tz: number;
  sx: number;
  sy: number;
  sz: number;
  sRotX: number;
  sRotY: number;
  sRotZ: number;
  delay: number;
  sizeScale: number;
  thickness: number;
  isLogo: boolean;
  isShadow: boolean;
  isAccent: boolean;
  colorTop: readonly [number, number, number];
  colorSide: readonly [number, number, number];
  specular: number;
  phase: number;
}

function buildTiles(): MosaicTile[] {
  const rand = seededRandom(202631);
  const tiles: MosaicTile[] = [];

  // Fine architectural mosaic resolution so edges lock into a razor-sharp Texas T-logo
  const cols = 26;
  const rows = 26;
  const xMin = -12;
  const xMax = 90;
  const yMin = -8;
  const yMax = 94;

  const cx = 39.28;
  const cy = 42.88;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const gx = xMin + ((c + 0.5) / cols) * (xMax - xMin);
      const gy = yMin + ((r + 0.5) / rows) * (yMax - yMin);

      let facetIndex = -1;
      for (let f = 0; f < LOGO_FACETS.length; f++) {
        if (pointInPoly(gx, gy, LOGO_FACETS[f].pts)) {
          facetIndex = f;
          break;
        }
      }

      let isShadow = false;
      if (facetIndex === -1) {
        for (let s = 0; s < SHADOW_FACETS.length; s++) {
          if (pointInPoly(gx, gy, SHADOW_FACETS[s])) {
            isShadow = true;
            break;
          }
        }
      }

      const isLogo = facetIndex !== -1;
      const tx = (gx - cx) / 46;
      const ty = (gy - cy) / 46;
      const dist = Math.hypot(tx, ty);

      // Keep surrounding white mosaic field clean and framed around the logo silhouette
      if (!isLogo && !isShadow && dist > 1.06 && rand() < 0.6) {
        continue;
      }

      // Sparse intentional crimson micro-accents (only ~2.8%) so the main T-logo stands out sharply
      const isAccent = !isLogo && !isShadow && dist < 1.02 && rand() < 0.028;

      let colorTop: readonly [number, number, number];
      let colorSide: readonly [number, number, number];
      let specular = 0.24;
      let tz = 0;
      let thickness = 6;

      if (isLogo) {
        const f = LOGO_FACETS[facetIndex];
        // Subtle tonal ceramic sheen variation while preserving crisp 4-facet contrast
        const jitter = (rand() - 0.5) * 10;
        colorTop = [
          clamp(Math.round(f.colorTop[0] + jitter), 100, 240),
          clamp(Math.round(f.colorTop[1] + jitter * 0.25), 8, 52),
          clamp(Math.round(f.colorTop[2] + jitter * 0.25), 14, 62),
        ];
        colorSide = f.colorSide;
        specular = f.specular;
        tz = f.zOffset + (rand() - 0.5) * 1.4;
        thickness = 12.5 + rand() * 2;
      } else if (isShadow) {
        colorTop = [110, 12, 22];
        colorSide = [64, 8, 15];
        specular = 0.14;
        tz = 4;
        thickness = 9;
      } else if (isAccent) {
        colorTop = [198, 22, 34];
        colorSide = [132, 12, 22];
        specular = 0.26;
        tz = -2;
        thickness = 7;
      } else {
        // Pure architectural porcelain-white ceramic tiles with cool neutral silver sides
        const shade = Math.round(244 + rand() * 10);
        colorTop = [shade, shade + 1 > 255 ? 255 : shade + 1, Math.min(255, shade + 3)];
        colorSide = [208, 213, 221];
        specular = 0.2;
        tz = -10 + (rand() - 0.5) * 4;
        thickness = 5 + rand() * 2;
      }

      // Structured radial dispersion so assembly reads intentional and architectural
      const angle = Math.atan2(ty, tx) + (rand() - 0.5) * 0.45;
      const spread = 0.65 + rand() * 0.9;
      const sx = tx + Math.cos(angle) * spread * (isLogo ? 0.85 : 1.05);
      const sy = ty + Math.sin(angle) * spread * (isLogo ? 0.72 : 0.9);
      const sz = tz + (rand() - 0.5) * 95;

      // Center tiles lead the lock-in wave; outer accents settle right after
      const delay = clamp(dist * 0.18 + rand() * 0.08, 0, 0.26);

      tiles.push({
        tx,
        ty,
        tz,
        sx,
        sy,
        sz,
        sRotX: (rand() - 0.5) * Math.PI * 0.7,
        sRotY: (rand() - 0.5) * Math.PI * 0.85,
        sRotZ: (rand() - 0.5) * Math.PI * 0.3,
        delay,
        // Tight locked-in grout spacing on the Texas logo itself
        sizeScale: isLogo ? 1.03 : isShadow ? 0.96 : 0.82,
        thickness,
        isLogo,
        isShadow,
        isAccent,
        colorTop,
        colorSide,
        specular,
        phase: rand() * Math.PI * 2,
      });
    }
  }

  return tiles;
}

/**
 * High-DPR 3D-projected white & Texas-crimson beveled ceramic mosaic that
 * smoothly locks into the exact faceted Texas T-logo (public/logo.svg) on scroll.
 * Internally damps scroll progress inside rAF for silky Lenis compatibility.
 */
export default function TexasLogoMosaic3D({
  progress,
  staticProgress,
  className = "",
}: TexasLogoMosaic3DProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tilesRef = useRef<MosaicTile[] | null>(null);
  const pointerRef = useRef({ tx: 0, ty: 0, x: 0, y: 0 });
  const targetProgressRef = useRef(staticProgress ?? 0);
  const currentProgressRef = useRef(staticProgress ?? 0);

  useEffect(() => {
    tilesRef.current = buildTiles();
  }, []);

  useEffect(() => {
    if (!progress) return;
    targetProgressRef.current = clamp(progress.get(), 0, 1);
    return progress.on("change", (v) => {
      targetProgressRef.current = clamp(v, 0, 1);
    });
  }, [progress]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let isVisible = true;
    let isMounted = true;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries.some((e) => e.isIntersecting);
      },
      { threshold: 0.01 }
    );
    io.observe(canvas);

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || prefersReduced) return;
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      pointerRef.current.tx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerRef.current.ty = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    };

    const onPointerLeave = () => {
      pointerRef.current.tx = 0;
      pointerRef.current.ty = 0;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave);

    const drawQuad = (
      pts: readonly [number, number][],
      fill: string,
      stroke?: string,
      lineWidth = 0.65
    ) => {
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      ctx.lineTo(pts[1][0], pts[1][1]);
      ctx.lineTo(pts[2][0], pts[2][1]);
      ctx.lineTo(pts[3][0], pts[3][1]);
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
      if (stroke) {
        ctx.strokeStyle = stroke;
        ctx.lineWidth = lineWidth;
        ctx.stroke();
      }
    };

    const drawFrame = (timeMs: number) => {
      if (!isMounted) return;
      if (isVisible && width > 0 && height > 0) {
        const tiles = tilesRef.current ?? [];
        const tSec = timeMs * 0.001;

        // Smooth Lenis-compatible internal damping for progress & pointer
        const targetP = prefersReduced ? 1 : clamp(staticProgress ?? targetProgressRef.current, 0, 1);
        currentProgressRef.current += (targetP - currentProgressRef.current) * 0.14;
        const globalP = Math.abs(targetP - currentProgressRef.current) < 0.001 ? targetP : currentProgressRef.current;

        const ptr = pointerRef.current;
        ptr.x += (ptr.tx - ptr.x) * 0.07;
        ptr.y += (ptr.ty - ptr.y) * 0.07;

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, width, height);

        const baseScale = Math.min(width * 0.37, height * 0.43);
        const tileBaseSize = Math.max(8, Math.min(baseScale * 0.088, 19));

        const centerX = width * 0.5;
        const centerY = height * 0.5;

        const sceneRotY =
          ptr.x * 0.18 +
          (prefersReduced ? 0 : Math.sin(tSec * 0.38) * 0.045);
        const sceneRotX =
          -ptr.y * 0.14 +
          lerp(0.24, 0.07, easeOutCubic(globalP));

        const cosSY = Math.cos(sceneRotY);
        const sinSY = Math.sin(sceneRotY);
        const cosSX = Math.cos(sceneRotX);
        const sinSX = Math.sin(sceneRotX);

        const fov = 820;

        const projected: {
          tile: MosaicTile;
          zDepth: number;
          top: [number, number][];
          bottom: [number, number][];
          lightFactor: number;
          assembledP: number;
          fade: number;
        }[] = [];

        const sheenPos = prefersReduced ? 0.15 : ((tSec * 0.22) % 2.6) - 1.3;

        for (let i = 0; i < tiles.length; i++) {
          const tile = tiles[i];

          const localP = easeOutCubic(
            clamp((globalP - tile.delay) / (1 - tile.delay + 0.001), 0, 1)
          );

          const floatAmp = prefersReduced ? 0 : lerp(12, 0.8, localP);
          const floatX = Math.sin(tSec * 0.65 + tile.phase) * floatAmp * 0.45;
          const floatY = Math.cos(tSec * 0.78 + tile.phase * 1.3) * floatAmp * 0.55;
          const floatZ = Math.sin(tSec * 0.52 + tile.phase * 0.7) * floatAmp * 0.9;

          const px = lerp(tile.sx, tile.tx, localP) * baseScale + floatX;
          const py = lerp(tile.sy, tile.ty, localP) * baseScale + floatY;
          const pz = lerp(tile.sz, tile.tz, localP) + floatZ;

          const rX = lerp(tile.sRotX, 0, localP);
          const rY = lerp(tile.sRotY, 0, localP);
          const rZ = lerp(tile.sRotZ, 0, localP);

          const crX = Math.cos(rX);
          const srX = Math.sin(rX);
          const crY = Math.cos(rY);
          const srY = Math.sin(rY);
          const crZ = Math.cos(rZ);
          const srZ = Math.sin(rZ);

          const half = tileBaseSize * 0.49 * tile.sizeScale;
          const hThick = tile.thickness * lerp(0.9, 1.3, localP);

          const transformPt = (lx: number, ly: number, lz: number): [number, number, number] => {
            const x1 = lx * crZ - ly * srZ;
            const y1 = lx * srZ + ly * crZ;
            const z1 = lz;

            const y2 = y1 * crX - z1 * srX;
            const z2 = y1 * srX + z1 * crX;
            const x2 = x1;

            const x3 = x2 * crY + z2 * srY;
            const z3 = -x2 * srY + z2 * crY;
            const y3 = y2;

            const wx = x3 + px;
            const wy = y3 + py;
            const wz = z3 + pz;

            const sx1 = wx * cosSY + wz * sinSY;
            const sz1 = -wx * sinSY + wz * cosSY;

            const sy2 = wy * cosSX - sz1 * sinSX;
            const sz2 = wy * sinSX + sz1 * cosSX;

            const scale = fov / Math.max(180, fov - sz2);
            return [centerX + sx1 * scale, centerY + sy2 * scale, sz2];
          };

          const t0 = transformPt(-half, -half, hThick * 0.5);
          const t1 = transformPt(half, -half, hThick * 0.5);
          const t2 = transformPt(half, half, hThick * 0.5);
          const t3 = transformPt(-half, half, hThick * 0.5);

          const b0 = transformPt(-half, -half, -hThick * 0.5);
          const b1 = transformPt(half, -half, -hThick * 0.5);
          const b2 = transformPt(half, half, -hThick * 0.5);
          const b3 = transformPt(-half, half, -hThick * 0.5);

          const sheenDist = Math.abs(tile.tx - tile.ty * 0.42 - sheenPos);
          const sheen = Math.max(0, 1 - sheenDist * 2.4) * tile.specular * (0.4 + localP * 0.7);
          const zAvg = (t0[2] + t1[2] + t2[2] + t3[2]) * 0.25;

          const fade = tile.isLogo
            ? 1
            : tile.isShadow
              ? lerp(0.55, 0.92, localP)
              : tile.isAccent
                ? lerp(0.75, 0.65, localP)
                : lerp(0.72, 0.44, localP);

          projected.push({
            tile,
            zDepth: zAvg,
            top: [
              [t0[0], t0[1]],
              [t1[0], t1[1]],
              [t2[0], t2[1]],
              [t3[0], t3[1]],
            ],
            bottom: [
              [b0[0], b0[1]],
              [b1[0], b1[1]],
              [b2[0], b2[1]],
              [b3[0], b3[1]],
            ],
            lightFactor: sheen,
            assembledP: localP,
            fade,
          });
        }

        projected.sort((a, b) => a.zDepth - b.zDepth);

        for (let i = 0; i < projected.length; i++) {
          const { tile, top, bottom, lightFactor, fade, assembledP } = projected[i];
          const [r, g, b] = tile.colorTop;
          const [sr, sg, sb] = tile.colorSide;

          const topR = Math.min(255, Math.round(r + lightFactor * 90));
          const topG = Math.min(255, Math.round(g + lightFactor * (tile.isLogo ? 62 : 18)));
          const topB = Math.min(255, Math.round(b + lightFactor * (tile.isLogo ? 62 : 18)));

          // Subtle soft architectural drop shadow behind the locked-in logo tiles
          if (tile.isLogo) {
            ctx.save();
            ctx.globalAlpha = 0.11 * (0.6 + assembledP * 0.4);
            drawQuad(
              [
                [bottom[0][0] + 4, bottom[0][1] + 6],
                [bottom[1][0] + 4, bottom[1][1] + 6],
                [bottom[2][0] + 4, bottom[2][1] + 6],
                [bottom[3][0] + 4, bottom[3][1] + 6],
              ],
              "rgba(15, 23, 42, 0.5)"
            );
            ctx.restore();
          }

          ctx.save();
          ctx.globalAlpha = fade;

          // Side extrusion faces
          drawQuad(
            [top[3], top[2], bottom[2], bottom[3]],
            `rgb(${Math.max(0, sr - 14)}, ${Math.max(0, sg - 8)}, ${Math.max(0, sb - 8)})`
          );
          drawQuad([top[1], top[2], bottom[2], bottom[1]], `rgb(${sr}, ${sg}, ${sb})`);
          drawQuad(
            [top[0], top[3], bottom[3], bottom[0]],
            `rgb(${Math.min(255, sr + 14)}, ${Math.min(255, sg + 12)}, ${Math.min(255, sb + 12)})`
          );

          // Crisp beveled top ceramic face
          const edgeStroke = tile.isLogo
            ? "rgba(255, 255, 255, 0.24)"
            : tile.isShadow
              ? "rgba(150, 12, 24, 0.22)"
              : "rgba(255, 255, 255, 0.92)";

          drawQuad(top, `rgb(${topR}, ${topG}, ${topB})`, edgeStroke, tile.isLogo ? 0.55 : 0.65);

          // Specular corner highlight on logo tiles
          if (tile.isLogo && lightFactor > 0.06) {
            ctx.beginPath();
            ctx.moveTo(top[3][0], top[3][1]);
            ctx.lineTo(top[0][0], top[0][1]);
            ctx.lineTo(top[1][0], top[1][1]);
            ctx.strokeStyle = `rgba(255, 255, 255, ${0.18 + lightFactor * 0.45})`;
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }

          ctx.restore();
        }
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    rafId = requestAnimationFrame(drawFrame);

    return () => {
      isMounted = false;
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [staticProgress]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`block w-full h-full pointer-events-none select-none ${className}`}
    />
  );
}
