import { notFound, redirect } from "next/navigation";
import { getAdminSession, isBlogAdminEnabled, validateBlogSlug } from "@/lib/admin-auth";
import { readBlogRepoFile, readPlanFromRepo } from "@/lib/admin-github";
import { getLegacyPublishedSlugs, getServerValidInternalPaths } from "@/lib/admin-routes-check";
import { parseMdxFrontmatter } from "@/lib/blog-frontmatter.mjs";
import { evaluateBlogQualityGate } from "@/lib/blog-gate.mjs";
import { calculateReadingTime, type BlogPost } from "@/lib/blog-data";
import { AUTHOR_DIRECTORY } from "@/lib/authors-data";
import { BlogPostArticleView } from "@/components/blog/BlogPostDetailPage";
import AdminBlogDetailClient from "@/components/admin/AdminBlogDetailClient";

export const dynamic = "force-dynamic";

export default async function AdminBlogDetailPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  if (!isBlogAdminEnabled()) {
    notFound();
  }
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login/");
  }

  const { slug } = await params;
  if (!validateBlogSlug(slug)) {
    notFound();
  }

  const { plan } = await readPlanFromRepo();
  const entry = plan.entries.find((e) => e.slug === slug);
  if (!entry) {
    notFound();
  }

  const pubFile = await readBlogRepoFile(`content/blog/published/${slug}.mdx`);
  const draftFile = pubFile ? null : await readBlogRepoFile(`content/blog/drafts/${slug}.mdx`);
  const file = pubFile || draftFile;
  if (!file) {
    notFound();
  }

  const gate = evaluateBlogQualityGate({
    slug,
    rawMdx: file.content,
    validInternalPaths: getServerValidInternalPaths(),
    existingPublishedSlugs: getLegacyPublishedSlugs(),
    planSlugs: plan.entries.map((e) => e.slug)
  });

  const { data, content } = parseMdxFrontmatter(file.content);
  const schemaType = data.schemaType === "TechArticle" ? "TechArticle" : "BlogPosting";
  const schemaTypes = ["Organization", "Person", schemaType, "WebPage", "BreadcrumbList", "FAQPage"];

  const previewPost: BlogPost = {
    slug,
    title: String(data.title || entry.title),
    metaTitle: String(data.title || entry.title),
    excerpt: String(data.description || ""),
    primaryQuery: String(data.primaryQuery || entry.primaryQuery || ""),
    secondaryQueries: Array.isArray(data.secondaryQueries) ? data.secondaryQueries.map(String) : [],
    status: pubFile ? "published" : "draft",
    category: (data.category as BlogPost["category"]) || "Technical SEO",
    author:
      String(data.author || "") === "Janki"
        ? AUTHOR_DIRECTORY["Janki"]
        : AUTHOR_DIRECTORY["Anjali"],
    publishedAt: typeof data.publishDate === "string" && data.publishDate ? data.publishDate : "Draft",
    publishedAtIso: typeof data.publishDate === "string" ? data.publishDate : undefined,
    publishedModifiedIso: typeof data.dateModified === "string" ? data.dateModified : undefined,
    readingTime: calculateReadingTime(content),
    featured: false,
    coverImage: String(data.ogImage || "/images/blog_nextjs_seo.webp"),
    pillar: String(data.pillar || "seo"),
    toc: [],
    directAnswer: typeof data.directAnswer === "string" ? data.directAnswer : undefined,
    faq: Array.isArray(data.faq)
      ? data.faq.map((f: Record<string, unknown>) => ({
          question: String(f.question || f.q || ""),
          answer: String(f.answer || f.a || "")
        }))
      : [],
    schemaType,
    content
  };

  return (
    <div className="space-y-8">
      <AdminBlogDetailClient
        slug={slug}
        status={entry.status}
        wordCount={gate.wordCount}
        checks={gate.checks}
        passed={gate.passed}
        markers={gate.markers}
        schemaTypes={schemaTypes}
      />
      <div className="bg-white border border-[#E2E8F0] rounded-[10px] overflow-hidden">
        <div className="bg-[#F8FAFC] border-b border-[#E2E8F0] px-6 py-3 text-xs font-mono text-[#64748B]">
          Live Post Preview (Public Renderer)
        </div>
        <BlogPostArticleView post={previewPost} />
      </div>
    </div>
  );
}
