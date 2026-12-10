"use client";

import React, { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";

export interface FlowMeterVideoCardProps {
  cardOnly?: boolean;
  jumpHref?: string;
  jumpAriaLabel?: string;
  bottomActions?: React.ReactNode;
  fitAboveFold?: boolean;
}

/**
 * Centered showcase card positioned directly below the hero, styled after
 * the concentric squircle product-card frame and playing a seamless muted
 * loop of the cutaway flow-meter animation.
 */
export default function FlowMeterVideoCard({
  cardOnly = false,
  jumpHref = "#sub-categories",
  jumpAriaLabel = "Jump to flow meter categories",
  bottomActions,
  fitAboveFold = false,
}: FlowMeterVideoCardProps = {}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const syncPlayback = () => {
      const video = videoRef.current;
      if (!video) return;
      if (mediaQuery.matches) {
        video.pause();
      } else if (video.paused) {
        void video.play().catch(() => {
          // Ignore autoplay promise rejections when blocked by browser policy.
        });
      }
    };

    syncPlayback();
    mediaQuery.addEventListener("change", syncPlayback);
    return () => {
      mediaQuery.removeEventListener("change", syncPlayback);
    };
  }, []);

  const card = (
    <div className="group rounded-[32px] sm:rounded-[48px] bg-[#ffffff] border border-[#e5e5e5] p-2 shadow-[0_18px_44px_-16px_rgba(0,0,0,0.12),0_4px_14px_-4px_rgba(0,0,0,0.05)] transition-shadow duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:shadow-[0_24px_54px_-16px_rgba(0,0,0,0.16),0_8px_20px_-4px_rgba(0,0,0,0.06)]">
      <div className="relative aspect-video w-full overflow-hidden rounded-[24px] sm:rounded-[40px] bg-[#e9edf0]">
        <video
          ref={videoRef}
          className="block h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/videos/flow-meters-showcase-poster.jpg"
          aria-label="Animation showing internal turbine and telemetry cutaway of an industrial flanged flow meter"
        >
          <source src="/videos/flow-meters-showcase.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* Concentric inset vignette matching the mountain-card surface finish */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[24px] sm:rounded-[40px] shadow-[inset_0_0_34px_rgba(0,0,0,0.12),inset_0_-46px_60px_-34px_rgba(0,0,0,0.2)] ring-1 ring-inset ring-black/[0.04]"
        />

        <a
          href={jumpHref}
          aria-label={jumpAriaLabel}
          className="absolute top-3.5 right-3.5 sm:top-[18px] sm:right-[18px] z-10 inline-flex h-[38px] w-[38px] items-center justify-center rounded-full bg-[#ffffff] text-[#1a1a1a] shadow-[0_6px_16px_rgba(0,0,0,0.12)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:scale-[1.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8f1018] focus-visible:ring-offset-2"
        >
          <ArrowUpRight className="h-[17px] w-[17px]" strokeWidth={2} aria-hidden="true" />
        </a>
      </div>
    </div>
  );

  if (cardOnly) {
    return card;
  }

  return (
    <section
      aria-label="Flow meter interactive showcase"
      className="w-full bg-[#ffffff] pt-1 pb-10 sm:pt-2 sm:pb-14"
    >
      <div
        className="mx-auto w-[92%] sm:w-[82%] md:w-[75%] max-w-[1200px]"
        style={
          fitAboveFold
            ? { maxWidth: "min(92vw, 960px, max(320px, calc((100dvh - 398px) * 16 / 9)))" }
            : undefined
        }
      >
        {card}
      </div>
      {bottomActions && (
        <div className="mx-auto w-[92%] max-w-[840px] mt-5 sm:mt-6 flex flex-wrap gap-3.5 items-center justify-center">
          {bottomActions}
        </div>
      )}
    </section>
  );
}
