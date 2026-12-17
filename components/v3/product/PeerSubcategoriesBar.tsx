"use client";

import React from "react";
import Link from "next/link";
import { getPeerSubcategories, normalizeProductPath } from "@/lib/product-hierarchy";

interface PeerSubcategoriesBarProps {
  categoryPath?: string;
}

/**
 * Shared Tier-2 sibling sub-category switcher rendered at the bottom of leaf
 * product catalog grids to let visitors move horizontally within the Main Category.
 */
export default function PeerSubcategoriesBar({
  categoryPath = "",
}: PeerSubcategoriesBarProps) {
  if (!categoryPath) return null;

  const { pillar, peers } = getPeerSubcategories(categoryPath);
  if (!pillar || peers.length <= 1) return null;

  const currentNorm = normalizeProductPath(categoryPath);

  return (
    <div className="mt-14 pt-8 border-t border-black/[0.08]">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
        <span className="text-[11px] font-mono uppercase tracking-[0.14em] font-bold text-[#8a302f]">
          More Sub-Categories in {pillar.shortTitle}
        </span>
        <Link
          href={`/products/#${pillar.id}`}
          className="text-[12.5px] font-semibold text-[#595956] hover:text-[#8a302f] transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[#8a302f] rounded"
        >
          Back to {pillar.shortTitle} Overview →
        </Link>
      </div>
      <div className="flex flex-wrap gap-2">
        {peers.map((peer) => {
          const peerBase = normalizeProductPath(peer.href.split("#")[0]);
          const isCurrent = peerBase === currentNorm;
          return (
            <Link
              key={peer.id}
              href={peer.href}
              className={`px-3.5 py-2 rounded-full text-[13px] font-semibold border transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[#8a302f] ${
                isCurrent
                  ? "bg-[#8a302f] text-white border-[#8a302f]"
                  : "bg-white text-[#1a1a1a] border-black/[0.08] hover:border-[#8a302f]/40 hover:text-[#8a302f]"
              }`}
            >
              {peer.label}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
