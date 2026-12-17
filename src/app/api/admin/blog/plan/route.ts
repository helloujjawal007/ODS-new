import { NextRequest, NextResponse } from "next/server";
import {
  checkAdminMutationRateLimit,
  getAdminSession,
  isBlogAdminEnabled,
  isFreshAdminSession,
  isSameOriginRequest,
  validateBlogSlug
} from "@/lib/admin-auth";
import { readPlanFromRepo, writeBlogRepoFile } from "@/lib/admin-github";

export const dynamic = "force-dynamic";

const SECURE_HEADERS = {
  "Cache-Control": "no-store",
  "X-Robots-Tag": "noindex, nofollow"
};

const ALLOWED_PLAN_STATUSES = new Set(["idea", "briefed", "drafted", "approved"]);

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

  let body: { slug?: unknown; status?: unknown; notes?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400, headers: SECURE_HEADERS });
  }

  const slug = typeof body.slug === "string" ? body.slug.trim() : "";
  const status = typeof body.status === "string" ? body.status.trim() : "";
  const notes = typeof body.notes === "string" ? body.notes.slice(0, 1000) : undefined;

  if (!validateBlogSlug(slug)) {
    return NextResponse.json({ error: "Invalid slug" }, { status: 400, headers: SECURE_HEADERS });
  }
  if (status && !ALLOWED_PLAN_STATUSES.has(status)) {
    return NextResponse.json(
      { error: "Status must be idea, briefed, drafted, or approved (published is workflow-only)." },
      { status: 400, headers: SECURE_HEADERS }
    );
  }

  try {
    const { plan, sha } = await readPlanFromRepo();
    const entry = plan.entries.find((e) => e.slug === slug);
    if (!entry) {
      return NextResponse.json({ error: "Slug not found in plan.json" }, { status: 404, headers: SECURE_HEADERS });
    }
    if (entry.status === "published" && status && status !== "published") {
      return NextResponse.json(
        { error: "Published posts can only be unpublished via the publish-blog workflow." },
        { status: 400, headers: SECURE_HEADERS }
      );
    }

    if (status && entry.status !== "published") {
      entry.status = status as typeof entry.status;
    }
    if (notes !== undefined) {
      entry.notes = notes;
    }
    plan.updatedAt = new Date().toISOString();

    const saved = await writeBlogRepoFile({
      relPath: "content/blog/plan.json",
      content: JSON.stringify(plan, null, 2) + "\n",
      message: `Admin: update plan ${slug}`,
      expectedSha: sha
    });

    return NextResponse.json({ ok: true, sha: saved.sha }, { headers: SECURE_HEADERS });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to update plan";
    return NextResponse.json({ error: message }, { status: 500, headers: SECURE_HEADERS });
  }
}
