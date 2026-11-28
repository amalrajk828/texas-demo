"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useHeroPeek } from "./HeroPeekContext";

export interface HeroVideoProps {
  desktopSrc?: string;
  mobileSrc?: string;
  desktopPoster?: string;
  mobilePoster?: string;
}

type VideoMode = "desktop" | "mobile";
type PosterOnlyReason = "none" | "data-saver" | "reduced-motion" | "fallback";

interface NetworkInformationLike {
  saveData?: boolean;
  effectiveType?: string;
}

const MOBILE_MEDIA_QUERY = "(max-width: 767px) and (orientation: portrait)";
const DESKTOP_VIDEO_SRC = "/videos/texas-hero-desktop.mp4";
const MOBILE_VIDEO_SRC = "/videos/texas-hero-mobile.mp4";
const DESKTOP_POSTER_SRC = "/videos/texas-hero-desktop-poster.jpg";
const MOBILE_POSTER_SRC = "/videos/texas-hero-mobile-poster.jpg";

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

function prefersReducedMotionNow(): boolean {
  if (typeof window === "undefined") return false;
  return Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches);
}

export default function HeroVideo({
  desktopSrc = DESKTOP_VIDEO_SRC,
  mobileSrc = MOBILE_VIDEO_SRC,
  desktopPoster = DESKTOP_POSTER_SRC,
  mobilePoster = MOBILE_POSTER_SRC,
}: HeroVideoProps) {
  const { heroCtaVisible, isReducedMotion, showCtaNow, triggerPeek, resetPeek } = useHeroPeek();

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const currentModeRef = useRef<VideoMode | null>(null);
  const reducedMotionRef = useRef(isReducedMotion);
  const hasPlayedRef = useRef(false);
  const hasEndedRef = useRef(false);
  const pausedByVisibilityRef = useRef(false);
  const fallbackTimerRef = useRef<number | null>(null);

  // Initial SSR & hydration state stays null so only the responsive <picture> poster renders
  // and neither video downloads until matchMedia resolves the active breakpoint on mount.
  const [mode, setMode] = useState<VideoMode | null>(null);
  const [posterOnlyReason, setPosterOnlyReason] = useState<PosterOnlyReason>("none");
  const [swapNonce, setSwapNonce] = useState(0);

  useEffect(() => {
    reducedMotionRef.current = isReducedMotion;
  }, [isReducedMotion]);

  // Resolve breakpoint on mount and listen to matchMedia changes (resize / orientation change)
  useEffect(() => {
    if (typeof window === "undefined") return;

    const mq = window.matchMedia(MOBILE_MEDIA_QUERY);
    const resolveReason = (): PosterOnlyReason => {
      if (reducedMotionRef.current || prefersReducedMotionNow()) return "reduced-motion";
      if (isConstrainedConnection()) return "data-saver";
      return "none";
    };

    const initialMode: VideoMode = mq.matches ? "mobile" : "desktop";
    currentModeRef.current = initialMode;
    setPosterOnlyReason(resolveReason());
    setMode(initialMode);

    const handleMediaChange = (ev: MediaQueryListEvent) => {
      const nextMode: VideoMode = ev.matches ? "mobile" : "desktop";
      if (currentModeRef.current === nextMode) return;

      currentModeRef.current = nextMode;
      hasPlayedRef.current = false;
      hasEndedRef.current = false;
      pausedByVisibilityRef.current = false;

      if (fallbackTimerRef.current !== null) {
        window.clearTimeout(fallbackTimerRef.current);
        fallbackTimerRef.current = null;
      }

      resetPeek();
      setPosterOnlyReason(resolveReason());
      setMode(nextMode);
      setSwapNonce((n) => n + 1);
    };

    mq.addEventListener("change", handleMediaChange);
    return () => {
      mq.removeEventListener("change", handleMediaChange);
    };
  }, [resetPeek]);

  // Manage playback, fallback timers, Data Saver skip, reduced-motion, and tab visibility pause/resume
  useEffect(() => {
    if (mode === null) return;

    let cancelled = false;
    const clearFallbackTimer = () => {
      if (fallbackTimerRef.current !== null) {
        window.clearTimeout(fallbackTimerRef.current);
        fallbackTimerRef.current = null;
      }
    };

    const schedulePeek = (delayMs: number) => {
      clearFallbackTimer();
      fallbackTimerRef.current = window.setTimeout(() => {
        fallbackTimerRef.current = null;
        if (!cancelled) triggerPeek();
      }, delayMs);
    };

    const activateFallback = (reason: PosterOnlyReason, delayMs: number) => {
      if (cancelled) return;
      setPosterOnlyReason(reason);
      showCtaNow();
      schedulePeek(delayMs);
    };

    if (isReducedMotion || prefersReducedMotionNow()) {
      clearFallbackTimer();
      setPosterOnlyReason("reduced-motion");
      showCtaNow();
      triggerPeek();
      return;
    }

    if (posterOnlyReason === "data-saver" || isConstrainedConnection()) {
      setPosterOnlyReason("data-saver");
      showCtaNow();
      schedulePeek(DATA_SAVER_PEEK_DELAY_MS);
      return () => {
        cancelled = true;
        clearFallbackTimer();
      };
    }

    if (posterOnlyReason === "fallback") {
      showCtaNow();
      schedulePeek(FALLBACK_PEEK_DELAY_MS);
      return () => {
        cancelled = true;
        clearFallbackTimer();
      };
    }

    const video = videoRef.current;
    if (!video) return;

    // Do not restart once this clip already finished playing
    if (hasEndedRef.current) {
      showCtaNow();
      triggerPeek();
      return;
    }

    video.defaultMuted = true;
    video.muted = true;

    if (swapNonce > 0) {
      try {
        video.pause();
        video.load();
        video.currentTime = 0;
      } catch {
        // Ignore seek errors before metadata is ready
      }
    }

    const attemptPlay = () => {
      if (cancelled || document.hidden || hasEndedRef.current) return;
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          if (!cancelled && !document.hidden && !hasEndedRef.current) {
            activateFallback("fallback", FALLBACK_PEEK_DELAY_MS);
          }
        });
      }
    };

    let autoplayWatchTimer: number | null = null;
    const armAutoplayWatchdog = () => {
      if (autoplayWatchTimer !== null) window.clearTimeout(autoplayWatchTimer);
      autoplayWatchTimer = window.setTimeout(() => {
        if (
          !cancelled &&
          !document.hidden &&
          !hasPlayedRef.current &&
          !hasEndedRef.current &&
          video.paused
        ) {
          activateFallback("fallback", FALLBACK_PEEK_DELAY_MS);
        }
      }, AUTOPLAY_CHECK_DELAY_MS);
    };

    if (!document.hidden) {
      attemptPlay();
      armAutoplayWatchdog();
    } else {
      pausedByVisibilityRef.current = true;
    }

    const handleVisibilityChange = () => {
      if (cancelled) return;
      if (document.hidden) {
        if (autoplayWatchTimer !== null) {
          window.clearTimeout(autoplayWatchTimer);
          autoplayWatchTimer = null;
        }
        if (!video.paused && !video.ended) {
          pausedByVisibilityRef.current = true;
          video.pause();
        }
      } else if (
        (pausedByVisibilityRef.current || (!hasPlayedRef.current && !hasEndedRef.current)) &&
        !video.ended &&
        !hasEndedRef.current
      ) {
        pausedByVisibilityRef.current = false;
        attemptPlay();
        if (!hasPlayedRef.current) {
          armAutoplayWatchdog();
        }
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      cancelled = true;
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      if (autoplayWatchTimer !== null) window.clearTimeout(autoplayWatchTimer);
      clearFallbackTimer();
    };
  }, [mode, swapNonce, posterOnlyReason, isReducedMotion, showCtaNow, triggerPeek]);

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
    if (!video || !Number.isFinite(video.duration) || video.duration <= 0) return;

    if (video.currentTime > 0.15) {
      hasPlayedRef.current = true;
    }

    if (video.currentTime >= Math.max(0, video.duration - 1.85)) {
      showCtaNow();
    }
  };

  const handleEnded = () => {
    hasEndedRef.current = true;
    pausedByVisibilityRef.current = false;
    showCtaNow();
    triggerPeek();
  };

  const handleError = () => {
    setPosterOnlyReason("fallback");
    showCtaNow();
    if (fallbackTimerRef.current === null) {
      fallbackTimerRef.current = window.setTimeout(() => {
        fallbackTimerRef.current = null;
        triggerPeek();
      }, FALLBACK_PEEK_DELAY_MS);
    }
  };

  const activeSrc = mode === "mobile" ? mobileSrc : mode === "desktop" ? desktopSrc : undefined;
  const activePoster = mode === "mobile" ? mobilePoster : desktopPoster;
  const activePreload = mode === "mobile" ? "metadata" : "auto";
  const isPosterOnly = posterOnlyReason !== "none";

  return (
    <section
      id="hero"
      aria-label="Texas Technical Services Showcase"
      className="hero-video-section"
      data-video-mode={mode ?? "ssr"}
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

      {/* Overlaid Tagline + CTA Buttons */}
      <div
        className={`hero-video-overlay ${heroCtaVisible ? "is-visible" : ""} ${
          isPosterOnly ? "is-fallback" : ""
        }`}
      >
        <div className="hero-video-content">
          <p className="hero-video-tagline">
            Complete Automation &bull; Metering &bull; Instrumentation &bull; Digitalization Solutions.
          </p>
          <div className="hero-video-divider" aria-hidden="true" />
          <div className="hero-video-actions">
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
          </div>
        </div>
      </div>
    </section>
  );
}
