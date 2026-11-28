"use client";

import React from "react";
import { useHeroPeek } from "./HeroPeekContext";

export interface AboutPeekCardProps {
  children: React.ReactNode;
}

export default function AboutPeekCard({ children }: AboutPeekCardProps) {
  const {
    peekState,
    isReducedMotion,
    userHasScrolledPastTop,
    markPeekCompleted,
  } = useHeroPeek();

  const showNudgeHint = peekState === "settled" && !userHasScrolledPastTop && !isReducedMotion;

  return (
    <div
      className={`about-peek-wrapper peek-${peekState}`}
      data-peek-state={peekState}
      onAnimationEnd={(e) => {
        if (e.animationName === "aboutPeekBounce") {
          markPeekCompleted();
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
    </div>
  );
}
