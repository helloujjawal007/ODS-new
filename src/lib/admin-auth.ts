import crypto from "crypto";
import { cookies } from "next/headers";
import type { NextRequest } from "next/server";

export const ADMIN_SESSION_COOKIE = "cc_blog_admin_session";
export const ADMIN_OAUTH_STATE_COOKIE = "cc_blog_admin_oauth_state";
const SESSION_MAX_AGE_MS = 8 * 60 * 60 * 1000; // 8 hours
const FRESH_SIGNIN_MAX_AGE_MS = 30 * 60 * 1000; // 30 minutes
const RATE_LIMIT_WINDOW_MS = 60 * 1000; // 1 minute
const RATE_LIMIT_MAX_MUTATIONS = 10;

export interface AdminSession {
  username: string;
  issuedAt: number;
  expiresAt: number;
}

const rateLimitMap = new Map<string, number[]>();

export function isBlogAdminEnabled(): boolean {
  return process.env.BLOG_ADMIN_ENABLED === "true";
}

export function getAllowlistedUsers(): string[] {
  return (process.env.ADMIN_GITHUB_USERS || "")
    .split(",")
    .map((u) => u.trim().toLowerCase())
    .filter(Boolean);
}

export function isUserAllowlisted(username: string): boolean {
  const allowlist = getAllowlistedUsers();
  if (allowlist.length === 0) return false;
  return allowlist.includes(username.trim().toLowerCase());
}

function getAuthSecret(): string {
  const secret = process.env.AUTH_SECRET;
  if (!secret || secret.length < 16) {
    throw new Error("AUTH_SECRET is not configured (minimum 16 characters required).");
  }
  return secret;
}

function hmacSign(payloadB64: string): string {
  return crypto
    .createHmac("sha256", getAuthSecret())
    .update(payloadB64)
    .digest("base64url");
}

export function createSignedSessionToken(username: string): string {
  const now = Date.now();
  const payload: AdminSession = {
    username: username.trim().toLowerCase(),
    issuedAt: now,
    expiresAt: now + SESSION_MAX_AGE_MS
  };
  const payloadB64 = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const sig = hmacSign(payloadB64);
  return `${payloadB64}.${sig}`;
}

export function verifySignedSessionToken(token?: string | null): AdminSession | null {
  if (!token || !token.includes(".")) return null;
  if (!process.env.AUTH_SECRET || process.env.AUTH_SECRET.length < 16) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [payloadB64, providedSig] = parts;

  let expectedSig: string;
  try {
    expectedSig = hmacSign(payloadB64);
  } catch {
    return null;
  }
  const a = Buffer.from(expectedSig, "utf8");
  const b = Buffer.from(providedSig, "utf8");
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return null;
  }

  try {
    const parsed = JSON.parse(Buffer.from(payloadB64, "base64url").toString("utf8")) as AdminSession;
    if (!parsed.username || typeof parsed.issuedAt !== "number" || typeof parsed.expiresAt !== "number") {
      return null;
    }
    if (Date.now() > parsed.expiresAt) {
      return null;
    }
    if (!isUserAllowlisted(parsed.username)) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export async function getAdminSession(): Promise<AdminSession | null> {
  if (!isBlogAdminEnabled()) return null;
  const cookieStore = await cookies();
  const raw = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;
  return verifySignedSessionToken(raw);
}

export function isFreshAdminSession(session: AdminSession): boolean {
  return Date.now() - session.issuedAt <= FRESH_SIGNIN_MAX_AGE_MS;
}

export function isSameOriginRequest(req: NextRequest): boolean {
  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  if (!origin || !host) return false;
  try {
    const originHost = new URL(origin).host;
    return originHost === host;
  } catch {
    return false;
  }
}

export function checkAdminMutationRateLimit(username: string): boolean {
  const key = username.toLowerCase();
  const now = Date.now();
  const recent = (rateLimitMap.get(key) || []).filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
  if (recent.length >= RATE_LIMIT_MAX_MUTATIONS) {
    rateLimitMap.set(key, recent);
    return false;
  }
  recent.push(now);
  rateLimitMap.set(key, recent);
  return true;
}

export function validateBlogSlug(slug: string): boolean {
  return /^[a-z0-9-]+$/.test(slug) && !slug.includes("..");
}

/**
 * Explicit path allowlist for blog admin operations.
 * Rejects traversal, backslashes, null bytes, and any path outside content/blog/** or public/images/blog_*.
 */
export function assertAllowedBlogPath(relPath: string): string {
  if (
    !relPath ||
    relPath.includes("..") ||
    relPath.includes("\\") ||
    relPath.includes("\0") ||
    relPath.startsWith("/")
  ) {
    throw new Error(`Disallowed path: ${relPath}`);
  }

  const allowedPatterns = [
    /^content\/blog\/plan\.json$/,
    /^content\/blog\/drafts\/[a-z0-9-]+\.mdx$/,
    /^content\/blog\/published\/[a-z0-9-]+\.mdx$/,
    /^public\/images\/blog_[a-z0-9_-]+\.(jpg|jpeg|png|webp)$/
  ];

  if (!allowedPatterns.some((re) => re.test(relPath))) {
    throw new Error(`Path outside blog allowlist: ${relPath}`);
  }

  return relPath;
}
