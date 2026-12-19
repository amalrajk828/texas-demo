"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { SERVICES_ALL_COUNT } from "@/lib/services-listing";

const MONO_FONT =
  'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace';

/**
 * Looping technical line-drawing stack tailored to Texas Technical Services (TTSC).
 * Each panel acts out a core engineering discipline's six capabilities in order —
 * studio charcoal hairlines, deep crimson telemetry accents, and mono step readouts —
 * synchronized with the capability chips below while cards stack smoothly on scroll.
 */

type Pt = [number, number];
type Step = [from: number, to: number, capability: string];
type Scene = {
  loop: number;
  still: number;
  steps: Step[];
  Draw: (props: { t: number }) => React.ReactNode;
};

const W = 1280;
const H = 536;
const INK = "#1a1a1a";
const ACCENT = "#8a302f";

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const prog = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
const inOut = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - (-2 * p + 2) ** 3 / 2);
const out = (p: number) => 1 - (1 - p) ** 3;
const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const mix = (a: Pt, b: Pt, p: number): Pt => [lerp(a[0], b[0], p), lerp(a[1], b[1], p)];
const quad = (a: Pt, c: Pt, b: Pt, p: number): Pt => mix(mix(a, c, p), mix(c, b, p), p);
const cubic = (a: Pt, c1: Pt, c2: Pt, b: Pt, p: number): Pt =>
  quad(mix(a, c1, p), mix(c1, c2, p), mix(c2, b, p), p);
