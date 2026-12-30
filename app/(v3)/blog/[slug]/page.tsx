import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight, Calendar, Clock, ArrowLeft, Mail, MessageCircle } from "lucide-react";
import { blogArticles } from "@/lib/blogArticles";
import { blogMetadata } from "@/lib/blogMetadata";
import { SITE_URL } from "@/lib/site";
import { BreadcrumbJsonLd } from "@/components/schema/BreadcrumbJsonLd";
import { BlogPostingJsonLd } from "@/components/schema/BlogPostingJsonLd";
import { FaqPageJsonLd } from "@/components/schema/FaqPageJsonLd";
import { SpeakableJsonLd } from "@/components/schema/SpeakableJsonLd";
import PageFaqSection from "@/components/PageFaqSection";
import CTASection from "@/components/v3/CTASection";
import BlogDetailSidebarTabs from "@/components/blog/BlogDetailSidebarTabs";

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  return Object.keys(blogArticles).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = blogArticles[slug];
  if (!article) return {};

  const imageUrl = article.image.startsWith("http")
    ? article.image
    : `${SITE_URL}${article.image}`;

  return {
    title: article.seoTitle,
    description: article.metaDescription,
    keywords: article.keywords,
    alternates: { canonical: `/blog/${slug}/` },
    robots: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
    },
    openGraph: {
      title: article.seoTitle,
      description: article.metaDescription,
      url: `/blog/${slug}/`,
      type: "article",
      publishedTime: article.date,
      modifiedTime: article.date,
      authors: ["Texas Technical Services"],
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: article.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      site: "@texastechserv",
      title: article.seoTitle,
      description: article.metaDescription,
      images: [imageUrl],
    },
  };
}

