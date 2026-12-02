"use client";

import React, { useId, useMemo } from "react";

export type CrimsonSculptureVariant =
  | "hero"
  | "about-top"
  | "about-bottom"
  | "light-cascade";

type Pt = readonly [number, number];

interface CrystalPieceSpec {
  outer: readonly Pt[];
  window: readonly Pt[];
  sheenRect: { x: number; y: number; w: number; h: number; rotate: number };
  causticArcD: string;
  outerRadius?: number;
  windowRadius?: number;
}

/**
 * Builds a closed SVG path with smooth CNC-milled rounded corners so optical
 * glass bevels stay crisp and tensioned rather than wavy.
 */
function buildFilletedPath(pts: readonly Pt[], radius = 28): string {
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

export function buildRoundedRectPath(x: number, y: number, w: number, h: number, r: number): string {
  const cr = Math.min(r, w / 2, h / 2);
  return [
    `M ${(x + cr).toFixed(1)} ${y.toFixed(1)}`,
    `H ${(x + w - cr).toFixed(1)}`,
    `Q ${(x + w).toFixed(1)} ${y.toFixed(1)} ${(x + w).toFixed(1)} ${(y + cr).toFixed(1)}`,
    `V ${(y + h - cr).toFixed(1)}`,
    `Q ${(x + w).toFixed(1)} ${(y + h).toFixed(1)} ${(x + w - cr).toFixed(1)} ${(y + h).toFixed(1)}`,
    `H ${(x + cr).toFixed(1)}`,
    `Q ${x.toFixed(1)} ${(y + h).toFixed(1)} ${x.toFixed(1)} ${(y + h - cr).toFixed(1)}`,
    `V ${(y + cr).toFixed(1)}`,
    `Q ${x.toFixed(1)} ${y.toFixed(1)} ${(x + cr).toFixed(1)} ${y.toFixed(1)}`,
    "Z",
  ].join(" ");
}

const CRYSTAL_PIECES: Record<
  Exclude<CrimsonSculptureVariant, "light-cascade">,
  readonly CrystalPieceSpec[]
> = {
  hero: [
    // Upper-left incoming liquid-crystal wing balancing the right-side crystal forms
    {
      outer: [
        [-280, 118],
        [148, 118],
        [298, 268],
        [278, 304],
        [-280, 304],
      ],
      window: [
        [-280, 134],
        [122, 134],
        [254, 266],
        [-280, 266],
      ],
      sheenRect: { x: 10, y: 80, w: 170, h: 320, rotate: 24 },
      causticArcD: "M -140 286 L 268 286",
      outerRadius: 28,
      windowRadius: 20,
    },
    // Upper cantilevered ruby-crystal bar floating above the marquee corridor
    {
      outer: [
        [1202, 118],
        [1760, 96],
        [1760, 326],
        [1066, 338],
        [1044, 304],
        [1162, 134],
      ],
      window: [
        [1218, 130],
        [1760, 110],
        [1760, 290],
        [1092, 300],
        [1076, 278],
        [1182, 146],
      ],
      sheenRect: { x: 1185, y: 65, w: 185, h: 360, rotate: 24 },
      causticArcD: "M 1072 322 L 1720 310",
      outerRadius: 28,
      windowRadius: 20,
    },
    // Lower stepped liquid-crystal wing
    {
      outer: [
        [1078, 534],
        [1202, 534],
        [1326, 664],
        [1760, 664],
        [1760, 864],
        [1246, 864],
        [1112, 720],
        [1048, 568],
      ],
      window: [
        [1092, 554],
        [1188, 554],
        [1310, 684],
        [1760, 684],
        [1760, 826],
        [1264, 826],
        [1144, 700],
        [1074, 576],
      ],
      sheenRect: { x: 1205, y: 485, w: 210, h: 430, rotate: 22 },
      causticArcD: "M 1090 542 L 1194 542 L 1318 672 L 1720 672",
      outerRadius: 32,
      windowRadius: 22,
    },
  ],
  "about-top": [
    // Flowing upper-right liquid-crystal wing beside the #about heading & 100% card
    {
      outer: [
        [1288, -90],
        [1760, -90],
        [1760, 520],
        [1352, 488],
        [1218, 342],
        [1218, 128],
      ],
      window: [
        [1308, -90],
        [1760, -90],
        [1760, 482],
        [1372, 452],
        [1250, 322],
        [1250, 144],
      ],
      sheenRect: { x: 1275, y: 20, w: 220, h: 520, rotate: 20 },
      causticArcD: "M 1236 334 L 1360 468 L 1720 500",
      outerRadius: 30,
      windowRadius: 22,
    },
  ],
  "about-bottom": [
    // Counter-balanced lower-left ruby-crystal step rising behind the 18+ card
    {
      outer: [
        [-280, 420],
        [104, 420],
        [238, 562],
        [238, 795],
        [-280, 795],
      ],
      window: [
        [-280, 444],
        [92, 444],
        [204, 566],
        [204, 770],
        [-280, 770],
      ],
      sheenRect: { x: 20, y: 380, w: 175, h: 430, rotate: 22 },
      causticArcD: "M -120 432 L 98 432 L 222 564",
      outerRadius: 30,
      windowRadius: 22,
    },
  ],
};

export interface CascadePlateSpec {
  x: number;
  y: number;
  w: number;
  h: number;
  rotate: number;
  rx: number;
  bevelWidth: number;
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
  sheenOffset: number;
  hasGlint?: boolean;
}

export const LIGHT_CASCADE_PLATES: readonly CascadePlateSpec[] = [
  {
    x: 820,
    y: 118,
    w: 920,
    h: 360,
    rotate: -14,
    rx: 18,
    bevelWidth: 10,
    startColor: "#ffffff",
    midColor: "#fecdd3",
    endColor: "#fb7185",
    startOpacity: 0.16,
    midOpacity: 0.24,
    endOpacity: 0.34,
    bevelStart: "#ffffff",
    bevelMid: "#fda4af",
    bevelEnd: "#e11d48",
    shadowX: -10,
    shadowY: 12,
    sheenOffset: 110,
  },
  {
    x: 775,
    y: 272,
    w: 940,
    h: 380,
    rotate: -19,
    rx: 18,
    bevelWidth: 11,
    startColor: "#fff1f2",
    midColor: "#fda4af",
    endColor: "#f43f5e",
    startOpacity: 0.18,
    midOpacity: 0.28,
    endOpacity: 0.4,
    bevelStart: "#ffffff",
    bevelMid: "#fb7185",
    bevelEnd: "#be123c",
    shadowX: -12,
    shadowY: 13,
    sheenOffset: 140,
  },
  {
    x: 735,
    y: 430,
    w: 960,
    h: 400,
    rotate: -24,
    rx: 18,
    bevelWidth: 11,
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
    shadowY: 13,
    sheenOffset: 170,
  },
  {
    x: 710,
    y: 590,
    w: 980,
    h: 420,
    rotate: -29,
    rx: 18,
    bevelWidth: 12,
    startColor: "#fecdd3",
    midColor: "#f43f5e",
    endColor: "#be123c",
    startOpacity: 0.22,
    midOpacity: 0.38,
    endOpacity: 0.52,
    bevelStart: "#ffffff",
    bevelMid: "#e11d48",
    bevelEnd: "#881337",
    shadowX: -14,
    shadowY: 14,
    sheenOffset: 200,
  },
  {
    x: 705,
    y: 752,
    w: 1000,
    h: 440,
    rotate: -34,
    rx: 18,
    bevelWidth: 12,
    startColor: "#fda4af",
    midColor: "#e11d48",
    endColor: "#9b1a1a",
    startOpacity: 0.24,
    midOpacity: 0.42,
    endOpacity: 0.56,
    bevelStart: "#ffffff",
    bevelMid: "#dc081b",
    bevelEnd: "#6b191b",
    shadowX: -14,
    shadowY: 14,
    sheenOffset: 220,
  },
  {
    x: 1236,
    y: 508,
    w: 640,
    h: 540,
    rotate: 38,
    rx: 20,
    bevelWidth: 13,
    startColor: "#fecdd3",
    midColor: "#e11d48",
    endColor: "#881337",
    startOpacity: 0.22,
    midOpacity: 0.42,
    endOpacity: 0.58,
    bevelStart: "#ffffff",
    bevelMid: "#ff3d4d",
    bevelEnd: "#6b191b",
    shadowX: -12,
    shadowY: -10,
    sheenOffset: 90,
    hasGlint: true,
  },
  {
    x: 1158,
    y: 678,
    w: 580,
    h: 460,
    rotate: 34,
    rx: 20,
    bevelWidth: 13,
    startColor: "#fda4af",
    midColor: "#dc081b",
    endColor: "#5c0a12",
    startOpacity: 0.26,
    midOpacity: 0.46,
    endOpacity: 0.62,
    bevelStart: "#ffffff",
    bevelMid: "#ff2e3d",
    bevelEnd: "#4f0006",
    shadowX: -11,
    shadowY: -9,
    sheenOffset: 75,
    hasGlint: true,
  },
];

const VIEWBOXES: Record<CrimsonSculptureVariant, string> = {
  hero: "0 0 1440 900",
  "about-top": "0 0 1440 720",
  "about-bottom": "0 0 1440 760",
  "light-cascade": "0 0 1440 900",
};

const PRESERVE_ASPECT: Record<CrimsonSculptureVariant, string> = {
  hero: "xMidYMid slice",
  "about-top": "xMaxYMin slice",
  "about-bottom": "xMinYMax slice",
  "light-cascade": "xMaxYMid slice",
};

export interface CrimsonSculpture3DProps {
  variant: CrimsonSculptureVariant;
  className?: string;
  svgRef?: React.Ref<SVGSVGElement>;
  hidePlateIndex?: number;
}

/**
 * Translucent "liquid-crystal" 3D ruby-glass geometry rendered with hollow
 * even-odd beveled refraction rims, semi-transparent glass panes, diagonal
 * studio softbox sheen, and crisp optical catchlights (zero SVG blur filters).
 */
export default function CrimsonSculpture3D({
  variant,
  className = "",
  svgRef,
  hidePlateIndex,
}: CrimsonSculpture3DProps) {
  const uid = useId().replace(/:/g, "");
  const viewBox = VIEWBOXES[variant];

  const pieces = useMemo(() => {
    if (variant === "light-cascade") return [];
    return CRYSTAL_PIECES[variant].map((piece, idx) => {
      const outerD = buildFilletedPath(piece.outer, piece.outerRadius ?? 28);
      const windowD = buildFilletedPath(piece.window, piece.windowRadius ?? 20);
      return {
        id: `${variant}-${idx}`,
        outerD,
        windowD,
        bevelRingD: `${outerD} ${windowD}`,
        sheenRect: piece.sheenRect,
        causticArcD: piece.causticArcD,
      };
    });
  }, [variant]);

  if (variant === "light-cascade") {
    const rimGradId = `${uid}-cascade-rim`;
    const innerRimGradId = `${uid}-cascade-inner-rim`;
    const softboxGradId = `${uid}-cascade-softbox`;
    const causticEdgeGradId = `${uid}-cascade-caustic`;
    return (
      <svg
        ref={svgRef}
        viewBox={viewBox}
        preserveAspectRatio={PRESERVE_ASPECT[variant]}
        className={className}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={rimGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.98" />
            <stop offset="38%" stopColor="#ffe4e8" stopOpacity="0.72" />
            <stop offset="74%" stopColor="#ff4d5a" stopOpacity="0.44" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.82" />
          </linearGradient>
          <linearGradient id={innerRimGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.82" />
            <stop offset="50%" stopColor="#ffc2c8" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.6" />
          </linearGradient>
          <linearGradient id={softboxGradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="30%" stopColor="#ffe4e8" stopOpacity="0.22" />
            <stop offset="52%" stopColor="#ffffff" stopOpacity="0.48" />
            <stop offset="68%" stopColor="#fda4af" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={causticEdgeGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.3" />
            <stop offset="52%" stopColor="#ffd4d8" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#ff4d5a" stopOpacity="0.45" />
          </linearGradient>

          {LIGHT_CASCADE_PLATES.map((plate, idx) => (
            <React.Fragment key={`plate-defs-${idx}`}>
              <linearGradient
                id={`${uid}-plate-${idx}`}
                x1="6%"
                y1="8%"
                x2="90%"
                y2="88%"
              >
                <stop offset="0%" stopColor={plate.startColor} stopOpacity={plate.startOpacity} />
                <stop offset="44%" stopColor={plate.midColor} stopOpacity={plate.midOpacity} />
                <stop offset="100%" stopColor={plate.endColor} stopOpacity={plate.endOpacity} />
              </linearGradient>
              <linearGradient
                id={`${uid}-bevel-${idx}`}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor={plate.bevelStart} stopOpacity="0.88" />
                <stop offset="28%" stopColor={plate.bevelMid} stopOpacity="0.72" />
                <stop offset="76%" stopColor={plate.bevelEnd} stopOpacity="0.8" />
                <stop offset="100%" stopColor="#4f0006" stopOpacity="0.84" />
              </linearGradient>
            </React.Fragment>
          ))}
        </defs>

        {LIGHT_CASCADE_PLATES.map((plate, idx) => {
          if (idx === hidePlateIndex) return null;
          const outerD = buildRoundedRectPath(plate.x, plate.y, plate.w, plate.h, plate.rx);
          const innerX = plate.x + plate.bevelWidth;
          const innerY = plate.y + plate.bevelWidth;
          const innerW = plate.w - plate.bevelWidth * 2;
          const innerH = plate.h - plate.bevelWidth * 2;
          const innerRx = Math.max(6, plate.rx - plate.bevelWidth * 0.55);
          const innerD = buildRoundedRectPath(innerX, innerY, innerW, innerH, innerRx);
          const bevelRingD = `${outerD} ${innerD}`;
          const winClipId = `${uid}-cascade-winclip-${idx}`;

          return (
            <g
              key={`cascade-plate-${idx}`}
              transform={`rotate(${plate.rotate} ${plate.x} ${plate.y})`}
            >
              <g
                data-cascade-plate={idx}
                style={{ transformOrigin: `${plate.x}px ${plate.y}px`, willChange: "transform" }}
              >
                <defs>
                  <clipPath id={winClipId}>
                    <path d={innerD} />
                  </clipPath>
                </defs>

                <path
                  d={outerD}
                  fill="rgba(130, 10, 20, 0.045)"
                  transform={`translate(${(plate.shadowX * 1.4).toFixed(1)} ${(plate.shadowY * 1.4).toFixed(1)})`}
                />
                <path
                  d={outerD}
                  fill="rgba(130, 10, 20, 0.075)"
                  transform={`translate(${(plate.shadowX * 0.7).toFixed(1)} ${(plate.shadowY * 0.7).toFixed(1)})`}
                />

                <path
                  d={bevelRingD}
                  fill={`url(#${uid}-bevel-${idx})`}
                  fillRule="evenodd"
                />

                <path d={innerD} fill={`url(#${uid}-plate-${idx})`} />

                <g clipPath={`url(#${winClipId})`}>
                  <rect
                    x={innerX + plate.sheenOffset}
                    y={innerY - 90}
                    width={150}
                    height={plate.h + 240}
                    fill={`url(#${softboxGradId})`}
                    transform={`rotate(24 ${innerX + plate.sheenOffset} ${innerY})`}
                  />
                  <rect
                    x={innerX + plate.sheenOffset + 195}
                    y={innerY - 90}
                    width={38}
                    height={plate.h + 240}
                    fill="rgba(255, 255, 255, 0.22)"
                    transform={`rotate(24 ${innerX + plate.sheenOffset + 195} ${innerY})`}
                  />
                </g>

                <path
                  d={`M ${(plate.x + 6).toFixed(1)} ${(plate.y + plate.h * 0.65).toFixed(1)} L ${(plate.x + 6).toFixed(1)} ${(plate.y + plate.rx).toFixed(1)} Q ${(plate.x + 6).toFixed(1)} ${(plate.y + 6).toFixed(1)} ${(plate.x + plate.rx).toFixed(1)} ${(plate.y + 6).toFixed(1)} L ${(plate.x + plate.w * 0.55).toFixed(1)} ${(plate.y + 6).toFixed(1)}`}
                  fill="none"
                  stroke={`url(#${causticEdgeGradId})`}
                  strokeWidth={3.2}
                  strokeLinecap="round"
                />

                <path
                  d={outerD}
                  fill="none"
                  stroke={`url(#${rimGradId})`}
                  strokeWidth={1.8}
                />
                <path
                  d={innerD}
                  fill="none"
                  stroke={`url(#${innerRimGradId})`}
                  strokeWidth={1.35}
                />

                {plate.hasGlint && (
                  <path
                    d={`M ${plate.x + 8} ${plate.y + 8 - 8} Q ${plate.x + 8} ${plate.y + 8} ${plate.x + 8 + 8} ${plate.y + 8} Q ${plate.x + 8} ${plate.y + 8} ${plate.x + 8} ${plate.y + 8 + 8} Q ${plate.x + 8} ${plate.y + 8} ${plate.x + 8 - 8} ${plate.y + 8} Q ${plate.x + 8} ${plate.y + 8} ${plate.x + 8} ${plate.y + 8 - 8} Z`}
                    fill="#ffffff"
                    fillOpacity={0.92}
                  />
                )}
              </g>
            </g>
          );
        })}
      </svg>
    );
  }

  const glassPaneGradId = `${uid}-pane`;
  const bevelGlassGradId = `${uid}-bevel`;
  const softboxSheenId = `${uid}-softbox`;
  const specularRimId = `${uid}-rim`;
  const causticGlowId = `${uid}-caustic`;

  return (
    <svg
      ref={svgRef}
      viewBox={viewBox}
      preserveAspectRatio={PRESERVE_ASPECT[variant]}
      className={className}
      aria-hidden="true"
    >
      <defs>
        {/* Translucent ruby-glass interior showing background light & marquee through */}
        <linearGradient id={glassPaneGradId} x1="10%" y1="15%" x2="88%" y2="85%">
          <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.28" />
          <stop offset="34%" stopColor="#e11d38" stopOpacity="0.46" />
          <stop offset="56%" stopColor="#dc081b" stopOpacity="0.72" />
          <stop offset="82%" stopColor="#c80616" stopOpacity="0.58" />
          <stop offset="100%" stopColor="#7c020c" stopOpacity="0.76" />
        </linearGradient>

        {/* Saturated refractive crystal thickness along beveled sidewalls */}
        <linearGradient id={bevelGlassGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7a0009" stopOpacity="0.92" />
          <stop offset="28%" stopColor="#e60017" stopOpacity="0.88" />
          <stop offset="55%" stopColor="#ff2e3d" stopOpacity="0.86" />
          <stop offset="82%" stopColor="#b00010" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#4f0006" stopOpacity="0.94" />
        </linearGradient>

        {/* Crisp studio softbox diagonal light band across the crystal pane */}
        <linearGradient id={softboxSheenId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="32%" stopColor="#ffd6db" stopOpacity="0.24" />
          <stop offset="52%" stopColor="#ffffff" stopOpacity="0.38" />
          <stop offset="68%" stopColor="#ff9ca6" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>

        {/* Razor-sharp glass specular highlight edge */}
        <linearGradient id={specularRimId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.88" />
          <stop offset="38%" stopColor="#ffc2c8" stopOpacity="0.55" />
          <stop offset="72%" stopColor="#ff3d4d" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.75" />
        </linearGradient>

        {/* Internal bright caustic light filament refracted along bottom glass edge */}
        <linearGradient id={causticGlowId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#ff8a93" stopOpacity="0.1" />
          <stop offset="45%" stopColor="#ffd4d8" stopOpacity="0.72" />
          <stop offset="80%" stopColor="#ff4d5a" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#ff9ca6" stopOpacity="0.2" />
        </linearGradient>
      </defs>

      {pieces.map((piece, idx) => {
        const winClipId = `${uid}-winclip-${idx}`;
        const ringClipId = `${uid}-ringclip-${idx}`;
        return (
          <g key={piece.id}>
            <defs>
              <clipPath id={winClipId}>
                <path d={piece.windowD} />
              </clipPath>
              <clipPath id={ringClipId}>
                <path d={piece.outerD} />
              </clipPath>
            </defs>

            {/* Subtle ruby-tinted ground caustic shadow */}
            <path
              d={piece.outerD}
              fill="rgba(130, 10, 20, 0.065)"
              transform="translate(-7 10)"
            />

            {/* Hollow crystal bevel rim (no double-fill inside glass window) */}
            <path
              d={piece.bevelRingD}
              fill={`url(#${bevelGlassGradId})`}
              fillRule="evenodd"
            />

            {/* Translucent liquid-crystal front pane */}
            <path d={piece.windowD} fill={`url(#${glassPaneGradId})`} />

            {/* Diagonal studio softbox reflection band inside the flat crystal pane */}
            <g clipPath={`url(#${winClipId})`}>
              <rect
                x={piece.sheenRect.x}
                y={piece.sheenRect.y}
                width={piece.sheenRect.w}
                height={piece.sheenRect.h}
                fill={`url(#${softboxSheenId})`}
                transform={`rotate(${piece.sheenRect.rotate} ${piece.sheenRect.x} ${piece.sheenRect.y})`}
              />
            </g>

            {/* Refracted internal bright glass filament inside thick bezel */}
            <g clipPath={`url(#${ringClipId})`}>
              <path
                d={piece.causticArcD}
                fill="none"
                stroke={`url(#${causticGlowId})`}
                strokeWidth={5}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>

            {/* Double crystal rim catchlights (outer silhouette & inner window bevel) */}
            <path
              d={piece.outerD}
              fill="none"
              stroke={`url(#${specularRimId})`}
              strokeWidth={1.75}
            />
            <path
              d={piece.windowD}
              fill="none"
              stroke={`url(#${specularRimId})`}
              strokeWidth={1.4}
            />
          </g>
        );
      })}
    </svg>
  );
}
