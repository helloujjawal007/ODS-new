import { NextResponse } from "next/server";
import { SITE_CONFIG } from "@/lib/seo-config";
import { SERVICES } from "@/lib/services-data";
import { PORTFOLIO_PROJECTS } from "@/lib/portfolio-data";
import { getServerPublishedBlogPosts as getPublishedBlogPosts } from "@/lib/blog-mdx-server";
import { LOCATIONS } from "@/lib/locations-data";
import { CITY_LIST } from "@/lib/cities";
import { CITY_SERVICE_LIST } from "@/lib/city-services-data";

export const dynamic = "force-dynamic";

export async function GET() {
  const baseUrl = SITE_CONFIG.url;
  const publishedPosts = getPublishedBlogPosts();

  const lines: string[] = [
    `# ${SITE_CONFIG.name}`,
    "",
    `> ${SITE_CONFIG.description} Delivered from ${SITE_CONFIG.contact.city}, ${SITE_CONFIG.contact.country} with 4–5 hours of daily US timezone overlap, strict TypeScript architectures, Core Web Vitals optimization, Day 1 repository access, and full IP transfer upon final payment.`,
    "",
    `- Canonical Website: ${baseUrl}/`,
    `- Contact Email: ${SITE_CONFIG.contact.email}`,
    `- Phone / WhatsApp: ${SITE_CONFIG.contact.phoneDisplay}`,
    `- Engineering Specialties: Next.js 16, React 19, TypeScript, Salesforce LWC & Apex, Shopify OS 2.0, Swift 6, Kotlin, Flutter, Technical SEO, AWS & GCP DevOps`,
    "",
    "## Core Pages",
    "",
    `- [Home](${baseUrl}/): Overview of full-stack web engineering, maintenance SLAs, case studies, and engineering notes.`,
    `- [Services Directory](${baseUrl}/services/): Full index of software engineering, mobile app, e-commerce, UI/UX, and SEO disciplines.`,
    `- [Salesforce Practice](${baseUrl}/salesforce/): Certified Salesforce consulting, LWC, Apex triggers, Flow automation, CPQ, and MuleSoft integrations.`,
    `- [Selected Work & Case Studies](${baseUrl}/portfolio/): Production engineering case studies with verified performance and reliability metrics.`,
    `- [5-Stage Engineering Process](${baseUrl}/process/): Scoping, Figma component tokens, bi-weekly sprints, Core Web Vitals QA, and ongoing maintenance.`,
    `- [US Engineering Locations](${baseUrl}/locations/): Delivered from Kolkata with 4–5 hours of daily US overlap across PST, MST, CST, and EST timezones.`,
    `- [Engineering Blog](${baseUrl}/blog/): Architecture field notes, security hardening guides, and production performance benchmarks.`,
    `- [About Our Team](${baseUrl}/about/): Leadership bios, direct senior engineer access model, and studio principles.`,
    `- [Contact & Technical Scoping](${baseUrl}/contact/): Tech-stack scoping intake form with 24-hour senior architect response.`,
    "",
    "## Engineering Services",
    "",
    ...SERVICES.map(
      (svc) => `- [${svc.title}](${baseUrl}/services/${svc.slug}/): ${svc.tagline}`
    ),
    `- [Salesforce Consulting & Architecture](${baseUrl}/salesforce/): Custom Lightning Web Components, bulkified Apex frameworks, CPQ, and ERP integrations.`,
    "",
    "## Production Case Studies",
    "",
    ...PORTFOLIO_PROJECTS.map(
      (project) =>
        `- [${project.client} - ${project.title}](${baseUrl}/portfolio/${project.slug}/): ${project.summary}`
    ),
    "",
    `## Published Engineering Articles (${publishedPosts.length})`,
    "",
    ...publishedPosts.map(
      (post) =>
        `- [${post.title}](${baseUrl}/blog/${post.slug}/) (${post.publishedAt} · ${post.category}): ${post.excerpt}`
    ),
    "",
    `## US State Engineering Hubs (${LOCATIONS.length})`,
    "",
    ...LOCATIONS.map(
      (loc) =>
        `- [${loc.name} (${loc.stateCode})](${baseUrl}/locations/${loc.slug}/): ${loc.heroTagline}`
    ),
    "",
    `## Flagship US Metro Service Directories (${CITY_LIST.length} Cities × ${CITY_SERVICE_LIST.length} Disciplines)`,
    "",
    ...CITY_LIST.map((city) => {
      const sampleLinks = CITY_SERVICE_LIST.slice(0, 3)
        .map((svc) => `[${svc.seoShortTitle}](${baseUrl}/locations/${city.stateSlug}/${city.slug}/${svc.slug}/)`)
        .join(", ");
      return `- ${city.name}, ${city.stateCode} ([State Hub](${baseUrl}/locations/${city.stateSlug}/)): Covers ${city.corridors.join(", ")}. Primary hubs include ${sampleLinks}, plus dedicated iOS, Android, Cross-Platform, UI/UX, Plugins, Technical SEO, and DevOps pages.`;
    }),
    "",
    "## Policies & Sitemaps",
    "",
    `- [Full Context (llms-full.txt)](${baseUrl}/llms-full.txt): Complete markdown text of services, case studies, and all published engineering articles.`,
    `- [XML Sitemap](${baseUrl}/sitemap.xml): Complete machine-readable route index of live pages and articles.`,
    `- [Robots Rules](${baseUrl}/robots.txt): Crawler directives and sitemap reference.`,
    `- [Privacy & Cookie Policy](${baseUrl}/privacy/): Data handling, mutual NDA protections, and cookie practices.`,
    `- [Terms of Service](${baseUrl}/terms/): 100% client source-code ownership, SOW deliverables, and engineering warranty.`
  ];

  return new NextResponse(lines.join("\n") + "\n", {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=300, s-maxage=300"
    }
  });
}
