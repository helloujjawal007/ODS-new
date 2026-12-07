import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BookOpen, Clock, Globe2, ShieldCheck } from "lucide-react";
import { AUTHOR_PROFILES, getAuthorBySlug, toAuthorSlug } from "@/lib/authors-data";
import { getPublishedBlogPosts } from "@/lib/blog-data";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import CtaSection from "@/components/sections/CtaSection";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_CONFIG, buildMetadata, getBreadcrumbJsonLd } from "@/lib/seo-config";

interface AuthorPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return AUTHOR_PROFILES.map((author) => ({
    slug: author.slug
  }));
}

export async function generateMetadata({ params }: AuthorPageProps): Promise<Metadata> {
  const { slug } = await params;
  const author = getAuthorBySlug(slug);

  if (!author) {
    return { title: "Author Not Found" };
  }

  return buildMetadata({
    title: `${author.name} — ${author.role}`,
    description: `${author.bio.slice(0, 152)}`,
    path: `/authors/${author.slug}/`,
    image: author.avatar || "/images/about_team_studio.webp"
  });
}

export default async function AuthorDetailPage({ params }: AuthorPageProps) {
  const { slug } = await params;
  const author = getAuthorBySlug(slug);

  if (!author) {
    notFound();
  }

  const publishedArticles = getPublishedBlogPosts().filter(
    (post) => toAuthorSlug(post.author?.name || "") === author.slug
  );

  const initials = author.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const breadcrumbSchema = getBreadcrumbJsonLd([
    { name: "Home", url: "/" },
    { name: "Authors", url: "/authors/" },
    { name: author.name, url: `/authors/${author.slug}/` }
  ]);

  const profileGraphSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${SITE_CONFIG.url}/authors/${author.slug}/#profilepage`,
    url: `${SITE_CONFIG.url}/authors/${author.slug}/`,
    name: `${author.name} — Author Profile | Cloud Consultancy`,
    mainEntity: {
      "@type": "Person",
      "@id": `${SITE_CONFIG.url}/authors/${author.slug}/#person`,
      name: author.name,
      jobTitle: author.role,
      description: author.bio,
      url: `${SITE_CONFIG.url}/authors/${author.slug}/`,
      worksFor: { "@id": `${SITE_CONFIG.url}/#organization` },
      sameAs: ["[PLACEHOLDER: author's LinkedIn]"]
    }
  };

  return (
    <div className="py-8 bg-white text-[#0F172A] font-sans selection:bg-[#2563EB] selection:text-white">
      <JsonLd id={`schema-breadcrumb-author-${author.slug}`} data={breadcrumbSchema} />
      <JsonLd id={`schema-profile-author-${author.slug}`} data={profileGraphSchema} />

      <div className="w-full lg:max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Authors", href: "/authors/" },
            { label: author.name }
          ]}
        />

        {/* Author Bio Header */}
        <section className="my-10 bg-[#F8FAFC] border border-[#E2E8F0] rounded-[12px] p-6 sm:p-10">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            {author.avatar ? (
              <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-[#BFDBFE] bg-white shrink-0 shadow-xs">
                <Image
                  src={author.avatar}
                  alt={`${author.name} - ${author.role}`}
                  width={192}
                  height={192}
                  priority
                  sizes="96px"
                  className="w-full h-full object-cover"
                />
              </div>
            ) : (
              <div className="w-24 h-24 rounded-full bg-[#2563EB] text-white flex items-center justify-center font-bold text-2xl shrink-0 shadow-xs">
                {initials}
              </div>
            )}

            <div className="flex-1 space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-[4px] bg-[#EFF6FF] border border-[#BFDBFE] text-[11px] font-mono uppercase tracking-wider text-[#1D4ED8] font-semibold">
                  {author.role}
                </span>
                <span className="inline-flex items-center space-x-1 text-[11px] font-mono text-[#64748B]">
                  <Globe2 className="w-3.5 h-3.5 text-[#2563EB]" />
                  <span>{author.location}</span>
                </span>
                <span className="text-[11px] font-mono text-[#64748B]">
                  [PLACEHOLDER: confirm bio &amp; LinkedIn]
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-serif font-normal text-[#0F172A] tracking-tight">
                {author.name}
              </h1>

              <p className="w-full text-sm sm:text-base text-[#475569] leading-relaxed">
                {author.extendedBio}
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {author.focusAreas.map((area) => (
                  <span
                    key={area}
                    className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-[6px] bg-white border border-[#E2E8F0] text-xs font-mono text-[#334155]"
                  >
                    <ShieldCheck className="w-3.5 h-3.5 text-[#2563EB]" />
                    <span>{area}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Published Articles by Author */}
        <section className="my-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-3 border-b border-[#E2E8F0] pb-4">
            <div>
              <div className="inline-flex items-center space-x-1.5 text-xs font-mono uppercase tracking-wider text-[#2563EB] font-semibold mb-1">
                <BookOpen className="w-3.5 h-3.5" />
                <span>Published Engineering Notes</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-serif font-normal text-[#0F172A]">
                Articles by {author.name} ({publishedArticles.length})
              </h2>
            </div>
            <div className="flex items-center gap-4 text-xs font-semibold">
              <Link href="/authors/" className="text-[#475569] hover:text-[#2563EB]">
                All Authors →
              </Link>
              <Link href="/blog/" className="text-[#2563EB] hover:underline">
                All Engineering Notes →
              </Link>
            </div>
          </div>

          {publishedArticles.length === 0 ? (
            <div className="p-8 rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC] text-sm text-[#475569]">
              Articles by {author.name} are scheduled in our editorial pipeline. Browse{" "}
              <Link href="/blog/" className="text-[#2563EB] font-semibold hover:underline">
                all published engineering notes
              </Link>{" "}
              or{" "}
              <Link href="/contact/" className="text-[#2563EB] font-semibold hover:underline">
                contact our team
              </Link>
              .
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {publishedArticles.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}/`}
                  className="group bg-white border border-[#E2E8F0] rounded-[8px] overflow-hidden flex flex-col justify-between shadow-sm hover:border-[#2563EB] hover:shadow-md transition-all"
                >
                  <div>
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

                    <div className="p-5 space-y-2">
                      <div className="flex items-center space-x-2 text-[11px] font-mono text-[#64748B]">
                        <span>{post.publishedAt}</span>
                        <span>·</span>
                        <span className="flex items-center">
                          <Clock className="w-3 h-3 mr-1" />
                          {post.readingTime}
                        </span>
                      </div>
                      <h3 className="font-serif text-lg font-medium text-[#0F172A] group-hover:text-[#2563EB] transition-colors leading-snug">
                        {post.title}
                      </h3>
                      <p className="text-xs text-[#475569] leading-relaxed line-clamp-3">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 py-3.5 border-t border-[#E2E8F0]">
                    <span className="text-xs font-semibold text-[#2563EB] group-hover:underline inline-flex items-center space-x-1">
                      <span>Read full article</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>

        <CtaSection
          title={`Need technical guidance from ${author.name} & our team?`}
          description="Request a fixed-scope proposal within 24 hours—100% repository and IP ownership included."
          primaryCtaText="Get a fixed-scope quote in 24 hours"
          primaryCtaHref="/contact/"
        />
      </div>
    </div>
  );
}
