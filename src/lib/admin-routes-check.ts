import { SERVICES } from "./services-data";
import { PORTFOLIO_PROJECTS } from "./portfolio-data";
import { LOCATIONS } from "./locations-data";
import { getAllCityServicePairs } from "./city-services-data";
import { AUTHOR_PROFILES } from "./authors-data";
import { BLOG_POSTS } from "./blog-data";
import { ALL_BLOG_POSTS } from "@/blog/posts";

export function getServerValidInternalPaths(): Set<string> {
  const paths = new Set<string>([
    "/",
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
    "/terms/"
  ]);

  for (const s of SERVICES) paths.add(`/services/${s.slug}/`);
  for (const p of PORTFOLIO_PROJECTS) paths.add(`/portfolio/${p.slug}/`);
  for (const a of AUTHOR_PROFILES) paths.add(`/authors/${a.slug}/`);
  for (const l of LOCATIONS) paths.add(`/locations/${l.slug}/`);
  for (const cs of getAllCityServicePairs()) {
    paths.add(`/locations/${cs.stateSlug}/${cs.citySlug}/${cs.serviceSlug}/`);
  }
  for (const b of BLOG_POSTS) {
    paths.add(`/blog/${b.slug}/`);
  }
  return paths;
}

export function getLegacyPublishedSlugs(): string[] {
  return ALL_BLOG_POSTS.map((p) => p.slug);
}
