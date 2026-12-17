import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import {
  ADMIN_OAUTH_STATE_COOKIE,
  isBlogAdminEnabled
} from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  if (!isBlogAdminEnabled()) {
    return new NextResponse(null, { status: 404 });
  }

  const clientId = process.env.AUTH_GITHUB_ID;
  if (!clientId) {
    return NextResponse.json(
      { error: "AUTH_GITHUB_ID is not configured." },
      { status: 500, headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" } }
    );
  }

  const state = crypto.randomBytes(24).toString("hex");
  const origin = req.nextUrl.origin;
  const redirectUri = `${origin}/api/admin/auth/callback/`;

  const authUrl = new URL("https://github.com/login/oauth/authorize");
  authUrl.searchParams.set("client_id", clientId);
  authUrl.searchParams.set("redirect_uri", redirectUri);
  authUrl.searchParams.set("scope", "read:user");
  authUrl.searchParams.set("state", state);

  const res = NextResponse.redirect(authUrl.toString());
  res.cookies.set(ADMIN_OAUTH_STATE_COOKIE, state, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 600
  });
  res.headers.set("Cache-Control", "no-store");
  res.headers.set("X-Robots-Tag", "noindex, nofollow");
  return res;
}
