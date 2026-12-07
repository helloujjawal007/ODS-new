import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { BLOG_POSTS } from "@/lib/blog-data";

function isAuthorized(req: NextRequest): boolean {
  const secret = process.env.CRON_SECRET || process.env.REVALIDATE_SECRET;
  if (!secret) {
    // Allow Vercel cron header when no custom secret env var is set
    return req.headers.get("x-vercel-cron") === "1";
  }
  const auth = req.headers.get("authorization") || "";
  const querySecret = req.nextUrl.searchParams.get("secret") || "";
  return auth === `Bearer ${secret}` || querySecret === secret;
}

export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const pathsToRevalidate = [
    "/blog/",
    "/authors/",
    "/authors/anjali-das/",
    "/authors/janki/",
    "/authors/vikash-kumar/",
    "/authors/priya-sharma/",
    "/authors/rahul-sengupta/",
    "/sitemap.xml",
    "/feed.xml",
    "/salesforce/",
    "/services/seo/",
    "/services/android-app-development/",
    "/services/shopify-bigcommerce-development/",
    "/services/cloud-devops/",
    "/services/ui-ux-design/",
    "/services/website-development/",
    "/services/cross-platform-app-development/",
    "/locations/tennessee/nashville/salesforce-consulting/",
    "/locations/illinois/chicago/salesforce-consulting/",
    "/locations/illinois/chicago/seo-technical-seo/",
    "/locations/arizona/phoenix/seo-technical-seo/",
    "/locations/arizona/phoenix/shopify-bigcommerce-development/",
    "/locations/maryland/baltimore/shopify-bigcommerce-development/",
    "/locations/texas/houston/android-app-development/",
    "/locations/california/los-angeles/android-app-development/",
    "/locations/georgia/atlanta/ui-ux-design/",
    "/locations/maryland/baltimore/ui-ux-design/",
    "/locations/minnesota/minneapolis/ui-ux-design/",
    "/locations/new-jersey/",
    "/locations/maryland/",
    "/locations/texas/austin/devops-consulting/"
  ];

  for (const p of pathsToRevalidate) {
    revalidatePath(p);
  }
  for (const post of BLOG_POSTS) {
    revalidatePath(`/blog/${post.slug}/`);
  }

  return NextResponse.json({
    revalidated: true,
    checkedPosts: BLOG_POSTS.length,
    timestamp: new Date().toISOString()
  });
}

export async function POST(req: NextRequest) {
  return GET(req);
}
