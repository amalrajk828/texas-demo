"use client";

import { useCallback, useEffect, useRef, useState } from "react";

interface UseCategoryHashFilterOptions<T extends string> {
  validIds: readonly T[];
  containerId: string;
  basePath: string;
  allHashes?: readonly string[];
}

/**
 * Shared category filter state synced with URL hashes (`/#<category-id>`) and
 * navbar dropdown clicks (`tts-filter-category` custom event).
 */
export function useCategoryHashFilter<T extends string>({
  validIds,
  containerId,
  basePath,
  allHashes = [],
}: UseCategoryHashFilterOptions<T>) {
  const [activeCategory, setActiveCategory] = useState<T | "all">("all");
  const validSetRef = useRef(new Set<string>(validIds));
  const allHashSetRef = useRef(new Set<string>(allHashes));

  useEffect(() => {
    validSetRef.current = new Set<string>(validIds);
  }, [validIds]);

  useEffect(() => {
    allHashSetRef.current = new Set<string>(allHashes);
  }, [allHashes]);

  const scrollToContainer = useCallback(() => {
    requestAnimationFrame(() => {
      const target = document.getElementById(containerId);
      if (!target) return;
      const w = window as unknown as {
        __lenis?: { scrollTo?: (el: HTMLElement, opts: { offset: number }) => void };
        lenis?: { scrollTo?: (el: HTMLElement, opts: { offset: number }) => void };
      };
      const lenis = w.__lenis || w.lenis;
      if (lenis && typeof lenis.scrollTo === "function") {
        lenis.scrollTo(target, { offset: -108 });
      } else {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  }, [containerId]);

  const applyHash = useCallback(
    (rawHash: string, shouldScroll: boolean) => {
      const clean = rawHash.replace(/^#/, "").trim();
      if (!clean) return;
      if (validSetRef.current.has(clean)) {
        setActiveCategory(clean as T);
        if (shouldScroll) scrollToContainer();
      } else if (clean === containerId || allHashSetRef.current.has(clean)) {
        setActiveCategory("all");
        if (shouldScroll) scrollToContainer();
      }
    },
    [containerId, scrollToContainer]
  );

  useEffect(() => {
    applyHash(window.location.hash, true);

    const onHashOrPop = () => {
      applyHash(window.location.hash, true);
    };

    const onCustomFilter = (event: Event) => {
      const customEvent = event as CustomEvent<{ hash?: string }>;
      const detailHash = customEvent.detail?.hash;
      if (detailHash) {
        applyHash(detailHash, true);
      }
    };

    window.addEventListener("hashchange", onHashOrPop);
    window.addEventListener("popstate", onHashOrPop);
    window.addEventListener("tts-filter-category", onCustomFilter);

    return () => {
      window.removeEventListener("hashchange", onHashOrPop);
      window.removeEventListener("popstate", onHashOrPop);
      window.removeEventListener("tts-filter-category", onCustomFilter);
    };
  }, [applyHash]);

  const selectCategory = useCallback(
    (next: T | "all") => {
      setActiveCategory(next);
      if (typeof window !== "undefined") {
        const normalizedBase = basePath.endsWith("/") ? basePath : `${basePath}/`;
        const nextUrl = next === "all" ? normalizedBase : `${normalizedBase}#${next}`;
        window.history.replaceState(null, "", nextUrl);
        window.dispatchEvent(
          new CustomEvent("tts-filter-category", {
            detail: { hash: next === "all" ? containerId : next },
          })
        );
      }
    },
    [basePath, containerId]
  );

  return { activeCategory, selectCategory };
}
