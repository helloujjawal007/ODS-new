import crypto from "crypto";
import fs from "fs";
import path from "path";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDraftBlogPostBySlug } from "@/lib/blog-mdx-server";
import { BlogPostArticleView } from "@/components/blog/BlogPostDetailPage";

export const dynamic = "force-dynamic";

interface PreviewPageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ token?: string }>;
}

function isValidPreviewToken(provided?: string): boolean {
  const expected = process.env.BLOG_PREVIEW_TOKEN;
  if (!expected || !provided) return false;
  const a = Buffer.from(expected, "utf8");
  const b = Buffer.from(provided, "utf8");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

function findUnresolvedMarkers(slug: string): string[] {
  const draftPath = path.join(process.cwd(), "content", "blog", "drafts", `${slug}.mdx`);
  if (!fs.existsSync(draftPath)) return [];
  const raw = fs.readFileSync(draftPath, "utf8");
  const matches = raw.match(/\[(?:PLACEHOLDER|VERIFY)[^\]]*\]/g) || [];
  return [...new Set(matches)];
}

export async function generateMetadata({ params }: PreviewPageProps): Promise<Metadata> {
  const { slug } = await params;
  return {
    title: `Draft Preview: ${slug}`,
    robots: {
      index: false,
      follow: false,
      nocache: true
    }
  };
}

export default async function BlogDraftPreviewPage({ params, searchParams }: PreviewPageProps) {
  const { slug } = await params;
  const { token } = await searchParams;

  if (!isValidPreviewToken(token)) {
    notFound();
  }

  const post = getDraftBlogPostBySlug(slug);
  if (!post) {
    notFound();
  }

  const markers = findUnresolvedMarkers(slug);

  return (
    <div>
      <div className="bg-amber-50 border-b border-amber-300 text-amber-950 px-4 py-4">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded text-xs font-mono font-bold bg-amber-200 text-amber-950 uppercase tracking-wider">
              DRAFT PREVIEW
            </span>
            <span className="text-xs font-mono text-amber-800">
              Slug: {slug} · Status: {post.status} · noindex, nofollow
            </span>
          </div>
          {markers.length > 0 ? (
            <div className="mt-3 text-sm">
              <p className="font-semibold text-amber-950 mb-1">
                Unresolved [PLACEHOLDER] / [VERIFY] items ({markers.length}):
              </p>
              <ul className="list-disc pl-5 space-y-1 text-xs font-mono">
                {markers.map((m, i) => (
                  <li key={i}>{m}</li>
                ))}
              </ul>
            </div>
          ) : (
            <p className="mt-2 text-xs font-mono text-emerald-800">
              No unresolved [PLACEHOLDER] or [VERIFY] markers found.
            </p>
          )}
        </div>
      </div>
      <BlogPostArticleView post={post} />
    </div>
  );
}