const pt = (p: Pt) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`;
const fade = (t: number, loop: number) => prog(t, 0, 0.25) * (1 - prog(t, loop - 0.7, loop));

/** Stroke-draw a shape from 0 (hidden) to 1 (complete outline). */
const draw = (p: number) =>
  ({
    pathLength: 1,
    strokeDasharray: "1 1",
    strokeDashoffset: 1 - p,
    visibility: p > 0 ? "visible" : "hidden",
  }) as const;

const line = {
  fill: "none",
  stroke: INK,
  strokeWidth: 2.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;
const hair = { ...line, strokeWidth: 2, strokeOpacity: 0.22 } as const;
const mono = { fontFamily: MONO_FONT, letterSpacing: 1 } as const;

/* ------------------------------------------------------------------------- *
 * 1. Flow Measurement & Custody Transfer                                    *
 *    Ultrasonic Metering -> Coriolis Mass Flow -> Flow Computers ->         *
 *    Prover Calibration -> Metering Skids -> API / OIML Audits              *
 * ------------------------------------------------------------------------- */

const M_RUNS = [150, 250, 350];
const M_FLOW_VALS = ["0.00%", "±0.15%"];

function MeteringScene({ t }: { t: number }) {
  const headerIn = inOut(prog(t, 0.1, 0.9));
  const meterDraw = inOut(prog(t, 0.7, 1.7));
  const coriolisDraw = inOut(prog(t, 2.2, 3.3));
  const fcDraw = inOut(prog(t, 3.8, 4.7));
  const proverDraw = inOut(prog(t, 5.5, 6.6));
  const skidDraw = inOut(prog(t, 7.2, 8.3));
  const stamp = prog(t, 9.6, 10.1);

  const proverU = prog(t, 6.2, 7.6);
  const proverPos =
    proverU <= 0 || proverU >= 1
      ? null
      : proverU < 0.33
        ? mix([560, 420], [800, 420], proverU / 0.33)
        : proverU < 0.66
          ? quad([800, 420], [848, 420], [848, 385], (proverU - 0.33) / 0.33)
          : mix([848, 385], [560, 385], (proverU - 0.66) / 0.34);

  const accuracyLabel = t > 4.6 ? M_FLOW_VALS[1] : M_FLOW_VALS[0];

  return (
    <g opacity={fade(t, 13)}>
      {/* Metering skid perimeter frame (Step 5: Metering Skids) */}
      <rect
        x={70}
        y={60}
        width={1140}
        height={395}
        rx={18}
        {...hair}
        strokeDasharray="6 8"
        opacity={skidDraw}
      />
      <text
        x={92}
        y={86}
        fontSize={16}
        fill={INK}
        fillOpacity={0.45}
        opacity={prog(t, 7.6, 8.1)}
        style={mono}
      >
        FISCAL SKID DN50-DN1200
      </text>

      {/* Inlet & outlet manifolds */}
      <line x1={110} y1={130} x2={110} y2={370} {...line} strokeWidth={4} {...draw(headerIn)} />
      <line x1={870} y1={130} x2={870} y2={370} {...line} strokeWidth={4} {...draw(headerIn)} />
      {M_RUNS.map((y, idx) => (
        <g key={y}>
          <line
            x1={110}
            y1={y}
            x2={870}
            y2={y}
            {...hair}
            strokeOpacity={0.35}
            {...draw(inOut(prog(t, 0.4 + idx * 0.12, 1.1 + idx * 0.12)))}
          />
          {/* Live hydrocarbon stream pulses */}
          {t > 1.2 &&
            [0, 1, 2].map((k) => {
              const u = ((t - 1.2) * 0.42 + k / 3 + idx * 0.18) % 1;
              const x = lerp(120, 860, u);
              return (
                <circle
                  key={k}
                  cx={x}
                  cy={y}
                  r={4.5}
                  fill={ACCENT}
                  opacity={prog(t, 1.2, 1.6) * Math.sin(Math.PI * u)}
                />
              );
            })}
        </g>
      ))}

      {/* Ultrasonic Multipath Meter (Run 1: Ultrasonic Metering) */}
      <g transform="translate(310 150)">
        <rect x={-70} y={-28} width={140} height={56} rx={8} {...line} fill="#fff" {...draw(meterDraw)} />
        {/* Acoustic chord paths */}
        <path
          d="M-46 -18L46 18M-46 18L46 -18M-24 -22L24 22"
          {...line}
          stroke={ACCENT}
          strokeWidth={2}
          {...draw(inOut(prog(t, 1.1, 1.9)))}
        />
        <circle cx={-46} cy={-18} r={4} fill={INK} opacity={prog(t, 1.2, 1.5)} />
        <circle cx={46} cy={18} r={4} fill={INK} opacity={prog(t, 1.2, 1.5)} />
      </g>

      {/* Coriolis Mass Flow Meter (Run 2: Coriolis Mass Flow) */}
      <g transform="translate(310 250)">
        <rect x={-70} y={-26} width={140} height={52} rx={8} {...line} fill="#fff" {...draw(coriolisDraw)} />
        <path
          d="M-50 0C-35 -36 35 -36 50 0C35 36 -35 36 -50 0Z"
          {...line}
          stroke={ACCENT}
          strokeWidth={2.2}
          {...draw(inOut(prog(t, 2.5, 3.4)))}
        />
        <circle
          cx={lerp(-20, 20, 0.5 + 0.5 * Math.sin(t * 6))}
          cy={0}
          r={4}
          fill={INK}
          opacity={prog(t, 2.8, 3.3)}
        />
      </g>

      {/* Helical / Turbine Meter (Run 3) */}
      <g transform="translate(310 350)">
        <rect x={-55} y={-22} width={110} height={44} rx={8} {...line} fill="#fff" {...draw(inOut(prog(t, 2.9, 3.6)))} />
        <circle
          cx={0}
          cy={0}
          r={13}
          {...hair}
          strokeOpacity={0.5}
          strokeDasharray="6 4"
          transform={`rotate(${t * 140})`}
          opacity={prog(t, 3.2, 3.6)}
        />
      </g>

      {/* Flow Computer Panel (Step 3: Flow Computers) */}
      <g transform="translate(940 120)">
        <rect x={0} y={0} width={230} height={160} rx={14} {...line} fill="#fff" {...draw(fcDraw)} />
        <line x1={22} y1={42} x2={208} y2={42} {...hair} {...draw(prog(t, 4.1, 4.5))} />
        <text x={24} y={29} fontSize={16} fill={INK} fillOpacity={0.65} opacity={prog(t, 4, 4.4)} style={mono}>
          FLOW COMP // API
        </text>
        <text x={24} y={90} fontSize={30} fontWeight={700} fill={ACCENT} opacity={prog(t, 4.3, 4.8)} style={mono}>
          {accuracyLabel}
        </text>
        <path
          d="M24 118H198M24 134H150"
          {...line}
          strokeWidth={2}
          strokeOpacity={0.35}
          {...draw(prog(t, 4.4, 5.1))}
        />
        {/* Telemetry link from runs to flow computer */}
        <path
          d="M-70 30H-28V80H0"
          {...hair}
          stroke={ACCENT}
          strokeOpacity={0.5}
          strokeDasharray="4 6"
          opacity={prog(t, 4.2, 4.9)}
        />
      </g>

      {/* Bi-directional Prover Loop (Step 4: Prover Calibration) */}
      <path
        d="M520 350V420H800C835 420 835 385 800 385H560V350"
        {...line}
        strokeWidth={2.5}
        {...draw(proverDraw)}
      />
      <text
        x={560}
        y={442}
        fontSize={16}
        fill={INK}
        fillOpacity={0.5}
        opacity={prog(t, 5.9, 6.4)}
        style={mono}
      >
        PROVER LOOP
      </text>
      {proverPos && <circle cx={proverPos[0]} cy={proverPos[1]} r={9} fill={ACCENT} />}

      {/* API / OIML Audit Stamp (Step 6: API / OIML Audits) */}
      {stamp > 0 && (
        <g transform={`translate(1055 365) scale(${1.45 - 0.45 * out(stamp)})`} opacity={out(stamp)}>
          <circle r={42} {...line} fill="#fff" stroke={ACCENT} />
          <circle r={31} {...line} stroke={ACCENT} strokeWidth={2} strokeDasharray="4 5" />
          <path d="M-12 0l8 9l16 -18" {...line} stroke={ACCENT} strokeWidth={3} />
          <text x={0} y={64} textAnchor="middle" fontSize={16} fill={INK} fillOpacity={0.6} style={mono}>
            API MPMS / OIML
          </text>
        </g>
      )}
    </g>
  );
}

/* ------------------------------------------------------------------------- *
 * 2. PLC, SCADA & Industrial Automation                                     *
 *    PLC Architecture -> SCADA & HMI -> SIL-3 Safety (SIS) ->               *
 *    Fieldbus Telemetry -> Variable Speed Drives -> Commissioning           *
 * ------------------------------------------------------------------------- */

const P_WIRES: [Pt, Pt, Pt, Pt][] = [
  [[370, 167], [445, 167], [465, 130], [540, 130]],
  [[370, 241], [445, 241], [465, 250], [540, 250]],
  [[370, 315], [470, 315], [560, 390], [669, 390]],
];
const P_TREND = [235, 222, 228, 206, 212, 190, 198, 174, 182, 162].map(
  (y, i): Pt => [575 + i * 28, y],
);

function AutomationScene({ t }: { t: number }) {
  const plcDraw = inOut(prog(t, 0.1, 1.3));
  const scadaDraw = inOut(prog(t, 2, 3.1));
  const sisPulse = prog(t, 4.1, 5.2);
  const wireDraw = inOut(prog(t, 5.4, 6.4));
  const vfdDraw = inOut(prog(t, 7.1, 8.2));
  const activeRack = t >= 0.9 ? Math.floor(t * 2) % 3 : -1;

  return (
    <g opacity={fade(t, 12)}>
      {/* Redundant PLC Racks (Step 1: PLC Architecture) */}
      <rect x={95} y={90} width={275} height={295} rx={14} {...line} {...draw(plcDraw)} />
      <text x={115} y={120} fontSize={16} fill={INK} fillOpacity={0.55} opacity={prog(t, 0.6, 1.1)} style={mono}>
        MELSEC iQ-R // REDUNDANT
      </text>
      {[0, 1, 2].map((i) => {
        const y = 140 + i * 74;
        const p = out(prog(t, 0.5 + i * 0.25, 1.1 + i * 0.25));
        return (
          <g key={i} opacity={p} transform={`translate(${(1 - p) * -14} 0)`}>
            <rect x={115} y={y} width={235} height={54} rx={8} {...line} strokeWidth={2} fill="#fff" />
            <circle
              cx={142}
              cy={y + 27}
              r={7}
              fill={activeRack === i ? ACCENT : INK}
              fillOpacity={activeRack === i ? 1 : 0.28}
            />
            <path d={`M166 ${y + 20}H285M166 ${y + 34}H245`} {...hair} strokeOpacity={0.45} />
            <text x={305} y={y + 32} fontSize={14} fill={INK} fillOpacity={0.5} style={mono}>
              CH{i + 1}
            </text>
          </g>
        );
      })}

      {/* SCADA & HMI Monitor (Step 2: SCADA & HMI) */}
      <rect x={540} y={85} width={330} height={225} rx={14} {...line} {...draw(scadaDraw)} />
      <line x1={540} y1={124} x2={870} y2={124} {...hair} {...draw(prog(t, 2.4, 2.9))} />
      <text x={562} y={110} fontSize={16} fill={INK} fillOpacity={0.6} opacity={prog(t, 2.5, 2.9)} style={mono}>
        ICONICS SCADA // LIVE HMI
      </text>
      <polyline points={P_TREND.map(pt).join(" ")} {...line} stroke={ACCENT} {...draw(inOut(prog(t, 2.6, 3.7)))} />
      {[0, 1, 2, 3].map((b) => {
        const h = 24 + ((b * 17 + Math.round(t * 14)) % 36);
        return (
          <rect
            key={b}
            x={575 + b * 68}
            y={290 - h}
            width={42}
            height={h}
            rx={4}
            fill={b === 2 ? ACCENT : INK}
            fillOpacity={b === 2 ? 0.85 : 0.2}
            opacity={prog(t, 3, 3.5)}
          />
        );
      })}

      {/* SIL-3 Safety Instrumented System Shield (Step 3: SIL-3 Safety (SIS)) */}
      <g transform="translate(705 390)">
        <path
          d="M0 -42L36 -28V4C36 28 18 44 0 50C-18 44 -36 28 -36 4V-28Z"
          {...line}
          stroke={ACCENT}
          fill="#fff"
          {...draw(inOut(prog(t, 3.9, 4.7)))}
        />
        <text x={0} y={7} textAnchor="middle" fontSize={16} fontWeight={700} fill={ACCENT} opacity={prog(t, 4.3, 4.8)} style={mono}>
          SIL-3
        </text>
        {sisPulse > 0 && sisPulse < 1 && (
          <circle
            cx={0}
            cy={4}
            r={38 + 26 * out(sisPulse)}
            {...line}
            stroke={ACCENT}
            strokeWidth={2}
            strokeOpacity={0.75 * (1 - sisPulse)}
          />
        )}
      </g>

      {/* Fieldbus Telemetry Wires & Data Packets (Step 4: Fieldbus Telemetry) */}
      {P_WIRES.map((c, i) => (
        <path
          key={i}
          d={`M${pt(c[0])}C${pt(c[1])} ${pt(c[2])} ${pt(c[3])}`}
          {...hair}
          strokeOpacity={0.4}
          {...draw(wireDraw)}
        />
      ))}
      {t > 5.8 &&
        P_WIRES.flatMap((c, i) =>
          [0, 1].map((k) => {
            const u = ((t - 5.8) * 0.45 + k / 2 + i * 0.15) % 1;
            const [x, y] = cubic(c[0], c[1], c[2], c[3], u);
            return (
              <circle
                key={`${i}${k}`}
                cx={x}
                cy={y}
                r={5.5}
                fill={ACCENT}
                opacity={prog(t, 5.8, 6.2) * Math.sin(Math.PI * u)}
              />
            );
          }),
        )}

      {/* Variable Speed Drives & Commissioning Checks (Steps 5 & 6) */}
      <g transform="translate(955 110)">
        <rect x={0} y={0} width={225} height={150} rx={14} {...line} {...draw(vfdDraw)} />
        <text x={22} y={32} fontSize={16} fill={INK} fillOpacity={0.55} opacity={prog(t, 7.3, 7.7)} style={mono}>
          VFD // AC SERVO
        </text>
        <path
          d="M28 96Q54 54 80 96T132 96T184 96"
          {...line}
          stroke={ACCENT}
          {...draw(inOut(prog(t, 7.5, 8.4)))}
        />
        <line x1={-85} y1={75} x2={0} y2={75} {...hair} {...draw(prog(t, 7.2, 7.8))} />
      </g>

      {/* Commissioning Checklist (Step 6: Commissioning) */}
      <g transform="translate(955 295)">
        {[0, 1, 2].map((i) => {
          const y = i * 44;
          const p = prog(t, 8.9 + i * 0.45, 9.4 + i * 0.45);
          return (
            <g key={i} opacity={prog(t, 8.6, 9)}>
              <circle cx={20} cy={y + 14} r={13} {...hair} />
              <path d={`M14 ${y + 14}l4 4l9 -9`} {...line} stroke={ACCENT} {...draw(p)} />
              <path d={`M48 ${y + 14}H205`} {...hair} strokeOpacity={0.4} />
            </g>
          );
        })}
      </g>
    </g>
  );
}

/* ------------------------------------------------------------------------- *
 * 3. Inspection, NDT & Mechanical Testing                                   *
 *    Ultrasonic (UT / PAUT) -> Radiographic (RT) -> Magnetic Particle ->    *
 *    Tensile & Impact -> Positive Material ID -> UASL Certification         *
 * ------------------------------------------------------------------------- */

const N_CURVE: Pt[] = [
  [540, 355],
  [580, 295],
  [620, 240],
  [655, 225],
  [690, 232],
  [735, 212],
  [785, 225],
];

function InspectionScene({ t }: { t: number }) {
  const pipeDraw = inOut(prog(t, 0.1, 1));
  const scanP = prog(t, 0.8, 2.2);
  const probeX = lerp(165, 365, inOut(scanP));
  const rtSweep = prog(t, 2.4, 3.7);
  const mtFlux = prog(t, 4.1, 5.4);
  const tensileDraw = inOut(prog(t, 5.7, 7.1));
  const pmiFlash = prog(t, 7.5, 8.6);
  const stamp = prog(t, 9.4, 10);

  return (
    <g opacity={fade(t, 12.5)}>
      {/* Welded Pipeline Section */}
      <rect x={120} y={135} width={330} height={110} rx={10} {...line} {...draw(pipeDraw)} />
      <path d="M275 135L295 190L275 245" {...line} stroke={ACCENT} {...draw(prog(t, 0.6, 1.2))} />
      <text x={135} y={118} fontSize={16} fill={INK} fillOpacity={0.55} opacity={prog(t, 0.5, 1)} style={mono}>
        WELD SEAM // PAUT + RT
      </text>

      {/* Step 1: Phased Array Ultrasonic Beam */}
      <g transform={`translate(${probeX} 112)`} opacity={prog(t, 0.7, 1)}>
        <rect x={-18} y={0} width={36} height={22} rx={4} {...line} fill="#fff" />
        <path
          d="M0 22L-26 125M0 22L0 128M0 22L26 125"
          {...line}
          stroke={ACCENT}
          strokeWidth={1.8}
          strokeDasharray="5 5"
          opacity={scanP > 0 && scanP < 1 ? 0.85 : 0.25}
        />
      </g>

      {/* Step 2: Radiographic (RT) Beam Cone */}
      {rtSweep > 0 && (
        <g opacity={prog(t, 2.3, 2.6) * (1 - prog(t, 3.8, 4.1))}>
          <circle cx={285} cy={78} r={9} fill={ACCENT} />
          <path d="M285 87L215 275H355Z" fill={ACCENT} fillOpacity={0.12 * rtSweep} />
          <rect x={210} y={268} width={150} height={20} rx={4} {...line} stroke={ACCENT} />
        </g>
      )}

      {/* Step 3: Magnetic Particle Inspection (MT) Field Lines */}
      <g transform="translate(285 355)">
        <path d="M-85 -30H85V45H-85Z" {...hair} {...draw(prog(t, 3.9, 4.5))} />
        {[-1, 0, 1].map((k) => (
          <path
            key={k}
            d={`M-65 ${k * 16}Q0 ${k * 16 - 22 * mtFlux} 65 ${k * 16}`}
            {...line}
            stroke={ACCENT}
            strokeWidth={2}
            {...draw(mtFlux)}
          />
        ))}
        <text x={0} y={76} textAnchor="middle" fontSize={16} fill={INK} fillOpacity={0.55} opacity={prog(t, 4.2, 4.7)} style={mono}>
          MT / PT SURFACE
        </text>
      </g>

      {/* Step 4: Tensile & Impact Curve */}
      <g>
        <path d="M540 165V355H815" {...hair} {...draw(prog(t, 5.5, 6.2))} />
        <polyline points={N_CURVE.map(pt).join(" ")} {...line} stroke={ACCENT} {...draw(tensileDraw)} />
        <text x={555} y={185} fontSize={16} fill={INK} fillOpacity={0.55} opacity={prog(t, 5.9, 6.4)} style={mono}>
          TENSILE // CHARPY
        </text>
      </g>

      {/* Step 5: Positive Material Identification (PMI) */}
      <g transform="translate(990 155)">
        <rect x={-90} y={-48} width={180} height={96} rx={14} {...line} {...draw(prog(t, 7.2, 7.9))} />
        <text x={0} y={-8} textAnchor="middle" fontSize={22} fontWeight={700} fill={ACCENT} opacity={pmiFlash} style={mono}>
          316L / INCONEL
        </text>
        <text x={0} y={24} textAnchor="middle" fontSize={15} fill={INK} fillOpacity={0.55} opacity={pmiFlash} style={mono}>
          ALLOY VERIFIED
        </text>
      </g>

      {/* Step 6: UASL & ISO Certification Seal */}
      {stamp > 0 && (
        <g transform={`translate(990 340) scale(${1.4 - 0.4 * out(stamp)})`} opacity={out(stamp)}>
          <circle r={46} {...line} fill="#fff" stroke={ACCENT} />
          <circle r={34} {...line} stroke={ACCENT} strokeWidth={2} strokeDasharray="4 4" />
          <path d="M-13 0l9 10l18 -20" {...line} stroke={ACCENT} strokeWidth={3} />
          <text x={0} y={70} textAnchor="middle" fontSize={16} fill={INK} fillOpacity={0.6} style={mono}>
            UASL // ISO 17025
          </text>
        </g>
      )}
    </g>
  );
}

/* ------------------------------------------------------------------------- *
 * 4. Calibration, Maintenance & Turnkey EPC                                 *
 *    ISO 17025 Proving -> Field Mobile Labs -> Helical Meter Repair ->      *
 *    Structural & Piping -> Genuine OEM Spares -> 24/7 GCC Support          *
 * ------------------------------------------------------------------------- */

const C_BENCH: Pt[] = [
  [120, 290],
  [210, 250],
  [300, 235],
  [390, 232],
  [480, 230],
];

function CalibrationScene({ t }: { t: number }) {
  const benchDraw = inOut(prog(t, 0.1, 1.3));
  const labDraw = inOut(prog(t, 2.1, 3.2));
  const rotorDraw = inOut(prog(t, 3.9, 4.9));
  const skidDraw = inOut(prog(t, 5.7, 6.8));
  const hubPulse = ((t - 9) * 0.9) % 1;

  return (
    <g opacity={fade(t, 12.5)}>
      {/* Step 1: ISO 17025 Master Meter Proving Curve */}
      <rect x={95} y={85} width={410} height={240} rx={14} {...line} {...draw(benchDraw)} />
      <line x1={120} y1={230} x2={480} y2={230} {...hair} strokeDasharray="5 6" opacity={prog(t, 0.6, 1.1)} />
      <polyline points={C_BENCH.map(pt).join(" ")} {...line} stroke={ACCENT} {...draw(inOut(prog(t, 0.7, 1.7)))} />
      <text x={120} y={120} fontSize={16} fill={INK} fillOpacity={0.6} opacity={prog(t, 0.5, 1)} style={mono}>
        ISO/IEC 17025 REFERENCE
      </text>

      {/* Step 2: Field Mobile Labs */}
      <g transform="translate(160 390)">
        <rect x={-55} y={-28} width={110} height={56} rx={10} {...line} {...draw(labDraw)} />
        <circle cx={-30} cy={34} r={10} {...line} opacity={prog(t, 2.5, 3)} />
        <circle cx={30} cy={34} r={10} {...line} opacity={prog(t, 2.5, 3)} />
        <path d="M72 -10A22 22 0 0 1 72 10M86 -18A34 34 0 0 1 86 18" {...line} stroke={ACCENT} {...draw(prog(t, 2.7, 3.4))} />
      </g>

      {/* Step 3: Helical Meter Repair */}
      <g transform="translate(650 185)">
        <circle cx={0} cy={0} r={68} {...line} {...draw(rotorDraw)} />
        <circle
          cx={0}
          cy={0}
          r={42}
          {...line}
          stroke={ACCENT}
          strokeDasharray="16 10"
          opacity={prog(t, 4.2, 4.8)}
          transform={`rotate(${t * 75})`}
        />
        <circle cx={0} cy={0} r={11} fill={INK} opacity={prog(t, 4.3, 4.7)} />
        <text x={0} y={96} textAnchor="middle" fontSize={16} fill={INK} fillOpacity={0.55} opacity={prog(t, 4.4, 4.9)} style={mono}>
          HELICAL ROTOR
        </text>
      </g>

      {/* Step 4: Structural & Piping Frame */}
      <g transform="translate(555 340)">
        <path d="M0 75V15H190V75M0 45H190M95 15V75" {...line} {...draw(skidDraw)} />
        <text x={95} y={104} textAnchor="middle" fontSize={16} fill={INK} fillOpacity={0.55} opacity={prog(t, 6.2, 6.8)} style={mono}>
          ASME B31.3 SKID
        </text>
      </g>

      {/* Step 5: Genuine OEM Spares */}
      <g transform="translate(880 110)">
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${i * 92} 0)`}>
            <rect x={0} y={0} width={74} height={74} rx={12} {...line} {...draw(prog(t, 7.4 + i * 0.2, 8 + i * 0.2))} />
            <circle cx={37} cy={37} r={14} {...hair} stroke={ACCENT} strokeOpacity={0.75} opacity={prog(t, 7.8 + i * 0.2, 8.3 + i * 0.2)} />
          </g>
        ))}
        <text x={0} y={108} fontSize={16} fill={INK} fillOpacity={0.55} opacity={prog(t, 7.9, 8.4)} style={mono}>
          OEM SPARES // READY
        </text>
      </g>

      {/* Step 6: 24/7 GCC Support (Kuwait & UAE Nodes) */}
      <g transform="translate(995 345)">
        <line x1={-70} y1={0} x2={70} y2={0} {...hair} {...draw(prog(t, 8.9, 9.5))} />
        <circle cx={-70} cy={0} r={11} fill={ACCENT} opacity={prog(t, 9, 9.4)} />
        <circle cx={70} cy={0} r={11} fill={INK} opacity={prog(t, 9.2, 9.6)} />
        {t > 9.2 && (
          <circle
            cx={-70}
            cy={0}
            r={12 + 28 * out(hubPulse)}
            {...line}
            stroke={ACCENT}
            strokeWidth={2}
            strokeOpacity={0.7 * (1 - hubPulse)}
          />
        )}
        <text x={-70} y={34} textAnchor="middle" fontSize={15} fill={INK} fillOpacity={0.6} opacity={prog(t, 9.2, 9.6)} style={mono}>
          KUWAIT
        </text>
        <text x={70} y={34} textAnchor="middle" fontSize={15} fill={INK} fillOpacity={0.6} opacity={prog(t, 9.4, 9.8)} style={mono}>
          UAE / GCC
        </text>
      </g>
    </g>
  );
}

