import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { getPublishedBlogPostBySlug } from "@/lib/blog-data";

export interface RelatedReadingItem {
  slug: string;
  anchor: string;
  sublabel?: string;
  resolvedTitle?: string;
}

interface PublishedRelatedPostsProps {
  items: RelatedReadingItem[];
  heading?: string;
}

export default function PublishedRelatedPosts({
  items,
  heading = "Related reading"
}: PublishedRelatedPostsProps) {
  const published = items
    .map((item) => {
      if (item.resolvedTitle) {
        return { ...item, postTitle: item.resolvedTitle };
      }
      const post = getPublishedBlogPostBySlug(item.slug);
      return post ? { ...item, postTitle: post.title } : null;
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  if (published.length === 0) {
    return null;
  }

  return (
    <section className="my-10 bg-[#F8FAFC] border border-[#E2E8F0] rounded-[10px] p-5 sm:p-6">
      <div className="flex items-center space-x-2 mb-3 pb-2.5 border-b border-[#E2E8F0]">
        <BookOpen className="w-4 h-4 text-[#2563EB]" />
        <h2 className="font-serif text-lg sm:text-xl font-normal text-[#0F172A]">
          {heading}
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {published.map(({ slug, anchor, sublabel, postTitle }) => (
          <Link
            key={slug}
            href={`/blog/${slug}/`}
            className="group p-3.5 rounded-[8px] bg-white border border-[#E2E8F0] hover:border-[#2563EB] hover:bg-[#EFF6FF]/40 transition-colors flex items-center justify-between gap-3"
          >
            <div className="min-w-0">
              <div className="text-xs sm:text-sm font-semibold text-[#0F172A] group-hover:text-[#2563EB] transition-colors">
                {anchor}
              </div>
              <div className="text-[11px] text-[#64748B] truncate mt-0.5">
                {sublabel || postTitle}
              </div>
            </div>
            <ArrowRight className="w-3.5 h-3.5 text-[#64748B] group-hover:text-[#2563EB] shrink-0" />
          </Link>
        ))}
      </div>
    </section>
  );
}
