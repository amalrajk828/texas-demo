"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { useHeroPeek } from "./HeroPeekContext";

export const AUTO_RESTART_MS = 1500;
const RESTART_FADE_S = 0.6;

export interface HeroVideoOriginalProps {
  desktopSrc?: string;
  tabletSrc?: string;
  mobileSrc?: string;
  desktopPoster?: string;
  tabletPoster?: string;
  mobilePoster?: string;
}

type VideoMode = "desktop" | "tablet" | "mobile";

interface NetworkInformationLike {
  saveData?: boolean;
  effectiveType?: string;
}

const MOBILE_MEDIA_QUERY = "(max-width: 767px) and (orientation: portrait)";
const TABLET_MEDIA_QUERY =
  "(min-width: 768px) and (max-width: 1366px) and (max-aspect-ratio: 29/20)";
const DESKTOP_VIDEO_SRC = "/videos/texas-hero-desktop-before.mp4?v=14";
const TABLET_VIDEO_SRC = "/videos/texas-hero-ipad.mp4?v=4";
const MOBILE_VIDEO_SRC = "/videos/texas-hero-mobile.mp4?v=5";
const DESKTOP_POSTER_SRC = "/videos/texas-hero-desktop-poster.jpg?v=10";
const TABLET_POSTER_SRC = "/videos/texas-hero-ipad-poster.jpg?v=5";
const MOBILE_POSTER_SRC = "/videos/texas-hero-mobile-poster.jpg?v=4";

const DATA_SAVER_PEEK_DELAY_MS = 2000;
const FALLBACK_PEEK_DELAY_MS = 3000;
const AUTOPLAY_CHECK_DELAY_MS = 3000;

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

const subscribeVideoMode = (cb: () => void) => {
  const mobileMq = window.matchMedia(MOBILE_MEDIA_QUERY);
  const tabletMq = window.matchMedia(TABLET_MEDIA_QUERY);
  mobileMq.addEventListener("change", cb);
  tabletMq.addEventListener("change", cb);
  return () => {
    mobileMq.removeEventListener("change", cb);
    tabletMq.removeEventListener("change", cb);
  };
};

function resolveVideoMode(): VideoMode {
  if (window.matchMedia(MOBILE_MEDIA_QUERY).matches) return "mobile";
  if (window.matchMedia(TABLET_MEDIA_QUERY).matches) return "tablet";
  return "desktop";
}

const subscribeVisibility = (cb: () => void) => {
  document.addEventListener("visibilitychange", cb);
  return () => document.removeEventListener("visibilitychange", cb);
};

const subscribeNoop = () => () => {};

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