const scenes: Record<string, Scene> = {
  metering: {
    loop: 13,
    still: 11.4,
    Draw: MeteringScene,
    steps: [
      [0, 2.1, "Ultrasonic Metering"],
      [2.1, 3.8, "Coriolis Mass Flow"],
      [3.8, 5.4, "Flow Computers"],
      [5.4, 7.2, "Prover Calibration"],
      [7.2, 9.5, "Metering Skids"],
      [9.5, 13, "API / OIML Audits"],
    ],
  },
  automation: {
    loop: 12,
    still: 10.6,
    Draw: AutomationScene,
    steps: [
      [0, 2, "PLC Architecture"],
      [2, 3.9, "SCADA & HMI"],
      [3.9, 5.4, "SIL-3 Safety (SIS)"],
      [5.4, 7.1, "Fieldbus Telemetry"],
      [7.1, 8.8, "Variable Speed Drives"],
      [8.8, 12, "Commissioning"],
    ],
  },
  inspection: {
    loop: 12.5,
    still: 11,
    Draw: InspectionScene,
    steps: [
      [0, 2.3, "Ultrasonic (UT / PAUT)"],
      [2.3, 4, "Radiographic (RT)"],
      [4, 5.6, "Magnetic Particle (MT)"],
      [5.6, 7.2, "Tensile & Impact"],
      [7.2, 9.3, "Positive Material ID"],
      [9.3, 12.5, "UASL Certification"],
    ],
  },
  calibration: {
    loop: 12.5,
    still: 11,
    Draw: CalibrationScene,
    steps: [
      [0, 2.1, "ISO 17025 Proving"],
      [2.1, 3.9, "Field Mobile Labs"],
      [3.9, 5.7, "Helical Meter Repair"],
      [5.7, 7.4, "Structural & Piping"],
      [7.4, 9, "Genuine OEM Spares"],
      [9, 12.5, "24/7 GCC Support"],
    ],
  },
};

