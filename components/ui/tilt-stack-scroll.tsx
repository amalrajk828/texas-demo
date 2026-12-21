"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

export interface TiltStackCard {
    title: string;
    kicker?: string;
    description: string;
    icon?: React.ReactNode;
    tags?: string[];
    image?: string;
    theme?: string;
}

export interface TiltStackScrollProps {
    eyebrow?: string;
    heading?: string;
    cards: TiltStackCard[];
    className?: string;
}

export interface CardPose {
    y: number;
    yUnit: "%" | "px";
    rotateX: number;
    scale: number;
    opacity: number;
    brightness: number;
    zIndex: number;
}

/**
 * Calculates the 3D pose for a card at `index` given continuous scroll `progress`.
 * d = progress - index
 * d < 0: incoming card from below (tilted forward, sliding up to 0)
 * d = 0: active card (flat, scale 1, full opacity & brightness)
 * d > 0: past card (tips back, shrinks, darkens)
 */
export function pose(
    progress: number,
    index: number,
    prefersReducedMotion: boolean = false,
    compactMobile: boolean = false
): CardPose {
    const d = progress - index;

    if (prefersReducedMotion) {
        if (d < -0.5) {
            return { y: 0, yUnit: "%", rotateX: 0, scale: 1, opacity: 0, brightness: 1, zIndex: index };
        }
        if (d < 0) {
            const op = (d + 0.5) / 0.5;
            return {
                y: 0,
                yUnit: "%",
                rotateX: 0,
                scale: 1,
                opacity: Math.max(0, Math.min(1, op)),
                brightness: 1,
                zIndex: 10 + index,
            };
        }
        return {
            y: 0,
            yUnit: "%",
            rotateX: 0,
            scale: 1,
            opacity: Math.max(0, 1 - d * 0.9),
            brightness: 1,
            zIndex: 10 + index,
        };
    }

    // Incoming card (below screen)
    if (d <= -1) {
        return {
            y: 110,
            yUnit: "%",
            rotateX: compactMobile ? 0 : -16,
            scale: compactMobile ? 0.96 : 0.92,
            opacity: 0,
            brightness: 1,
            zIndex: 10 + index,
        };
    }

    if (d < 0) {
        // d in (-1, 0): card slides up into view
        const enterProgress = 1 + d; // 0 -> 1
        const y = (-d) * 105; // 105% down to 0%
        const rotateX = compactMobile ? 0 : d * 16; // -16deg up to 0deg
        const scale = (compactMobile ? 0.96 : 0.92) + enterProgress * (compactMobile ? 0.04 : 0.08);
        const opacity = Math.min(1, Math.max(0, enterProgress * 1.6));
        return {
            y,
            yUnit: "%",
            rotateX,
            scale,
            opacity,
            brightness: 1,
            zIndex: 10 + index,
        };
    }

    // Active or past card (d >= 0)
    // At d = 0: flat & bright
    // As d increases: tips back away (+rotateX on desktop), shrinks slightly
    const pastD = Math.min(d, 4);
    const y = -pastD * (compactMobile ? 12 : 18); // shifts upward slightly
    const rotateX = compactMobile ? 0 : Math.min(22, d * 13); // avoids 3D clipping flicker on mobile GPUs
    const scale = Math.max(compactMobile ? 0.86 : 0.76, 1 - d * (compactMobile ? 0.04 : 0.06));
    const opacity = Math.max(compactMobile ? 0 : 0.18, 1 - d * (compactMobile ? 0.32 : 0.2));
    const brightness = compactMobile ? 1 : Math.max(0.86, 1 - d * 0.06);

    return {
        y,
        yUnit: "px",
        rotateX,
        scale,
        opacity,
        brightness,
        zIndex: 10 + index,
    };
}

/**
 * Converts a CardPose into a CSS 3D transform string
 */
export function toTransform(p: CardPose): string {
    const yStr = `${p.y}${p.yUnit}`;
    return `translate3d(0, ${yStr}, 0) rotateX(${p.rotateX}deg) scale(${p.scale})`;
}

