import fs from "fs";
import path from "path";
import { AUTHOR_DIRECTORY, getAuthorByName } from "./authors-data";
import { parseMdxFrontmatter } from "./blog-frontmatter.mjs";
import {
  BLOG_POSTS,
  calculateReadingTime,
  getPostPublishTimestamp,
  isPostPublished,
  type BlogExternalSource,
  type BlogPost
} from "./blog-data";

function extractTocFromMarkdown(content: string): { id: string; title: string }[] {
  const toc: { id: string; title: string }[] = [];
  for (const line of content.split("\n")) {
    const match = line.match(/^##\s+(.+)$/);
    if (!match) continue;
    const title = match[1].trim();
    const id = title
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-");
    if (id) toc.push({ id, title });
  }
  return toc;
}

function resolveBlogAuthor(authorInput: unknown) {
  const rawName =
    typeof authorInput === "string"
      ? authorInput
      : authorInput && typeof authorInput === "object" && "name" in authorInput
        ? String((authorInput as { name: string }).name)
        : "Anjali";
  if (rawName === "Janki") return AUTHOR_DIRECTORY["Janki"];
  if (rawName === "Anjali") return AUTHOR_DIRECTORY["Anjali"];
  const profile = getAuthorByName(rawName);
  if (profile) {
    return { name: profile.name, role: profile.role, bio: profile.bio, avatar: profile.avatar };
  }
  return {
    name: rawName,
    role: "Technical Architect at Cloud Consultancy",
    bio: `${rawName} is an engineering contributor at Cloud Consultancy in Kolkata, India, partnering with US teams across US-timezone overlap.`,
    avatar: AUTHOR_DIRECTORY["Anjali"].avatar
  };
}

function mdxToBlogPost(raw: string, forcedStatus: "draft" | "published"): BlogPost | null {
  const { data, content } = parseMdxFrontmatter(raw);
  if (!data.slug || !data.title) return null;

  const publishIso = typeof data.publishDate === "string" && data.publishDate ? data.publishDate : undefined;
  const modIso = typeof data.dateModified === "string" && data.dateModified ? data.dateModified : publishIso;
  const displayDate = publishIso
    ? new Date(publishIso).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })
    : "Draft";

  const rawFaq = Array.isArray(data.faq) ? data.faq : [];
  const faq = rawFaq
    .map((item: Record<string, unknown>) => ({
      question: String(item.question || item.q || ""),
      answer: String(item.answer || item.a || "")
    }))
    .filter((f) => f.question && f.answer);

  const rawSources = Array.isArray(data.externalSources) ? data.externalSources : [];
  const externalSources: BlogExternalSource[] = rawSources
    .map((s: Record<string, unknown>) => ({
      name: String(s.name || ""),
      url: String(s.url || ""),
      verifiedAt: typeof s.verifiedAt === "string" ? s.verifiedAt : undefined
    }))
    .filter((s) => s.name && s.url);

  return {
    id: typeof data.id === "string" ? data.id : undefined,
    slug: String(data.slug),
    title: String(data.title),
    metaTitle: typeof data.metaTitle === "string" ? data.metaTitle : String(data.title),
    excerpt: String(data.description || data.excerpt || ""),
    primaryQuery: typeof data.primaryQuery === "string" ? data.primaryQuery : undefined,
    secondaryQueries: Array.isArray(data.secondaryQueries) ? data.secondaryQueries.map(String) : undefined,
    status: forcedStatus,
    reverseLinks: Array.isArray(data.reverseLinks) ? data.reverseLinks.map(String) : undefined,
    category: (data.category as BlogPost["category"]) || "Web Development",
    author: resolveBlogAuthor(data.author),
    publishedAt: displayDate,
    publishedAtIso: publishIso,
    publishedModifiedIso: modIso,
    lastUpdatedLabel: modIso
      ? new Date(modIso).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })
      : undefined,
    readingTime: calculateReadingTime(content),
    featured: Boolean(data.featured),
    coverImage: String(data.ogImage || data.coverImage || "/images/blog_nextjs_seo.webp"),
    pillar: String(data.pillar || "website-development"),
    toc: Array.isArray(data.toc) && data.toc.length > 0 ? data.toc : extractTocFromMarkdown(content),
    directAnswer: typeof data.directAnswer === "string" ? data.directAnswer : undefined,
    relatedSlugs: Array.isArray(data.relatedSlugs) ? data.relatedSlugs.map(String) : undefined,
    externalSources,
    faq,
    schemaType: data.schemaType === "TechArticle" ? "TechArticle" : "BlogPosting",
    aboutThing:
      typeof data.aboutThing === "string"
        ? data.aboutThing
        : typeof data.primaryQuery === "string"
          ? data.primaryQuery
          : undefined,
    content
  };
}

