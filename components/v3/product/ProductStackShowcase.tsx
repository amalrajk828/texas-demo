"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ProductShowcaseConfig,
  DEFAULT_CLOSING_STAT_CARDS,
  StackShowcaseCard,
} from "./showcase-configs";
import "./ProductStackShowcase.css";

const FAN_POSES = [
  { y: -3, r: -9 },
  { y: 4, r: -3 },
  { y: -1, r: 4 },
  { y: 5, r: -5 },
  { y: -4, r: 8 },
];

interface ProductStackShowcaseProps {
  config: ProductShowcaseConfig;
}

function renderDockIcon(card: StackShowcaseCard) {
  if (card.dockSvg) return card.dockSvg;

  switch (card.dockIcon) {
    case "liquid":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 3c3.5 4.2 6 7 6 10.2A6 6 0 0 1 6 13.2C6 10 8.5 7.2 12 3z" />
        </svg>
      );
    case "gas":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="3" y="4" width="18" height="12" rx="2" />
          <path d="M8 20h8M12 16v4M7 12l3-3 3 2 4-4" />
        </svg>
      );
    case "flare":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
        </svg>
      );
    case "cems":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M4 21h16M7 21V9l6-4v16M11 5v4M17 13v8" />
          <path d="M14 9h3a2 2 0 0 1 2 2v2" />
        </svg>
      );
    case "dust":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="3" />
          <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.93 4.93l2.12 2.12M16.95 16.95l2.12 2.12M4.93 19.07l2.12-2.12M16.95 7.05l2.12-2.12" />
        </svg>
      );
    default:
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
  }
}

