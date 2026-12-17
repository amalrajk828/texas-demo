"use client";

/**
 * WhatWeOfferSection
 *
 * Interactive 3-card discipline showcase on /about-us/:
 * - Scroll deal -> spread sequence on desktop (>= 760px) into 3 equal side-by-side cards
 * - Always-playing muted inline looping video inside every card on desktop, tablet, and mobile
 *   (replaces the old cursor-following hover preview popup)
 * - Clean frosted slate-glass card body matching the site V3 palette with inline arrow button
 * - Accessible static stacked layout under prefers-reduced-motion and < 760px viewports
 */

import React, { useEffect, useRef, useSyncExternalStore } from "react";
import Link from "next/link";
import "./WhatWeOfferSection.css";

function subscribeViewport(cb: () => void) {
  window.addEventListener("resize", cb);
  const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
  mql.addEventListener("change", cb);
  return () => {
    window.removeEventListener("resize", cb);
    mql.removeEventListener("change", cb);
  };
}

function getIsReduced() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getIsPlain() {
  return (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    window.innerWidth < 760
  );
}

const SERVICES = [
  {
    num: "01",
    title: "Flow Measurement & Control System Solutions",
    href: "/service/flow-measurement-solutions/",
    video: "/videos/flow-meters-showcase.mp4",
    image: "/videos/flow-measurement.jpg",
    alt: "Flow measurement and custody transfer metering system calibration",
  },
  {
    num: "02",
    title: "Inspection and Testing Solutions",
    href: "/service/inspection-testing/",
    video: "/videos/inspection-testing.mp4",
    image: "/videos/inspection-testing.jpg",
    alt: "Industrial non-destructive testing and inspection operations",
  },
  {
    num: "03",
    title: "Industrial Process Automation Solutions",
    href: "/service/industrial-automation/",
    video: "/videos/industrial-automation.mp4",
    image: "/videos/industrial-automation.jpg",
    alt: "Industrial automation PLC and SCADA control panels",
  },
];

