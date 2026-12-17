import { NextRequest, NextResponse } from "next/server";
import {
  ADMIN_SESSION_COOKIE,
  isBlogAdminEnabled,
  isSameOriginRequest
} from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  if (!isBlogAdminEnabled()) {
    return new NextResponse(null, { status: 404 });
  }
  if (!isSameOriginRequest(req)) {
    return NextResponse.json({ error: "Invalid origin" }, { status: 403 });
  }
  const res = NextResponse.json(
    { ok: true },
    { headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" } }
  );
  res.cookies.delete(ADMIN_SESSION_COOKIE);
  return res;
}
