"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, X } from "lucide-react";

export interface SphereHeroPhoto {
  slug: string;
  src: string;
  title: string;
  category: string;
}

interface BlogSphereHeroProps {
  photos: SphereHeroPhoto[];
}

interface CardSpec {
  y: number;
  r: number;
  a: number;
  tall: boolean;
}

const GOLDEN_ANGLE = 2.39996;
const BASE_SPEED = 0.0025;

/**
 * Interactive 3D Fibonacci-sphere photo stage hero for the Blog Knowledge Hub.
 * Supports pointer-drag rotation, subtle depth blur/scale, and click-to-preview modal.
 */
export default function BlogSphereHero({ photos }: BlogSphereHeroProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [selected, setSelected] = useState<SphereHeroPhoto | null>(null);

  const dragState = useRef({
    angle: 0,
    speed: BASE_SPEED,
    dragging: false,
    lastX: 0,
    moved: 0,
  });

  const specs = React.useMemo<CardSpec[]>(() => {
    const n = photos.length;
    return photos.map((_, i) => {
      const y = 1 - (2 * (i + 0.5)) / n;
      return {
        y,
        r: Math.sqrt(Math.max(0, 1 - y * y)),
        a: i * GOLDEN_ANGLE,
        tall: i % 3 === 0,
      };
    });
  }, [photos]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || photos.length === 0) return;

    let reduce = false;
    try {
      reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch {
      reduce = false;
    }

    let rafId = 0;

    const draw = () => {
      const wStage = stage.clientWidth;
      const hStage = stage.clientHeight;
      if (!wStage || !hStage) return;

      const rx = Math.min(wStage * 0.41, 720);
      const ry = Math.min(hStage * 0.34, 320);
      const size = Math.max(68, Math.min(wStage * 0.082, 130));
      const { angle } = dragState.current;

      for (let i = 0; i < specs.length; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;
        const c = specs[i];
        const t = c.a + angle;
        const x = Math.sin(t) * c.r;
        const z = Math.cos(t) * c.r;
        const depth = (z + 1) / 2;
        const w = c.tall ? size * 0.85 : size * 1.15;
        const h = c.tall ? size * 1.3 : size * 0.8;

        el.style.width = `${w}px`;
        el.style.height = `${h}px`;
        el.style.transform = `translate(-50%, -50%) translate(${x * rx}px, ${c.y * ry}px) scale(${0.7 + depth * 0.45})`;
        el.style.opacity = `${0.35 + depth * 0.65}`;
        el.style.filter = `blur(${(1 - depth) * 2.5}px)`;
        el.style.zIndex = `${Math.round(depth * 1000)}`;
      }
    };

    const loop = () => {
      const state = dragState.current;
      const isModalOpen = Boolean(dialogRef.current?.open);
      if (!state.dragging && !isModalOpen) {
        state.speed += ((reduce ? 0 : BASE_SPEED) - state.speed) * 0.04;
        state.angle += state.speed;
      }
      draw();
      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);

    const onPointerMove = (e: PointerEvent) => {
      const state = dragState.current;
      if (!state.dragging) return;
      const dx = e.clientX - state.lastX;
      state.lastX = e.clientX;
      state.moved += Math.abs(dx);
      state.speed = dx * 0.005;
      state.angle += state.speed;
    };

    const onPointerUp = () => {
      dragState.current.dragging = false;
    };

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
    };
  }, [photos.length, specs]);

  const handleStagePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragState.current.dragging = true;
    dragState.current.lastX = e.clientX;
    dragState.current.moved = 0;
  };

  const openPhoto = (photo: SphereHeroPhoto, detail: number) => {
    if (dragState.current.moved > 6 && detail) return;
    setSelected(photo);
    dialogRef.current?.showModal();
  };

  const closeModal = () => {
    dialogRef.current?.close();
    setSelected(null);
  };

  return (
    <section
      className="relative z-0 isolate h-[100svh] min-h-[600px] w-full overflow-hidden bg-white border-b border-black/[0.06]"
      aria-label="Industrial Engineering Knowledge Hub Hero"
    >
      <div
        ref={stageRef}
        onPointerDown={handleStagePointerDown}
        className="absolute inset-x-0 top-[76px] bottom-0 z-0 isolate cursor-grab active:cursor-grabbing select-none touch-pan-y"
      >
        {/* Centered Title Block (z-500 inside isolated stage so front sphere photos pass over & back ones behind, while staying below global GlassNavbar) */}
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-[500] text-center w-max max-w-[94%] px-6 py-6"
        >
          <span className="inline-block px-4 py-1.5 rounded-full border border-[#e3caca] bg-[#f6eded] text-[#8b2e2e] text-[12px] font-bold tracking-[0.08em] uppercase mb-4">
            ENGINEERING INSIGHTS
          </span>
          <h1 className="font-heading text-[clamp(30px,4.5vw,62px)] font-extrabold leading-[1.14] tracking-[-0.035em] text-[#1a1a1a]">
            Industrial Engineering
            <br />
            Knowledge Hub
          </h1>
          <p className="mt-[18px] mx-auto max-w-[720px] text-[clamp(14.5px,1.4vw,19px)] leading-[1.65] text-[#5c5c5c]">
            In-depth technical guides, engineering compliance manuals, and authoritative
            articles on fiscal metering skids, SCADA telemetry, and CEMS analyzer
            maintenance.
          </p>
        </div>

        {/* Floating Sphere Photo Cards */}
        {photos.map((photo, idx) => (
          <button
            key={photo.slug}
            ref={(el) => {
              cardRefs.current[idx] = el;
            }}
            type="button"
            aria-label={photo.title}
            onClick={(e) => openPhoto(photo, e.detail)}
            className="absolute left-1/2 top-1/2 border-0 p-0 rounded-[12px] overflow-hidden bg-[#e5e5e5] cursor-pointer shadow-[0_10px_28px_rgba(0,0,0,0.1)] will-change-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a302f]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={photo.src}
              alt=""
              loading={idx < 8 ? "eager" : "lazy"}
              decoding="async"
              draggable={false}
              className="w-full h-full object-cover block pointer-events-none"
            />
          </button>
        ))}
      </div>

      {/* Preview Dialog */}
      <dialog
        ref={dialogRef}
        onClick={closeModal}
        onCancel={closeModal}
        className="blog-sphere-dialog m-auto border-0 bg-transparent p-0 w-[min(900px,92vw)] max-w-none outline-none"
      >
        {selected && (
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex flex-col gap-3"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#8b2e2e] block mb-1">
                  {selected.category}
                </span>
                <p className="font-heading text-[16px] sm:text-[18px] font-bold text-[#1a1a1a]">
                  {selected.title}
                </p>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close preview"
                className="shrink-0 w-9 h-9 rounded-full bg-white border border-black/10 flex items-center justify-center text-[#1a1a1a] hover:text-[#8b2e2e] hover:border-[#8b2e2e]/30 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={selected.src}
              alt={selected.title}
              onClick={closeModal}
              className="w-full max-h-[72vh] object-cover rounded-[16px] block shadow-lg cursor-pointer"
            />

            <div className="flex items-center justify-end">
              <Link
                href={`/blog/${selected.slug}/`}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#8b2e2e] text-white text-[13px] font-semibold hover:bg-[#6b191b] transition-colors"
              >
                <span>Read Article</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        )}
      </dialog>

      <style jsx>{`
        .blog-sphere-dialog::backdrop {
          background: rgba(247, 246, 243, 0.93);
          backdrop-filter: blur(10px);
        }
      `}</style>
    </section>
  );
}
