"use client";

import React from "react";
import { motion, type Variants } from "framer-motion";
import { useHeroPeek } from "./HeroPeekContext";

export interface AboutPeekCardProps {
  children: React.ReactNode;
}

export const HERO_RESTART_TRANSITION_S = 0.6;

const peekCardVariants: Variants = {
  loading: {
    y: "0vh",
    transition: { duration: 0 },
  },
  playing: {
    y: "100vh",
    transition: { duration: 0 },
  },
  peek: {
    y: ["100vh", "-5vh", "0vh"],
    transition: {
      duration: 1.2,
      times: [0, 0.6, 1],
      ease: [0.22, 1, 0.36, 1],
    },
  },
  peekSettled: (reduced: boolean) => ({
    y: "0vh",
    transition: reduced
      ? { duration: 0 }
      : {
          duration: 0.25,
          ease: [0.22, 1, 0.36, 1],
        },
  }),
  restarting: (reduced: boolean) => ({
    y: "100vh",
    transition: reduced
      ? { duration: 0 }
      : {
          duration: HERO_RESTART_TRANSITION_S,
          ease: [0.4, 0, 0.2, 1],
        },
  }),
  scrolled: {
    y: "0vh",
    transition: {
      duration: 0.32,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function AboutPeekCard({ children }: AboutPeekCardProps) {
  const {
    phase,
    isNearTop,
    isAtPeek,
    shouldBounce,
    isPeekSettled,
    isReducedMotion,
    userHasScrolledPastTop,
    markPeekSettled,
    completeRestart,
  } = useHeroPeek();

  const variantKey = !isNearTop
    ? "scrolled"
    : phase === "loading"
      ? "loading"
      : phase === "peek"
        ? shouldBounce && !isReducedMotion
          ? "peek"
          : "peekSettled"
        : phase;

  const dataPeekState =
    !isNearTop || phase === "loading" || (phase === "peek" && isPeekSettled)
      ? "settled"
      : phase === "peek"
        ? "peeking"
        : phase === "restarting"
          ? "restarting"
          : "hidden";

  const showNudgeHint =
    (phase === "loading" || (isAtPeek && isPeekSettled)) &&
    !userHasScrolledPastTop &&
    !isReducedMotion;

  React.useEffect(() => {
    const stopEarly = (window as unknown as { __ttsStopEarlyScroll?: () => void }).__ttsStopEarlyScroll;
    if (typeof stopEarly === "function") {
      stopEarly();
    }
    const clearEarlyClass = () => {
      document.documentElement.classList.remove("home-early-scroll");
    };
    if (window.scrollY <= 80 && isNearTop) {
      clearEarlyClass();
      return;
    }
    // Keep the CSS guard until Framer Motion finishes settling "scrolled" at 0vh
    // so there is zero frame where 100vh pushes #blog/#contact under #footer.
    const timer = window.setTimeout(clearEarlyClass, 450);
    return () => window.clearTimeout(timer);
  }, [isNearTop]);

  return (
    <motion.div
      className={`about-peek-wrapper peek-${dataPeekState}`}
      data-peek-state={dataPeekState}
      data-hero-phase={phase}
      data-at-peek={isAtPeek ? "true" : "false"}
      initial={false}
      animate={variantKey}
      custom={isReducedMotion}
      variants={peekCardVariants}
      onAnimationComplete={(definition) => {
        if (definition === "peek" || definition === "peekSettled") {
          markPeekSettled();
        } else if (definition === "restarting") {
          completeRestart();
        }
      }}
    >
      {/* Minimal subtle nudge cue hinting users can scroll up from the hero */}
      <div
        className={`about-peek-hint ${showNudgeHint ? "is-active" : ""}`}
        aria-hidden="true"
      >
        <span className="about-peek-pill" />
      </div>
      {children}
    </motion.div>
  );
}
