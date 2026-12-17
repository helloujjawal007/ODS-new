import { NextResponse } from "next/server";
import { getAdminSession, isBlogAdminEnabled } from "@/lib/admin-auth";
import { getAdminAuditActivity } from "@/lib/admin-github";

export const dynamic = "force-dynamic";

const SECURE_HEADERS = {
  "Cache-Control": "no-store",
  "X-Robots-Tag": "noindex, nofollow"
};

export async function GET() {
  if (!isBlogAdminEnabled()) {
    return new NextResponse(null, { status: 404 });
  }
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401, headers: SECURE_HEADERS });
  }

  try {
    const activity = await getAdminAuditActivity();
    return NextResponse.json(activity, { headers: SECURE_HEADERS });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to fetch activity";
    return NextResponse.json({ error: message }, { status: 500, headers: SECURE_HEADERS });
  }
}
