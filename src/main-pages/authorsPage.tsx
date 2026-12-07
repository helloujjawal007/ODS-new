import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, ShieldCheck, Users } from "lucide-react";
import { AUTHOR_PROFILES, toAuthorSlug } from "@/lib/authors-data";
import { getPublishedBlogPosts } from "@/lib/blog-data";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import CtaSection from "@/components/sections/CtaSection";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_CONFIG, buildMetadata, getBreadcrumbJsonLd } from "@/lib/seo-config";

export const metadata: Metadata = buildMetadata({
  title: "Engineering Authors & Architects | Cloud Consultancy",
  description:
    "Meet the senior Cloud Consultancy engineers and architects writing our production guides on Next.js, Technical SEO, Salesforce CRM, Mobile, and Cloud DevOps.",
  path: "/authors/",
  image: "/images/about_team_studio.webp"
});

export default function AuthorsDirectoryPage() {
  const publishedPosts = getPublishedBlogPosts();

  const breadcrumbSchema = getBreadcrumbJsonLd([
    { name: "Home", url: "/" },
    { name: "Blog", url: "/blog/" },
    { name: "Authors", url: "/authors/" }
  ]);

  const authorsGraphSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${SITE_CONFIG.url}/authors/#collection`,
    url: `${SITE_CONFIG.url}/authors/`,
    name: "Cloud Consultancy Engineering Authors",
    description:
      "Editorial contributors and senior software architects writing technical guides at Cloud Consultancy.",
    mainEntity: AUTHOR_PROFILES.map((author) => ({
      "@type": "Person",
      "@id": `${SITE_CONFIG.url}/authors/${author.slug}/#person`,
      name: author.name,
      jobTitle: author.role,
      url: `${SITE_CONFIG.url}/authors/${author.slug}/`,
      worksFor: { "@id": `${SITE_CONFIG.url}/#organization` }
    }))
  };

  return (
    <div className="py-8 bg-white text-[#0F172A] font-sans selection:bg-[#2563EB] selection:text-white">
      <JsonLd id="schema-breadcrumb-authors" data={breadcrumbSchema} />
      <JsonLd id="schema-collection-authors" data={authorsGraphSchema} />

      <div className="w-full lg:max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Blog", href: "/blog/" }, { label: "Authors" }]} />

        <section className="my-10 border-b border-[#E2E8F0] pb-12">
          <div className="w-full space-y-4">
            <div className="inline-flex items-center space-x-2 text-xs font-mono uppercase tracking-wider text-[#2563EB] font-semibold">
              <Users className="w-3.5 h-3.5" />
              <span>Editorial &amp; Architecture Contributors</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-serif font-normal text-[#0F172A] tracking-tight leading-[1.15]">
              Cloud Consultancy Authors &amp; Technical Architects
            </h1>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              Every engineering note on Cloud Consultancy is authored by practitioners writing production Next.js, Salesforce, mobile, UI/UX, and cloud infrastructure systems from Kolkata on daily US-timezone overlap.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <span className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-[4px] bg-[#F8FAFC] border border-[#CBD5E1] text-[11px] font-mono text-[#334155]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#2563EB]" />
                <span>Practitioner-Written Guides</span>
              </span>
              <Link
                href="/about/"
                className="text-xs font-semibold text-[#2563EB] hover:underline inline-flex items-center space-x-1"
              >
                <span>About Cloud Consultancy Studio</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </section>

        <section className="my-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {AUTHOR_PROFILES.map((author) => {
            const authorArticles = publishedPosts.filter(
              (p) => toAuthorSlug(p.author?.name || "") === author.slug
            );
            const initials = author.name
              .split(" ")
              .map((n) => n[0])
              .join("")
              .slice(0, 2)
              .toUpperCase();

            return (
              <article
                key={author.slug}
                className="bg-white border border-[#E2E8F0] rounded-[10px] p-6 shadow-xs hover:border-[#2563EB] transition-colors flex flex-col justify-between gap-5"
              >
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    {author.avatar ? (
                      <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-[#BFDBFE] bg-[#F1F5F9] shrink-0">
                        <Image
                          src={author.avatar}
                          alt={`${author.name} - ${author.role}`}
                          width={128}
                          height={128}
                          sizes="64px"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="w-16 h-16 rounded-full bg-[#2563EB] text-white flex items-center justify-center font-bold text-lg shrink-0 shadow-xs">
                        {initials}
                      </div>
                    )}
                    <div>
                      <span className="text-[11px] font-mono uppercase tracking-wider text-[#2563EB] font-semibold block">
                        {author.role}
                      </span>
                      <h2 className="font-serif text-xl font-medium text-[#0F172A] mt-0.5">
                        <Link href={`/authors/${author.slug}/`} className="hover:text-[#2563EB] transition-colors">
                          {author.name}
                        </Link>
                      </h2>
                      <span className="text-[11px] font-mono text-[#64748B] block mt-0.5">
                        {author.location} · [PLACEHOLDER: confirm bio &amp; headshot]
                      </span>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                    {author.bio}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {author.focusAreas.map((area) => (
                      <span
                        key={area}
                        className="px-2.5 py-1 rounded-[4px] bg-[#F8FAFC] border border-[#E2E8F0] text-[11px] font-mono text-[#334155]"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#E2E8F0] flex items-center justify-between text-xs">
                  <span className="inline-flex items-center space-x-1.5 font-mono text-[#64748B]">
                    <BookOpen className="w-3.5 h-3.5 text-[#2563EB]" />
                    <span>{authorArticles.length} published notes</span>
                  </span>
                  <Link
                    href={`/authors/${author.slug}/`}
                    className="font-semibold text-[#2563EB] hover:underline inline-flex items-center space-x-1"
                  >
                    <span>View {author.name} profile &amp; articles</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </section>

        <CtaSection
          title="Work directly with our engineering authors"
          description="Send your architecture goals, codebase roadmap, or technical SEO challenges for a fixed-scope proposal within 24 hours."
          primaryCtaText="Request Fixed-Scope Quote"
          primaryCtaHref="/contact/"
        />
      </div>
    </div>
  );
}
