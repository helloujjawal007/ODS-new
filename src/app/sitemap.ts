import { MetadataRoute } from "next";
import { SERVICES } from "@/lib/services-data";
import { getServerPublishedBlogPosts as getPublishedBlogPosts } from "@/lib/blog-mdx-server";
import { getPostPublishTimestamp } from "@/lib/blog-data";
import { PORTFOLIO_PROJECTS } from "@/lib/portfolio-data";
import { LOCATIONS } from "@/lib/locations-data";
import { getAllCityServicePairs } from "@/lib/city-services-data";
import { AUTHOR_PROFILES } from "@/lib/authors-data";
import { SITE_CONFIG } from "@/lib/seo-config";

export const dynamic = "force-dynamic";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.url;
  const stableSiteDate = "2026-12-11T14:00:00.000Z";

  // Core static pages with trailing slash
  const staticRoutes = [
    "",
    "/services/",
    "/salesforce/",
    "/locations/",
    "/portfolio/",
    "/process/",
    "/blog/",
    "/authors/",
    "/about/",
    "/contact/",
    "/privacy/",
    "/terms/",
    "/services/aws-consulting/",
    "/services/cloud-migration/",
    "/locations/maryland/construction-it/"
  ].map((route) => ({
    url: route === "" ? `${baseUrl}/` : `${baseUrl}${route}`,
    lastModified: stableSiteDate,
    changeFrequency: route === "" ? ("daily" as const) : ("weekly" as const),
    priority: route === "" ? 1.0 : route === "/privacy/" || route === "/terms/" ? 0.5 : 0.85
  }));

  // Service routes
  const serviceRoutes = SERVICES.map((service) => ({
    url: `${baseUrl}/services/${service.slug}/`,
    lastModified: stableSiteDate,
    changeFrequency: "weekly" as const,
    priority: 0.9
  }));

  // Portfolio case study routes
  const portfolioRoutes = PORTFOLIO_PROJECTS.map((project) => ({
    url: `${baseUrl}/portfolio/${project.slug}/`,
    lastModified: stableSiteDate,
    changeFrequency: "weekly" as const,
    priority: 0.85
  }));

  // Location routes - All engineering hubs
  const locationRoutes = LOCATIONS.map((loc) => ({
    url: `${baseUrl}/locations/${loc.slug}/`,
    lastModified: loc.createdDate,
    changeFrequency: "weekly" as const,
    priority: 0.8
  }));

  // City + Service routes
  const stateDateMap = new Map(LOCATIONS.map((loc) => [loc.slug, loc.createdDate]));
  const cityServiceRoutes = getAllCityServicePairs().map(
    ({ stateSlug, citySlug, serviceSlug }) => ({
      url: `${baseUrl}/locations/${stateSlug}/${citySlug}/${serviceSlug}/`,
      lastModified: stateDateMap.get(stateSlug) || stableSiteDate,
      changeFrequency: "weekly" as const,
      priority: 0.75
    })
  );

  // Blog routes (excludes future scheduled drafts automatically until publish timestamp arrives)
  const blogRoutes = getPublishedBlogPosts().map((post) => ({
    url: `${baseUrl}/blog/${post.slug}/`,
    lastModified:
      post.publishedModifiedIso ||
      new Date(getPostPublishTimestamp(post)).toISOString() ||
      stableSiteDate,
    changeFrequency: "monthly" as const,
    priority: 0.7
  }));

  // Author profile routes
  const authorRoutes = AUTHOR_PROFILES.map((author) => ({
    url: `${baseUrl}/authors/${author.slug}/`,
    lastModified: stableSiteDate,
    changeFrequency: "weekly" as const,
    priority: 0.7
  }));

  return [
    ...staticRoutes,
    ...serviceRoutes,
    ...portfolioRoutes,
    ...locationRoutes,
    ...cityServiceRoutes,
    ...authorRoutes,
    ...blogRoutes
  ];
}
