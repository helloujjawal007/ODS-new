import { NextRequest, NextResponse } from "next/server";
import {
  checkAdminMutationRateLimit,
  getAdminSession,
  isBlogAdminEnabled,
  isFreshAdminSession,
  isSameOriginRequest,
  validateBlogSlug
} from "@/lib/admin-auth";
import {
  readBlogRepoFile,
  readPlanFromRepo,
  writeBlogRepoFile
} from "@/lib/admin-github";
import { stringifyMdxFrontmatter } from "@/lib/blog-frontmatter.mjs";

export const dynamic = "force-dynamic";

const SECURE_HEADERS = {
  "Cache-Control": "no-store",
  "X-Robots-Tag": "noindex, nofollow"
};

export async function POST(req: NextRequest) {
  if (!isBlogAdminEnabled()) {
    return new NextResponse(null, { status: 404 });
  }
  if (!isSameOriginRequest(req)) {
    return NextResponse.json({ error: "Invalid origin" }, { status: 403, headers: SECURE_HEADERS });
  }

  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401, headers: SECURE_HEADERS });
  }
  if (!isFreshAdminSession(session)) {
    return NextResponse.json({ error: "Fresh sign-in required" }, { status: 403, headers: SECURE_HEADERS });
  }
  if (!checkAdminMutationRateLimit(session.username)) {
    return NextResponse.json({ error: "Rate limit exceeded" }, { status: 429, headers: SECURE_HEADERS });
  }

  let body: {
    slug?: unknown;
    frontMatter?: Record<string, unknown>;
    content?: unknown;
    expectedSha?: unknown;
  };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400, headers: SECURE_HEADERS });
  }

  const slug = typeof body.slug === "string" ? body.slug.trim() : "";
  if (!validateBlogSlug(slug)) {
    return NextResponse.json({ error: "Invalid slug" }, { status: 400, headers: SECURE_HEADERS });
  }
  if (!body.frontMatter || typeof body.frontMatter !== "object" || typeof body.content !== "string") {
    return NextResponse.json({ error: "Missing frontMatter or content" }, { status: 400, headers: SECURE_HEADERS });
  }

  const { plan } = await readPlanFromRepo();
  const entry = plan.entries.find((e) => e.slug === slug);
  if (!entry) {
    return NextResponse.json({ error: "Slug not found in plan.json" }, { status: 404, headers: SECURE_HEADERS });
  }

  // Published posts are read-only; saving creates/updates a draft revision file in drafts/
  const draftPath = `content/blog/drafts/${slug}.mdx`;
  const existingDraft = await readBlogRepoFile(draftPath);
  const expectedSha = typeof body.expectedSha === "string" ? body.expectedSha : existingDraft?.sha || null;

  if (existingDraft?.sha && expectedSha && existingDraft.sha !== expectedSha) {
    return NextResponse.json(
      {
        error: "Edit conflict: the file was modified remotely since you loaded it.",
        remoteContent: existingDraft.content,
        remoteSha: existingDraft.sha
      },
      { status: 409, headers: SECURE_HEADERS }
    );
  }

  const fm = {
    ...body.frontMatter,
    slug,
    status: "draft",
    publishDate: null,
    dateModified: null
  };
  const serialized = stringifyMdxFrontmatter(fm, body.content);

  try {
    const saved = await writeBlogRepoFile({
      relPath: draftPath,
      content: serialized,
      message: `Admin: edit draft ${slug}`,
      expectedSha: existingDraft?.sha || undefined
    });
    return NextResponse.json(
      { ok: true, sha: saved.sha, commitUrl: saved.commitUrl },
      { headers: SECURE_HEADERS }
    );
  } catch (err) {
    const status = (err as { status?: number })?.status || 500;
    const message = err instanceof Error ? err.message : "Failed to save draft";
    return NextResponse.json(
      { error: message, remoteContent: existingDraft?.content },
      { status, headers: SECURE_HEADERS }
    );
  }
}
