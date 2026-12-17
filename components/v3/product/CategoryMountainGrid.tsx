"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { CARD_TINT_PALETTE } from "./LiquidProductCard";
import "./CategoryMountainGrid.css";

export interface CategoryItem {
  title: string;
  label: string;
  statement: string;
  href: string;
  image: string;
  meta?: string;
}

interface CategoryMountainGridProps {
  categories: CategoryItem[];
}

export default function CategoryMountainGrid({ categories }: CategoryMountainGridProps) {
  const [visibleIndices, setVisibleIndices] = useState<Set<number>>(new Set());
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      const raf = requestAnimationFrame(() => {
        setVisibleIndices(new Set(categories.map((_, i) => i)));
      });
      return () => cancelAnimationFrame(raf);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idxStr = entry.target.getAttribute("data-index");
            if (idxStr !== null) {
              const idx = parseInt(idxStr, 10);
              setVisibleIndices((prev) => {
                const next = new Set(prev);
                next.add(idx);
                return next;
              });
            }
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    const cardElements = gridRef.current?.querySelectorAll(".mountain-card-wrap");
    cardElements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [categories]);

  return (
    <div className="mountain-grid cmg-catalog" ref={gridRef}>
      {categories.map((cat, idx) => {
        const tint = CARD_TINT_PALETTE[idx % CARD_TINT_PALETTE.length];
        const delayMs = (idx % 3) * 90;
        const isVisible = visibleIndices.has(idx);

        return (
          <div
            key={cat.title}
            className="mountain-card-wrap"
            data-index={idx}
          >
            <Link
              href={cat.href}
              className={`mountain-card ${isVisible ? "in" : ""}`}
              style={
                {
                  "--t1": tint.t1,
                  "--t2": tint.t2,
                  transitionDelay: `${delayMs}ms`,
                } as React.CSSProperties
              }
            >
              <div className="mountain-shot">
                <span className="mountain-go" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M7 17L17 7M8 7h9v9" />
                  </svg>
                </span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={cat.image}
                  alt={cat.title}
                  loading="lazy"
                />
              </div>

              <div className="mountain-txt">
                <div className="mountain-lab" style={{ color: "#8a302f" }}>{cat.label || cat.title}</div>
                <p
                  className="mountain-say"
                  dangerouslySetInnerHTML={{ __html: cat.statement }}
                />
              </div>
            </Link>
          </div>
        );
      })}
    </div>
  );
}
