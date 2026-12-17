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
  dispatchPublishWorkflow,
  readBlogRepoFile,
  readPlanFromRepo
} from "@/lib/admin-github";
import { getLegacyPublishedSlugs, getServerValidInternalPaths } from "@/lib/admin-routes-check";
import { evaluateBlogQualityGate } from "@/lib/blog-gate.mjs";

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
    return NextResponse.json(
      { error: "Fresh sign-in required (within last 30 minutes). Please sign in again." },
      { status: 403, headers: SECURE_HEADERS }
    );
  }
  if (!checkAdminMutationRateLimit(session.username)) {
    return NextResponse.json({ error: "Rate limit exceeded" }, { status: 429, headers: SECURE_HEADERS });
  }

  let body: { slug?: unknown; dryRun?: unknown; action?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400, headers: SECURE_HEADERS });
  }

  const slug = typeof body.slug === "string" ? body.slug.trim() : "";
  const dryRun = body.dryRun !== false;
  const action = body.action === "unpublish" ? "unpublish" : "publish";

  if (!validateBlogSlug(slug)) {
    return NextResponse.json({ error: "Invalid slug" }, { status: 400, headers: SECURE_HEADERS });
  }

  const { plan } = await readPlanFromRepo();
  const entry = plan.entries.find((e) => e.slug === slug);
  if (!entry) {
    return NextResponse.json({ error: "Slug not found in plan.json" }, { status: 404, headers: SECURE_HEADERS });
  }

  // Enforce quality gate server-side before dispatching publish (NO --force option in admin panel)
  if (action === "publish") {
    const file =
      (await readBlogRepoFile(`content/blog/drafts/${slug}.mdx`)) ||
      (await readBlogRepoFile(`content/blog/published/${slug}.mdx`));
    if (!file) {
      return NextResponse.json({ error: "Draft MDX file not found" }, { status: 404, headers: SECURE_HEADERS });
    }
    const gate = evaluateBlogQualityGate({
      slug,
      rawMdx: file.content,
      validInternalPaths: getServerValidInternalPaths(),
      existingPublishedSlugs: getLegacyPublishedSlugs(),
      planSlugs: plan.entries.map((e) => e.slug)
    });

    if (!dryRun && !gate.passed) {
      return NextResponse.json(
        { error: "Quality gate failed. Publish is blocked until all checks pass.", gate },
        { status: 422, headers: SECURE_HEADERS }
      );
    }
  }

  try {
    await dispatchPublishWorkflow({ slug, dryRun, action });
    return NextResponse.json(
      { ok: true, slug, dryRun, action },
      { headers: SECURE_HEADERS }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "Workflow dispatch failed";
    return NextResponse.json({ error: message }, { status: 500, headers: SECURE_HEADERS });
  }
}
