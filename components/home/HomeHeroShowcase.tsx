"use client";

import React, { useEffect, useState } from "react";
import { Film, Frame, GalleryHorizontal, History, Layers, Moon, Scan, Sun } from "lucide-react";
import { HeroPeekProvider } from "@/components/home/HeroPeekContext";
import { HeroThemeProvider, type HeroDemoTheme } from "@/components/home/HeroThemeContext";
import AboutPeekCard from "@/components/home/AboutPeekCard";
import HeroVideo from "@/components/home/HeroVideo";
import HeroVideoOriginal from "@/components/home/HeroVideoOriginal";
import HeroTrailmarkCarousel from "@/components/home/HeroTrailmarkCarousel";
import HeroMarqueeScale from "@/components/home/HeroMarqueeScale";
import HeroCrimsonMask from "@/components/home/HeroCrimsonMask";
import HeroCascadeMask from "@/components/home/HeroCascadeMask";
import HeroCascadePortal from "@/components/home/HeroCascadePortal";

export type { HeroDemoTheme };

const OPTIONS: {
  id: HeroDemoTheme;
  label: string;
  Icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "before", label: "Before", Icon: History },
  { id: "dark", label: "Dark", Icon: Moon },
  { id: "light", label: "Light", Icon: Sun },
  { id: "crimson", label: "Crimson", Icon: Layers },
  { id: "cascade", label: "Cascade", Icon: Frame },
  { id: "portal", label: "Portal", Icon: Scan },
  { id: "carousel", label: "Carousel", Icon: Film },
  { id: "marquee", label: "Marquee", Icon: GalleryHorizontal },
];

export default function HomeHeroShowcase({ children }: { children: React.ReactNode }) {
  const [heroMode, setHeroMode] = useState<HeroDemoTheme>("dark");
  const [showSwitcher, setShowSwitcher] = useState(true);

  useEffect(() => {
    const onScroll = () => {
      const limit =
        heroMode === "carousel" || heroMode === "before"
          ? window.innerHeight * 0.85
          : window.innerHeight * 1.45;
      setShowSwitcher(window.scrollY < limit);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [heroMode]);

  const handleSelect = (next: HeroDemoTheme) => {
    setHeroMode(next);
    if (typeof window !== "undefined" && window.scrollY > 12) {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  };

  const isLight =
    heroMode === "light" ||
    heroMode === "crimson" ||
    heroMode === "cascade" ||
    heroMode === "portal" ||
    heroMode === "marquee";

  return (
    <HeroThemeProvider theme={heroMode}>
      {heroMode === "before" ? (
        <HeroPeekProvider>
          <div className="home-hero-flow" data-hero-theme={heroMode}>
            <HeroVideoOriginal />
            <AboutPeekCard>{children}</AboutPeekCard>
          </div>
        </HeroPeekProvider>
      ) : heroMode === "carousel" ? (
        <div className="home-hero-flow" data-hero-theme={heroMode}>
          <HeroTrailmarkCarousel />
          <div className="about-peek-wrapper" style={{ marginTop: "-12svh" }}>
            {children}
          </div>
        </div>
      ) : heroMode === "marquee" ? (
        <div className="home-hero-flow" data-hero-theme={heroMode} style={{ backgroundColor: "#eceef0" }}>
          <HeroMarqueeScale />
          <div className="about-peek-wrapper">{children}</div>
        </div>
      ) : heroMode === "crimson" ? (
        <div className="home-hero-flow" data-hero-theme={heroMode} style={{ backgroundColor: "#ffffff" }}>
          <HeroCrimsonMask />
          <div className="about-peek-wrapper">{children}</div>
        </div>
      ) : heroMode === "cascade" ? (
        <div className="home-hero-flow" data-hero-theme={heroMode} style={{ backgroundColor: "#ffffff" }}>
          <HeroCascadeMask />
          <div className="about-peek-wrapper">{children}</div>
        </div>
      ) : heroMode === "portal" ? (
        <div className="home-hero-flow" data-hero-theme={heroMode} style={{ backgroundColor: "#ffffff" }}>
          <HeroCascadePortal />
          <div className="about-peek-wrapper">{children}</div>
        </div>
      ) : (
        <div
          className="home-hero-flow"
          data-hero-theme={heroMode}
          style={heroMode === "light" ? { backgroundColor: "#e8edf3" } : undefined}
        >
          <HeroVideo theme={heroMode} />
          <div className="about-peek-wrapper">{children}</div>
        </div>
      )}

      {/* Floating 5-way Hero Theme Toggle for Demo */}
      <div
        className={`fixed bottom-4 left-4 right-20 z-[60] sm:bottom-5 sm:left-5 sm:right-auto transition-all duration-300 ${
          showSwitcher
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-3 opacity-0"
        }`}
      >
        <div
          role="tablist"
          aria-label="Hero theme demo switcher"
          className={`inline-flex max-w-full items-center gap-0.5 overflow-x-auto rounded-full border p-1 backdrop-blur-md shadow-lg transition-colors duration-300 sm:gap-1 ${
            isLight
              ? "border-black/[0.12] bg-[#f8f9fb]/90 text-[#1a1a1a]"
              : "border-white/[0.15] bg-[#0b0f17]/82 text-white"
          }`}
        >
          {OPTIONS.map(({ id, label, Icon }) => {
            const active = heroMode === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleSelect(id)}
                className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[11px] font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8a302f] sm:px-3.5 sm:text-[12px] ${
                  active
                    ? "text-white shadow-sm"
                    : isLight
                      ? "text-[#595956] hover:text-[#1a1a1a]"
                      : "text-white/65 hover:text-white"
                }`}
                style={
                  active
                    ? {
                        background: "var(--btn-primary-bg)",
                        boxShadow: "0 4px 14px rgba(120, 20, 20, 0.3)",
                      }
                    : undefined
                }
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </HeroThemeProvider>
  );
}
