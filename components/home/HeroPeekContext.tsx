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

export type HeroPhase = "loading" | "playing" | "peek" | "restarting";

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
  restartCount: number;
  enterPeek: () => void;
  markPeekSettled: () => void;
  startPlayFromLoading: () => void;
  startRestart: () => void;
  completeRestart: () => void;
  resetForMediaSwap: () => void;
  restartFromHome: () => void;
}

const HeroPeekContext = createContext<HeroPeekContextValue | null>(null);

export function HeroPeekProvider({ children }: { children: React.ReactNode }) {
  const [phase, setPhase] = useState<HeroPhase>("loading");
  const [isNearTop, setIsNearTop] = useState(true);
  const [shouldBounce, setShouldBounce] = useState(false);
  const [isPeekSettled, setIsPeekSettled] = useState(false);
  const [isReducedMotion, setIsReducedMotion] = useState(false);
  const [userHasScrolledPastTop, setUserHasScrolledPastTop] = useState(false);
  const [restartCount, setRestartCount] = useState(0);

  const phaseRef = useRef<HeroPhase>("loading");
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

  const startPlayFromLoading = useCallback(() => {
    if (phaseRef.current !== "loading") return;
    setShouldBounce(false);
    if (!nearTopRef.current) {
      setIsPeekSettled(true);
      updatePhase("peek");
      return;
    }
    setIsPeekSettled(false);
    updatePhase("restarting");
  }, [updatePhase]);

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
    updatePhase("loading");
  }, [updatePhase]);

  const restartFromHome = useCallback(() => {
    nearTopRef.current = true;
    setIsNearTop(true);
    setUserHasScrolledPastTop(false);
    setShouldBounce(false);
    setIsPeekSettled(false);
    if (typeof document !== "undefined") {
      document.documentElement.classList.remove("home-early-scroll");
    }
    if (phaseRef.current === "peek" || phaseRef.current === "loading") {
      updatePhase("restarting");
    } else if (phaseRef.current === "playing") {
      setRestartCount((c) => c + 1);
    }
  }, [updatePhase]);

  useEffect(() => {
    if (phase !== "restarting") return;
    const safetyTimer = window.setTimeout(() => {
      if (phaseRef.current === "restarting" && nearTopRef.current) {
        setShouldBounce(false);
        setIsPeekSettled(false);
        updatePhase("playing");
      }
    }, 950);
    return () => window.clearTimeout(safetyTimer);
  }, [phase, updatePhase]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const onHomeRestart = () => {
      restartFromHome();
    };
    window.addEventListener("tts:home-restart", onHomeRestart);
    return () => {
      window.removeEventListener("tts:home-restart", onHomeRestart);
    };
  }, [restartFromHome]);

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
  const heroCtaVisible = phase === "loading" || phase === "peek" || !isNearTop;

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
      restartCount,
      enterPeek,
      markPeekSettled,
      startPlayFromLoading,
      startRestart,
      completeRestart,
      resetForMediaSwap,
      restartFromHome,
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
      restartCount,
      enterPeek,
      markPeekSettled,
      startPlayFromLoading,
      startRestart,
      completeRestart,
      resetForMediaSwap,
      restartFromHome,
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
