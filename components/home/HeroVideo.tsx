"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { useHeroPeek } from "./HeroPeekContext";

export const AUTO_RESTART_MS = 3000;
const RESTART_FADE_S = 0.6;

export interface HeroVideoProps {
  desktopSrc?: string;
  mobileSrc?: string;
  desktopPoster?: string;
  mobilePoster?: string;
}

type VideoMode = "desktop" | "mobile";
type PosterOnlyReason = "none" | "data-saver" | "fallback";

interface NetworkInformationLike {
  saveData?: boolean;
  effectiveType?: string;
}

const MOBILE_MEDIA_QUERY = "(max-width: 767px) and (orientation: portrait)";
const DESKTOP_VIDEO_SRC = "/videos/texas-hero-desktop.mp4?v=7";
const MOBILE_VIDEO_SRC = "/videos/texas-hero-mobile.mp4?v=2";
const DESKTOP_POSTER_SRC = "/videos/texas-hero-desktop-poster.jpg?v=5";
const MOBILE_POSTER_SRC = "/videos/texas-hero-mobile-poster.jpg?v=2";

const DATA_SAVER_PEEK_DELAY_MS = 2000;
const FALLBACK_PEEK_DELAY_MS = 3000;
const AUTOPLAY_CHECK_DELAY_MS = 1800;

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

