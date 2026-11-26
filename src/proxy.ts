import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const host = request.headers.get("host") || "";
  const forwardedProto = request.headers.get("x-forwarded-proto");

  // 1. CANONICAL HOST & HTTPS ENFORCEMENT:
  // If request arrives on www.cloudconsultancy.in or plain http on cloudconsultancy.in, permanently 301 redirect to apex https://cloudconsultancy.in
  const isProductionHost = host.includes("cloudconsultancy.in");
  if (
    host.startsWith("www.cloudconsultancy.in") ||
    (isProductionHost && forwardedProto === "http")
  ) {
    let cleanPath = pathname;
    if (!cleanPath.endsWith("/") && !cleanPath.match(/((?!\.well-known(?:\/.*)?)(?:[^/]+\/)*[^/]+\.\w+)/)) {
      cleanPath = `${cleanPath}/`;
    }
    const canonicalUrl = new URL(cleanPath, "https://cloudconsultancy.in");
    // Strip legacy query strings if present
    if (
      search &&
      (search.includes("search_term_string") ||
        search.includes("%7Bsearch_term_string%7D") ||
        search.includes("service=") ||
        search.includes("tier=") ||
        (pathname.startsWith("/blog") && search.includes("q=")))
    ) {
      canonicalUrl.search = "";
    } else {
      canonicalUrl.search = search;
    }
    return NextResponse.redirect(canonicalUrl, 301);
  }

  // 2. PRICING DEPRECATION REDIRECT (DIRECT 1-HOP TO /contact/):
  // Both /pricing, /pricing/, and /pricing/* permanently 301 redirect directly to /contact/
  if (pathname === "/pricing" || pathname === "/pricing/" || pathname.startsWith("/pricing/")) {
    const url = new URL("/contact/", request.url);
    url.search = "";
    return NextResponse.redirect(url, 301);
  }

  // 3. WORK DEPRECATION REDIRECT (DIRECT 1-HOP TO /portfolio/):
  // Both /work and /work/ permanently 301 redirect directly to /portfolio/
  if (pathname === "/work" || pathname === "/work/") {
    const url = new URL("/portfolio/", request.url);
    url.search = "";
    return NextResponse.redirect(url, 301);
  }
  if (pathname.startsWith("/work/")) {
    const subpath = pathname.replace(/^\/work\//, "").replace(/\/$/, "");
    const cleanSub = subpath ? `${subpath}/` : "";
    const url = new URL(`/portfolio/${cleanSub}`, request.url);
    url.search = "";
    return NextResponse.redirect(url, 301);
  }

  // 4. CONTACT QUERY PURGE:
  // If /contact or /contact/ is visited with any query parameters, permanently 301 redirect to clean /contact/
  if (pathname === "/contact" || pathname === "/contact/") {
    if (search || pathname === "/contact") {
      const url = new URL("/contact/", request.url);
      url.search = "";
      return NextResponse.redirect(url, 301);
    }
  }

  // 5. LEGACY QUERY PARAMETER & SITELINKS SEARCHACTION PURGE (PRIORITY BEFORE TRAILING SLASH):
  // If /blog or any page is accessed with legacy search_term_string, q= queries, service= or tier= params,
  // strip the parameters and permanently 301 redirect directly to the clean canonical trailing-slash URL.
  if (
    search &&
    (search.includes("search_term_string") ||
      search.includes("%7Bsearch_term_string%7D") ||
      search.includes("service=") ||
      search.includes("tier=") ||
      (pathname.startsWith("/blog") && search.includes("q=")))
  ) {
    const cleanPath = pathname.endsWith("/") ? pathname : `${pathname}/`;
    const url = new URL(cleanPath, request.url);
    url.search = "";
    return NextResponse.redirect(url, 301);
  }

  // 6. CANONICAL TRAILING-SLASH NORMALIZATION (DIRECT 1-HOP):
  // For all page routes lacking trailing slash (e.g. /blog, /services, /portfolio, /about, /locations, /process, /salesforce),
  // permanently 301 redirect directly to ${pathname}/ while skipping file extensions and .well-known.
  if (
    !pathname.endsWith("/") &&
    !pathname.match(/((?!\.well-known(?:\/.*)?)(?:[^/]+\/)*[^/]+\.\w+)/)
  ) {
    const url = new URL(`${pathname}/`, request.url);
    url.search = search;
    return NextResponse.redirect(url, 301);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for:
     * - api routes (/api/*)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - static files (*.ico, *.png, *.jpg, *.jpeg, *.svg, *.woff2, *.woff, *.ico, *.xml, *.txt)
     */
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|woff2|woff|ico|xml|txt)$).*)",
  ],
};