export function TiltStackScroll({
    eyebrow = "What we do",
    heading = "Our Core Capabilities",
    cards,
    className = "",
}: TiltStackScrollProps) {
    const trackRef = useRef<HTMLDivElement>(null);
    const stageRef = useRef<HTMLDivElement>(null);
    const progressBarRef = useRef<HTMLDivElement>(null);
    const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
    const mobileSentinelRefs = useRef<(HTMLDivElement | null)[]>([]);

    const [activeIndex, setActiveIndex] = useState(0);
    const [mobileActiveIndex, setMobileActiveIndex] = useState(0);

    const applyPoses = useCallback(
        (currentP: number, reducedMotion: boolean) => {
            cards.forEach((_, idx) => {
                const el = cardRefs.current[idx];
                if (!el) return;
                const currentPose = pose(currentP, idx, reducedMotion, false);
                el.style.transform = toTransform(currentPose);
                el.style.opacity = currentPose.opacity.toFixed(3);
                el.style.visibility = currentPose.opacity <= 0.01 ? "hidden" : "visible";
                el.style.filter = `brightness(${currentPose.brightness.toFixed(3)})`;
                el.style.zIndex = String(currentPose.zIndex);

                // Allow interaction only on active or nearly active card
                const dist = Math.abs(currentP - idx);
                el.style.pointerEvents = dist < 0.4 ? "auto" : "none";
            });
        },
        [cards]
    );

    // Desktop (>= 768px): 3D GSAP ScrollTrigger stack
    useEffect(() => {
        if (typeof window === "undefined" || !trackRef.current) return;

        const desktopMq = window.matchMedia("(min-width: 768px)");
        let ctx: gsap.Context | undefined;
        let idleTimer: ReturnType<typeof setTimeout> | undefined;
        let cleanupLenis: (() => void) | undefined;

        const mountDesktopTrigger = () => {
            if (!trackRef.current || !desktopMq.matches) return;

            let lastActive = 0;
            let reduced = false;
            try {
                reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            } catch {
                reduced = false;
            }

            applyPoses(0, reduced);
            cardRefs.current.forEach((el, i) =>
                el?.setAttribute("data-active", String(i === 0))
            );
            if (progressBarRef.current) {
                progressBarRef.current.style.width = "8%";
            }

            const win = window as any;
            const lenis = win.__lenis || win.lenis;
            const handleLenisScroll = () => {
                ScrollTrigger.update();
            };
            if (lenis && typeof lenis.on === "function") {
                lenis.on("scroll", handleLenisScroll);
                cleanupLenis = () => {
                    if (typeof lenis.off === "function") {
                        lenis.off("scroll", handleLenisScroll);
                    }
                };
            }

            ctx = gsap.context(() => {
                ScrollTrigger.create({
                    trigger: trackRef.current,
                    start: "top top",
                    end: "bottom bottom",
                    scrub: 0.5,
                    snap: {
                        snapTo: 1 / Math.max(1, cards.length - 1),
                        duration: { min: 0.25, max: 0.6 },
                        ease: "power2.out",
                        delay: 0.08,
                    },
                    onUpdate: (self) => {
                        trackRef.current?.classList.add("tss-scrolling");
                        clearTimeout(idleTimer);
                        idleTimer = setTimeout(() => {
                            trackRef.current?.classList.remove("tss-scrolling");
                        }, 180);

                        if (progressBarRef.current) {
                            progressBarRef.current.style.width = `${Math.max(8, self.progress * 100).toFixed(1)}%`;
                        }

                        const rawP = self.progress * (cards.length - 1);
                        const currentActive = Math.min(
                            cards.length - 1,
                            Math.max(0, Math.round(rawP))
                        );
                        if (currentActive !== lastActive) {
                            lastActive = currentActive;
                            setActiveIndex(currentActive);
                            cardRefs.current.forEach((el, i) =>
                                el?.setAttribute("data-active", String(i === currentActive))
                            );
                        }
                        applyPoses(rawP, reduced);
                    },
                });
            }, trackRef);
        };

        const teardownDesktopTrigger = () => {
            clearTimeout(idleTimer);
            cleanupLenis?.();
            cleanupLenis = undefined;
            ctx?.revert();
            ctx = undefined;
        };

        mountDesktopTrigger();

        const handleMqChange = () => {
            teardownDesktopTrigger();
            mountDesktopTrigger();
        };
        desktopMq.addEventListener("change", handleMqChange);

        return () => {
            desktopMq.removeEventListener("change", handleMqChange);
            teardownDesktopTrigger();
        };
    }, [cards, applyPoses]);

    // Mobile (< 768px): Passive IntersectionObserver updates active step without any scroll handler
    useEffect(() => {
        if (typeof window === "undefined") return;
        const desktopMq = window.matchMedia("(min-width: 768px)");
        if (desktopMq.matches || !("IntersectionObserver" in window)) return;

        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (entry.isIntersecting) {
                        const rawIdx = entry.target.getAttribute("data-card-index");
                        if (rawIdx !== null) {
                            const idx = Number(rawIdx);
                            if (!Number.isNaN(idx)) {
                                setMobileActiveIndex(idx);
                            }
                        }
                    }
                }
            },
            {
                rootMargin: "-38% 0px -52% 0px",
                threshold: 0,
            }
        );

        mobileSentinelRefs.current.forEach((el) => {
            if (el) observer.observe(el);
        });

        return () => observer.disconnect();
    }, [cards.length]);

    const totalCards = cards.length;
    const currentFormatted = String(activeIndex + 1).padStart(2, "0");
    const mobileCurrentFormatted = String(mobileActiveIndex + 1).padStart(2, "0");
    const totalFormatted = String(totalCards).padStart(2, "0");
    const mobileProgressPct =
        totalCards <= 1 ? 100 : Math.max(8, (mobileActiveIndex / (totalCards - 1)) * 100);

    const renderCardContent = (card: TiltStackCard, idx: number) => {
        const hasImage = Boolean(card.image);
        return (
            <div
                className={`capability-card--solid relative w-full h-full select-none ${hasImage ? "has-bg-image text-white" : "text-[#1a1a1a]"}`}
            >
                <div className="capability-card-highlight" aria-hidden="true" />

                {hasImage && (
                    <>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src={card.image}
                            alt={card.title}
                            className="absolute inset-0 w-full h-full object-cover z-0"
                            loading="eager"
                            decoding="async"
                        />
                        <div
                            className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/75 to-black/40 z-1"
                            aria-hidden="true"
                        />
                    </>
                )}

                <div className="capability-card-num" aria-hidden="true">
                    ({String(idx + 1).padStart(2, "0")})
                </div>

                <div className="capability-card-main">
                    {card.kicker && (
                        <div className="capability-card-kicker">{card.kicker}</div>
                    )}
                    <h3 className="capability-card-title">{card.title}</h3>
                    <p className="capability-card-desc">{card.description}</p>
                </div>

                <div className="capability-card-meta">
                    <b className="capability-card-meta-label">{card.kicker || "CAPABILITY"}</b>
                    <span className="capability-card-meta-sub">
                        Capability {String(idx + 1).padStart(2, "0")} · Approved Engineering
                    </span>
                </div>

                <div className="capability-card-action">
                    {card.tags && card.tags.length > 0 && (
                        <div className="capability-card-tags">
                            {card.tags.map((tag) => (
                                <span key={tag} className="capability-card-tag">
                                    <span className="capability-card-tag-dot" aria-hidden="true" />
                                    {tag}
                                </span>
                            ))}
                        </div>
                    )}

                    <div className="capability-card-icon" aria-hidden="true">
                        {card.icon ? (
                            card.icon
                        ) : (
                            <span className="font-mono font-bold text-base">
                                {String(idx + 1).padStart(2, "0")}
                            </span>
                        )}
                    </div>
                </div>
            </div>
        );
    };

    return (
        <>
            {/* ── MOBILE (< 768px): Zero-JS Pure CSS Native Compositor Sticky Stack ── */}
            <section
                className={`md:hidden relative w-full bg-white py-10 ${className}`}
                aria-label={heading || "Core Capabilities"}
            >
                {/* Sticky Header Row */}
                <div className="sticky top-0 z-20 bg-white/95 pt-[76px] pb-4 px-4 border-b border-black/[0.04]">
                    {eyebrow && (
                        <div className="inline-block text-[#9b2c2c] text-[11px] font-bold uppercase tracking-[0.16em] mb-1.5">
                            {eyebrow}
                        </div>
                    )}
                    {heading && (
                        <h2 className="font-heading text-2xl font-extrabold text-[#1a1a1a] tracking-tight leading-tight">
                            {heading}
                        </h2>
                    )}

                    <div className="mt-2.5 flex items-center justify-between gap-4">
                        <div className="flex items-baseline font-mono text-2xl font-extrabold tracking-tight">
                            <span className="text-[#9b2c2c]">{mobileCurrentFormatted}</span>
                            <span className="text-neutral-400 font-normal text-base mx-1.5">/</span>
                            <span className="text-neutral-400 text-base">{totalFormatted}</span>
                        </div>

                        <div
                            className="w-28 h-1.5 bg-neutral-300/80 rounded-full overflow-hidden relative"
                            aria-hidden="true"
                        >
                            <div
                                className="h-full bg-[#9b2c2c] rounded-full transition-[width] duration-200 ease-out"
                                style={{ width: `${mobileProgressPct.toFixed(1)}%` }}
                            />
                        </div>
                    </div>
                </div>

                {/* Native Sticky Stacking Cards — 100% browser compositor thread, 0 frame drops */}
                <div className="relative px-4 pt-5 pb-8 flex flex-col gap-5">
                    {cards.map((card, idx) => (
                        <div
                            key={card.title || idx}
                            ref={(el) => {
                                mobileSentinelRefs.current[idx] = el;
                            }}
                            data-card-index={idx}
                            className="tss-mobile-card-slot sticky"
                            style={{
                                top: `${188 + Math.min(idx, 5) * 8}px`,
                                zIndex: 10 + idx,
                            }}
                        >
                            {renderCardContent(card, idx)}
                        </div>
                    ))}
                </div>

                {/* Bottom Indicator Hint */}
                <div className="px-4 pt-2 flex items-center justify-between text-[11px] text-neutral-500 font-medium">
                    <span>Scroll to explore capabilities</span>
                    <div className="flex items-center gap-1.5">
                        {cards.map((_, i) => (
                            <span
                                key={i}
                                className={`h-1.5 rounded-full transition-all duration-200 ${i === mobileActiveIndex
                                    ? "w-6 bg-[#9b2c2c]"
                                    : "w-1.5 bg-neutral-300"
                                    }`}
                                aria-hidden="true"
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* ── DESKTOP (>= 768px): 3D GSAP ScrollTrigger Stack ── */}
            <section
                ref={trackRef}
                className={`hidden md:block tss-track relative w-full ${className}`}
                style={{
                    ["--tss-cards" as string]: Math.max(1, totalCards),
                }}
            >
            {/* ── Sticky Stage: 100svh viewport pinned while track scrolls ── */}
            <div
                ref={stageRef}
                className="sticky top-0 h-[100svh] w-full overflow-hidden flex flex-col justify-between pt-20 sm:pt-24 pb-[56px] select-none bg-white"
            >
                {/* Subtle Ambient Background Texture */}
                <div
                    className="absolute inset-0 pointer-events-none opacity-[0.035]"
                    style={{
                        backgroundImage:
                            "radial-gradient(circle, #000 1px, transparent 1px)",
                        backgroundSize: "28px 28px",
                    }}
                    aria-hidden="true"
                />

                {/* ── Top Header Row (Eyebrow + Heading on left, Counter + Rail on right) ── */}
                <div className="relative z-[5] max-w-6xl w-full mx-auto px-4 sm:px-6 md:px-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4 shrink-0">
                    {/* Left: Eyebrow + Heading */}
                    <div className="max-w-xl">
                        {eyebrow && (
                            <div className="inline-block text-[#9b2c2c] text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.16em] mb-2">
                                {eyebrow}
                            </div>
                        )}
                        {heading && (
                            <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#1a1a1a] tracking-tight leading-tight">
                                {heading}
                            </h2>
                        )}
                    </div>

                    {/* Right: Counter "01 / 06" and Progress Rail */}
                    <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-2">
                        <div className="flex items-baseline font-mono text-2xl sm:text-3xl md:text-[34px] font-extrabold tracking-tight">
                            <span className="text-[#9b2c2c] transition-colors duration-200">
                                {currentFormatted}
                            </span>
                            <span className="text-neutral-400 font-normal text-base sm:text-lg mx-1.5">
                                /
                            </span>
                            <span className="text-neutral-400 text-base sm:text-lg">
                                {totalFormatted}
                            </span>
                        </div>

                        {/* Slim Progress Rail */}
                        <div
                            className="w-28 sm:w-36 h-1.5 bg-neutral-300/80 rounded-full overflow-hidden relative"
                            aria-hidden="true"
                        >
                            <div
                                ref={progressBarRef}
                                className="h-full bg-[#9b2c2c] rounded-full transition-[width] duration-75 ease-out"
                                style={{ width: "8%" }}
                            />
                        </div>
                    </div>
                </div>

                {/* ── Card 3D Stage (Cards live here) ── */}
                <div
                    className="tss-deck relative flex-1 w-full max-w-5xl mx-auto flex items-center justify-center px-4 sm:px-6 my-auto mt-3 sm:mt-[clamp(28px,6vh,64px)]"
                    style={{
                        perspective: "1400px",
                        perspectiveOrigin: "50% 65%",
                    }}
                >
                    {cards.map((card, idx) => (
                        <div
                            key={card.title || idx}
                            ref={(el) => {
                                cardRefs.current[idx] = el;
                            }}
                            className="tss-card absolute left-4 right-4 sm:left-6 sm:right-6 mx-auto w-auto max-w-[880px] h-[min(450px,calc(100%-24px))]"
                            style={{
                                transformOrigin: "50% 90%",
                                backfaceVisibility: "hidden",
                                willChange: "transform, opacity",
                            }}
                        >
                            {renderCardContent(card, idx)}
                        </div>
                    ))}
                </div>

                {/* ── Bottom Indicator Hint ── */}
                <div className="relative z-10 max-w-6xl w-full mx-auto px-4 sm:px-6 md:px-8 flex items-center justify-between text-[11px] sm:text-xs text-neutral-500 font-medium shrink-0 pt-2">
                    <span>Scroll to explore capabilities</span>
                    <div className="flex items-center gap-1.5">
                        {cards.map((_, i) => (
                            <span
                                key={i}
                                className={`h-1.5 rounded-full transition-all duration-200 ${i === activeIndex
                                    ? "w-6 bg-[#9b2c2c]"
                                    : "w-1.5 bg-neutral-300"
                                    }`}
                                aria-hidden="true"
                            />
                        ))}
                    </div>
                </div>
            </div>
            </section>

            <style>{`
        .tss-track {
          height: calc(var(--tss-cards, 6) * 100vh);
        }

        .tss-card {
          transform-style: preserve-3d;
        }

        @media (max-width: 767px) {
          .tss-mobile-card-slot {
            transform: translateZ(0);
            contain: layout paint;
          }

          .capability-card--solid,
          .capability-card-tag,
          .capability-card-icon {
            backdrop-filter: none !important;
            -webkit-backdrop-filter: none !important;
          }

          .capability-card--solid {
            background-image: linear-gradient(180deg, #e7edf1 0%, #dce4ea 100%);
            min-height: 292px;
            box-shadow:
              inset 0 1px 0 rgba(255, 255, 255, 0.9),
              0 10px 24px -14px rgba(15, 23, 42, 0.22);
          }

          .capability-card-tag {
            background: rgba(255, 255, 255, 0.92);
          }

          .capability-card-icon {
            background: rgba(255, 255, 255, 0.95);
          }
        }

        /* ==========================================================================
           Core Capabilities Unified Frosted Slate-Blue Texture (.capability-card--solid)
           Matches the site's shared --card-glass-* frosted slate-blue texture
           ========================================================================== */
        .capability-card--solid {
          background-color: var(--card-glass-bg-color, #dce4ea);
          background-image: var(--card-glass-bg-image, linear-gradient(180deg, #e7edf1 0%, #dce4ea 100%));
          background-repeat: repeat, no-repeat, no-repeat, no-repeat;
          background-size: 200px 200px, 100% 100%, 100% 100%, 100% 100%;
          backdrop-filter: var(--card-glass-blur, blur(18px));
          -webkit-backdrop-filter: var(--card-glass-blur, blur(18px));
          border: 1px solid var(--card-glass-border-color, rgba(155, 172, 184, 0.75));
          border-bottom: 2.5px solid var(--card-glass-border-bottom-color, rgba(125, 144, 158, 0.85));
          box-shadow:
            var(--card-glass-shadow, inset 0 1px 0 rgba(255, 255, 255, 0.9), 0 8px 20px rgba(15, 23, 42, 0.08)),
            0 28px 60px -24px rgba(15, 23, 42, 0.22);
          color: #1a1a1a;
          padding: 40px 46px 36px;
          display: grid;
          grid-template-columns: 1.15fr 1fr;
          grid-template-rows: auto 1fr auto;
          column-gap: 36px;
          overflow: hidden;
          height: 100%;
          border-radius: 22px;
          position: relative;
          box-sizing: border-box;
          transition: border-color 0.3s ease, box-shadow 0.3s ease;
        }

        /* Specular highlight toward top-left */
        .capability-card-highlight {
          position: absolute;
          inset: 0;
          border-radius: inherit;
          pointer-events: none;
          background: radial-gradient(90% 70% at 15% 0%, rgba(255, 255, 255, 0.5), transparent 60%);
          z-index: 1;
        }

        /* Slide Number in top-right */
        .capability-card-num {
          grid-column: 2;
          grid-row: 1;
          justify-self: end;
          font-family: var(--font-heading, "Sora", sans-serif);
          font-size: 15px;
          font-weight: 600;
          letter-spacing: 0.02em;
          color: #8a302f;
          z-index: 2;
          line-height: 1;
        }

        /* Top-Left Main Content */
        .capability-card-main {
          grid-column: 1;
          grid-row: 1 / 3;
          display: flex;
          flex-direction: column;
          z-index: 2;
          max-width: 520px;
        }

        /* Small uppercase label / kicker */
        .capability-card-kicker {
          font-family: var(--font-heading, "Sora", sans-serif);
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.14em;
          color: #8a302f;
          margin-bottom: 8px;
        }

        /* Heading: dark high-contrast ink */
        .capability-card-title {
          font-family: var(--font-heading, "Sora", sans-serif);
          font-weight: 700;
          font-size: clamp(24px, 2.7vw, 36px);
          letter-spacing: -0.03em;
          line-height: 1.1;
          color: #1a1a1a;
          margin: 0;
        }

        /* Description: muted slate-charcoal with WCAG AA contrast */
        .capability-card-desc {
          font-family: var(--font-body, "Inter", sans-serif);
          font-size: clamp(13px, 1.05vw, 14.5px);
          line-height: 1.65;
          color: #424852;
          margin-top: 14px;
          margin-bottom: 0;
        }

        /* Bottom-Left Meta */
        .capability-card-meta {
          grid-column: 1;
          grid-row: 3;
          align-self: end;
          z-index: 2;
          margin-top: 18px;
        }

        .capability-card-meta-label {
          display: block;
          font-size: 13px;
          font-weight: 700;
          color: #1a1a1a;
          font-family: var(--font-heading, "Sora", sans-serif);
          text-transform: uppercase;
          letter-spacing: 0.04em;
        }

        .capability-card-meta-sub {
          display: block;
          font-size: 11px;
          color: #595956;
          font-family: var(--font-body, "Inter", sans-serif);
          margin-top: 2px;
        }

        /* Bottom-Right Action Area: tags and crisp frosted icon box */
        .capability-card-action {
          grid-column: 2;
          grid-row: 2 / 4;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          align-items: flex-end;
          gap: 18px;
          z-index: 2;
        }

        .capability-card-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          justify-content: flex-end;
          max-width: 380px;
        }

        /* Tags: frosted white pills on light slate-blue texture */
        .capability-card-tag {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 6px 12px;
          border-radius: 9999px;
          font-size: 11.5px;
          font-weight: 600;
          background: rgba(255, 255, 255, 0.72);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          border: 1px solid rgba(155, 172, 184, 0.65);
          box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.9);
          color: #1a1a1a;
          letter-spacing: 0.01em;
          transition: background 0.2s ease, border-color 0.2s ease;
        }

        .capability-card-tag:hover {
          background: rgba(255, 255, 255, 0.92);
          border-color: rgba(138, 48, 47, 0.4);
        }

        .capability-card-tag-dot {
          width: 5px;
          height: 5px;
          border-radius: 9999px;
          background: #8a302f;
          flex-shrink: 0;
        }

        /* Icon Box: frosted white container with crimson icon */
        .capability-card-icon {
          width: 52px;
          height: 52px;
          border-radius: 16px;
          background: rgba(255, 255, 255, 0.86);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border: 1px solid rgba(138, 48, 47, 0.22);
          color: #8a302f;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.95),
            0 8px 18px -4px rgba(15, 23, 42, 0.12);
          flex-shrink: 0;
        }

        .capability-card-icon svg {
          width: 24px;
          height: 24px;
          stroke: #8a302f;
        }

        /* Keep light ink overrides only when no background photo is active */
        .capability-card--solid.has-bg-image .capability-card-num,
        .capability-card--solid.has-bg-image .capability-card-kicker,
        .capability-card--solid.has-bg-image .capability-card-title,
        .capability-card--solid.has-bg-image .capability-card-desc,
        .capability-card--solid.has-bg-image .capability-card-meta-label,
        .capability-card--solid.has-bg-image .capability-card-meta-sub {
          color: #ffffff;
        }

        /* Responsive: Tablet and Mobile adjustments */
        @media (max-width: 767px) {
          .capability-card--solid {
            grid-template-columns: 1fr;
            grid-template-rows: auto auto auto auto;
            padding: 24px 20px 20px;
            column-gap: 0;
            row-gap: 12px;
            border-radius: 20px;
          }

          .capability-card-num {
            position: absolute;
            top: 22px;
            right: 20px;
            grid-column: 1;
            grid-row: 1;
          }

          .capability-card-main {
            grid-column: 1;
            grid-row: 1;
            max-width: calc(100% - 44px);
          }

          .capability-card-title {
            font-size: 20px;
            line-height: 1.15;
          }

          .capability-card-desc {
            font-size: 12px;
            line-height: 1.55;
            margin-top: 8px;
            display: -webkit-box;
            -webkit-line-clamp: 3;
            -webkit-box-orient: vertical;
            overflow: hidden;
          }

          .capability-card-action {
            grid-column: 1;
            grid-row: 2;
            flex-direction: row;
            align-items: center;
            justify-content: space-between;
            gap: 10px;
            margin-top: 2px;
          }

          .capability-card-tags {
            justify-content: flex-start;
            max-width: 100%;
            gap: 6px;
          }

          .capability-card-tag {
            padding: 4px 9px;
            font-size: 10.5px;
          }

          .capability-card-icon {
            width: 38px;
            height: 38px;
            border-radius: 12px;
          }

          .capability-card-icon svg {
            width: 18px;
            height: 18px;
          }

          .capability-card-meta {
            grid-column: 1;
            grid-row: 3;
            margin-top: 2px;
          }

          .capability-card-meta-label {
            font-size: 11px;
          }

          .capability-card-meta-sub {
            font-size: 9.5px;
          }
        }
      `}</style>
        </>
    );
}

export default TiltStackScroll;