const ctaActionsVariants: Variants = {
  hidden: (reduced: boolean) => ({
    opacity: 0,
    y: reduced ? 0 : 12,
    transition: reduced
      ? { duration: 0 }
      : { duration: RESTART_FADE_S, ease: [0.4, 0, 0.2, 1] },
  }),
  visible: (reduced: boolean) => ({
    opacity: 1,
    y: 0,
    transition: reduced
      ? { duration: 0 }
      : { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function HeroVideo({
  desktopSrc = DESKTOP_VIDEO_SRC,
  mobileSrc = MOBILE_VIDEO_SRC,
  desktopPoster = DESKTOP_POSTER_SRC,
  mobilePoster = MOBILE_POSTER_SRC,
}: HeroVideoProps) {
  const {
    phase,
    isAtPeek,
    isReducedMotion,
    heroCtaVisible,
    enterPeek,
    startRestart,
    resetForMediaSwap,
  } = useHeroPeek();

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const lineFillRef = useRef<HTMLSpanElement | null>(null);
  const currentModeRef = useRef<VideoMode | null>(null);
  const phaseRef = useRef(phase);
  const hasPlayedRef = useRef(false);
  const pausedByVisibilityRef = useRef(false);
  const needsSourceLoadRef = useRef(false);
  const fallbackTimerRef = useRef<number | null>(null);

  // Elapsed milliseconds tracked across hover/visibility pause within a single peek cycle
  const fillElapsedMsRef = useRef(0);
  const fillLastTickRef = useRef<number | null>(null);

  // Initial SSR & hydration state stays null so only the responsive <picture> poster renders
  // and neither video downloads until matchMedia resolves the active breakpoint on mount.
  const [mode, setMode] = useState<VideoMode | null>(null);
  const [posterOnlyReason, setPosterOnlyReason] = useState<PosterOnlyReason>("none");
  const [cycleKey, setCycleKey] = useState(0);
  const [isUserPaused, setIsUserPaused] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState(false);

  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);

  // Track browser tab visibility for pausing both active playback and the auto-restart bar
  useEffect(() => {
    if (typeof document === "undefined") return;
    setIsTabHidden(document.hidden);
    const onVisibilityChange = () => {
      setIsTabHidden(document.hidden);
    };
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  // Resolve breakpoint on mount and listen to matchMedia changes (resize / orientation swap)
  useEffect(() => {
    if (typeof window === "undefined") return;

    const mq = window.matchMedia(MOBILE_MEDIA_QUERY);
    const resolvePosterReason = (): PosterOnlyReason =>
      isConstrainedConnection() ? "data-saver" : "none";

    const initialMode: VideoMode = mq.matches ? "mobile" : "desktop";
    currentModeRef.current = initialMode;
    setPosterOnlyReason(resolvePosterReason());
    setMode(initialMode);

    const handleMediaChange = (ev: MediaQueryListEvent) => {
      const nextMode: VideoMode = ev.matches ? "mobile" : "desktop";
      if (currentModeRef.current === nextMode) return;

      currentModeRef.current = nextMode;
      hasPlayedRef.current = false;
      pausedByVisibilityRef.current = false;
      needsSourceLoadRef.current = true;
      fillElapsedMsRef.current = 0;
      fillLastTickRef.current = null;
      setIsUserPaused(false);
      setCycleKey((k) => k + 1);

      if (fallbackTimerRef.current !== null) {
        window.clearTimeout(fallbackTimerRef.current);
        fallbackTimerRef.current = null;
      }

      resetForMediaSwap();
      setPosterOnlyReason(resolvePosterReason());
      setMode(nextMode);
    };

    mq.addEventListener("change", handleMediaChange);
    return () => {
      mq.removeEventListener("change", handleMediaChange);
    };
  }, [resetForMediaSwap]);

  // Video playback & fallback controller keyed strictly to active video playing phase
  useEffect(() => {
    if (mode === null) return;

    let cancelled = false;
    const clearFallbackTimer = () => {
      if (fallbackTimerRef.current !== null) {
        window.clearTimeout(fallbackTimerRef.current);
        fallbackTimerRef.current = null;
      }
    };

    const scheduleFallbackPeek = (delayMs: number) => {
      clearFallbackTimer();
      fallbackTimerRef.current = window.setTimeout(() => {
        fallbackTimerRef.current = null;
        if (!cancelled) enterPeek();
      }, delayMs);
    };

    if (posterOnlyReason === "data-saver" || isConstrainedConnection()) {
      setPosterOnlyReason("data-saver");
      scheduleFallbackPeek(DATA_SAVER_PEEK_DELAY_MS);
      return () => {
        cancelled = true;
        clearFallbackTimer();
      };
    }

    if (posterOnlyReason === "fallback") {
      scheduleFallbackPeek(FALLBACK_PEEK_DELAY_MS);
      return () => {
        cancelled = true;
        clearFallbackTimer();
      };
    }

    const video = videoRef.current;
    if (!video || phase !== "playing") return;

    video.defaultMuted = true;
    video.muted = true;

    const isSwap = needsSourceLoadRef.current;
    if (isSwap) {
      needsSourceLoadRef.current = false;
      try {
        video.pause();
        video.load();
      } catch {
        // Ignore load errors before metadata arrives
      }
    }

    try {
      video.currentTime = 0;
    } catch {
      // Ignore seek errors before metadata is ready
    }

    hasPlayedRef.current = false;

    const attemptPlay = () => {
      if (cancelled || document.hidden || phaseRef.current !== "playing") return;
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          if (!cancelled && !document.hidden && phaseRef.current === "playing") {
            setPosterOnlyReason("fallback");
            scheduleFallbackPeek(FALLBACK_PEEK_DELAY_MS);
          }
        });
      }
    };

    const autoplayWatchTimer = window.setTimeout(() => {
      if (
        !cancelled &&
        !document.hidden &&
        !hasPlayedRef.current &&
        phaseRef.current === "playing" &&
        video.paused
      ) {
        setPosterOnlyReason("fallback");
        scheduleFallbackPeek(FALLBACK_PEEK_DELAY_MS);
      }
    }, AUTOPLAY_CHECK_DELAY_MS);

    if (!document.hidden) {
      attemptPlay();
    } else {
      pausedByVisibilityRef.current = true;
    }

    return () => {
      cancelled = true;
      window.clearTimeout(autoplayWatchTimer);
      clearFallbackTimer();
    };
  }, [mode, phase, posterOnlyReason, enterPeek]);

  // Pause active video on tab hide and resume where left off when tab returns
  useEffect(() => {
    const video = videoRef.current;
    if (!video || phase !== "playing" || posterOnlyReason !== "none") return;

    if (isTabHidden) {
      if (!video.paused && !video.ended) {
        pausedByVisibilityRef.current = true;
        video.pause();
      }
    } else if (pausedByVisibilityRef.current && !video.ended) {
      pausedByVisibilityRef.current = false;
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          if (phaseRef.current === "playing") {
            setPosterOnlyReason("fallback");
          }
        });
      }
    }
  }, [isTabHidden, phase, posterOnlyReason]);

  const isPosterOnly = posterOnlyReason !== "none";
  const shouldRunRestartBar = isAtPeek && !isPosterOnly;
  const isRestartBarPaused = isUserPaused || isTabHidden;

  // Reset line cleanly to 0% whenever entering (or leaving) `[phase, isAtPeek]`
  useEffect(() => {
    fillElapsedMsRef.current = 0;
    fillLastTickRef.current = null;
    setIsUserPaused(false);

    if (phase === "peek" && isAtPeek && !isPosterOnly) {
      setCycleKey((k) => k + 1);
    } else if (lineFillRef.current) {
      lineFillRef.current.style.transform = "scaleX(0)";
    }
  }, [phase, isAtPeek, isPosterOnly]);

  // Single linear rAF timeline driving loading bar scaleX(0 -> 1) from fresh cycleKey mount
  useEffect(() => {
    if (!shouldRunRestartBar) {
      fillLastTickRef.current = null;
      return;
    }

    if (isRestartBarPaused) {
      fillLastTickRef.current = null;
      return;
    }

    let rafId = 0;
    const step = (now: number) => {
      if (fillLastTickRef.current === null) {
        fillLastTickRef.current = now;
      } else {
        fillElapsedMsRef.current = Math.min(
          AUTO_RESTART_MS,
          fillElapsedMsRef.current + (now - fillLastTickRef.current)
        );
        fillLastTickRef.current = now;
      }

      const progress = Math.min(1, fillElapsedMsRef.current / AUTO_RESTART_MS);
      if (lineFillRef.current) {
        lineFillRef.current.style.transform = `scaleX(${progress})`;
      }

      if (fillElapsedMsRef.current >= AUTO_RESTART_MS) {
        fillLastTickRef.current = null;
        startRestart();
        return;
      }

      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);

    return () => {
      window.cancelAnimationFrame(rafId);
      fillLastTickRef.current = null;
    };
  }, [shouldRunRestartBar, isRestartBarPaused, cycleKey, startRestart]);

  const handlePlaying = () => {
    hasPlayedRef.current = true;
    pausedByVisibilityRef.current = false;
    if (fallbackTimerRef.current !== null) {
      window.clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
  };

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (video && video.currentTime > 0.15) {
      hasPlayedRef.current = true;
    }
  };

  const handleEnded = () => {
    pausedByVisibilityRef.current = false;
    enterPeek();
  };

  const handleError = () => {
    setPosterOnlyReason("fallback");
    if (fallbackTimerRef.current === null) {
      fallbackTimerRef.current = window.setTimeout(() => {
        fallbackTimerRef.current = null;
        enterPeek();
      }, FALLBACK_PEEK_DELAY_MS);
    }
  };

  const activeSrc = mode === "mobile" ? mobileSrc : mode === "desktop" ? desktopSrc : undefined;
  const activePoster = mode === "mobile" ? mobilePoster : desktopPoster;
  const activePreload = mode === "mobile" ? "metadata" : "auto";
  const ctaAnimateState = heroCtaVisible ? "visible" : "hidden";

  return (
    <section
      id="hero"
      aria-label="Texas Technical Services Showcase"
      className="hero-video-section"
      data-video-mode={mode ?? "ssr"}
      data-hero-phase={phase}
      data-at-peek={isAtPeek ? "true" : "false"}
      data-cycle-key={cycleKey}
      data-restart-paused={isRestartBarPaused ? "true" : "false"}
    >
      {/* Responsive <picture> poster prevents hydration mismatch or flash before JS sets video src */}
      <picture className="hero-video-poster-picture">
        <source media={MOBILE_MEDIA_QUERY} srcSet={mobilePoster} />
        <img
          src={desktopPoster}
          alt="Texas Technical Services — Complete Automation, Metering, Instrumentation, and Digitalization Solutions"
          className="hero-video-poster"
          fetchPriority="high"
        />
      </picture>

      {/* Single <video> element mounted only once the active breakpoint is resolved (never loads both files) */}
      {mode !== null && !isPosterOnly && activeSrc && (
        <video
          ref={videoRef}
          src={activeSrc}
          poster={activePoster}
          autoPlay
          muted
          playsInline
          preload={activePreload}
          aria-hidden="true"
          onPlaying={handlePlaying}
          onTimeUpdate={handleTimeUpdate}
          onEnded={handleEnded}
          onError={handleError}
          className="hero-video-media"
        />
      )}

      {/* Subtle dark bottom gradient keeps tagline & CTA buttons legible */}
      <div className="hero-video-scrim" aria-hidden="true" />

      {/* Overlaid Tagline, Auto-Restart Loading Line & CTA Buttons */}
      <div
        className={`hero-video-overlay ${heroCtaVisible ? "is-visible" : ""} ${
          isPosterOnly ? "is-fallback" : ""
        }`}
      >
        <div className="hero-video-content">
          <p className="hero-video-tagline">
            Complete Automation &bull; Metering &bull; Instrumentation &bull; Digitalization Solutions.
          </p>

          {/* Thin loading track directly under tagline; key={cycleKey} guarantees 0 -> 100% restart on every return */}
          <div
            className={`hero-restart-track ${shouldRunRestartBar ? "is-active" : ""}`}
            aria-hidden="true"
          >
            <span key={cycleKey} ref={lineFillRef} className="hero-restart-fill" />
          </div>

          <motion.div
            className="hero-video-actions"
            initial={false}
            animate={ctaAnimateState}
            custom={isReducedMotion}
            variants={ctaActionsVariants}
            style={{ pointerEvents: heroCtaVisible ? "auto" : "none" }}
            onMouseEnter={() => setIsUserPaused(true)}
            onMouseLeave={() => setIsUserPaused(false)}
            onFocusCapture={() => setIsUserPaused(true)}
            onBlurCapture={() => setIsUserPaused(false)}
            onTouchStart={() => setIsUserPaused(true)}
            onTouchEnd={() => setIsUserPaused(false)}
            onTouchCancel={() => setIsUserPaused(false)}
          >
            <Link
              href="/contacts/"
              className="btn btn-primary hero-video-btn-primary"
              id="hero-end-btn-contact"
            >
              <span>Contact Us</span>
              <span className="hero-btn-arrow" aria-hidden="true">
                &rarr;
              </span>
            </Link>
            <Link
              href="/services/"
              className="hero-video-btn-secondary"
              id="hero-end-btn-services"
            >
              <span>OUR SERVICES</span>
              <span aria-hidden="true">&rsaquo;</span>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