export default function WhatWeOfferSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const deckRef = useRef<HTMLDivElement>(null);
  const videosRef = useRef<(HTMLVideoElement | null)[]>([]);

  const reducedMotion = useSyncExternalStore(subscribeViewport, getIsReduced, () => false);
  const isPlain = useSyncExternalStore(subscribeViewport, getIsPlain, () => false);

  useEffect(() => {
    const track = trackRef.current;
    const deck = deckRef.current;
    const cardEls = deck
      ? Array.from(deck.querySelectorAll<HTMLAnchorElement>(".wwo-card"))
      : [];

    // Ensure muted inline videos start playing smoothly on supported devices
    if (!reducedMotion) {
      videosRef.current.forEach((v) => {
        if (!v) return;
        const playPromise = v.play();
        if (playPromise && typeof playPromise.catch === "function") {
          playPromise.catch(() => { });
        }
      });
    } else {
      videosRef.current.forEach((v) => v?.pause());
    }

    if (!track || !deck || cardEls.length !== 3 || isPlain) {
      return;
    }

    const GAP = 20;
    const ENTER = [
      [0, 0.16],
      [0.28, 0.44],
      [0.56, 0.72],
    ];
    const LEAVE = [
      [0.28, 0.44],
      [0.56, 0.72],
    ];
    const SPREAD = [0.8, 0.96];

    const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
    const seg = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
    const easeInOut = (t: number) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    const easeOutBack = (t: number) => {
      const c1 = 1.1;
      const c3 = c1 + 1;
      return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
    };

    let cur = 0;
    let target = 0;
    let live = false;
    let rafId = 0;

    function readTarget() {
      if (!track) return;
      const r = track.getBoundingClientRect();
      const total = track.offsetHeight - window.innerHeight;
      if (total <= 0) return;
      target = clamp(-r.top / total);
    }

    function render(p: number) {
      if (!deck) return;
      const H = window.innerHeight;
      const W = deck.offsetWidth;
      const D = deck.offsetHeight;
      const cw = (W - 2 * GAP) / 3;
      const Df = Math.min(D * 0.96, cw * 1.04);
      const W1 = Math.min(D * 1.08, W * 0.92, 620);
      const rise = H - deck.offsetTop + 30;
      const s = easeInOut(seg(p, SPREAD[0], SPREAD[1]));
      const baseTitlePx = Math.min(25, Math.max(18, cw * 0.056));

      cardEls.forEach((c, i) => {
        const e = seg(p, ENTER[i][0], ENTER[i][1]);
        let y = (1 - easeOutBack(e)) * rise;
        let op = clamp(e * 4);
        let l = 0;
        if (i < 2) l = easeInOut(seg(p, LEAVE[i][0], LEAVE[i][1]));
        const back = l * (1 - s);
        y -= D * 0.45 * back;
        if (i < 2) op = op * (1 - back);

        const w = W1 + (cw - W1) * s;
        const h = D + (Df - D) * s;
        const left = ((W - W1) / 2) * (1 - s) + i * (cw + GAP) * s;
        const scaleRatio = cw > 0 ? w / cw : 1;
        const fs = Math.min(30, Math.max(18, baseTitlePx * (0.75 + 0.25 * scaleRatio)));

        c.style.width = w.toFixed(1) + "px";
        c.style.height = h.toFixed(1) + "px";
        c.style.left = left.toFixed(1) + "px";
        c.style.top = (D - h).toFixed(1) + "px";
        c.style.setProperty("--fs", fs.toFixed(2) + "px");
        c.style.transform = "translate3d(0," + y.toFixed(1) + "px,0)";
        c.style.opacity = op.toFixed(3);
      });

      const nowLive = p > 0.95;
      if (nowLive !== live) {
        live = nowLive;
        deck.classList.toggle("wwo-live", live);
      }
    }

    const step = () => {
      readTarget();
      const diff = target - cur;
      if (Math.abs(diff) < 0.0001) {
        cur = target;
        render(cur);
        rafId = 0;
        return;
      }
      cur += diff * 0.14;
      render(cur);
      rafId = window.requestAnimationFrame(step);
    };

    const scheduleStep = () => {
      readTarget();
      if (!rafId) {
        rafId = window.requestAnimationFrame(step);
      }
    };

    readTarget();
    cur = target;
    render(cur);

    const onResize = () => {
      if (!getIsPlain()) {
        readTarget();
        render(cur);
      }
    };

    window.addEventListener("scroll", scheduleStep, { passive: true });
    window.addEventListener("resize", onResize);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleStep);
      window.removeEventListener("resize", onResize);
    };
  }, [isPlain, reducedMotion]);

  return (
    <div
      ref={containerRef}
      className={`wwo-wrapper ${isPlain ? "wwo-plain" : ""}`}
    >
      <div className="wwo-track" id="track" ref={trackRef}>
        <div className="wwo-stage" id="stage" ref={stageRef}>
          <div className="wwo-head">
            <div className="wwo-eyebrow">What We Offer</div>
            <h2>Innovative Solutions for Industrial Excellence</h2>
            <p className="wwo-lead">
              Our multidisciplinary engineering teams provide turnkey design,
              specification, execution, and lifetime support across three core
              technical disciplines.
            </p>
          </div>

          <div className="wwo-deck" id="deck" ref={deckRef}>
            {SERVICES.map((s, i) => (
              <Link
                key={s.num}
                href={s.href}
                className="wwo-card"
                style={{ "--i": i } as React.CSSProperties}
              >
                <div className="wwo-card-media">
                  <video
                    ref={(el) => {
                      videosRef.current[i] = el;
                    }}
                    muted
                    loop
                    playsInline
                    autoPlay={!reducedMotion}
                    poster={s.image}
                    preload="auto"
                    src={s.video}
                    aria-label={s.alt}
                  />
                  <span className="wwo-num">{s.num}</span>
                </div>

                <div className="wwo-card-body">
                  <h3>{s.title}</h3>
                  <span className="wwo-go" aria-hidden="true">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
