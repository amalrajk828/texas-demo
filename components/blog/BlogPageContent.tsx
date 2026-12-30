"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, BookOpen, Search, X } from "lucide-react";
import BlogPagination from "./BlogPagination";

/* ─── Types ─────────────────────────────────────────────────────────── */
export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  readTime: string;
  category: string;
  pillar: string;
  icon: string;
  image: string;
  imageAlt: string;
}

interface Props {
  allPosts: BlogPost[];
}

const ALL = "All";
const POSTS_PER_PAGE = 9;

/* ─── Main component ──────────────────────────────────────────────────── */
export default function BlogPageContent({ allPosts }: Props) {
  const articlesSectionRef = useRef<HTMLDivElement>(null);
  const hasPaginatedRef = useRef(false);
  const [dayIndex, setDayIndex] = useState(0);

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      setDayIndex(Math.floor(Date.now() / 86400000));
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  const featured = allPosts.length > 0 ? allPosts[dayIndex % allPosts.length] : undefined;

  const gridPosts = (featured ? allPosts.filter((p) => p.slug !== featured.slug) : allPosts)
    .slice()
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const [activeFilter, setActiveFilter] = useState(ALL);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const categories = [ALL, ...Array.from(new Set(gridPosts.map((p) => p.category)))];

  // Hydrate optional ?category= / ?q= filter parameters from sidebar links
  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      const params = new URLSearchParams(window.location.search);
      const catParam = params.get("category");
      const qParam = params.get("q");
      if (catParam && categories.includes(catParam)) {
        setActiveFilter(catParam);
        setCurrentPage(1);
      }
      if (qParam) {
        setSearchQuery(qParam);
        setCurrentPage(1);
      }
    });
    return () => cancelAnimationFrame(raf);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Filter by category + search
  const filteredGrid = gridPosts.filter((p) => {
    const matchesCategory = activeFilter === ALL || p.category === activeFilter;
    if (!matchesCategory) return false;
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      p.title.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    );
  });

  // Pagination
  const totalPages = Math.ceil(filteredGrid.length / POSTS_PER_PAGE);
  const paginatedPosts = filteredGrid.slice(
    (currentPage - 1) * POSTS_PER_PAGE,
    currentPage * POSTS_PER_PAGE
  );

  const handleFilterChange = (cat: string) => {
    setActiveFilter(cat);
    setCurrentPage(1);
  };

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
    setCurrentPage(1);
  };

  const handlePageChange = (nextPage: number) => {
    hasPaginatedRef.current = true;
    setCurrentPage(nextPage);
  };

  // Scroll cleanly to article grid only after user-triggered pagination
  useEffect(() => {
    if (!hasPaginatedRef.current || !articlesSectionRef.current) return;
    const target = articlesSectionRef.current;
    const w = window as unknown as {
      __lenis?: { scrollTo?: (el: HTMLElement, opts?: { offset?: number }) => void };
    };
    if (w.__lenis && typeof w.__lenis.scrollTo === "function") {
      w.__lenis.scrollTo(target, { offset: -96 });
    } else {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [currentPage]);

  return (
    <div className="bg-[#ffffff] font-sans antialiased text-[#1a1a1a]">
      {/* ══════════════════════════════════════════════════════════════
          1. FEATURED ARTICLE (Clean Minimal Editorial Split)
      ══════════════════════════════════════════════════════════════ */}
      {featured && (
        <section className="pt-14 pb-10 lg:pt-20 lg:pb-14 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <Link
              href={`/blog/${featured.slug}/`}
              className="group block rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a302f] focus-visible:ring-offset-4"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                {/* Featured Image */}
                <div className="lg:col-span-6 relative aspect-[16/10] w-full rounded-[20px] overflow-hidden bg-[#f4f4f5]">
                  <Image
                    src={featured.image}
                    alt={featured.imageAlt ?? featured.title}
                    fill
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    priority
                  />
                </div>

                {/* Featured Content */}
                <div className="lg:col-span-6 flex flex-col justify-center">
                  <span className="text-[13px] font-semibold text-[#8a302f] mb-3 block">
                    {featured.category}
                  </span>

                  <h2 className="font-heading text-2xl sm:text-3xl lg:text-[2.25rem] font-bold tracking-[-0.025em] text-[#111827] leading-[1.16] mb-4 group-hover:text-[#8a302f] transition-colors duration-200">
                    {featured.title}
                  </h2>

                  <p className="text-[#595956] text-[15px] leading-[1.7] line-clamp-3 mb-6">
                    {featured.description}
                  </p>

                  <div className="flex items-center justify-between gap-4 pt-2 text-[13px] text-[#6b7280] font-medium">
                    <span>{featured.date}</span>
                    <span className="inline-flex items-center gap-1.5 text-[#8a302f] font-semibold">
                      {featured.readTime}
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </section>
      )}

      {/* ══════════════════════════════════════════════════════════════
          2. ARTICLES HEADER + FILTER / SEARCH TOOLBAR + 3-COL GRID
      ══════════════════════════════════════════════════════════════ */}
      <section ref={articlesSectionRef} id="articles" className="pt-10 pb-16 lg:pt-14 lg:pb-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Centered Editorial Section Heading */}
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full text-[12px] font-semibold text-[#8a302f] bg-[#8a302f]/[0.05] border border-[#8a302f]/20 mb-4">
              Articles
            </span>
            <h2 className="font-heading text-3xl sm:text-[2.35rem] font-bold tracking-[-0.025em] text-[#111827] leading-tight">
              Check out our newest articles
            </h2>
          </div>

          {/* Single-Row Category Filter Pills (left) + Search Box (right) */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-2 flex-wrap">
              {categories.map((cat) => {
                const isActive = activeFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    id={`filter-${cat.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                    onClick={() => handleFilterChange(cat)}
                    className={`px-3.5 py-2 rounded-lg text-[12.5px] font-medium transition-all duration-200 border cursor-pointer ${
                      isActive
                        ? "bg-[#8a302f]/[0.08] text-[#8a302f] border-[#8a302f]/35 font-semibold"
                        : "bg-white text-[#4b5563] border-black/[0.08] hover:border-[#8a302f]/35 hover:text-[#8a302f]"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Search input */}
            <div className="relative w-full lg:w-[280px] shrink-0">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6b7280] pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder="Search articles, keyword..."
                aria-label="Search articles"
                className="w-full pl-9 pr-9 py-2 rounded-lg border border-black/[0.1] bg-white text-[13px] text-[#111827] placeholder:text-[#6b7280] focus:outline-none focus:border-[#8a302f]/50 focus:ring-2 focus:ring-[#8a302f]/15 transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => handleSearchChange("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-full text-[#6b7280] hover:text-[#111827] hover:bg-black/[0.05] transition-colors cursor-pointer"
                  aria-label="Clear search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Result count */}
          <p className="text-[#6b7280] text-[12.5px] mb-8">
            Showing {paginatedPosts.length} of {filteredGrid.length} articles
          </p>

          {/* 3-Column Clean Editorial Cards Grid */}
          {filteredGrid.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="w-12 h-12 rounded-full bg-[#8a302f]/[0.08] flex items-center justify-center text-[#8a302f] mb-4">
                <BookOpen className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-[#111827]">No Articles Found</h3>
              <p className="text-[#6b7280] text-sm mt-1 max-w-xs">
                No articles match your search. Try &quot;All&quot; or adjust your filters.
              </p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-10">
                {paginatedPosts.map((post) => (
                  <ArticleCard key={post.slug} post={post} />
                ))}
              </div>

              {/* Pagination */}
              <BlogPagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
            </>
          )}
        </div>
      </section>
    </div>
  );
}

/* ─── Minimal Editorial Article Card ────────────────────────────────────── */
function ArticleCard({ post }: { post: BlogPost }) {
  const excerpt = post.description || post.title;
  return (
    <Link
      href={`/blog/${post.slug}/`}
      className="group flex flex-col h-full rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a302f] focus-visible:ring-offset-4"
    >
      <div className="relative w-full aspect-[16/10] rounded-[14px] overflow-hidden bg-[#f4f4f5] mb-4">
        <Image
          src={post.image}
          alt={post.imageAlt || post.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>

      <span className="text-[12.5px] font-semibold text-[#8a302f] mb-1.5 block">
        {post.category}
      </span>

      <h3 className="font-heading text-[18px] font-bold text-[#111827] leading-[1.35] mb-2 group-hover:text-[#8a302f] transition-colors duration-200">
        {post.title}
      </h3>

      <p className="text-[13.5px] text-[#6b7280] leading-[1.6] line-clamp-2 mb-4">
        {excerpt}
      </p>

      <div className="mt-auto flex items-center justify-between gap-3 pt-1 text-[12.5px] text-[#6b7280] font-medium">
        <span>{post.date}</span>
        <span>{post.readTime}</span>
      </div>
    </Link>
  );
}
