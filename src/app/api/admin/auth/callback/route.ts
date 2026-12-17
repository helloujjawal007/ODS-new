import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import {
  ADMIN_OAUTH_STATE_COOKIE,
  ADMIN_SESSION_COOKIE,
  createSignedSessionToken,
  isBlogAdminEnabled,
  isUserAllowlisted
} from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  if (!isBlogAdminEnabled()) {
    return new NextResponse(null, { status: 404 });
  }

  const code = req.nextUrl.searchParams.get("code") || "";
  const state = req.nextUrl.searchParams.get("state") || "";
  const storedState = req.cookies.get(ADMIN_OAUTH_STATE_COOKIE)?.value || "";

  const origin = req.nextUrl.origin;
  if (
    !code ||
    !state ||
    !storedState ||
    state.length !== storedState.length ||
    !crypto.timingSafeEqual(Buffer.from(state), Buffer.from(storedState))
  ) {
    return NextResponse.redirect(`${origin}/admin/login/?error=invalid_state`);
  }

  const clientId = process.env.AUTH_GITHUB_ID || "";
  const clientSecret = process.env.AUTH_GITHUB_SECRET || "";
  if (!clientId || !clientSecret) {
    return NextResponse.redirect(`${origin}/admin/login/?error=oauth_unconfigured`);
  }

  const tokenRes = await fetch("https://github.com/login/oauth/access_token", {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      client_id: clientId,
      client_secret: clientSecret,
      code
    })
  });

  if (!tokenRes.ok) {
    return NextResponse.redirect(`${origin}/admin/login/?error=token_exchange_failed`);
  }

  const tokenJson = (await tokenRes.json()) as { access_token?: string };
  if (!tokenJson.access_token) {
    return NextResponse.redirect(`${origin}/admin/login/?error=no_token`);
  }

  const userRes = await fetch("https://api.github.com/user", {
    headers: {
      Authorization: `Bearer ${tokenJson.access_token}`,
      Accept: "application/vnd.github+json",
      "User-Agent": "cloud-consultancy-blog-admin"
    }
  });

  if (!userRes.ok) {
    return NextResponse.redirect(`${origin}/admin/login/?error=user_fetch_failed`);
  }

  const userJson = (await userRes.json()) as { login?: string };
  const login = (userJson.login || "").trim();

  if (!login || !isUserAllowlisted(login)) {
    const denied = NextResponse.redirect(`${origin}/admin/login/?error=unauthorized`);
    denied.cookies.delete(ADMIN_OAUTH_STATE_COOKIE);
    denied.cookies.delete(ADMIN_SESSION_COOKIE);
    denied.headers.set("Cache-Control", "no-store");
    denied.headers.set("X-Robots-Tag", "noindex, nofollow");
    return denied;
  }

  const sessionToken = createSignedSessionToken(login);
  const res = NextResponse.redirect(`${origin}/admin/blog/`);
  res.cookies.delete(ADMIN_OAUTH_STATE_COOKIE);
  res.cookies.set(ADMIN_SESSION_COOKIE, sessionToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 8 * 60 * 60
  });
  res.headers.set("Cache-Control", "no-store");
  res.headers.set("X-Robots-Tag", "noindex, nofollow");
  return res;
}
