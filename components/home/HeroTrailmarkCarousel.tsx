"use client";

import React, { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

type Slide = {
  id: string;
  index: string;
  label: string;
  title: string;
  subtitle: string;
  video: string;
  poster: string;
  mobileVideo?: string;
  mobilePoster?: string;
  href: string;
  cta: string;
};

const SLIDES: Slide[] = [
  {
    id: "turnkey",
    index: "01",
    label: "TTSC Overview",
    title: "Precision Engineering Across the Gulf",
    subtitle:
      "Turnkey custody metering, PLC/SCADA automation, and certified inspection across Kuwait, UAE, and the GCC since 2008.",
    video: "/videos/texas-hero-desktop.mp4?v=5",
    poster: "/videos/texas-hero-desktop-poster.jpg?v=5",
    mobileVideo: "/videos/texas-hero-mobile.mp4?v=2",
    mobilePoster: "/videos/texas-hero-mobile-poster.jpg?v=2",
    href: "/about-us/",
    cta: "About Texas Technical Services",
  },
  {
    id: "metering",
    index: "02",
    label: "Flow Measurement",
    title: "Custody Transfer & Flow Metering",
    subtitle:
      "API MPMS & OIML compliant ultrasonic, Coriolis, and bi-directional prover skid packages engineered for fiscal accuracy.",
    video: "/videos/flow-measurement.mp4",
    poster: "/videos/flow-measurement.jpg",
    href: "/service/flow-measurement-solutions/",
    cta: "Explore Flow Measurement",
  },
  {
    id: "automation",
    index: "03",
    label: "Automation",
    title: "PLC, SCADA & Safety Systems",
    subtitle:
      "Redundant process control architectures, Mitsubishi Electric & ICONICS SCADA integration, and SIL-3 safety systems.",
    video: "/videos/industrial-automation.mp4",
    poster: "/videos/industrial-automation.jpg",
    href: "/service/industrial-automation/",
    cta: "Explore Industrial Automation",
  },
  {
    id: "inspection",
    index: "04",
    label: "NDT & Testing",
    title: "Inspection & Non-Destructive Testing",
    subtitle:
      "UASL-accredited UT, PAUT, radiographic, magnetic particle, and metallurgical PMI verification for critical assets.",
    video: "/videos/inspection-testing.mp4",
    poster: "/videos/inspection-testing.jpg",
    href: "/service/inspection-testing/",
    cta: "Explore Inspection & Testing",
  },
];

const SLIDE_DURATION_MS = 7500;
const MOBILE_MEDIA_QUERY = "(max-width: 767px) and (orientation: portrait)";
const REDUCED_MEDIA_QUERY = "(prefers-reduced-motion: reduce)";

interface NetworkInformationLike {
  saveData?: boolean;
  effectiveType?: string;
}

function isConstrainedConnection(): boolean {
  if (typeof navigator === "undefined") return false;
  const nav = navigator as Navigator & {
    connection?: NetworkInformationLike;
    mozConnection?: NetworkInformationLike;
    webkitConnection?: NetworkInformationLike;
  };
  const conn = nav.connection || nav.mozConnection || nav.webkitConnection;
  if (!conn) return false;
  if (conn.saveData === true) return true;
  const effective = conn.effectiveType?.toLowerCase();
  return effective === "2g" || effective === "slow-2g";
}

const subscribeMobile = (cb: () => void) => {
  const mq = window.matchMedia(MOBILE_MEDIA_QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

const subscribeReduced = (cb: () => void) => {
  const mq = window.matchMedia(REDUCED_MEDIA_QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

const subscribeVisibility = (cb: () => void) => {
  document.addEventListener("visibilitychange", cb);
  return () => document.removeEventListener("visibilitychange", cb);
};

const subscribeNoop = () => () => {};

export default function HeroTrailmarkCarousel() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [videoFallback, setVideoFallback] = useState(false);

  const progressFillRef = useRef<HTMLSpanElement | null>(null);
  const elapsedRef = useRef(0);
  const lastTickRef = useRef<number | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  const isMobile = useSyncExternalStore(
    subscribeMobile,
    () => window.matchMedia(MOBILE_MEDIA_QUERY).matches,
    () => false,
  );
  const isReducedMotion = useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia(REDUCED_MEDIA_QUERY).matches,
    () => false,
  );
  const isDataSaver = useSyncExternalStore(
    subscribeNoop,
    () => isConstrainedConnection(),
    () => false,
  );
  const isTabHidden = useSyncExternalStore(
    subscribeVisibility,
    () => document.hidden,
    () => false,
  );

  const goTo = useCallback((idx: number) => {
    elapsedRef.current = 0;
    lastTickRef.current = null;
    if (progressFillRef.current) {
      progressFillRef.current.style.transform = "scaleX(0)";
    }
    setActive((idx + SLIDES.length) % SLIDES.length);
  }, []);

  const nextSlide = useCallback(() => {
    goTo(active + 1);
  }, [active, goTo]);

  const prevSlide = useCallback(() => {
    goTo(active - 1);
  }, [active, goTo]);

  // Autoplay slide progress bar driven by rAF
  useEffect(() => {
    if (paused || isTabHidden || isReducedMotion) {
      lastTickRef.current = null;
      return;
    }

    let raf = 0;
    const step = (now: number) => {
      if (lastTickRef.current === null) {
        lastTickRef.current = now;
      } else {
        elapsedRef.current = Math.min(
          SLIDE_DURATION_MS,
          elapsedRef.current + (now - lastTickRef.current),
        );
        lastTickRef.current = now;
      }

      const ratio = elapsedRef.current / SLIDE_DURATION_MS;
      if (progressFillRef.current) {
        progressFillRef.current.style.transform = `scaleX(${ratio})`;
      }

      if (elapsedRef.current >= SLIDE_DURATION_MS) {
        goTo(active + 1);
        return;
      }

      raf = window.requestAnimationFrame(step);
    };

    raf = window.requestAnimationFrame(step);
    return () => {
      window.cancelAnimationFrame(raf);
      lastTickRef.current = null;
    };
  }, [active, paused, isTabHidden, isReducedMotion, goTo]);

  const slide = SLIDES[active];
  const activeVideo = isMobile && slide.mobileVideo ? slide.mobileVideo : slide.video;
  const activePoster = isMobile && slide.mobilePoster ? slide.mobilePoster : slide.poster;
  const isPosterOnly = isDataSaver || videoFallback;

  return (
    <section
      id="hero"
      aria-roledescription="carousel"
      aria-label="Texas Technical Services Engineering Showcase"
      className="relative z-10 h-[112svh] w-full bg-[#06080d]"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") nextSlide();
        if (e.key === "ArrowLeft") prevSlide();
      }}
      onTouchStart={(e) => {
        touchStartXRef.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchStartXRef.current === null) return;
        const dx = (e.changedTouches[0]?.clientX ?? 0) - touchStartXRef.current;
        touchStartXRef.current = null;
        if (Math.abs(dx) > 45) {
          if (dx < 0) nextSlide();
          else prevSlide();
        }
      }}
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-[#06080d]">
        {/* Expanding Full-Bleed Video Slides */}
        <AnimatePresence mode="sync" initial={false}>
          <motion.div
            key={slide.id}
            initial={
              isReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 1.07, clipPath: "inset(5% 5% 5% 5% round 18px)" }
            }
            animate={
              isReducedMotion
                ? { opacity: 1 }
                : { opacity: 1, scale: 1, clipPath: "inset(0% 0% 0% 0% round 0px)" }
            }
            exit={{ opacity: 0 }}
            transition={{
              duration: isReducedMotion ? 0.25 : 0.78,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute inset-0"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={activePoster}
              alt={slide.title}
              className="h-full w-full object-cover"
              fetchPriority="high"
            />
            {!isPosterOnly && (
              <video
                key={activeVideo}
                src={activeVideo}
                poster={activePoster}
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                aria-hidden="true"
                onError={() => setVideoFallback(true)}
                className="absolute inset-0 h-full w-full object-cover"
              />
            )}
          </motion.div>
        </AnimatePresence>

        {/* Cinematic directional gradient scrim for editorial legibility */}
        <div
          className="pointer-events-none absolute inset-0 z-10"
          style={{
            background:
              "linear-gradient(12deg, rgba(5,8,13,0.9) 0%, rgba(5,8,13,0.56) 38%, rgba(5,8,13,0.18) 72%, rgba(5,8,13,0.34) 100%)",
          }}
          aria-hidden="true"
        />

        {/* Editorial Left-Hand Caption Block */}
        <div className="pointer-events-none absolute inset-x-0 bottom-[184px] z-20 px-5 sm:px-8 lg:bottom-[88px] lg:px-14">
          <div className="max-w-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.id}
                initial={isReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={isReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="mb-3 flex items-center gap-3">
                  <span className="h-[2px] w-7 bg-[#9b1a1a]" aria-hidden="true" />
                  <span className="font-mono text-[11px] font-semibold tracking-[0.22em] text-white/70 uppercase">
                    {slide.index} &middot; {slide.label}
                  </span>
                </div>

                <h1 className="font-heading text-[clamp(2rem,4.4vw,3.9rem)] leading-[1.03] font-bold tracking-[-0.035em] text-white text-balance">
                  {slide.title}
                </h1>

                <p className="mt-3.5 max-w-xl font-body text-[14px] leading-[1.6] text-white/75 sm:text-[15.5px]">
                  {slide.subtitle}
                </p>

                <div className="pointer-events-auto mt-6 inline-flex items-center gap-6">
                  <Link
                    href={slide.href}
                    className="group inline-flex items-center gap-2 border-b border-[#9b1a1a] pb-1 font-body text-[12.5px] font-semibold tracking-[0.14em] text-[#f4d3d3] uppercase transition-colors hover:border-[#e7212b] hover:text-white"
                  >
                    <span>{slide.cta}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/contacts/"
                    className="hidden border-b border-white/25 pb-1 font-body text-[12.5px] font-semibold tracking-[0.14em] text-white/70 uppercase transition-colors hover:border-white hover:text-white sm:inline-flex"
                  >
                    Discuss a Project
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Trailmark-Style Interactive Thumbnail Strip + Arrow Controls */}
        <div
          className="absolute right-5 bottom-[74px] left-5 z-20 flex flex-col gap-3 sm:left-auto sm:right-24 lg:bottom-6"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
        >
          {/* Arrow controls + counter */}
          <div className="flex items-center justify-between gap-3 sm:justify-end">
            <span className="font-mono text-[11px] font-semibold tracking-[0.18em] text-white/55">
              {slide.index} / {String(SLIDES.length).padStart(2, "0")}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous engineering showcase"
                className="tap-target-44 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#0b0f17]/75 text-white/80 backdrop-blur-md transition-colors hover:border-white/40 hover:text-white active:scale-95 focus-visible:outline-2 focus-visible:outline-white"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next engineering showcase"
                className="tap-target-44 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#0b0f17]/75 text-white/80 backdrop-blur-md transition-colors hover:border-white/40 hover:text-white active:scale-95 focus-visible:outline-2 focus-visible:outline-white"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Thumbnail switcher cards */}
          <div className="grid grid-cols-4 gap-2 sm:flex sm:items-center sm:gap-2.5">
            {SLIDES.map((item, i) => {
              const isActive = i === active;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`Show ${item.label}`}
                  aria-current={isActive ? "true" : undefined}
                  className={`group relative h-14 cursor-pointer overflow-hidden rounded-lg border text-left transition-all duration-300 focus-visible:outline-2 focus-visible:outline-white sm:h-[68px] sm:w-[132px] ${
                    isActive
                      ? "border-white/65 shadow-[0_10px_28px_rgba(0,0,0,0.55)]"
                      : "border-white/15 opacity-60 hover:border-white/40 hover:opacity-95"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.poster}
                    alt=""
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute inset-x-2 bottom-1.5 flex items-baseline justify-between gap-1">
                    <span className="truncate font-body text-[10px] font-semibold tracking-wide text-white sm:text-[11px]">
                      {item.label}
                    </span>
                    <span className="hidden font-mono text-[9.5px] text-white/60 sm:inline">
                      {item.index}
                    </span>
                  </div>

                  {/* Active slide progress hairline */}
                  {isActive && (
                    <span
                      className="absolute inset-x-0 bottom-0 h-[2.5px] bg-white/25"
                      aria-hidden="true"
                    >
                      <span
                        ref={progressFillRef}
                        className="block h-full w-full origin-left bg-[#b92828]"
                        style={{ transform: "scaleX(0)" }}
                      />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
