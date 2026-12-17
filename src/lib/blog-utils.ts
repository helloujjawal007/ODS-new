const IST_OFFSET = "+05:30";

export function calculateReadingTime(content: string): string {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / 200));
  return `${minutes} min read`;
}

export function getPostPublishTimestamp(post: {
  publishedAtIso?: string;
  publishedAt: string;
}): number {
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
