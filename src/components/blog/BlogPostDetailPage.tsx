import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { 
  Clock, 
  ArrowRight, 
  Bookmark 
} from "lucide-react";
import type { BlogPost } from "@/lib/blog-data";
import {
  getServerPublishedBlogPosts as getPublishedBlogPosts,
  getServerPublishedBlogPostBySlug as getPublishedBlogPostBySlug
} from "@/lib/blog-mdx-server";
import {
  getPostPublishTimestamp,
  getRelatedPosts,
  PRIMARY_BLOG_AUTHOR
} from "@/lib/blog-data";
import { SERVICES } from "@/lib/services-data";
import { PORTFOLIO_PROJECTS } from "@/lib/portfolio-data";
import { toAuthorSlug } from "@/lib/authors-data";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import CtaSection from "@/components/sections/CtaSection";
import BlogPostJsonLd from "@/components/seo/BlogPostJsonLd";
import ExternalLink from "@/components/seo/ExternalLink";
import AuthorityReferences from "@/components/seo/AuthorityReferences";
import FaqAccordion from "@/components/sections/FaqAccordion";
import { buildBlogFaqs } from "@/lib/faq-data";
import { getExternalLinksForBlog } from "@/lib/external-links";
import { buildMetadata } from "@/lib/seo-config";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getPublishedBlogPosts().map((post) => ({
    slug: post.slug
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPublishedBlogPostBySlug(slug);

  if (!post) {
    return { title: "Article Not Found" };
  }

  const metaTitle = post.metaTitle || post.title;
  const publishedIso = new Date(getPostPublishTimestamp(post)).toISOString();
  const modifiedIso = post.publishedModifiedIso || publishedIso;

  return buildMetadata({
    title: metaTitle,
    skipBrandSuffix: metaTitle.length > 41,
    description: post.excerpt,
    path: `/blog/${post.slug}/`,
    image: {
      url: post.coverImage,
      width: 1200,
      height: 630,
      alt: post.title
    },
    type: "article",
    publishedTime: publishedIso,
    modifiedTime: modifiedIso,
    authors: [post.author?.name || PRIMARY_BLOG_AUTHOR.name]
  });
}

type ContentBlock =
  | { type: "code"; code: string; lang: string }
  | { type: "block"; text: string };

function tokenizeContentBlocks(content: string): ContentBlock[] {
  const blocks: ContentBlock[] = [];
  const fenceRegex = /^[ \t]*```([a-zA-Z0-9_-]*)\r?\n([\s\S]*?)^[ \t]*```/gm;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  const pushProse = (prose: string) => {
    for (const part of prose.split(/\n{2,}/)) {
      const trimmed = part.trim();
      if (trimmed) {
        blocks.push({ type: "block", text: trimmed });
      }
    }
  };

  while ((match = fenceRegex.exec(content)) !== null) {
    if (match.index > lastIndex) {
      pushProse(content.slice(lastIndex, match.index));
    }
    blocks.push({
      type: "code",
      lang: match[1] || "",
      code: match[2].replace(/\n$/, "")
    });
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < content.length) {
    pushProse(content.slice(lastIndex));
  }

  return blocks;
}

function renderFormattedText(text: string): React.ReactNode {
  const parts = text.split(/(\[.*?\]\(.*?\)|\*\*.*?\*\*|`.*?`)/g);

  return parts.map((part, i) => {
    if (!part) return null;

    const linkMatch = part.match(/^\[(.*?)\]\((.*?)\)$/);
    if (linkMatch) {
      const [, label, href] = linkMatch;
      const isInternal = href.startsWith("/");
      if (isInternal) {
        return (
          <Link
            key={i}
            href={href}
            className="text-[#2563EB] hover:text-[#1D4ED8] underline font-medium decoration-[#93C5FD] underline-offset-2 transition-colors"
          >
            {label}
          </Link>
        );
      }
      const isNofollow = href.startsWith("nofollow:");
      const cleanHref = isNofollow ? href.replace(/^nofollow:/, "") : href;
      return (
        <ExternalLink
          key={i}
          href={cleanHref}
          policy={isNofollow ? "nofollow" : "dofollow"}
          className="text-[#2563EB] hover:text-[#1D4ED8] underline font-medium decoration-[#93C5FD] underline-offset-2 transition-colors"
        >
          {label}
        </ExternalLink>
      );
    }

    if (part.startsWith("**") && part.endsWith("**") && part.length >= 4) {
      return (
        <strong key={i} className="font-semibold text-[#0F172A]">
          {part.slice(2, -2)}
        </strong>
      );
    }

    if (part.startsWith("`") && part.endsWith("`") && part.length >= 2) {
      return (
        <code
          key={i}
          className="font-mono text-xs bg-[#F1F5F9] text-[#0F172A] px-1.5 py-0.5 rounded-[3px] border border-[#E2E8F0]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }

    return part;
  });
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPublishedBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return <BlogPostArticleView post={post} />;
}

export function BlogPostArticleView({ post }: { post: BlogPost }) {

  const breadcrumbItems = [
    { label: "Blog", href: "/blog/" },
    { label: post.title }
  ];

  const publishedIso =
    post.publishedAtIso || new Date(getPostPublishTimestamp(post)).toISOString();
  const modifiedIso = post.publishedModifiedIso || publishedIso;
  const lastUpdatedDisplay =
    post.lastUpdatedLabel ||
    new Date(modifiedIso).toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric"
    });
  const visibleFaqs =
    post.faq && post.faq.length > 0 ? post.faq : buildBlogFaqs(post);
  const references =
    post.externalSources && post.externalSources.length > 0
      ? post.externalSources.map((src) => {
          let host = "Primary Documentation";
          try {
            host = new URL(src.url).hostname.replace(/^www\./, "");
          } catch {
            // fallback
          }
          return {
            label: src.name,
            href: src.url,
            source: src.verify ? `${host} [VERIFY URL]` : host,
            description: `Authoritative reference cited in this engineering guide (${src.name}).`
          };
        })
      : getExternalLinksForBlog(post.slug, post.pillar);

  const allPublished = getPublishedBlogPosts();
  const currentPostIdx = allPublished.findIndex((p) => p.slug === post.slug);
  const prevPost = currentPostIdx > 0 ? allPublished[currentPostIdx - 1] : null;
  const nextPost =
    currentPostIdx >= 0 && currentPostIdx < allPublished.length - 1
      ? allPublished[currentPostIdx + 1]
      : null;

  const relatedPosts = getRelatedPosts(post, 3);
  const matchedService = SERVICES.find((s) => s.slug === post.pillar);
  const matchedProject = PORTFOLIO_PROJECTS.find((p) => {
    if (post.pillar === "salesforce") return p.slug === "b2b-salesforce-quoting-automation";
    if (post.pillar === "shopify-bigcommerce-development") return p.slug === "specialty-apparel-shopify-store";
    if (post.pillar === "website-development") return p.slug === "fintech-portfolio-dashboard";
    if (post.pillar === "seo") return p.slug === "saas-technical-seo-architecture";
    if (post.pillar === "ios-app-development") return p.slug === "telehealth-ios-consultation-app";
    if (post.pillar === "cross-platform-app-development" || post.pillar === "android-app-development") return p.slug === "fleet-mobility-cross-platform-app";
    if (post.pillar === "ui-ux-design") return p.slug === "modular-analytics-design-system";
    if (post.pillar === "cloud-devops") return p.slug === "saas-technical-seo-architecture";
    return p.category.toLowerCase().includes(post.category.toLowerCase().slice(0, 5));
  });

  const authorName = post.author?.name || PRIMARY_BLOG_AUTHOR.name;
  const authorRole = post.author?.role || PRIMARY_BLOG_AUTHOR.role;
  const authorBio = post.author?.bio || PRIMARY_BLOG_AUTHOR.bio;
  const authorSlug = toAuthorSlug(authorName);
  const authorInitials = authorName
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const contentBlocks = tokenizeContentBlocks(post.content);
  const bottomCtaHref = post.midCta
    ? `/contact/?service=${encodeURIComponent(post.midCta.serviceParam)}`
    : "/contact/";

  return (
    <article className="py-8 bg-white text-[#0F172A] font-sans selection:bg-[#2563EB] selection:text-white">
      <BlogPostJsonLd post={post} faqs={visibleFaqs} />

      <div className="w-full lg:max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={breadcrumbItems} />

        {/* Article Header */}
        <header className="w-full my-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B] font-mono mb-3">
            <span className="px-2.5 py-0.5 rounded-[4px] bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE] font-medium">
              {post.category}
            </span>
            <span>·</span>
            <span className="flex items-center">
              <Clock className="w-3.5 h-3.5 mr-1 text-[#64748B]" />
              {post.readingTime}
            </span>
            <span>·</span>
            <span>{post.publishedAt}</span>
          </div>

          <h1 id="article-h1" className="text-3xl sm:text-5xl lg:text-6xl font-serif font-normal text-[#0F172A] tracking-tight leading-[1.15] mb-4">
            {post.title}
          </h1>

          {post.directAnswer && (
            <div className="my-5 p-5 rounded-[8px] bg-[#F8FAFC] border-l-4 border-[#2563EB] border border-[#E2E8F0] w-full">
              <p className="text-sm sm:text-base text-[#0F172A] leading-relaxed font-normal">
                {renderFormattedText(post.directAnswer)}
              </p>
            </div>
          )}

          {post.snippetDefinition && (
            <div className="my-5 p-5 rounded-[8px] bg-[#EFF6FF] border border-[#BFDBFE] w-full">
              <h2 className="font-serif text-lg font-medium text-[#0F172A] mb-1.5">
                {post.snippetDefinition.question}
              </h2>
              <p className="text-sm text-[#1E3A8A] leading-relaxed">
                {post.snippetDefinition.answer}
              </p>
            </div>
          )}

          <p className="w-full text-base sm:text-lg text-[#475569] leading-relaxed mb-6">
            {post.excerpt}
          </p>

          {/* Editorial Meta Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-b border-[#E2E8F0] py-3.5 text-xs">
            <div className="flex items-center space-x-2.5 text-[#475569]">
              <div className="w-7 h-7 rounded-full bg-[#2563EB] text-white flex items-center justify-center font-bold text-[11px] shadow-2xs">
                {authorInitials}
              </div>
              <div>
                <Link
                  href={`/authors/${authorSlug}/`}
                  className="font-semibold text-[#0F172A] hover:text-[#2563EB] hover:underline transition-colors"
                >
                  By {authorName}
                </Link>
                <span className="text-[#64748B] text-[11px] ml-1.5 hidden sm:inline">· {authorRole}</span>
              </div>
              <span className="text-[#94A3B8]">·</span>
              <span className="font-mono text-[#64748B]">Published {post.publishedAt}</span>
              <span className="text-[#94A3B8]">·</span>
              <span className="font-mono text-[#0F172A]">Last updated: {lastUpdatedDisplay}</span>
              <span className="text-[#94A3B8]">·</span>
              <span className="font-mono text-[#64748B]">{post.readingTime}</span>
            </div>

            <div className="text-[11px] text-[#2563EB] font-mono font-medium bg-[#EFF6FF] px-2 py-0.5 rounded-[4px] border border-[#BFDBFE]">
              Architecture Note
            </div>
          </div>
        </header>

        {/* Cover Image */}
        <div className="w-full relative aspect-[16/9] lg:aspect-[21/9] rounded-[10px] overflow-hidden border border-[#E2E8F0] shadow-sm my-8 bg-[#F1F5F9]">
          <Image
            src={post.coverImage}
            alt={post.title}
            width={1200}
            height={514}
            priority
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Article Layout with Sidebar */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 my-10">
          {/* Sidebar */}
          <aside className="lg:col-span-3 order-2 lg:order-1">
            <div className="sticky top-28 space-y-5">
              <div className="bg-white border border-[#E2E8F0] rounded-[8px] p-5 shadow-sm">
                <div className="flex items-center space-x-1.5 text-xs font-mono uppercase tracking-wider text-[#0F172A] font-semibold mb-3">
                  <Bookmark className="w-3.5 h-3.5 text-[#2563EB]" />
                  <span>Sections</span>
                </div>
                <nav className="space-y-1.5 text-xs">
                  {post.toc.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className="block text-[#64748B] hover:text-[#2563EB] transition-colors py-0.5"
                    >
                      {item.title}
                    </a>
                  ))}
                </nav>
              </div>

              {post.pillar === "salesforce" ? (
                <div className="bg-white border border-[#E2E8F0] rounded-[8px] p-5 shadow-sm">
                  <span className="text-[10px] font-mono uppercase text-[#64748B] block mb-1">
                    Specialized Practice
                  </span>
                  <h4 className="font-serif text-sm font-medium text-[#0F172A] mb-1">
                    Salesforce Engineering & Architecture
                  </h4>
                  <p className="text-xs text-[#475569] leading-relaxed mb-3">
                    Certified Apex, LWC, multi-cloud API sync, and governor-safe enterprise CRM infrastructure.
                  </p>
                  <Link
                    href="/salesforce/"
                    className="inline-flex items-center text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8] hover:underline"
                  >
                    <span>Salesforce Practice details</span>
                    <ArrowRight className="w-3 h-3 ml-1" />
                  </Link>
                </div>
              ) : matchedService ? (
                <div className="bg-white border border-[#E2E8F0] rounded-[8px] p-5 shadow-sm">
                  <span className="text-[10px] font-mono uppercase text-[#64748B] block mb-1">
                    Related Service
                  </span>
                  <h4 className="font-serif text-sm font-medium text-[#0F172A] mb-1">
                    {matchedService.title}
                  </h4>
                  <p className="text-xs text-[#475569] leading-relaxed mb-3">
                    {matchedService.tagline}
                  </p>
                  <Link
                    href={`/services/${matchedService.slug}/`}
                    className="inline-flex items-center text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8] hover:underline"
                  >
                    <span>{matchedService.shortTitle} details</span>
                    <ArrowRight className="w-3 h-3 ml-1" />
                  </Link>
                </div>
              ) : null}

              {matchedProject && (
                <div className="bg-white border border-[#E2E8F0] rounded-[8px] p-5 shadow-sm">
                  <span className="text-[10px] font-mono uppercase text-[#64748B] block mb-1">
                    Production Case Study
                  </span>
                  <h4 className="font-serif text-sm font-medium text-[#0F172A] mb-1">
                    {matchedProject.title}
                  </h4>
                  <p className="text-xs text-[#475569] leading-relaxed mb-3 line-clamp-2">
                    {matchedProject.summary}
                  </p>
                  <Link
                    href={`/portfolio/${matchedProject.slug}/`}
                    className="inline-flex items-center text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8] hover:underline"
                  >
                    <span>Read {matchedProject.client} case study</span>
                    <ArrowRight className="w-3 h-3 ml-1" />
                  </Link>
                </div>
              )}

              <div className="bg-[#F8FAFC] border border-[#CBD5E1] rounded-[8px] p-5 shadow-2xs">
                <span className="text-[10px] font-mono uppercase text-[#2563EB] font-semibold block mb-1">
                  Architecture Planning
                </span>
                <p className="text-xs text-[#475569] leading-relaxed mb-3">
                  Technical architecture milestones, sprint schedules, and dedicated senior engineering squads.
                </p>
                <div className="space-y-1.5 text-xs font-medium">
                  <Link
                    href="/contact/"
                    className="flex items-center text-[#2563EB] hover:underline"
                  >
                    <span>→ Request Project Proposal</span>
                  </Link>
                  <Link
                    href="/process/"
                    className="flex items-center text-[#2563EB] hover:underline"
                  >
                    <span>→ 5-Stage Engineering Process</span>
                  </Link>
                </div>
              </div>
            </div>
          </aside>

          {/* Article Content */}
          <div className="lg:col-span-9 order-1 lg:order-2 space-y-5 text-[#334155] leading-relaxed text-sm sm:text-base font-sans">
            {contentBlocks.map((entry, index) => {
              if (entry.type === "code") {
                return (
                  <pre
                    key={index}
                    className="bg-[#0F172A] text-[#F8FAFC] p-4 rounded-[6px] font-mono text-xs overflow-x-auto border border-[#1E293B] my-4"
                  >
                    <code>{entry.code}</code>
                  </pre>
                );
              }

              const trimmed = entry.text;

              if (trimmed === "[[MID_CTA]]") {
                const ctaSvc = post.midCta?.serviceParam || post.pillar;
                return (
                  <div
                    key={index}
                    className="my-7 p-5 sm:p-6 rounded-[10px] bg-[#EFF6FF] border border-[#BFDBFE] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="text-[11px] font-mono uppercase tracking-wider text-[#1D4ED8] font-semibold">
                        Fixed-Scope Architecture Review
                      </div>
                      <h3 className="font-serif text-lg sm:text-xl font-medium text-[#0F172A]">
                        {post.midCta?.title || "Get a fixed-scope quote in 24 hours"}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#334155]">
                        {post.midCta?.body ||
                          "Share your technical requirements and target launch date. Senior engineers reply within 1 business day."}
                      </p>
                    </div>
                    <Link
                      href={`/contact/?service=${encodeURIComponent(ctaSvc)}`}
                      className="px-4 py-2.5 rounded-[6px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold inline-flex items-center space-x-1.5 shrink-0"
                    >
                      <span>{post.midCta?.label || "Get a fixed-scope quote in 24 hours"}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                );
              }

              if (trimmed.startsWith("|") && trimmed.includes("\n|")) {
                const tableLines = trimmed
                  .split("\n")
                  .map((l) => l.trim())
                  .filter((l) => l.startsWith("|"));
                if (tableLines.length >= 2) {
                  const parseCells = (row: string) =>
                    row
                      .replace(/^\|/, "")
                      .replace(/\|$/, "")
                      .split("|")
                      .map((cell) => cell.trim());
                  const headers = parseCells(tableLines[0]);
                  const hasSeparator = /^[\s|:-]+$/.test(tableLines[1].replace(/\|/g, ""));
                  const bodyRows = tableLines.slice(hasSeparator ? 2 : 1).map(parseCells);
                  return (
                    <div key={index} className="my-6 overflow-x-auto rounded-[8px] border border-[#E2E8F0] shadow-2xs">
                      <table className="w-full text-left border-collapse text-xs sm:text-sm">
                        <thead className="bg-[#F8FAFC] border-b border-[#E2E8F0]">
                          <tr>
                            {headers.map((h, hIdx) => (
                              <th key={hIdx} className="px-4 py-3 font-semibold text-[#0F172A] whitespace-nowrap">
                                {renderFormattedText(h)}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E2E8F0] bg-white">
                          {bodyRows.map((row, rIdx) => (
                            <tr key={rIdx} className="hover:bg-[#F8FAFC]/60">
                              {row.map((cell, cIdx) => (
                                <td key={cIdx} className="px-4 py-3 text-[#334155] align-top leading-relaxed">
                                  {renderFormattedText(cell)}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  );
                }
              }

              if (trimmed.startsWith("![")) {
                const match = trimmed.match(/!\[([^\]]*)\]\(([^)"\s]+)(?:\s+"([^"]*)")?\)/);
                if (match) {
                  const [, alt, src, caption] = match;
                  return (
                    <figure
                      key={index}
                      className="my-8 rounded-[8px] overflow-hidden border border-[#E2E8F0] shadow-sm bg-[#F8FAFC]"
                    >
                      <div className="relative aspect-[16/10] w-full">
                        <Image
                          src={src.trim()}
                          alt={alt || post.title}
                          width={960}
                          height={600}
                          sizes="(max-width: 1024px) 100vw, 920px"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      {caption && (
                        <figcaption className="px-4 py-2.5 text-xs text-[#475569] bg-white border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2">
                          <span className="font-medium">{caption}</span>
                          <div className="flex items-center space-x-1.5">
                            <span className="text-[#CBD5E1] hidden sm:inline">·</span>
                            <span className="font-mono text-[10px] text-[#94A3B8] uppercase tracking-wider">
                              Cloud Consultancy Engineering Note
                            </span>
                          </div>
                        </figcaption>
                      )}
                    </figure>
                  );
                }
              }

              if (trimmed.startsWith("### ")) {
                const subheadingText = trimmed.replace(/^###\s+/, "").trim();
                return (
                  <h3
                    key={index}
                    className="font-serif text-xl font-normal text-[#0F172A] pt-4 pb-0.5"
                  >
                    {subheadingText}
                  </h3>
                );
              }

              if (trimmed.startsWith("## ")) {
                const headingText = trimmed.replace(/^##\s+/, "").trim();
                const matchingToc = post.toc.find(
                  (t) => t.title.toLowerCase().includes(headingText.toLowerCase().slice(0, 10))
                );
                const id = matchingToc ? matchingToc.id : undefined;

                return (
                  <h2
                    key={index}
                    id={id}
                    className="font-serif text-2xl font-normal text-[#0F172A] pt-6 pb-1 border-b border-[#E2E8F0] scroll-mt-28"
                  >
                    {headingText}
                  </h2>
                );
              }

              if (trimmed.startsWith("- [ ] ") || trimmed.startsWith("- [x] ")) {
                const items = trimmed
                  .split("\n")
                  .map((line) => line.trim())
                  .filter(Boolean);
                return (
                  <ul key={index} className="space-y-2 my-4 p-4 rounded-[8px] bg-[#F8FAFC] border border-[#E2E8F0] text-xs sm:text-sm text-[#334155] list-none">
                    {items.map((it, iIdx) => {
                      const checked = it.startsWith("- [x]");
                      const labelText = it.replace(/^- \[[ x]\]\s*/, "");
                      return (
                        <li key={iIdx} className="flex items-start space-x-2.5 list-none">
                          <span
                            aria-hidden="true"
                            className={`mt-0.5 w-4 h-4 rounded-[4px] border flex items-center justify-center text-[10px] font-bold shrink-0 ${
                              checked
                                ? "bg-[#2563EB] border-[#2563EB] text-white"
                                : "bg-white border-[#94A3B8] text-transparent"
                            }`}
                          >
                            ✓
                          </span>
                          <span>{renderFormattedText(labelText)}</span>
                        </li>
                      );
                    })}
                  </ul>
                );
              }

              if (trimmed.startsWith("- ")) {
                const items = trimmed
                  .split("\n")
                  .map((line) => line.trim())
                  .filter(Boolean)
                  .map((item) => item.replace(/^- /, ""));
                return (
                  <ul key={index} className="space-y-1.5 my-3 pl-2 text-xs sm:text-sm text-[#475569] list-none">
                    {items.map((it, iIdx) => (
                      <li key={iIdx} className="flex items-start space-x-2 list-none">
                        <span className="text-[#2563EB] mt-1 font-bold shrink-0">•</span>
                        <span>{renderFormattedText(it)}</span>
                      </li>
                    ))}
                  </ul>
                );
              }

              if (/^\d+\.\s/.test(trimmed)) {
                const items = trimmed.split("\n").filter((l) => l.trim().length > 0);
                return (
                  <ol key={index} className="space-y-1.5 my-3 pl-2 text-xs sm:text-sm text-[#475569] list-none">
                    {items.map((it, iIdx) => (
                      <li key={iIdx} className="flex items-start space-x-2 list-none">
                        <span className="font-mono text-[#2563EB] font-bold text-xs shrink-0">{iIdx + 1}.</span>
                        <span>{renderFormattedText(it.trim().replace(/^\d+\.\s*/, ""))}</span>
                      </li>
                    ))}
                  </ol>
                );
              }

              return (
                <p key={index} className="text-[#334155] text-xs sm:text-sm leading-relaxed">
                  {renderFormattedText(trimmed)}
                </p>
              );
            })}

            {post.ctaBox && (
              <div className="my-8 p-6 rounded-[10px] bg-[#F8FAFC] border border-[#CBD5E1] space-y-3 shadow-2xs">
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#2563EB] font-semibold">
                  Engineering Practice Support
                </div>
                <h3 className="font-serif text-xl font-medium text-[#0F172A]">
                  {post.ctaBox.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                  {post.ctaBox.body}
                </p>
                <div className="pt-1 flex flex-wrap gap-3">
                  <Link
                    href={post.ctaBox.primaryHref}
                    className="px-4 py-2.5 rounded-[6px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold inline-flex items-center space-x-1.5"
                  >
                    <span>{post.ctaBox.primaryLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  {post.ctaBox.secondaryHref && post.ctaBox.secondaryLabel && (
                    <Link
                      href={post.ctaBox.secondaryHref}
                      className="px-4 py-2.5 rounded-[6px] bg-white hover:bg-[#F1F5F9] border border-[#CBD5E1] text-[#0F172A] text-xs font-semibold"
                    >
                      {post.ctaBox.secondaryLabel}
                    </Link>
                  )}
                </div>
              </div>
            )}

            {/* Primary External Citations */}
            <AuthorityReferences
              compact
              title="Primary Documentation &amp; Technical References"
              subtitle="Authoritative specifications referenced in this engineering note."
              references={references}
            />

            {/* Contextual In-Article Callout Box */}
            <div className="my-10 p-5 sm:p-6 bg-[#F8FAFC] border border-[#CBD5E1] rounded-[8px] shadow-2xs">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#2563EB] font-semibold block mb-1.5">
                Senior Engineering Practice
              </span>
              <h3 className="font-serif text-lg font-medium text-[#0F172A] mb-1.5">
                Need architectural guidance on {post.category}?
              </h3>
              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed mb-4">
                We partner with founders and engineering leaders to design, build, and optimize scalable web platforms, custom e-commerce engines, and Salesforce CRM ecosystems with 100% intellectual property ownership.
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                <Link
                  href={post.pillar === "salesforce" ? "/salesforce/" : (matchedService ? `/services/${matchedService.slug}/` : "/services/")}
                  className="px-3.5 py-2 rounded-[6px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-medium text-xs inline-flex items-center space-x-1 shadow-2xs"
                >
                  <span>Explore {matchedService?.shortTitle || (post.pillar === "salesforce" ? "Salesforce Practice" : "Services")}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                {matchedProject && (
                  <Link
                    href={`/portfolio/${matchedProject.slug}/`}
                    className="px-3.5 py-2 rounded-[6px] bg-white hover:bg-[#F1F5F9] text-[#0F172A] border border-[#CBD5E1] font-medium text-xs inline-flex items-center space-x-1"
                  >
                    <span>View {matchedProject.client} Case Study</span>
                  </Link>
                )}
                <Link
                  href="/contact/"
                  className="px-3.5 py-2 rounded-[6px] bg-white hover:bg-[#F1F5F9] text-[#0F172A] border border-[#CBD5E1] font-medium text-xs inline-flex items-center space-x-1"
                >
                  <span>Request Technical Proposal</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Author Bio Box - E-E-A-T Excellence */}
        <div className="w-full my-12 p-5 sm:p-6 bg-[#F8FAFC] border border-[#E2E8F0] rounded-[8px] flex flex-col sm:flex-row items-start sm:items-center gap-4">
          {post.author?.avatar ? (
            <div className="w-12 h-12 rounded-full overflow-hidden border border-[#BFDBFE] bg-white shrink-0 shadow-sm">
              <Image
                src={post.author.avatar}
                alt={`${authorName} - ${authorRole}`}
                width={96}
                height={96}
                sizes="48px"
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <div className="w-12 h-12 rounded-full bg-[#2563EB] text-white flex items-center justify-center font-bold text-base shadow-sm shrink-0">
              {authorInitials}
            </div>
          )}
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h4 className="font-semibold text-sm text-[#0F172A]">
                <Link href={`/authors/${authorSlug}/`} className="hover:text-[#2563EB] hover:underline">
                  Written by {authorName}
                </Link>
              </h4>
              <span className="text-[10px] font-mono bg-[#EFF6FF] text-[#2563EB] px-2 py-0.5 rounded-[4px] border border-[#BFDBFE]">
                {authorRole}
              </span>
            </div>
            <p className="text-xs text-[#475569] mt-1.5 leading-relaxed">
              {authorBio}
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-4">
              <Link
                href={`/authors/${authorSlug}/`}
                className="text-xs font-semibold text-[#2563EB] hover:underline inline-flex items-center space-x-1"
              >
                <span>View all articles by {authorName}</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
              <Link
                href="/about/"
                className="text-xs font-medium text-[#475569] hover:text-[#2563EB] hover:underline inline-flex items-center space-x-1"
              >
                <span>Meet our engineering team on About Us</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>
        </div>

        {/* Chronological Previous / Next Engineering Notes */}
        {(prevPost || nextPost) && (
          <nav
            aria-label="Article navigation"
            className="w-full my-10 pt-8 border-t border-[#E2E8F0] grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {prevPost ? (
              <Link
                href={`/blog/${prevPost.slug}/`}
                className="p-4 rounded-[8px] bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#2563EB] hover:bg-[#EFF6FF] transition-colors group"
              >
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#64748B] block mb-1">
                  Newer Note
                </span>
                <span className="font-serif text-sm font-medium text-[#0F172A] group-hover:text-[#2563EB] line-clamp-1">
                  {prevPost.title}
                </span>
              </Link>
            ) : (
              <div />
            )}
            {nextPost && (
              <Link
                href={`/blog/${nextPost.slug}/`}
                className="p-4 rounded-[8px] bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#2563EB] hover:bg-[#EFF6FF] transition-colors group sm:text-right"
              >
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#64748B] block mb-1">
                  Previous Note
                </span>
                <span className="font-serif text-sm font-medium text-[#0F172A] group-hover:text-[#2563EB] line-clamp-1">
                  {nextPost.title}
                </span>
              </Link>
            )}
          </nav>
        )}

        {/* Related reading - Time-gated from relatedSlugs */}
        {relatedPosts.length > 0 && (
          <section className="w-full my-16 border-t border-[#E2E8F0] pt-14">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-2">
              <div>
                <div className="text-xs font-mono uppercase tracking-wider text-[#2563EB] font-semibold mb-1">
                  Related reading
                </div>
                <h3 className="font-serif text-2xl font-medium text-[#0F172A]">
                  Related {post.category} &amp; Architecture Notes
                </h3>
              </div>
              <Link
                href="/blog/"
                className="text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8] hover:underline inline-flex items-center space-x-1"
              >
                <span>View all engineering notes</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedPosts.map((rPost) => (
                <Link
                  key={rPost.slug}
                  href={`/blog/${rPost.slug}/`}
                  className="group bg-white border border-[#E2E8F0] rounded-[8px] overflow-hidden flex flex-col justify-between shadow-xs hover:border-[#2563EB] hover:shadow-md transition-all"
                >
                  <div>
                    <div className="relative aspect-[16/10] bg-[#F1F5F9] overflow-hidden">
                      <Image
                        src={rPost.coverImage}
                        alt={rPost.title}
                        width={640}
                        height={400}
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 360px"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute top-2.5 left-2.5 bg-white/95 backdrop-blur-xs border border-[#E2E8F0] px-2 py-0.5 rounded-[4px] text-[10px] font-mono uppercase font-semibold text-[#0F172A] shadow-2xs">
                        {rPost.category}
                      </div>
                    </div>

                    <div className="p-4 sm:p-5">
                      <div className="flex items-center space-x-2 text-[11px] font-mono text-[#64748B] mb-2">
                        <span className="text-[#0F172A] font-medium">By {rPost.author?.name || PRIMARY_BLOG_AUTHOR.name}</span>
                        <span>·</span>
                        <span>{rPost.readingTime}</span>
                      </div>

                      <h4 className="font-serif text-base font-medium text-[#0F172A] mb-2 leading-snug group-hover:text-[#2563EB] transition-colors line-clamp-2">
                        {rPost.title}
                      </h4>

                      <p className="text-xs text-[#475569] leading-relaxed line-clamp-2">
                        {rPost.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="px-4 sm:px-5 pb-4 pt-2 border-t border-[#F1F5F9] flex items-center justify-between text-[11px]">
                    <span className="font-mono text-[#64748B]">{rPost.publishedAt}</span>
                    <span className="font-semibold text-[#2563EB] group-hover:underline inline-flex items-center">
                      <span>Read note</span>
                      <ArrowRight className="w-3 h-3 ml-1" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Article FAQs */}
        <FaqAccordion
          faqs={visibleFaqs}
          title="Key Takeaways &amp; FAQs"
        />

        {/* Closing CTA */}
        <CtaSection
          title="Have a project in mind? Get a fixed-scope quote in 24 hours."
          description="We engineer scalable cloud architecture, custom web platforms, and Salesforce CRM systems from Kolkata with US-timezone overlap and 100% IP ownership."
          primaryCtaText="Get a fixed-scope quote in 24 hours"
          primaryCtaHref={bottomCtaHref}
        />
      </div>
    </article>
  );
}