const REDUCED = "(prefers-reduced-motion: reduce)";
const subscribeReduced = (cb: () => void) => {
  const m = window.matchMedia(REDUCED);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};

type Props = {
  id: string;
  title: string;
  /** Called with the capability currently being acted out. */
  onStep?: (capability: string | undefined) => void;
};

function ServiceAnimation({ id, title, onStep }: Props) {
  const scene = scenes[id] ?? scenes.metering;
  const svg = useRef<SVGSVGElement>(null);
  const [clock, setClock] = useState(0);
  const reduced = useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia(REDUCED).matches,
    () => false,
  );
  const loop = scene.loop;

  useEffect(() => {
    const el = svg.current;
    if (!el || reduced) return;
    let raf = 0;
    let last = 0;
    let elapsed = 0;
    const tick = (now: number) => {
      if (last) elapsed += Math.min(0.1, (now - last) / 1000);
      last = now;
      setClock(elapsed % loop);
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      last = 0;
      if (entry.isIntersecting) raf = requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [reduced, loop]);

  const t = reduced ? scene.still : clock;
  const step = scene.steps.find(([a, b]) => t >= a && t < b)?.[2];

  useEffect(() => {
    onStep?.(step);
  }, [step, onStep]);

  const { Draw, steps } = scene;

  return (
    <svg
      ref={svg}
      viewBox={`0 0 ${W} ${H}`}
      className="block h-auto w-full"
      role="img"
      aria-label={title}
    >
      <Draw t={t} />
      {steps.map(([a, b, name]) => {
        const o = prog(t, a, a + 0.3) * (1 - prog(t, b - 0.3, b));
        return o > 0 ? (
          <text
            key={name}
            x={90}
            y={514 + (1 - o) * 8}
            fontSize={22}
            fill={INK}
            fillOpacity={0.55}
            opacity={o}
            style={mono}
          >
            {name}
          </text>
        ) : null;
      })}
    </svg>
  );
}

/* ------------------------------------------------------------------------- *
 * The section: full-height panels stack while scrolling (sticky cards), and   *
 * the sticky background cross-fades per active service discipline.          *
 * ------------------------------------------------------------------------- */

export type Service = {
  /** One of "metering" | "automation" | "inspection" | "calibration" selects a built-in technical line drawing. */
  id: string;
  title: string;
  text: string;
  capabilities: string[];
  /** Background image path for this panel. */
  bg?: string;
  /** Optional route to link from the card footer. */
  href?: string;
  /** Optional custom CTA label. */
  ctaLabel?: string;
};

export const defaultServices: Service[] = [
  {
    id: "metering",
    title: "Flow Measurement & Custody Transfer",
    text: "Turnkey liquid and gas fiscal metering skids engineered for zero-compromise revenue accuracy. Integrated with multipath ultrasonic meters, Coriolis mass systems, and bi-directional provers to API MPMS and OIML standards.",
    capabilities: [
      "Ultrasonic Metering",
      "Coriolis Mass Flow",
      "Flow Computers",
      "Prover Calibration",
      "Metering Skids",
      "API / OIML Audits",
    ],
    bg: "/about/overview-flow-meter.jpg",
    href: "/service/flow-measurement-solutions/",
    ctaLabel: "Explore Flow Measurement",
  },
  {
    id: "automation",
    title: "PLC, SCADA & Industrial Automation",
    text: "Redundant process control architectures and SIL-3 Safety Instrumented Systems built for uninterrupted plant operations. From Mitsubishi Electric PLC racks and ICONICS SCADA to full greenfield commissioning.",
    capabilities: [
      "PLC Architecture",
      "SCADA & HMI",
      "SIL-3 Safety (SIS)",
      "Fieldbus Telemetry",
      "Variable Speed Drives",
      "Commissioning",
    ],
    bg: "/about/overview-control-room.jpg",
    href: "/service/industrial-automation/",
    ctaLabel: "Explore Industrial Automation",
  },
  {
    id: "inspection",
    title: "Inspection, NDT & Mechanical Testing",
    text: "UASL-accredited non-destructive examination and certified material testing across pipelines, pressure vessels, and structural assets. Catching weld defects, corrosion, and metallurgical variance before shutdowns occur.",
    capabilities: [
      "Ultrasonic (UT / PAUT)",
      "Radiographic (RT)",
      "Magnetic Particle (MT)",
      "Tensile & Impact",
      "Positive Material ID",
      "UASL Certification",
    ],
    bg: "/about/overview-ndt-inspection.jpg",
    href: "/service/inspection-testing/",
    ctaLabel: "Explore Inspection & Testing",
  },
  {
    id: "calibration",
    title: "Calibration, Maintenance & Turnkey EPC",
    text: "ISO/IEC 17025 traceable calibration, mobile field laboratories, genuine OEM spare parts, and ASME B31.3 structural skid fabrication — backed by rapid engineering dispatch across Kuwait and the UAE.",
    capabilities: [
      "ISO 17025 Proving",
      "Field Mobile Labs",
      "Helical Meter Repair",
      "Structural & Piping",
      "Genuine OEM Spares",
      "24/7 GCC Support",
    ],
    bg: "/about/workshop.jpg",
    href: "/services/",
    ctaLabel: `View All ${SERVICES_ALL_COUNT} Services`,
  },
];

const FALLBACK_BG =
  "linear-gradient(135deg, #0A0C11 0%, #161B26 52%, #2a1214 100%)";

const panelClass =
  "sticky top-0 mx-auto grid min-h-screen w-full max-w-[104.5rem] origin-top content-center items-center px-4 py-8 sm:px-12 md:px-9 lg:grid-cols-2 lg:px-0 lg:py-20 lg:[@media(max-height:910px)]:py-10";

const capabilityClass =
  "relative items-baseline gap-2.5 rounded-xl border border-black/[0.06] bg-white/60 px-3 pt-2 pb-2.5 text-[#1a1a1a] backdrop-blur-sm transition-all duration-500 before:bg-[#1a1a1a]/35 before:transition-colors before:duration-500 lg:flex lg:pt-2.5 lg:pb-3 lg:before:size-2 lg:before:shrink-0 lg:before:-translate-y-[18%] lg:before:rounded-full";

/** Active capability pill highlighted in sync with the animated schematic above. */
const activeCapabilityClass =
  "border-[#8a302f]/35 bg-[#8a302f]/12 text-[#6b191b] font-semibold shadow-xs before:bg-[#8a302f]";

export type ServicesStackProps = {
  services?: Service[];
  /** Eyebrow label above the sticky discipline title. */
  eyebrow?: string;
  className?: string;
};

export function ServicesStack({
  services = defaultServices,
  eyebrow = "Under One Roof, We Engineer",
  className,
}: ServicesStackProps) {
  const root = useRef<HTMLElement>(null);
  const cards = useRef<(HTMLDivElement | null)[]>([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const panels = Array.from(el.querySelectorAll<HTMLElement>("[data-panel]"));
    let raf = 0;

    // Panels taller than the viewport stick by their bottom edge so the full card remains reachable.
    const fit = () => {
      const vh = window.innerHeight;
      panels.forEach((panel) => {
        panel.style.top = `${Math.min(0, vh - panel.offsetHeight)}px`;
      });
    };

    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      let idx = 0;
      panels.forEach((panel, i) => {
        if (panel.getBoundingClientRect().top <= vh * 0.5) idx = i;
        const next = panels[i + 1];
        const card = cards.current[i];
        if (!card) return;
        const covered = next
          ? Math.min(1, Math.max(0, 1 - next.getBoundingClientRect().top / vh))
          : 0;
        card.style.opacity = String(Math.max(0, 1 - covered * 1.4));
        card.style.transform = `scale(${1 - covered * 0.06}) translateY(${-covered * 40}px)`;
      });
      setActive(idx);
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const onResize = () => {
      fit();
      schedule();
    };

    fit();
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(raf);
    };
  }, [services.length]);

  return (
    <section
      ref={root}
      className={cn(
        "relative isolate w-full bg-[#0A0C11] text-[#1a1a1a] lg:px-9",
        className,
      )}
    >
      <style>{GRAIN_CSS}</style>
      {services.map((s, i) => (
        <div key={s.id} data-panel className={panelClass}>
          <div
            className="mx-auto w-full max-w-[36rem] lg:col-start-2 lg:mx-0 lg:max-w-none"
            ref={(el) => {
              cards.current[i] = el;
            }}
            style={{ transformOrigin: "top center", willChange: "transform, opacity" }}
          >
            <div className="mb-4 lg:sr-only">
              <div className="flex items-center gap-2.5 text-[11px] font-bold tracking-[0.18em] text-white/65 uppercase">
                <span className="h-[2px] w-5 bg-[#8a302f]" aria-hidden="true" />
                <span>{eyebrow}</span>
              </div>
              <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-white">
                {s.title}
              </h2>
            </div>
            <ServiceCard service={s} index={i} total={services.length} />
          </div>
        </div>
      ))}

      {/* Sticky backdrop: left-hand TTSC discipline titles + cross-fading photography + blueprint dot grid */}
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <div className="sticky top-0 grid h-screen w-full overflow-hidden py-20">
          <div className="mx-auto hidden w-full max-w-[104.5rem] grid-cols-12 px-9 text-white lg:grid">
            <div className="col-span-5 flex h-full flex-col justify-center">
              <div className="mb-5 flex items-center gap-3">
                <span className="h-[2px] w-7 bg-[#8a302f]" />
                <span
                  className="text-[12px] font-bold tracking-[0.18em] text-white/65 uppercase"
                  style={{ fontFamily: MONO_FONT }}
                >
                  {eyebrow}
                </span>
              </div>

              <div className="relative min-h-[9.5rem]">
                {services.map((s, i) => (
                  <h2
                    key={s.id}
                    className={cn(
                      "font-heading text-[clamp(2rem,2.6vw,3.1rem)] leading-[1.1] font-bold tracking-[-0.03em] text-white transition-all duration-400",
                      i === active
                        ? "relative opacity-100 translate-y-0"
                        : "pointer-events-none absolute inset-0 translate-y-8 opacity-0",
                    )}
                  >
                    {s.title}
                  </h2>
                ))}
              </div>

              {/* Discipline progress telemetry indicator */}
              <div className="mt-8 flex items-center gap-4">
                <span
                  className="text-[12px] font-semibold tracking-[0.14em] text-white/65"
                  style={{ fontFamily: MONO_FONT }}
                >
                  {String(active + 1).padStart(2, "0")} /{" "}
                  {String(services.length).padStart(2, "0")}
                </span>
                <div className="flex items-center gap-1.5">
                  {services.map((s, i) => (
                    <span
                      key={s.id}
                      className={cn(
                        "h-1.5 rounded-full transition-all duration-300",
                        i === active ? "w-8 bg-[#e7212b]" : "w-2 bg-white/25",
                      )}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Subtle blueprint dot grid & crimson ambient glow matching DESIGN_SYSTEM.md */}
          <div
            className="pointer-events-none absolute inset-0 -z-10"
            style={{
              backgroundImage:
                "radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />
          <div
            className="pointer-events-none absolute -bottom-32 -left-24 -z-10 h-[420px] w-[420px] rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(138,48,47,0.28) 0%, transparent 70%)",
              filter: "blur(60px)",
            }}
          />
          <div className="ss-grain pointer-events-none absolute inset-0 -z-10 overflow-hidden" />

          {services.map((s, i) =>
            s.bg ? (
              <div
                key={s.id}
                className={cn(
                  "absolute inset-0 -z-20 transition-opacity duration-1000",
                  i !== active && "opacity-0",
                )}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  alt=""
                  loading="lazy"
                  width={1920}
                  height={1112}
                  src={s.bg}
                  className="h-screen w-full object-cover brightness-[0.38] saturate-[0.82]"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(95deg, rgba(10,12,17,0.92) 0%, rgba(10,12,17,0.72) 50%, rgba(10,12,17,0.55) 100%)",
                  }}
                />
              </div>
            ) : (
              <div
                key={s.id}
                className={cn(
                  "absolute inset-0 -z-20 transition-opacity duration-1000",
                  i !== active && "opacity-0",
                )}
                style={{ background: FALLBACK_BG }}
              />
            ),
          )}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({
  service: s,
  index,
  total,
}: {
  service: Service;
  index: number;
  total: number;
}) {
  const [step, setStep] = useState<string>();

  return (
    <div className="relative overflow-hidden rounded-[22px] border border-[#C8C8C5]/80 bg-gradient-to-b from-[#E7EDF1] via-[#E2E8EE] to-[#F7F8FA] px-4 pt-5 shadow-[0_24px_48px_-14px_rgba(0,0,0,0.45)] lg:max-w-[42.5rem] lg:rounded-[26px] lg:pt-7">
      {/* TTSC 3px crimson top accent strip */}
      <div
        className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#6b191b] via-[#8a302f] to-[#9b1a1a]"
        aria-hidden="true"
      />

      <div className="px-2 lg:px-8">
        <ServiceAnimation
          id={s.id}
          title={`${s.title}: ${s.capabilities.join(", ")}`}
          onStep={setStep}
        />
      </div>

      <div className="p-5 pt-6 lg:px-12 lg:py-10 lg:[@media(max-height:910px)]:py-7">
        <div className="mb-3 flex items-center justify-between">
          <span
            className="text-[11px] font-bold tracking-[0.14em] text-[#8a302f] uppercase"
            style={{ fontFamily: MONO_FONT }}
          >
            Discipline {String(index + 1).padStart(2, "0")} /{" "}
            {String(total).padStart(2, "0")}
          </span>
        </div>

        <p className="font-body text-[1.0625rem] leading-[1.55] tracking-[-0.005em] text-[#1a1a1a]/90 lg:max-w-[36.25rem]">
          {s.text}
        </p>

        <p
          id={`service-list-title-${s.id}`}
          className="mt-8 text-[0.6875rem] leading-tight font-bold tracking-[0.08rem] text-[#595956] uppercase lg:[@media(max-height:910px)]:mt-6"
          style={{ fontFamily: MONO_FONT }}
        >
          Technical Capabilities
        </p>

        <ul
          className="mt-3 grid grid-cols-2 gap-2 text-[0.9rem] leading-tight lg:[@media(max-height:910px)]:mt-2.5"
          aria-labelledby={`service-list-title-${s.id}`}
        >
          {s.capabilities.map((c) => (
            <li
              key={c}
              className={cn(capabilityClass, c === step && activeCapabilityClass)}
            >
              {c}
            </li>
          ))}
        </ul>

        {s.href && (
          <div className="mt-7 flex items-center justify-end border-t border-black/[0.07] pt-5 lg:[@media(max-height:910px)]:mt-5 lg:[@media(max-height:910px)]:pt-4">
            <Link
              href={s.href}
              className="group inline-flex items-center gap-2 text-[13.5px] font-bold text-[#6b191b] transition-colors hover:text-[#9b1a1a]"
            >
              <span>{s.ctaLabel ?? "View Discipline Details"}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

const GRAIN_SVG = encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200' viewBox='0 0 200 200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='0.35'/></svg>",
);

const GRAIN_CSS = `
.ss-grain::after{content:"";position:absolute;top:0;left:0;width:140%;height:140%;opacity:.06;
background-image:url("data:image/svg+xml,${GRAIN_SVG}");animation:ss-grain 8s steps(10) infinite}
@keyframes ss-grain{0%{transform:translate(0)}10%,30%,50%,70%,90%{transform:translate(-5%,-10%)}20%,40%,60%,80%,100%{transform:translate(-15%,-20%)}}
@media (prefers-reduced-motion: reduce){.ss-grain::after{animation:none}}
`;

export default ServicesStack;
