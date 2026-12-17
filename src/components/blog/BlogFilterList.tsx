"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Search, Clock } from "lucide-react";
import { getPostPublishTimestamp } from "@/lib/blog-utils";
import { AUTHOR_DIRECTORY } from "@/lib/authors-data";

export interface BlogPostSummary {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: { name: string };
  publishedAt: string;
  publishedAtIso?: string;
  readingTime: string;
  featured: boolean;
  coverImage: string;
}

interface BlogFilterListProps {
  posts: BlogPostSummary[];
}

export default function BlogFilterList({ posts }: BlogFilterListProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [visibleGridCount, setVisibleGridCount] = useState(9);

  const categories = [
    "All",
    "Web Development",
    "Performance",
    "Security",
    "E-Commerce",
    "Plugins & Extensions",
    "Technical SEO",
    "Mobile Engineering",
    "Enterprise CRM",
    "Cloud & DevOps",
    "UI/UX Design"
  ];

  // Strictly enforce descending order by publication date
  const sortedPosts = [...posts].sort(
    (a, b) =>
      getPostPublishTimestamp(b as Parameters<typeof getPostPublishTimestamp>[0]) -
      getPostPublishTimestamp(a as Parameters<typeof getPostPublishTimestamp>[0])
  );

  const filteredPosts = sortedPosts.filter((post) => {
    const matchesCategory =
      selectedCategory === "All" || post.category === selectedCategory;
    const matchesSearch =
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const isDefaultView = selectedCategory === "All" && !searchTerm;
  const featuredPost = sortedPosts[0];
  const allGridPosts = isDefaultView
    ? filteredPosts.filter((p) => p.slug !== featuredPost?.slug)
    : filteredPosts;
  const visibleGridPosts = isDefaultView ? allGridPosts.slice(0, visibleGridCount) : allGridPosts;
  const archivedPosts = isDefaultView ? allGridPosts.slice(visibleGridCount) : [];

  return (
    <div className="font-sans">
      {/* Search & Category Filter Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 my-8 bg-[#F8FAFC]/70 border border-[#E2E8F0] rounded-[10px] p-3.5 shadow-2xs">
        {/* Categories */}
        <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto" role="group" aria-label="Filter blog posts by category">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              aria-pressed={selectedCategory === cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                selectedCategory === cat
                  ? "bg-[#0F172A] text-white border border-[#0F172A] shadow-xs"
                  : "bg-white text-[#475569] hover:text-[#0F172A] border border-[#CBD5E1] hover:border-[#2563EB]/50 hover:bg-[#F8FAFC]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-64">
          <label htmlFor="blog-search-input" className="sr-only">
            Search articles
          </label>
          <Search className="w-3.5 h-3.5 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            id="blog-search-input"
            type="search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search articles..."
            className="w-full bg-[#F8FAFC] border border-[#CBD5E1] rounded-[6px] pl-8 pr-3 py-1.5 text-xs text-[#0F172A] placeholder-[#94A3B8] focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
          />
        </div>
      </div>

      {/* Featured Post Banner */}
      {selectedCategory === "All" && !searchTerm && featuredPost && (
        <div className="my-10">
          <Link
            href={`/blog/${featuredPost.slug}/`}
            className="group card-elevated bg-white border border-[#E2E8F0] rounded-[12px] overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-12 hover:border-[#2563EB] cursor-pointer"
          >
            <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto min-h-[280px] bg-[#F1F5F9] overflow-hidden">
              <Image
                src={featuredPost.coverImage}
                alt={featuredPost.title}
                width={800}
                height={500}
                sizes="(max-width: 1024px) 100vw, 600px"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>

            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center space-x-2 text-xs text-[#64748B] font-mono mb-2">
                  <span className="text-[#2563EB] font-semibold">{featuredPost.category}</span>
                  <span>·</span>
                  <span className="text-[#0F172A] font-semibold">By {featuredPost.author?.name || AUTHOR_DIRECTORY.Anjali.name}</span>
                  <span>·</span>
                  <span className="flex items-center">
                    <Clock className="w-3 h-3 mr-1" />
                    {featuredPost.readingTime}
                  </span>
                </div>

                <h2 className="font-serif text-2xl font-medium text-[#0F172A] group-hover:text-[#2563EB] transition-colors mb-3 leading-snug">
                  {featuredPost.title}
                </h2>

                <p className="text-[#475569] text-xs sm:text-sm leading-relaxed mb-6">
                  {featuredPost.excerpt}
                </p>
              </div>

              <div className="pt-4 border-t border-[#E2E8F0] flex items-center justify-between">
                <span className="text-[11px] font-mono text-[#64748B]">{featuredPost.publishedAt}</span>
                <span className="text-xs font-semibold text-[#2563EB] group-hover:text-[#1D4ED8] group-hover:underline inline-flex items-center space-x-1">
                  <span>Read article</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </Link>
        </div>
      )}

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        {visibleGridPosts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}/`}
            className="group card-elevated bg-white border border-[#E2E8F0] rounded-[10px] overflow-hidden flex flex-col justify-between shadow-sm hover:border-[#2563EB] cursor-pointer"
          >
            <div className="relative aspect-[16/10] bg-[#F1F5F9] overflow-hidden">
              <Image
                src={post.coverImage}
                alt={post.title}
                width={760}
                height={475}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 380px"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-xs border border-[#E2E8F0] px-2.5 py-0.5 rounded-[4px] text-[10px] font-mono uppercase font-medium text-[#0F172A] shadow-2xs">
                {post.category}
              </div>
            </div>

            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center space-x-2 text-[11px] font-mono text-[#64748B] mb-2">
                  <span className="text-[#0F172A] font-medium">By {post.author?.name || AUTHOR_DIRECTORY.Anjali.name}</span>
                  <span>·</span>
                  <span>{post.publishedAt}</span>
                  <span>·</span>
                  <span>{post.readingTime}</span>
                </div>

                <h3 className="font-serif text-lg font-medium text-[#0F172A] group-hover:text-[#2563EB] transition-colors mb-2 leading-snug">
                  {post.title}
                </h3>

                <p className="text-[#475569] text-xs leading-relaxed line-clamp-3 mb-4">
                  {post.excerpt}
                </p>
              </div>

              <div className="pt-4 border-t border-[#E2E8F0]">
                <span className="text-xs font-semibold text-[#2563EB] group-hover:text-[#1D4ED8] group-hover:underline inline-flex items-center space-x-1">
                  <span>Read full breakdown</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-0.5" />
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Lightweight Crawlable Archive Links & Expand Button */}
      {archivedPosts.length > 0 && (
        <section className="mb-16 rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC] p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5 pb-3 border-b border-[#E2E8F0]">
            <div>
              <h2 className="font-serif text-xl font-medium text-[#0F172A]">
                Earlier Engineering Field Notes ({archivedPosts.length})
              </h2>
              <p className="text-xs text-[#64748B] mt-0.5">
                Browse additional architecture guides or expand cards with cover previews.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setVisibleGridCount((c) => c + 12)}
              className="px-4 py-2 rounded-[6px] bg-white hover:bg-[#EFF6FF] border border-[#CBD5E1] hover:border-[#2563EB] text-xs font-semibold text-[#0F172A] hover:text-[#2563EB] transition-colors shrink-0"
            >
              Show More Cards (+{Math.min(12, archivedPosts.length)})
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {archivedPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}/`}
                className="group p-3.5 rounded-[8px] bg-white border border-[#E2E8F0] hover:border-[#2563EB] transition-colors flex flex-col justify-between gap-2"
              >
                <span className="text-xs sm:text-sm font-medium text-[#0F172A] group-hover:text-[#2563EB] line-clamp-2 leading-snug">
                  {post.title}
                </span>
                <div className="flex items-center justify-between text-[11px] font-mono text-[#64748B]">
                  <span>{post.category}</span>
                  <span>{post.publishedAt}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
