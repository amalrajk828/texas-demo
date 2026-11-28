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

export type PeekState = "hidden" | "peeking" | "settled";

export interface HeroPeekContextValue {
  peekState: PeekState;
  isReducedMotion: boolean;
  heroCtaVisible: boolean;
  userHasScrolledPastTop: boolean;
  showCtaNow: () => void;
  triggerPeek: () => void;
  resetPeek: () => void;
  markPeekCompleted: () => void;
}

const HeroPeekContext = createContext<HeroPeekContextValue | null>(null);

export function HeroPeekProvider({ children }: { children: React.ReactNode }) {
  const [peekState, setPeekState] = useState<PeekState>("hidden");
  const [isReducedMotion, setIsReducedMotion] = useState(false);
  const [heroCtaVisible, setHeroCtaVisible] = useState(false);
  const [userHasScrolledPastTop, setUserHasScrolledPastTop] = useState(false);

  const stateRef = useRef<PeekState>("hidden");
  const reducedMotionRef = useRef(false);
  const settledOrTriggeredRef = useRef(false);

  const updatePeekState = useCallback((next: PeekState) => {
    stateRef.current = next;
    setPeekState(next);
  }, []);

  const showCtaNow = useCallback(() => {
    setHeroCtaVisible(true);
  }, []);

  const triggerPeek = useCallback(() => {
    setHeroCtaVisible(true);
    if (settledOrTriggeredRef.current) return;
    settledOrTriggeredRef.current = true;

    if (reducedMotionRef.current || (typeof window !== "undefined" && window.scrollY > 4)) {
      updatePeekState("settled");
      return;
    }

    updatePeekState("peeking");
  }, [updatePeekState]);

  const markPeekCompleted = useCallback(() => {
    if (stateRef.current === "peeking") {
      updatePeekState("settled");
    }
  }, [updatePeekState]);

  const resetPeek = useCallback(() => {
    settledOrTriggeredRef.current = false;
    if (reducedMotionRef.current || (typeof window !== "undefined" && window.scrollY > 4)) {
      settledOrTriggeredRef.current = true;
      updatePeekState("settled");
      setHeroCtaVisible(true);
      return;
    }
    updatePeekState("hidden");
    setHeroCtaVisible(false);
  }, [updatePeekState]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    const syncReduced = (matches: boolean) => {
      reducedMotionRef.current = matches;
      setIsReducedMotion(matches);
      if (matches) {
        settledOrTriggeredRef.current = true;
        updatePeekState("settled");
        setHeroCtaVisible(true);
      }
    };

    if (mq) {
      syncReduced(mq.matches);
    }

    if (window.scrollY > 4) {
      settledOrTriggeredRef.current = true;
      updatePeekState("settled");
      setHeroCtaVisible(true);
      setUserHasScrolledPastTop(window.scrollY > 40);
    }

    const onScroll = () => {
      const y = window.scrollY;
      setUserHasScrolledPastTop(y > 40);

      // If user scrolls before video ends or mid-bounce, skip peek bounce and surface card naturally
      if (y > 4 && stateRef.current !== "settled") {
        settledOrTriggeredRef.current = true;
        updatePeekState("settled");
        setHeroCtaVisible(true);
      }
    };

    const onMqChange = (ev: MediaQueryListEvent) => syncReduced(ev.matches);

    window.addEventListener("scroll", onScroll, { passive: true });
    mq?.addEventListener?.("change", onMqChange);

    return () => {
      window.removeEventListener("scroll", onScroll);
      mq?.removeEventListener?.("change", onMqChange);
    };
  }, [updatePeekState]);

  const value = useMemo<HeroPeekContextValue>(
    () => ({
      peekState,
      isReducedMotion,
      heroCtaVisible,
      userHasScrolledPastTop,
      showCtaNow,
      triggerPeek,
      resetPeek,
      markPeekCompleted,
    }),
    [
      peekState,
      isReducedMotion,
      heroCtaVisible,
      userHasScrolledPastTop,
      showCtaNow,
      triggerPeek,
      resetPeek,
      markPeekCompleted,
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
