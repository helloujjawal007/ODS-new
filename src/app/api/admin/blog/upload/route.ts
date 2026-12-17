import { NextRequest, NextResponse } from "next/server";
import {
  assertAllowedBlogPath,
  checkAdminMutationRateLimit,
  getAdminSession,
  isBlogAdminEnabled,
  isFreshAdminSession,
  isSameOriginRequest,
  validateBlogSlug
} from "@/lib/admin-auth";
import { writeBlogRepoFile } from "@/lib/admin-github";

export const dynamic = "force-dynamic";

const SECURE_HEADERS = {
  "Cache-Control": "no-store",
  "X-Robots-Tag": "noindex, nofollow"
};

const MAX_IMAGE_BYTES = 2 * 1024 * 1024; // 2 MB
const ALLOWED_MIME: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp"
};

function matchesMagicBytes(buf: Buffer, ext: string): boolean {
  if (ext === "jpg") return buf.length >= 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
  if (ext === "png") {
    return (
      buf.length >= 8 &&
      buf[0] === 0x89 &&
      buf[1] === 0x50 &&
      buf[2] === 0x4e &&
      buf[3] === 0x47
    );
  }
  if (ext === "webp") {
    return (
      buf.length >= 12 &&
      buf.subarray(0, 4).toString("ascii") === "RIFF" &&
      buf.subarray(8, 12).toString("ascii") === "WEBP"
    );
  }
  return false;
}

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

  const form = await req.formData();
  const slug = String(form.get("slug") || "").trim();
  const file = form.get("file");

  if (!validateBlogSlug(slug)) {
    return NextResponse.json({ error: "Invalid slug" }, { status: 400, headers: SECURE_HEADERS });
  }
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "Missing file" }, { status: 400, headers: SECURE_HEADERS });
  }
  if (file.size <= 0 || file.size > MAX_IMAGE_BYTES) {
    return NextResponse.json({ error: "Image must be <= 2 MB" }, { status: 400, headers: SECURE_HEADERS });
  }

  const expectedExt = ALLOWED_MIME[file.type];
  if (!expectedExt) {
    return NextResponse.json({ error: "Only jpg, png, or webp allowed" }, { status: 400, headers: SECURE_HEADERS });
  }

  const buf = Buffer.from(await file.arrayBuffer());
  if (!matchesMagicBytes(buf, expectedExt)) {
    return NextResponse.json({ error: "File content does not match declared image type" }, { status: 400, headers: SECURE_HEADERS });
  }

  const safeSlug = slug.replace(/[^a-z0-9-]/g, "");
  const relPath = assertAllowedBlogPath(`public/images/blog_${safeSlug}_${Date.now()}.${expectedExt}`);

  try {
    await writeBlogRepoFile({
      relPath,
      content: buf,
      message: `Admin: upload blog image for ${safeSlug}`
    });
    return NextResponse.json(
      { ok: true, publicUrl: `/${relPath.replace(/^public\//, "")}` },
      { headers: SECURE_HEADERS }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "Upload failed";
    return NextResponse.json({ error: message }, { status: 500, headers: SECURE_HEADERS });
  }
}