export default function ProductStackShowcase({ config }: ProductStackShowcaseProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const panelRefs = useRef<(HTMLElement | null)[]>([]);
  const progRef = useRef<HTMLElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [activeCard, setActiveCard] = useState<number>(0);
  const [tappedCard, setTappedCard] = useState<number | null>(null);

  const { cards, closing, navAriaLabel, bottomBarText, bottomBarCtaText = "Contact", bottomBarCtaHref = "/contacts/" } = config;
  const statCards = closing.statCards || DEFAULT_CLOSING_STAT_CARDS;
  const N = cards.length;
  const maxP = N - 1 + 0.35;

  // Outside tap reset for touch devices
  useEffect(() => {
    function handlePointerDown(e: PointerEvent) {
      if (!(e.target as HTMLElement)?.closest(".flow-fan-card")) {
        setTappedCard(null);
      }
    }
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, []);

  // Scroll listener for the stacked cards
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const panels = Array.from(track.querySelectorAll<HTMLElement>(".flow-panel"));
    const prog = progRef.current;
    const bar = barRef.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const stage = track.querySelector<HTMLElement>(".flow-stage");
    const mobileMq = window.matchMedia("(max-width: 768px)");

    function clamp(v: number, a: number, b: number) {
      return Math.max(a, Math.min(b, v));
    }
    function ease(t: number) {
      return 1 - Math.pow(1 - t, 3); // easeOutCubic
    }
    function easeIO(t: number) {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; // easeInOutCubic
    }

    function update() {
      if (!track) return;

      if (mobileMq.matches) {
        const stickyTop = 96;
        let currentActive = 0;

        panels.forEach((el, i) => {
          if (!el) return;
          el.style.visibility = "visible";
          el.style.zIndex = String(10 + i);

          const curRect = el.getBoundingClientRect();
          if (curRect.top <= stickyTop + 48) {
            currentActive = i;
          }

          if (reduce || i === N - 1) {
            el.style.opacity = "1";
            el.style.filter = "none";
            el.style.transform = "translateZ(0)";
            return;
          }

          const nextEl = panels[i + 1];
          const nextRect = nextEl?.getBoundingClientRect();
          const travel = Math.max(1, el.offsetHeight || curRect.height);
          const cover = nextRect
            ? clamp((stickyTop + travel - nextRect.top) / travel, 0, 1)
            : 0;

          const thirdEl = panels[i + 2];
          const thirdRect = thirdEl?.getBoundingClientRect();
          const thirdTravel = nextEl ? Math.max(1, nextEl.offsetHeight || nextRect?.height || travel) : travel;
          const secondCover = thirdRect
            ? clamp((stickyTop + thirdTravel - thirdRect.top) / thirdTravel, 0, 1)
            : 0;

          const scale = 1 - cover * 0.06;
          const opacity = secondCover > 0 ? 0.4 * (1 - secondCover) : 1 - cover * 0.6;
          const brightness = 1 - cover * 0.12;

          el.style.transform = `translateZ(0) scale(${scale.toFixed(4)})`;
          el.style.opacity = opacity.toFixed(4);
          el.style.filter = cover > 0 ? `brightness(${brightness.toFixed(4)})` : "none";
        });

        setActiveCard(currentActive);
        if (stage) {
          stage.style.minHeight = "";
        }
        return;
      }

      const vh = window.innerHeight;
      const rect = track.getBoundingClientRect();
      const range = track.offsetHeight - vh;
      if (range <= 0) return;
      const navH = 110;
      const p = clamp((navH - rect.top) / range, 0, 1) * maxP;

      panels.forEach((el, i) => {
        if (!el) return;
        el.style.filter = "";
        const t = p - i; // <-1 waiting, -1..0 entering, 0..1 leaving
        const isLast = i === N - 1;

        if (reduce) {
          el.style.visibility = "visible";
          el.style.opacity = "1";
          el.style.transform = "none";
          return;
        }

        if (t <= -1) {
          el.style.visibility = "hidden";
          return;
        }
        el.style.visibility = "visible";
        el.style.zIndex = String(10 + i);

        if (t < 0) {
          // entering from below, slightly tilted
          const e = easeIO(1 + t);
          const y = (1 - e) * 110; // vh
          const rx = (1 - e) * 16;
          el.style.opacity = "1";
          el.style.transform = `translate3d(0,${y}vh,0) rotateX(${rx}deg)`;
        } else if (!isLast) {
          // leaving: folds back and slides up
          const q = ease(clamp(t, 0, 1));
          const ty = -q * 34; // vh
          const rx2 = q * 52;
          const sc = 1 - q * 0.1;
          el.style.opacity = t >= 1 ? "0" : String(1 - q * 0.25);
          el.style.transform = `translate3d(0,${ty}vh,0) rotateX(${rx2}deg) scale(${sc})`;
          if (t >= 1) el.style.visibility = "hidden";
        } else {
          // Last card resting in center
          el.style.opacity = "1";
          el.style.transform = "none";
        }
      });

      // Dock active indicator
      const activeIdx = clamp(Math.round(p), 0, N - 1);
      setActiveCard(activeIdx);

      // Progress bar
      if (prog) {
        prog.style.height = `${clamp(p / (N - 1), 0, 1) * 100}%`;
      }

      // Bottom floating bar fades out near the end of the stack
      if (bar) {
        bar.style.opacity = p >= N - 1.2 ? "0" : "1";
        bar.style.pointerEvents = p >= N - 1.2 ? "none" : "auto";
      }
    }

    let ticking = false;
    function onScroll() {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(() => {
          update();
          ticking = false;
        });
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", update);
    mobileMq.addEventListener("change", update);
    update();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", update);
      mobileMq.removeEventListener("change", update);
    };
  }, [N, maxP]);

  // Smooth scroll to card index
  const scrollToCard = (idx: number) => {
    if (!trackRef.current) return;
    if (window.matchMedia("(max-width: 768px)").matches) {
      const stage = trackRef.current.querySelector<HTMLElement>(".flow-stage");
      if (!stage) return;
      const stageCs = getComputedStyle(stage);
      const padTop = parseFloat(stageCs.paddingTop) || 0;
      const gap = parseFloat(stageCs.rowGap) || 0;
      let offset = padTop;
      for (let k = 0; k < idx; k++) {
        offset += (panelRefs.current[k]?.offsetHeight || 0) + gap;
      }
      const stageTop = stage.getBoundingClientRect().top + window.pageYOffset;
      const stickyTop = 96;
      window.scrollTo({ top: Math.max(0, stageTop + offset - stickyTop), behavior: "smooth" });
      return;
    }
    const vh = window.innerHeight;
    const range = trackRef.current.offsetHeight - vh;
    const trackTop = trackRef.current.getBoundingClientRect().top + window.pageYOffset;
    const navH = 110;
    const targetY = trackTop - navH + (idx / maxP) * range;
    window.scrollTo({ top: Math.max(0, targetY), behavior: "smooth" });
  };

  // Keyboard navigation
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (window.matchMedia("(max-width: 768px)").matches) return;
      if (["ArrowDown", "ArrowRight", "ArrowUp", "ArrowLeft"].includes(e.key)) {
        if (!trackRef.current) return;
        const rect = trackRef.current.getBoundingClientRect();
        if (rect.top <= window.innerHeight && rect.bottom >= 0) {
          const vh = window.innerHeight;
          const range = trackRef.current.offsetHeight - vh;
          if (range <= 0) return;
          const navH = 110;
          const cur = Math.max(0, Math.min(1, (navH - rect.top) / range)) * maxP;
          const delta = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : -1;
          const next = Math.max(0, Math.min(N - 1, Math.round(cur) + delta));
          const trackTop = rect.top + window.pageYOffset;
          window.scrollTo({ top: Math.max(0, trackTop - navH + (next / maxP) * range), behavior: "smooth" });
          e.preventDefault();
        }
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [N, maxP]);

  return (
    <div className="flow-showcase-container">
      {/* ── 1. STACKED CARDS SHOWCASE (Sticky Stage) ── */}
      <section
        id="sub-categories"
        ref={trackRef}
        className="flow-track"
        style={{ "--flow-track-h": `${Math.max(300, cards.length * 115)}vh` } as React.CSSProperties}
      >
        <div className="flow-stage">
          {/* ===== fixed UI chrome ===== */}
          <div className="flow-chrome">
            {/* Left Icon Dock */}
            <nav className="flow-dock" aria-label={navAriaLabel}>
              {cards.map((card, idx) => (
                <button
                  key={card.id}
                  type="button"
                  data-tip={card.dockTip}
                  aria-label={card.dockTip}
                  className={activeCard === idx ? "on" : ""}
                  onClick={() => scrollToCard(idx)}
                >
                  {renderDockIcon(card)}
                </button>
              ))}
            </nav>

            {/* Right Progress Line */}
            <div className="flow-progress" aria-hidden="true">
              <i ref={progRef} />
            </div>

            {/* Bottom Center Floating Bar */}
            <div ref={barRef} className="flow-bar">
              <span>{bottomBarText}</span>
              <Link href={bottomBarCtaHref}>
                {bottomBarCtaText}
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
            </div>
          </div>

          {/* ===== Stacked Cards ===== */}
          {cards.map((card, i) => (
            <article
              key={card.id}
              ref={(el) => {
                panelRefs.current[i] = el;
              }}
              className="flow-panel"
              style={{ zIndex: 10 + i }}
            >
              <div className="flow-card">
                <h2>{card.title}</h2>
                <div className="flow-num">{card.num}</div>
                <p className="flow-desc">{card.desc}</p>

                {/* Bottom-left meta (flush with title and desc left padding) */}
                <div className="flow-meta">
                  <div>
                    <b>{card.label}</b>
                    <span>{card.sublabel}</span>
                  </div>
                </div>

                {/* Bottom-right side */}
                <div className="flow-side">
                  <div className="flow-thumbs">
                    {card.thumbs.map((thumb, tIdx) => (
                      <div key={tIdx} className="flow-thumb">
                        <Image
                          src={thumb.src}
                          alt={thumb.alt}
                          width={200}
                          height={150}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                  </div>

                  <Link href={card.btnHref} className="flow-btn">
                    {card.btnText}
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ── 2. CLOSING CTA SECTION (Min-height, content decides height, generous bottom padding) ── */}
      <section className="flow-trusted-section" aria-label="Expert Guidance & Technical Support">
        <div className="flow-trusted-wrap">
          {/* Centered Heading, Paragraph & Buttons */}
          <div className="flow-trusted-header">
            <h2 className="flow-trusted-title">{closing.title}</h2>
            <p className="flow-trusted-sub">{closing.subtitle}</p>

            <div className="flow-trusted-actions">
              <Link href={closing.primaryCtaHref} className="flow-cta-red">
                {closing.primaryCtaText}
                <svg
                  className="w-3.5 h-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
              <Link href={closing.secondaryCtaHref} className="flow-cta-white">
                {closing.secondaryCtaText}
                <svg
                  className="w-3.5 h-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
            </div>
          </div>

          {/* Row of Stat Cards Centered Under the Buttons (At least 56px gap) */}
          <div className="flow-cards-fan" role="region" aria-label="Company Statistics and Accreditations">
            {statCards.map((fc, k) => {
              const isTapped = tappedCard === k;
              return (
                <div
                  key={k}
                  tabIndex={0}
                  role="button"
                  aria-pressed={isTapped}
                  onClick={(e) => {
                    e.stopPropagation();
                    setTappedCard((prev) => (prev === k ? null : k));
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setTappedCard((prev) => (prev === k ? null : k));
                    }
                  }}
                  className={`flow-fan-card ${fc.dark ? "dark" : ""} ${fc.cert ? "cert" : ""} ${isTapped ? "active-tap" : ""}`}
                  style={{
                    "--rot": `${FAN_POSES[k % FAN_POSES.length].r}deg`,
                    "--ty": `${FAN_POSES[k % FAN_POSES.length].y}px`,
                    zIndex: isTapped ? 30 : k + 1,
                  } as React.CSSProperties}
                >
                  {fc.cert ? (
                    <>
                      <div className="flow-seal">
                        <i>ISO<br />9001</i>
                      </div>
                      <div className="flow-lab">CERTIFIED QUALITY</div>
                    </>
                  ) : (
                    <>
                      <div className="flow-big">{fc.big}</div>
                      <div className="flow-lab">{fc.label}</div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