export default async function BlogArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = blogArticles[slug];
  if (!article) notFound();

  const faqItems: { q: string; a: string }[] = [];
  const faqMatch = article.content.match(/<h2>Frequently Asked Questions[\s\S]*$/i);
  if (faqMatch) {
    const qaPattern =
      /<p><strong>Q:\s*(.*?)<\/strong><br\s*\/?>\s*<strong>A:<\/strong>\s*(.*?)<\/p>/gi;
    let m;
    while ((m = qaPattern.exec(faqMatch[0])) !== null) {
      faqItems.push({ q: m[1].trim(), a: m[2].trim() });
    }
  }

  // Calculate wordCount from content (strip HTML tags)
  const contentWithoutFaq = article.content.split(
    /<h2>Frequently Asked Questions[\s\S]*$/i
  )[0];
  const textOnly = contentWithoutFaq
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const wordCount = textOnly.split(/\s+/).length;

  // Related articles (up to 3)
  const related = Object.entries(blogArticles)
    .filter(([s, a]) => a.category === article.category && s !== slug)
    .slice(0, 3);

  // Sidebar data: Category counts + sample thumbnails
  const categoryStatsMap = new Map<string, { name: string; count: number; image: string }>();
  for (const item of blogMetadata) {
    const existing = categoryStatsMap.get(item.category);
    if (existing) {
      existing.count += 1;
    } else {
      categoryStatsMap.set(item.category, {
        name: item.category,
        count: 1,
        image: item.image,
      });
    }
  }
  const sidebarCategories = Array.from(categoryStatsMap.values());

  // Sidebar tabs: Popular, Recent, Trending
  const otherPosts = blogMetadata.filter((p) => p.slug !== slug);
  const recentPosts = [...otherPosts]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 4);
  const popularPosts = otherPosts.slice(0, 4);
  const trendingPosts = otherPosts
    .filter((_, idx) => idx % 7 === 0)
    .slice(0, 4);

  // Sidebar tag cloud: combine article keywords with core engineering tags
  const articleTags = (article.keywords || "")
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);
  const defaultTags = [
    "Custody Transfer",
    "API MPMS",
    "SCADA",
    "PLC",
    "CEMS",
    "NDT",
    "Flow Meters",
    "Calibration",
    "LNG",
    "Instrumentation",
  ];
  const tagCloud = Array.from(new Set([...articleTags, ...defaultTags])).slice(0, 12);

  return (
    <div className="min-h-screen bg-[#f6f7f9] font-sans antialiased text-[#0f172a]">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", href: "/" },
          { name: "Blog", href: "/blog/" },
          { name: article.category, href: `/blog/${slug}/` },
        ]}
      />
      <BlogPostingJsonLd
        headline={article.title}
        description={article.description}
        image={article.image}
        url={`/blog/${slug}/`}
        datePublished={article.date}
        dateModified={article.date}
        wordCount={wordCount}
        category={article.category}
        keywords={article.keywords}
      />
      {faqItems.length > 0 && <FaqPageJsonLd items={faqItems} />}
      <SpeakableJsonLd headline={article.title} />

      {/* ══ TWO-COLUMN EDITORIAL ARTICLE + SIDEBAR LAYOUT ═════════ */}
      <article className="pt-28 pb-16 lg:pt-32 lg:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* ── LEFT MAIN COLUMN: Article + FAQ Card ── */}
            <div className="lg:col-span-8 space-y-8 min-w-0">
              <div className="bg-white rounded-2xl border border-black/[0.06] shadow-[0_2px_12px_rgba(0,0,0,0.03)] p-6 sm:p-10">
                {/* Category Pill */}
                <Link
                  href={`/blog/?category=${encodeURIComponent(article.category)}#articles`}
                  className="inline-flex items-center px-3 py-1 rounded-md text-[11px] font-bold uppercase tracking-[0.1em] bg-[#8a302f] text-white hover:bg-[#6b191b] transition-colors mb-4"
                >
                  {article.category}
                </Link>

                {/* Title */}
                <h1 className="font-heading text-2xl sm:text-3xl lg:text-[2.2rem] font-extrabold tracking-[-0.025em] text-[#111827] leading-[1.2] mb-4">
                  {article.title}
                </h1>

                {/* Compact Meta Line */}
                <div className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-6 border-b border-black/[0.06]">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[12.5px] text-[#595956] font-medium">
                    <div className="flex items-center gap-2 text-[#111827] font-semibold">
                      <Image
                        src="/logo.svg"
                        alt="Texas Technical Services Emblem"
                        width={22}
                        height={22}
                        className="w-[22px] h-[22px] object-contain shrink-0"
                      />
                      <span>Texas Technical Services</span>
                    </div>
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#8a302f]" aria-hidden="true" />
                      {article.date}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#8a302f]" aria-hidden="true" />
                      {article.readTime}
                    </span>
                  </div>

                  <Link
                    href="/blog/"
                    className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#595956] hover:text-[#8a302f] transition-colors"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>All Articles</span>
                  </Link>
                </div>

                {/* Featured Image */}
                <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden mb-8 bg-[#f4f4f5]">
                  <Image
                    src={article.image}
                    alt={article.imageAlt}
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 780px"
                  />
                </div>

                {/* Photo Credit if present */}
                {article.imageCredit && (
                  <div className="text-[12px] text-slate-400 mb-8 text-right italic flex items-center justify-end gap-1">
                    <span>Photo by</span>
                    <a
                      href={article.imageCredit.profileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline hover:text-[#8a302f] transition-colors font-medium"
                    >
                      {article.imageCredit.name}
                    </a>
                    <span>on</span>
                    <a
                      href={article.imageCredit.photoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline hover:text-[#8a302f] transition-colors font-medium"
                    >
                      Unsplash
                    </a>
                  </div>
                )}

                {/* Prose Content */}
                <div
                  className="prose prose-slate prose-lg max-w-none text-[#334155] leading-relaxed
                    prose-headings:font-heading prose-headings:text-[#111827] prose-headings:font-bold prose-headings:tracking-tight
                    prose-h2:text-xl prose-h2:sm:text-2xl prose-h2:mt-10 prose-h2:mb-4 prose-h2:pt-6 prose-h2:border-t prose-h2:border-black/[0.06]
                    prose-h3:text-lg prose-h3:mt-7 prose-h3:mb-3
                    prose-p:text-[15.5px] prose-p:leading-[1.8] prose-p:mb-5
                    prose-a:text-[#8a302f] prose-a:font-semibold prose-a:underline hover:prose-a:text-[#6b191b]
                    prose-strong:text-[#111827] prose-strong:font-bold
                    prose-ul:my-5 prose-li:my-1.5 prose-li:text-[15.5px] prose-li:leading-relaxed
                    prose-table:border-collapse prose-table:my-8 prose-th:bg-[#f8f9fb] prose-th:p-3.5 prose-th:border prose-th:border-slate-200 prose-td:p-3.5 prose-td:border prose-td:border-slate-200
                    prose-blockquote:border-l-4 prose-blockquote:border-[#8a302f] prose-blockquote:bg-[#f6f7f9] prose-blockquote:py-4 prose-blockquote:px-6 prose-blockquote:rounded-xl prose-blockquote:not-italic"
                  dangerouslySetInnerHTML={{ __html: contentWithoutFaq }}
                />

                {/* Bottom Article Navigation */}
                <div className="mt-12 pt-7 border-t border-black/[0.06] flex flex-wrap items-center justify-between gap-4">
                  <Link
                    href="/blog/"
                    className="inline-flex items-center gap-2 text-[13.5px] font-bold text-[#8a302f] hover:underline"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back to Knowledge Hub</span>
                  </Link>
                  <Link
                    href="/contacts/"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#8a302f] text-white text-[13px] font-semibold hover:bg-[#6b191b] transition-colors shadow-xs"
                  >
                    <span>Speak to an Engineer</span>
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              {/* FAQ Card in Main Column (if present) */}
              {faqItems.length > 0 && (
                <div className="bg-white rounded-2xl border border-black/[0.06] shadow-[0_2px_12px_rgba(0,0,0,0.03)] p-6 sm:p-10">
                  <PageFaqSection
                    items={faqItems}
                    title="Frequently Asked Questions"
                    highlight="Technical Reference"
                  />
                </div>
              )}
            </div>

            {/* ── RIGHT SIDEBAR: Sticky 4-Widget Editorial Stack ── */}
            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
              {/* 1. Social Networks Widget */}
              <div className="bg-white rounded-2xl border border-black/[0.06] shadow-[0_2px_12px_rgba(0,0,0,0.03)] p-5 sm:p-6">
                <h2 className="font-heading text-[16px] font-bold text-[#111827] mb-4">
                  Social Networks
                </h2>
                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href="https://www.linkedin.com/company/texas-technical-service-company/home/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 p-2.5 rounded-xl border border-black/[0.06] bg-[#f8f9fb] hover:border-[#0A66C2]/40 transition-colors"
                  >
                    <span className="w-7 h-7 rounded-lg bg-[#0A66C2] text-white flex items-center justify-center text-[11px] font-extrabold shrink-0">
                      in
                    </span>
                    <span className="text-[12.5px] font-semibold text-[#111827] truncate">
                      LinkedIn
                    </span>
                  </a>

                  <a
                    href="https://www.instagram.com/texastechserv"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 p-2.5 rounded-xl border border-black/[0.06] bg-[#f8f9fb] hover:border-[#E1306C]/40 transition-colors"
                  >
                    <span className="w-7 h-7 rounded-lg bg-gradient-to-tr from-[#f58529] via-[#dd2a7b] to-[#8134af] text-white flex items-center justify-center text-[10px] font-extrabold shrink-0">
                      IG
                    </span>
                    <span className="text-[12.5px] font-semibold text-[#111827] truncate">
                      Instagram
                    </span>
                  </a>

                  <a
                    href="https://www.facebook.com/TTSKUWAIT/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 p-2.5 rounded-xl border border-black/[0.06] bg-[#f8f9fb] hover:border-[#1877F2]/40 transition-colors"
                  >
                    <span className="w-7 h-7 rounded-lg bg-[#1877F2] text-white flex items-center justify-center text-[12px] font-extrabold shrink-0">
                      f
                    </span>
                    <span className="text-[12.5px] font-semibold text-[#111827] truncate">
                      Facebook
                    </span>
                  </a>

                  <a
                    href="https://www.youtube.com/@TEXASTECHNICALSERVICES"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 p-2.5 rounded-xl border border-black/[0.06] bg-[#f8f9fb] hover:border-[#FF0000]/40 transition-colors"
                  >
                    <span className="w-7 h-7 rounded-lg bg-[#FF0000] text-white flex items-center justify-center text-[10px] font-extrabold shrink-0">
                      YT
                    </span>
                    <span className="text-[12.5px] font-semibold text-[#111827] truncate">
                      YouTube
                    </span>
                  </a>

                  <a
                    href="https://wa.me/96597243755"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 p-2.5 rounded-xl border border-black/[0.06] bg-[#f8f9fb] hover:border-[#25D366]/40 transition-colors"
                  >
                    <span className="w-7 h-7 rounded-lg bg-[#16A34A] text-white flex items-center justify-center shrink-0">
                      <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                    <span className="text-[12.5px] font-semibold text-[#111827] truncate">
                      WhatsApp
                    </span>
                  </a>

                  <a
                    href="mailto:info@texastechserv.com"
                    className="flex items-center gap-2.5 p-2.5 rounded-xl border border-black/[0.06] bg-[#f8f9fb] hover:border-[#8a302f]/40 transition-colors"
                  >
                    <span className="w-7 h-7 rounded-lg bg-[#8a302f] text-white flex items-center justify-center shrink-0">
                      <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                    <span className="text-[12.5px] font-semibold text-[#111827] truncate">
                      Email Us
                    </span>
                  </a>
                </div>
              </div>

              {/* 2. Categories Widget */}
              <div className="bg-white rounded-2xl border border-black/[0.06] shadow-[0_2px_12px_rgba(0,0,0,0.03)] p-5 sm:p-6">
                <h2 className="font-heading text-[16px] font-bold text-[#111827] mb-4">
                  Categories
                </h2>
                <div className="flex flex-col gap-3">
                  {sidebarCategories.map((cat) => (
                    <Link
                      key={cat.name}
                      href={`/blog/?category=${encodeURIComponent(cat.name)}#articles`}
                      className="group relative h-[58px] rounded-xl overflow-hidden flex items-center justify-center border border-black/[0.06]"
                    >
                      <Image
                        src={cat.image}
                        alt=""
                        fill
                        sizes="360px"
                        className="object-cover brightness-[0.65] saturate-[0.75] transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="relative z-10 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-white/95 shadow-xs text-[12px] font-bold text-[#111827] group-hover:text-[#8a302f] transition-colors">
                        <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded bg-[#8a302f] text-white text-[10px] font-bold">
                          {cat.count}
                        </span>
                        <span>{cat.name}</span>
                      </span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* 3. Popular / Recent / Trending Tabs Widget */}
              <BlogDetailSidebarTabs
                popular={popularPosts.map((p) => ({
                  slug: p.slug,
                  title: p.title,
                  date: p.date,
                  image: p.image,
                  imageAlt: p.imageAlt,
                }))}
                recent={recentPosts.map((p) => ({
                  slug: p.slug,
                  title: p.title,
                  date: p.date,
                  image: p.image,
                  imageAlt: p.imageAlt,
                }))}
                trending={trendingPosts.map((p) => ({
                  slug: p.slug,
                  title: p.title,
                  date: p.date,
                  image: p.image,
                  imageAlt: p.imageAlt,
                }))}
              />

              {/* 4. Tag Cloud Widget */}
              <div className="bg-white rounded-2xl border border-black/[0.06] shadow-[0_2px_12px_rgba(0,0,0,0.03)] p-5 sm:p-6">
                <h2 className="font-heading text-[16px] font-bold text-[#111827] mb-4">
                  Tag Cloud
                </h2>
                <div className="flex flex-wrap gap-2">
                  {tagCloud.map((tag) => (
                    <Link
                      key={tag}
                      href={`/blog/?q=${encodeURIComponent(tag)}#articles`}
                      className="px-2.5 py-1.5 rounded-md border border-black/[0.08] bg-[#f8f9fb] text-[11px] font-semibold uppercase tracking-wide text-[#4b5563] hover:bg-[#8a302f] hover:text-white hover:border-[#8a302f] transition-colors"
                    >
                      {tag}
                    </Link>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </article>

      {/* ══ SECTION (White): Related Articles ═════════════════════ */}
      {related.length > 0 && (
        <section className="py-16 lg:py-20 bg-white border-t border-black/[0.06]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-[12px] font-bold tracking-[0.2em] text-[#8a302f] uppercase block mb-2">
                Continue Reading
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#111827] tracking-tight">
                Related Technical Guides &amp; Insights
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-10">
              {related.map(([s, a]) => (
                <Link
                  key={s}
                  href={`/blog/${s}/`}
                  className="group flex flex-col h-full rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a302f] focus-visible:ring-offset-4"
                >
                  <div className="relative w-full aspect-[16/10] rounded-[14px] overflow-hidden bg-[#f4f4f5] mb-4">
                    <Image
                      src={a.image}
                      alt={a.imageAlt || a.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <span className="text-[12.5px] font-semibold text-[#8a302f] mb-1.5 block">
                    {a.category}
                  </span>
                  <h3 className="font-heading text-[18px] font-bold text-[#111827] leading-[1.35] mb-2 group-hover:text-[#8a302f] transition-colors duration-200">
                    {a.title}
                  </h3>
                  <p className="text-[13.5px] text-[#6b7280] leading-[1.6] line-clamp-2 mb-4">
                    {a.description || a.title}
                  </p>
                  <div className="mt-auto flex items-center justify-between gap-3 pt-1 text-[12.5px] text-[#6b7280] font-medium">
                    <span>{a.date}</span>
                    <span>{a.readTime}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ══ CTA SECTION ═══════════════════════════════════════════ */}
      <CTASection
        title="Need Technical Guidance on Your Facility Instrumentation?"
        subtitle="Our instrumentation and control engineers across Kuwait and Dubai are ready to review your custody transfer, SCADA, and compliance specifications."
        primaryAction={{
          label: "Consult an Engineer",
          href: "/contacts/",
        }}
        secondaryAction={{
          label: "Explore All Services",
          href: "/services/",
        }}
      />
    </div>
  );
}
