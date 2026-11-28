"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

export type HeroPhase = "playing" | "peek" | "restarting";

const LEAVE_TOP_SCROLL_PX = 80;
const RETURN_TOP_SCROLL_PX = 40;

export interface HeroPeekContextValue {
  phase: HeroPhase;
  isNearTop: boolean;
  isAtPeek: boolean;
  shouldBounce: boolean;
  isPeekSettled: boolean;
  isReducedMotion: boolean;
  heroCtaVisible: boolean;
  userHasScrolledPastTop: boolean;
  enterPeek: () => void;
  markPeekSettled: () => void;
  startRestart: () => void;
  completeRestart: () => void;
  resetForMediaSwap: () => void;
}

const HeroPeekContext = createContext<HeroPeekContextValue | null>(null);

export function HeroPeekProvider({ children }: { children: React.ReactNode }) {
  const [phase, setPhase] = useState<HeroPhase>("playing");
  const [isNearTop, setIsNearTop] = useState(true);
  const [shouldBounce, setShouldBounce] = useState(false);
  const [isPeekSettled, setIsPeekSettled] = useState(false);
  const [isReducedMotion, setIsReducedMotion] = useState(false);
  const [userHasScrolledPastTop, setUserHasScrolledPastTop] = useState(false);

  const phaseRef = useRef<HeroPhase>("playing");
  const nearTopRef = useRef(true);
  const reducedMotionRef = useRef(false);

  const updatePhase = useCallback((next: HeroPhase) => {
    phaseRef.current = next;
    setPhase(next);
  }, []);

  const enterPeek = useCallback(() => {
    if (phaseRef.current === "peek") return;
    const canBounce = nearTopRef.current && !reducedMotionRef.current;
    setShouldBounce(canBounce);
    setIsPeekSettled(!canBounce);
    updatePhase("peek");
  }, [updatePhase]);

  const markPeekSettled = useCallback(() => {
    if (phaseRef.current === "peek") {
      setShouldBounce(false);
      setIsPeekSettled(true);
    }
  }, []);

  const startRestart = useCallback(() => {
    if (!nearTopRef.current || phaseRef.current !== "peek") return;
    setShouldBounce(false);
    setIsPeekSettled(false);
    updatePhase("restarting");
  }, [updatePhase]);

  const completeRestart = useCallback(() => {
    if (!nearTopRef.current || phaseRef.current !== "restarting") return;
    setShouldBounce(false);
    setIsPeekSettled(false);
    updatePhase("playing");
  }, [updatePhase]);

  const resetForMediaSwap = useCallback(() => {
    setShouldBounce(false);
    if (!nearTopRef.current) {
      setIsPeekSettled(true);
      updatePhase("peek");
      return;
    }
    setIsPeekSettled(false);
    updatePhase("playing");
  }, [updatePhase]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    const syncReduced = (matches: boolean) => {
      reducedMotionRef.current = matches;
      setIsReducedMotion(matches);
      if (matches && phaseRef.current === "peek") {
        setShouldBounce(false);
        setIsPeekSettled(true);
      }
    };

    if (mq) {
      syncReduced(mq.matches);
    }

    const initialY = window.scrollY;
    setUserHasScrolledPastTop(initialY > RETURN_TOP_SCROLL_PX);
    if (initialY > LEAVE_TOP_SCROLL_PX) {
      nearTopRef.current = false;
      setIsNearTop(false);
      setShouldBounce(false);
      setIsPeekSettled(true);
      updatePhase("peek");
    }

    let rafId = 0;
    const evaluateScroll = () => {
      rafId = 0;
      const y = window.scrollY;
      setUserHasScrolledPastTop(y > RETURN_TOP_SCROLL_PX);

      const currentlyNear = nearTopRef.current;
      if (currentlyNear && y > LEAVE_TOP_SCROLL_PX) {
        nearTopRef.current = false;
        setIsNearTop(false);
        setShouldBounce(false);
        // If user scrolls down mid-restart, hold at peek so the card settles naturally without restarting in background
        if (phaseRef.current === "restarting") {
          setIsPeekSettled(true);
          updatePhase("peek");
        } else if (phaseRef.current === "peek") {
          setIsPeekSettled(true);
        }
      } else if (!currentlyNear && y < RETURN_TOP_SCROLL_PX) {
        nearTopRef.current = true;
        setIsNearTop(true);
        if (phaseRef.current === "peek") {
          setShouldBounce(false);
          setIsPeekSettled(true);
        }
      }
    };

    const onScroll = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(evaluateScroll);
    };

    const onMqChange = (ev: MediaQueryListEvent) => syncReduced(ev.matches);

    window.addEventListener("scroll", onScroll, { passive: true });
    mq?.addEventListener?.("change", onMqChange);

    return () => {
      window.removeEventListener("scroll", onScroll);
      mq?.removeEventListener?.("change", onMqChange);
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [updatePhase]);

  const isAtPeek = phase === "peek" && isNearTop;
  const heroCtaVisible = phase === "peek" || !isNearTop;

  const value = useMemo<HeroPeekContextValue>(
    () => ({
      phase,
      isNearTop,
      isAtPeek,
      shouldBounce,
      isPeekSettled,
      isReducedMotion,
      heroCtaVisible,
      userHasScrolledPastTop,
      enterPeek,
      markPeekSettled,
      startRestart,
      completeRestart,
      resetForMediaSwap,
    }),
    [
      phase,
      isNearTop,
      isAtPeek,
      shouldBounce,
      isPeekSettled,
      isReducedMotion,
      heroCtaVisible,
      userHasScrolledPastTop,
      enterPeek,
      markPeekSettled,
      startRestart,
      completeRestart,
      resetForMediaSwap,
    ]
  );

  return <HeroPeekContext.Provider value={value}>{children}</HeroPeekContext.Provider>;
}

export function useHeroPeek(): HeroPeekContextValue {
  const ctx = useContext(HeroPeekContext);
  if (!ctx) {
    throw new Error("useHeroPeek must be used within a HeroPeekProvider");
  }
  return ctx;
}