export default function HeroVideoOriginal({
  desktopSrc = DESKTOP_VIDEO_SRC,
  tabletSrc = TABLET_VIDEO_SRC,
  mobileSrc = MOBILE_VIDEO_SRC,
  desktopPoster = DESKTOP_POSTER_SRC,
  tabletPoster = TABLET_POSTER_SRC,
  mobilePoster = MOBILE_POSTER_SRC,
}: HeroVideoOriginalProps) {
  const {
    phase,
    isNearTop,
    isAtPeek,
    isReducedMotion,
    heroCtaVisible,
    restartCount,
    enterPeek,
    startPlayFromLoading,
    startRestart,
    resetForMediaSwap,
  } = useHeroPeek();

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const lineFillRef = useRef<HTMLSpanElement | null>(null);
  const prevModeRef = useRef<VideoMode | null>(null);
  const phaseRef = useRef(phase);
  const hasPlayedRef = useRef(false);
  const pausedByVisibilityRef = useRef(false);
  const needsSourceLoadRef = useRef(false);
  const fallbackTimerRef = useRef<number | null>(null);

  const fillElapsedMsRef = useRef(0);
  const fillLastTickRef = useRef<number | null>(null);

  const mode = useSyncExternalStore<VideoMode | null>(
    subscribeVideoMode,
    resolveVideoMode,
    () => null,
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

  const [fallbackMode, setFallbackMode] = useState(false);
  const [cycleKey, setCycleKey] = useState(0);
  const [isUserPaused, setIsUserPaused] = useState(false);
  const [shouldMountVideo, setShouldMountVideo] = useState(false);
  const [isVideoReadyToShow, setIsVideoReadyToShow] = useState(false);

  const isPosterOnly = isDataSaver || fallbackMode;

  // Let initial paint + hero splash poster commit before attaching/fetching heavy hero MP4s
  useEffect(() => {
    if (mode === null || isDataSaver) return;
    if (shouldMountVideo) return;

    let timerId: number | null = null;
    let rafId = 0;

    const enableVideo = () => {
      rafId = window.requestAnimationFrame(() => {
        setShouldMountVideo(true);
      });
    };

    if (document.readyState === "complete") {
      timerId = window.setTimeout(enableVideo, 120);
    } else {
      const onLoad = () => {
        timerId = window.setTimeout(enableVideo, 120);
      };
      window.addEventListener("load", onLoad, { once: true });
      // Cap deferral at 700ms so fast connections still start playing promptly
      timerId = window.setTimeout(enableVideo, 700);
      return () => {
        window.removeEventListener("load", onLoad);
        if (timerId !== null) window.clearTimeout(timerId);
        if (rafId) window.cancelAnimationFrame(rafId);
      };
    }

    return () => {
      if (timerId !== null) window.clearTimeout(timerId);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [mode, isDataSaver, shouldMountVideo]);

  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);

  // Clear fallback / cycle state when Home is clicked while already on "/"
  useEffect(() => {
    if (typeof window === "undefined") return;
    const onHomeRestart = () => {
      setFallbackMode(false);
      setShouldMountVideo(true);
      setCycleKey((k) => k + 1);
    };
    window.addEventListener("tts:home-restart", onHomeRestart);
    return () => {
      window.removeEventListener("tts:home-restart", onHomeRestart);
    };
  }, []);

  // Handle breakpoint swap (desktop <-> mobile)
  useEffect(() => {
    if (mode === null) return;
    if (prevModeRef.current === null) {
      prevModeRef.current = mode;
      return;
    }
    if (prevModeRef.current === mode) return;

    prevModeRef.current = mode;
    hasPlayedRef.current = false;
    setIsVideoReadyToShow(false);
    pausedByVisibilityRef.current = false;
    needsSourceLoadRef.current = true;
    fillElapsedMsRef.current = 0;
    fillLastTickRef.current = null;
    if (fallbackTimerRef.current !== null) {
      window.clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
    resetForMediaSwap();
  }, [mode, resetForMediaSwap]);

  // Video playback & fallback controller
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

    if (isDataSaver) {
      scheduleFallbackPeek(DATA_SAVER_PEEK_DELAY_MS);
      return () => {
        cancelled = true;
        clearFallbackTimer();
      };
    }

    if (fallbackMode) {
      scheduleFallbackPeek(FALLBACK_PEEK_DELAY_MS);
      return () => {
        cancelled = true;
        clearFallbackTimer();
      };
    }

    if (!shouldMountVideo) return;

    const video = videoRef.current;
    if (!video) return;

    if (phase === "loading") {
      if (needsSourceLoadRef.current) {
        needsSourceLoadRef.current = false;
        try {
          video.pause();
          video.load();
        } catch {
          // Ignore load errors before metadata arrives
        }
      }

      // Wait for initial video data while keeping poster + CTA + loading bar + bottom peek visible
      const handleReadyToPlay = () => {
        if (cancelled || phaseRef.current !== "loading") return;
        clearFallbackTimer();
        if (!video.paused) {
          try {
            video.pause();
            video.currentTime = 0;
          } catch {
            // Ignore pause/seek errors before metadata settles
          }
        }
        startPlayFromLoading();
      };

      if (video.readyState >= 2) {
        fallbackTimerRef.current = window.setTimeout(handleReadyToPlay, 220);
      } else {
        video.addEventListener("loadeddata", handleReadyToPlay, { once: true });
        video.addEventListener("canplay", handleReadyToPlay, { once: true });
        video.addEventListener("playing", handleReadyToPlay, { once: true });
      }

      return () => {
        cancelled = true;
        video.removeEventListener("loadeddata", handleReadyToPlay);
        video.removeEventListener("canplay", handleReadyToPlay);
        video.removeEventListener("playing", handleReadyToPlay);
        clearFallbackTimer();
      };
    }

    if (phase !== "playing") return;

    video.defaultMuted = true;
    video.muted = true;

    if (needsSourceLoadRef.current) {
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
            setFallbackMode(true);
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
        setFallbackMode(true);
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
  }, [
    mode,
    phase,
    restartCount,
    isDataSaver,
    fallbackMode,
    shouldMountVideo,
    enterPeek,
    startPlayFromLoading,
  ]);

  // Pause active video on tab hide and resume when visible
  useEffect(() => {
    const video = videoRef.current;
    if (!video || phase !== "playing" || isPosterOnly) return;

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
            setFallbackMode(true);
          }
        });
      }
    }
  }, [isTabHidden, phase, isPosterOnly]);

  const shouldShowLoadingTrack = phase === "loading" && isNearTop && !isPosterOnly;
  const shouldRunRestartBar = isAtPeek && !isPosterOnly;
  const isRestartBarActive = shouldShowLoadingTrack || shouldRunRestartBar;
  const isRestartBarPaused = isUserPaused || isTabHidden;

  // Reset loading bar cleanly when entering/leaving peek
  useEffect(() => {
    fillElapsedMsRef.current = 0;
    fillLastTickRef.current = null;
    if (lineFillRef.current) {
      lineFillRef.current.style.transform = "scaleX(0)";
    }
  }, [phase, isAtPeek, isPosterOnly]);

  useEffect(() => {
    if (!shouldRunRestartBar || isRestartBarPaused) {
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
          fillElapsedMsRef.current + (now - fillLastTickRef.current),
        );
        fillLastTickRef.current = now;
      }

      const progress = Math.min(1, fillElapsedMsRef.current / AUTO_RESTART_MS);
      if (lineFillRef.current) {
        lineFillRef.current.style.transform = `scaleX(${progress})`;
      }

      if (fillElapsedMsRef.current >= AUTO_RESTART_MS) {
        fillLastTickRef.current = null;
        setCycleKey((k) => k + 1);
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
    if (phaseRef.current === "loading") {
      // Do not uncover video yet while still in initial loading poster phase
      const video = videoRef.current;
      if (video && !video.paused) {
        try {
          video.pause();
          video.currentTime = 0;
        } catch {
          // Ignore pause/seek errors before metadata settles
        }
      }
      return;
    }
    hasPlayedRef.current = true;
    pausedByVisibilityRef.current = false;
    setIsVideoReadyToShow(true);
    if (fallbackTimerRef.current !== null) {
      window.clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
  };

  const handleTimeUpdate = () => {
    if (phaseRef.current !== "playing") return;
    const video = videoRef.current;
    if (video && video.currentTime > 0.08) {
      hasPlayedRef.current = true;
      setIsVideoReadyToShow(true);
    }
  };

  const handleEnded = () => {
    pausedByVisibilityRef.current = false;
    enterPeek();
  };

  const handleError = () => {
    setFallbackMode(true);
    if (fallbackTimerRef.current === null) {
      fallbackTimerRef.current = window.setTimeout(() => {
        fallbackTimerRef.current = null;
        enterPeek();
      }, FALLBACK_PEEK_DELAY_MS);
    }
  };

  const activeSrc =
    mode === "mobile"
      ? mobileSrc
      : mode === "tablet"
        ? tabletSrc
        : mode === "desktop"
          ? desktopSrc
          : undefined;
  const activePoster =
    mode === "mobile" ? mobilePoster : mode === "tablet" ? tabletPoster : desktopPoster;
  const activePreload = "auto";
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
      <picture className="hero-video-poster-picture">
        <source media={MOBILE_MEDIA_QUERY} srcSet={mobilePoster} />
        <source media={TABLET_MEDIA_QUERY} srcSet={tabletPoster} />
        <img
          src={desktopPoster}
          alt="Texas Technical Services — Complete Automation, Metering, Instrumentation, and Digitalization Solutions"
          className="hero-video-poster"
          fetchPriority="high"
        />
      </picture>

      {mode !== null && shouldMountVideo && !isPosterOnly && activeSrc && (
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
          className={`hero-video-media transition-opacity duration-500 ease-out ${
            isVideoReadyToShow ? "opacity-100" : "opacity-0"
          }`}
        />
      )}

      <div className="hero-video-scrim" aria-hidden="true" />

      <div
        className={`hero-video-overlay ${heroCtaVisible ? "is-visible" : ""} ${
          isPosterOnly ? "is-fallback" : ""
        }`}
      >
        <div className="hero-video-content">
          <p className="hero-video-tagline">
            Complete Automation &bull; Metering &bull; Instrumentation &bull; Digitalization Solutions.
          </p>

          <div
            className={`hero-restart-track ${isRestartBarActive ? "is-active" : ""}`}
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
