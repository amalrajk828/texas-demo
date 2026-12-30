"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Calendar } from "lucide-react";

export interface SidebarPostSummary {
  slug: string;
  title: string;
  date: string;
  image: string;
  imageAlt: string;
}

interface BlogDetailSidebarTabsProps {
  popular: SidebarPostSummary[];
  recent: SidebarPostSummary[];
  trending: SidebarPostSummary[];
}

type TabKey = "popular" | "recent" | "trending";

const TABS: Array<{ key: TabKey; label: string }> = [
  { key: "popular", label: "Popular" },
  { key: "recent", label: "Recent" },
  { key: "trending", label: "Trending" },
];

/**
 * Interactive 3-tab post switcher (Popular / Recent / Trending) for the blog detail sidebar.
 */
export default function BlogDetailSidebarTabs({
  popular,
  recent,
  trending,
}: BlogDetailSidebarTabsProps) {
  const [activeTab, setActiveTab] = useState<TabKey>("popular");

  const activePosts =
    activeTab === "popular" ? popular : activeTab === "recent" ? recent : trending;

  return (
    <div className="bg-white rounded-2xl border border-black/[0.06] shadow-[0_2px_12px_rgba(0,0,0,0.03)] p-5 sm:p-6">
      <div
        role="tablist"
        aria-label="Browse articles"
        className="grid grid-cols-3 rounded-lg border border-black/[0.08] bg-[#f8f9fb] p-1 mb-5"
      >
        {TABS.map((tab) => {
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.key)}
              className={`py-2 px-2 rounded-md text-[11.5px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
                isActive
                  ? "bg-[#8a302f] text-white shadow-xs"
                  : "text-[#4b5563] hover:text-[#111827]"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="flex flex-col divide-y divide-black/[0.06]">
        {activePosts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}/`}
            className="group flex items-start gap-3.5 py-3.5 first:pt-0 last:pb-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a302f] rounded-lg"
          >
            <div className="relative w-16 h-14 rounded-lg overflow-hidden bg-[#f4f4f5] shrink-0">
              <Image
                src={post.image}
                alt={post.imageAlt || post.title}
                fill
                sizes="64px"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="min-w-0 flex-1">
              <h4 className="font-heading text-[13px] font-bold text-[#111827] leading-snug line-clamp-2 group-hover:text-[#8a302f] transition-colors">
                {post.title}
              </h4>
              <span className="mt-1 inline-flex items-center gap-1.5 text-[11px] text-[#6b7280] font-medium">
                <Calendar className="w-3 h-3 text-[#8a302f]" aria-hidden="true" />
                {post.date}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
