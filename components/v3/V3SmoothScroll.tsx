"use client";

import React, { useCallback, useEffect, useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

export const LENIS_LERP = 0.1;

export type LenisWindow = Window & {
  __lenis?: Lenis | null;
};

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export default function V3SmoothScroll({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);
  const prevPathnameRef = useRef<string | null>(null);

  const scrollToTopImmediately = useCallback(() => {
    if (typeof window === "undefined") return;
    const activeLenis = lenisRef.current;
    if (activeLenis) {
      activeLenis.scrollTo(0, { immediate: true, force: true });
      activeLenis.resize?.();
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;

    let prefersReduced = false;
    try {
      prefersReduced = Boolean(
        window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches
      );
    } catch {
      // ignore matchMedia error on older/restricted mobile browsers
    }

    let lenis: Lenis | null = null;
    let win: LenisWindow | null = null;
    let rafId: number | null = null;

    function handleAnchorClick(e: MouseEvent) {
      try {
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
          return;
        }
        const target = (e.target as HTMLElement)?.closest("a");
        if (!target) return;
        const rawHref = target.getAttribute("href");
        if (!rawHref) return;

        // Same-page hash link: smooth-scroll via Lenis
        if (rawHref.startsWith("#") && rawHref.length > 1) {
          const id = rawHref.slice(1);
          const el = document.getElementById(id);
          if (el && lenis) {
            e.preventDefault();
            lenis.scrollTo(el, { offset: -90 });
          }
          return;
        }

        // Same-origin non-hash link: stop residual Lenis momentum and jump to top if staying on same path
        if (target.target === "_blank" || target.hasAttribute("download")) return;
        const resolved = new URL(target.href, window.location.href);
        if (resolved.origin === window.location.origin && !resolved.hash) {
          if (resolved.pathname === window.location.pathname && resolved.search === window.location.search) {
            scrollToTopImmediately();
          } else if (lenis) {
            // Freeze current target scroll so Lenis momentum does not keep scrolling during async route load
            lenis.stop();
            lenis.start();
          }
        }
      } catch {
        // ignore anchor click error
      }
    }

    if (!prefersReduced) {
      try {
        lenis = new Lenis({
          lerp: LENIS_LERP,
          wheelMultiplier: 1.0,
          touchMultiplier: 1.0,
          smoothWheel: true,
          syncTouch: false,
          autoRaf: false,
        });

        lenisRef.current = lenis;
        win = window as LenisWindow;
        win.__lenis = lenis;

        function raf(time: number) {
          if (lenis) {
            lenis.raf(time);
            rafId = requestAnimationFrame(raf);
          }
        }
        rafId = requestAnimationFrame(raf);
      } catch (err) {
        console.warn("Smooth scroll skipped:", err);
      }
    }

    document.addEventListener("click", handleAnchorClick);

    return () => {
      try {
        if (rafId !== null) cancelAnimationFrame(rafId);
        document.removeEventListener("click", handleAnchorClick);
        if (lenis) lenis.destroy();
        lenisRef.current = null;
        if (win) win.__lenis = null;
      } catch {}
    };
  }, [scrollToTopImmediately]);

  // Always reset scroll to the top when navigating to a new route without a #hash
  useIsomorphicLayoutEffect(() => {
    if (typeof window === "undefined") return;
    if (prevPathnameRef.current === null) {
      prevPathnameRef.current = pathname;
      return;
    }
    if (prevPathnameRef.current === pathname) return;
    prevPathnameRef.current = pathname;

    if (window.location.hash) {
      lenisRef.current?.resize?.();
      return;
    }

    scrollToTopImmediately();
    const raf1 = requestAnimationFrame(() => {
      if (!window.location.hash) {
        scrollToTopImmediately();
      }
    });
    return () => cancelAnimationFrame(raf1);
  }, [pathname, scrollToTopImmediately]);

  return <>{children}</>;
}
