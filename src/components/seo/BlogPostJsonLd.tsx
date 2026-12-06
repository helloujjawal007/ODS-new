import JsonLd from "@/components/seo/JsonLd";
import type { BlogPost } from "@/lib/blog-data";
import { getPostPublishTimestamp, PRIMARY_BLOG_AUTHOR } from "@/lib/blog-data";
import { SITE_CONFIG } from "@/lib/seo-config";
import type { FaqEntry } from "@/components/seo/FaqSection";

function toAuthorSlug(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function countWords(text: string): number {
  return text
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/[#*|>`[\]()]/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

export function buildBlogGraph(post: BlogPost, faqs: FaqEntry[] = []) {
  const baseUrl = SITE_CONFIG.url;
  const canonical = `${baseUrl}/blog/${post.slug}/`;
  const orgId = `${baseUrl}/#organization`;
  const websiteId = `${baseUrl}/#website`;

  const authorName = post.author?.name || PRIMARY_BLOG_AUTHOR.name;
  const authorRole = post.author?.role || PRIMARY_BLOG_AUTHOR.role;
  const authorSlug = toAuthorSlug(authorName);
  const personId = `${baseUrl}/about/#${authorSlug}`;

  const datePublished =
    post.publishedAtIso || new Date(getPostPublishTimestamp(post)).toISOString();
  const dateModified = post.publishedModifiedIso || datePublished;
  const headline = post.title.length > 110 ? post.title.slice(0, 107) + "..." : post.title;
  const imageUrl = post.coverImage.startsWith("http")
    ? post.coverImage
    : `${baseUrl}${post.coverImage}`;

  const keywords = [
    post.primaryQuery,
    ...(post.secondaryQueries || [])
  ].filter((k): k is string => Boolean(k && k.trim()));

  const wordCount = countWords(
    `${post.directAnswer || ""} ${post.content} ${faqs.map((f) => `${f.question} ${f.answer}`).join(" ")}`
  );

  const citations = (post.externalSources || []).map((src) => ({
    "@type": "CreativeWork",
    name: src.name,
    url: src.url
  }));

  const graph: Record<string, unknown>[] = [
    {
      "@type": "Person",
      "@id": personId,
      name: authorName,
      jobTitle: authorRole,
      url: `${baseUrl}/about/`,
      worksFor: { "@id": orgId },
      sameAs: ["[PLACEHOLDER: author's LinkedIn]"]
    },
    {
      "@type": post.schemaType || "BlogPosting",
      "@id": `${canonical}#article`,
      headline,
      description: post.excerpt,
      image: {
        "@type": "ImageObject",
        url: imageUrl,
        width: 1200,
        height: 630
      },
      datePublished,
      dateModified,
      author: { "@id": personId },
      publisher: { "@id": orgId },
      mainEntityOfPage: { "@id": `${canonical}#webpage` },
      articleSection: post.category,
      ...(keywords.length > 0 ? { keywords: keywords.join(", ") } : {}),
      inLanguage: "en-US",
      wordCount,
      about: {
        "@type": "Thing",
        name: post.aboutThing || post.primaryQuery || post.category
      },
      ...(citations.length > 0 ? { citation: citations } : {})
    },
    {
      "@type": "WebPage",
      "@id": `${canonical}#webpage`,
      url: canonical,
      name: post.title,
      isPartOf: { "@id": websiteId },
      breadcrumb: { "@id": `${canonical}#breadcrumb` },
      inLanguage: "en-US"
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${canonical}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${baseUrl}/`
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Blog",
          item: `${baseUrl}/blog/`
        },
        {
          "@type": "ListItem",
          position: 3,
          name: post.title,
          item: canonical
        }
      ]
    }
  ];

  if (faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${canonical}#faq`,
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer
        }
      }))
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph
  };
}

export default function BlogPostJsonLd({
  post,
  faqs = []
}: {
  post: BlogPost;
  faqs?: FaqEntry[];
}) {
  const graphData = buildBlogGraph(post, faqs);
  return <JsonLd id={`schema-blog-graph-${post.slug}`} data={graphData} />;
}
