import { AUTHOR_DIRECTORY } from "./authors-data";
import { ALL_BLOG_POSTS } from "@/blog/posts";

export interface BlogInlineImage {
  src: string;
  alt: string;
  caption: string;
}

export interface BlogExternalSource {
  name: string;
  url: string;
  httpStatus?: number;
  verifiedAt?: string;
  verify?: boolean;
}

export interface BlogPost {
  id?: string;
  slug: string;
  title: string;
  metaTitle?: string;
  excerpt: string;
  primaryQuery?: string;
  secondaryQueries?: string[];
  status?: "draft" | "published";
  reverseLinks?: string[];
  category:
    | "Web Development"
    | "Technical SEO"
    | "Mobile Engineering"
    | "Enterprise CRM"
    | "Performance"
    | "E-Commerce"
    | "Plugins & Extensions"
    | "Security"
    | "Cloud & DevOps"
    | "UI/UX Design";
  author: {
    name: string;
    role: string;
    bio?: string;
    avatar?: string;
  };
  publishedAt: string;
  publishedAtIso?: string;
  publishedModifiedIso?: string;
  lastUpdatedLabel?: string;
  readingTime: string;
  featured: boolean;
  coverImage: string;
  inlineImages?: BlogInlineImage[];
  pillar: string;
  toc: { id: string; title: string }[];
  directAnswer?: string;
  snippetDefinition?: { question: string; answer: string };
  relatedSlugs?: string[];
  externalSources?: BlogExternalSource[];
  faq?: { question: string; answer: string }[];
  schemaType?: "BlogPosting" | "TechArticle";
  aboutThing?: string;
  midCta?: {
    title: string;
    body: string;
    serviceParam: string;
    label?: string;
  };
  ctaBox?: {
    title: string;
    body: string;
    primaryHref: string;
    primaryLabel: string;
    secondaryHref?: string;
    secondaryLabel?: string;
  };
  content: string;
}

export function calculateReadingTime(content: string): string {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / 200));
  return `${minutes} min read`;
}

const IST_OFFSET = "+05:30";

export function getPostPublishTimestamp(post: BlogPost): number {
  if (post.publishedAtIso) {
    const parsedIso = Date.parse(post.publishedAtIso);
    if (!Number.isNaN(parsedIso)) {
      return parsedIso;
    }
  }
  const parsedWithIst = Date.parse(`${post.publishedAt} 00:00:00 GMT${IST_OFFSET}`);
  if (!Number.isNaN(parsedWithIst)) {
    return parsedWithIst;
  }
  return Date.parse(post.publishedAt) || 0;
}

export const PRIMARY_BLOG_AUTHOR = {
  name: AUTHOR_DIRECTORY["Anjali"].name,
  role: AUTHOR_DIRECTORY["Anjali"].role,
  bio: AUTHOR_DIRECTORY["Anjali"].bio,
  avatar: AUTHOR_DIRECTORY["Anjali"].avatar
};

export const BLOG_POSTS: BlogPost[] = ALL_BLOG_POSTS.map((post) => ({
  ...post,
  status: "published" as const,
  author:
    post.author?.name === "Janki"
      ? AUTHOR_DIRECTORY["Janki"]
      : AUTHOR_DIRECTORY["Anjali"],
  readingTime: calculateReadingTime(post.content)
})).sort((a, b) => getPostPublishTimestamp(b) - getPostPublishTimestamp(a));

export function isPostPublished(post: BlogPost, referenceNow: Date = new Date()): boolean {
  if (post.status === "draft") return false;
  return getPostPublishTimestamp(post) <= referenceNow.getTime();
}

export function getPublishedBlogPosts(referenceNow: Date = new Date()): BlogPost[] {
  return BLOG_POSTS.filter((post) => isPostPublished(post, referenceNow));
}

export function getScheduledBlogPosts(referenceNow: Date = new Date()): BlogPost[] {
  return BLOG_POSTS.filter((post) => !isPostPublished(post, referenceNow)).sort(
    (a, b) => getPostPublishTimestamp(a) - getPostPublishTimestamp(b)
  );
}

export function getPublishedBlogPostBySlug(
  slug: string,
  referenceNow: Date = new Date()
): BlogPost | undefined {
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post || !isPostPublished(post, referenceNow)) {
    return undefined;
  }
  return post;
}

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}

export function getRelatedPosts(
  currentPost: BlogPost,
  limit = 3,
  referenceNow: Date = new Date()
): BlogPost[] {
  const published = getPublishedBlogPosts(referenceNow).filter(
    (p) => p.slug !== currentPost.slug
  );

  if (currentPost.relatedSlugs && currentPost.relatedSlugs.length > 0) {
    const publishedMap = new Map(published.map((p) => [p.slug, p]));
    return currentPost.relatedSlugs
      .map((slug) => publishedMap.get(slug))
      .filter((p): p is BlogPost => Boolean(p))
      .slice(0, limit);
  }

  const candidates = published.map((candidate) => {
    let score = 0;
    if (candidate.category === currentPost.category) score += 10;
    if (candidate.pillar === currentPost.pillar) score += 8;

    const isEng1 = ["Web Development", "Performance", "Plugins & Extensions"].includes(currentPost.category);
    const isEng2 = ["Web Development", "Performance", "Plugins & Extensions"].includes(candidate.category);
    if (isEng1 && isEng2) score += 5;

    const isCrm1 = currentPost.category === "Enterprise CRM" || currentPost.pillar.includes("salesforce");
    const isCrm2 = candidate.category === "Enterprise CRM" || candidate.pillar.includes("salesforce");
    if (isCrm1 && isCrm2) score += 7;

    const isSeo1 = currentPost.category === "Technical SEO" || currentPost.category === "Performance";
    const isSeo2 = candidate.category === "Technical SEO" || candidate.category === "Performance";
    if (isSeo1 && isSeo2) score += 5;

    const curWords = new Set(
      `${currentPost.title} ${currentPost.excerpt}`
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, " ")
        .split(/\s+/)
        .filter((w) => w.length > 3 && !["with", "from", "that", "this", "your", "what", "post", "2026"].includes(w))
    );
    const candWords = `${candidate.title} ${candidate.excerpt}`
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, " ")
      .split(/\s+/);

    for (const w of candWords) {
      if (curWords.has(w)) score += 2;
    }

    return { post: candidate, score };
  });

  candidates.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return getPostPublishTimestamp(b.post) - getPostPublishTimestamp(a.post);
  });

  return candidates.slice(0, limit).map((c) => c.post);
}