export function loadPublishedMdxPosts(): BlogPost[] {
  const pubDir = path.join(/*turbopackIgnore: true*/ process.cwd(), "content", "blog", "published");
  if (!fs.existsSync(pubDir)) return [];
  const files = fs.readdirSync(pubDir).filter((f) => f.endsWith(".mdx") || f.endsWith(".md"));
  const posts: BlogPost[] = [];
  for (const file of files) {
    try {
      const raw = fs.readFileSync(path.join(pubDir, file), "utf8");
      const post = mdxToBlogPost(raw, "published");
      if (post && post.publishedAtIso) posts.push(post);
    } catch {
      // skip malformed file
    }
  }
  return posts;
}

export function getAllServerBlogPosts(): BlogPost[] {
  return [...BLOG_POSTS, ...loadPublishedMdxPosts()].sort(
    (a, b) => getPostPublishTimestamp(b) - getPostPublishTimestamp(a)
  );
}

export function getServerPublishedBlogPosts(referenceNow: Date = new Date()): BlogPost[] {
  return getAllServerBlogPosts().filter((post) => isPostPublished(post, referenceNow));
}

export function getServerPublishedBlogPostBySlug(
  slug: string,
  referenceNow: Date = new Date()
): BlogPost | undefined {
  const post = getAllServerBlogPosts().find((p) => p.slug === slug);
  if (!post || !isPostPublished(post, referenceNow)) {
    return undefined;
  }
  return post;
}

export function getDraftBlogPostBySlug(slug: string): BlogPost | undefined {
  if (!/^[a-z0-9-]+$/.test(slug)) return undefined;
  const draftPath = path.join(/*turbopackIgnore: true*/ process.cwd(), "content", "blog", "drafts", `${slug}.mdx`);
  if (!fs.existsSync(draftPath)) return undefined;
  try {
    const raw = fs.readFileSync(draftPath, "utf8");
    return mdxToBlogPost(raw, "draft") || undefined;
  } catch {
    return undefined;
  }
}

export function getPostsForReverseLink(pagePath: string, referenceNow: Date = new Date()): BlogPost[] {
  const normalized = pagePath.endsWith("/") ? pagePath : `${pagePath}/`;
  return getServerPublishedBlogPosts(referenceNow).filter((post) =>
    (post.reverseLinks || []).some((link) => {
      const normLink = link.endsWith("/") ? link : `${link}/`;
      return normLink === normalized;
    })
  );
}

export function getServerRelatedPosts(
  currentPost: BlogPost,
  limit = 3,
  referenceNow: Date = new Date()
): BlogPost[] {
  const published = getServerPublishedBlogPosts(referenceNow).filter(
    (p) => p.slug !== currentPost.slug
  );
  const publishedMap = new Map(published.map((p) => [p.slug, p]));
  const chosen: BlogPost[] = [];
  const seen = new Set<string>();

  if (currentPost.relatedSlugs && currentPost.relatedSlugs.length > 0) {
    for (const slug of currentPost.relatedSlugs) {
      const match = publishedMap.get(slug);
      if (match && !seen.has(match.slug)) {
        chosen.push(match);
        seen.add(match.slug);
        if (chosen.length >= limit) return chosen;
      }
    }
  }

  const remaining = published
    .filter((candidate) => !seen.has(candidate.slug))
    .map((candidate) => {
      let score = 0;
      if (candidate.category === currentPost.category) score += 10;
      if (candidate.pillar === currentPost.pillar) score += 8;
      if (
        ["Web Development", "Performance", "Plugins & Extensions"].includes(currentPost.category) &&
        ["Web Development", "Performance", "Plugins & Extensions"].includes(candidate.category)
      ) {
        score += 5;
      }
      if (
        (currentPost.category === "Enterprise CRM" || currentPost.pillar.includes("salesforce")) &&
        (candidate.category === "Enterprise CRM" || candidate.pillar.includes("salesforce"))
      ) {
        score += 7;
      }
      if (
        (currentPost.category === "Technical SEO" || currentPost.category === "Performance") &&
        (candidate.category === "Technical SEO" || candidate.category === "Performance")
      ) {
        score += 5;
      }
      return { post: candidate, score };
    })
    .sort((a, b) => b.score - a.score);

  for (const item of remaining) {
    if (chosen.length >= limit) break;
    chosen.push(item.post);
  }
  return chosen;
}
