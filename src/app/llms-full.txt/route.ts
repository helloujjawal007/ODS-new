import { NextResponse } from "next/server";
import { SITE_CONFIG } from "@/lib/seo-config";
import { SERVICES } from "@/lib/services-data";
import { PORTFOLIO_PROJECTS } from "@/lib/portfolio-data";
import { getServerPublishedBlogPosts as getPublishedBlogPosts } from "@/lib/blog-mdx-server";
import { LOCATIONS } from "@/lib/locations-data";
import { CITY_LIST } from "@/lib/cities";
import { CITY_SERVICE_LIST } from "@/lib/city-services-data";

export const dynamic = "force-dynamic";

function cleanMdxForLlms(rawContent: string): string {
  return rawContent
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export async function GET() {
  const baseUrl = SITE_CONFIG.url;
  const publishedPosts = getPublishedBlogPosts();

  const sections: string[] = [
    `# ${SITE_CONFIG.name} — Full Engineering & Service Context (llms-full.txt)`,
    "",
    `> ${SITE_CONFIG.description} Delivered from ${SITE_CONFIG.contact.city}, ${SITE_CONFIG.contact.country} with 4–5 hours of daily US timezone overlap, < 1.2s target LCP, 95+ Lighthouse scores, Day 1 Git repository access with 100% IP transfer, fixed-milestone pricing, 30-day post-launch defect warranty, and < 15-minute critical incident SLA.`,
    "",
    `- Canonical Website: ${baseUrl}/`,
    `- Concise Index (llms.txt): ${baseUrl}/llms.txt`,
    `- XML Sitemap: ${baseUrl}/sitemap.xml`,
    `- RSS Feed: ${baseUrl}/feed.xml`,
    `- Contact Email: ${SITE_CONFIG.contact.email}`,
    `- Phone / WhatsApp: ${SITE_CONFIG.contact.phoneDisplay}`,
    "",
    "---",
    "",
    `## Engineering Services (${SERVICES.length + 1})`,
    "",
    ...SERVICES.flatMap((svc) => [
      `### ${svc.title}`,
      `- URL: ${baseUrl}/services/${svc.slug}/`,
      `- Tagline: ${svc.tagline}`,
      `- Overview: ${svc.metaDescription}`,
      "",
    ]),
    "### Salesforce Consulting & Architecture",
    `- URL: ${baseUrl}/salesforce/`,
    "- Overview: Custom Lightning Web Components (LWC), bulkified Apex trigger frameworks, Flow automation, CPQ, Data Cloud / warehouse sync, and MuleSoft ERP integrations.",
    "",
    "---",
    "",
    `## Production Case Studies (${PORTFOLIO_PROJECTS.length})`,
    "",
    ...PORTFOLIO_PROJECTS.flatMap((project) => [
      `### ${project.client} — ${project.title}`,
      `- URL: ${baseUrl}/portfolio/${project.slug}/`,
      `- Summary: ${project.summary}`,
      "",
    ]),
    "---",
    "",
    `## US State & Metro Engineering Hubs (${LOCATIONS.length} States · ${CITY_LIST.length} Cities × ${CITY_SERVICE_LIST.length} Disciplines)`,
    "",
    ...LOCATIONS.map(
      (loc) =>
        `- [${loc.name} (${loc.stateCode})](${baseUrl}/locations/${loc.slug}/): ${loc.heroTagline}`
    ),
    "",
    "---",
    "",
    `## Published Engineering Articles (${publishedPosts.length})`,
    "",
    ...publishedPosts.flatMap((post) => {
      const faqLines =
        post.faq && post.faq.length > 0
          ? [
              "**FAQs:**",
              ...post.faq.flatMap((f) => [`- **Q:** ${f.question}`, `  **A:** ${f.answer}`]),
              "",
            ]
          : [];

      return [
        `### ${post.title}`,
        `- URL: ${baseUrl}/blog/${post.slug}/`,
        `- Published: ${post.publishedAt} | Category: ${post.category} | Author: ${post.author.name} (${post.readingTime})`,
        `- Summary: ${post.excerpt}`,
        ...(post.directAnswer ? [`- Direct Answer: ${post.directAnswer}`] : []),
        "",
        ...faqLines,
        cleanMdxForLlms(post.content),
        "",
        "---",
        "",
      ];
    }),
  ];

  return new NextResponse(sections.join("\n") + "\n", {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=300, s-maxage=300",
    },
  });
}
