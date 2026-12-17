import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getPostsForReverseLink } from "@/lib/blog-mdx-server";

export default function RelatedReading({ pagePath }: { pagePath: string }) {
  const posts = getPostsForReverseLink(pagePath);
  if (posts.length === 0) return null;

  return (
    <section
      aria-label="Related reading"
      className="my-12 rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC] p-6 sm:p-8"
    >
      <div className="flex items-center justify-between gap-4 mb-4">
        <h2 className="font-serif text-xl sm:text-2xl font-normal text-[#0F172A]">
          Related Reading
        </h2>
        <Link
          href="/blog/"
          className="text-xs font-mono text-[#2563EB] hover:underline"
        >
          All engineering articles
        </Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}/`}
            className="group block rounded-[8px] border border-[#E2E8F0] bg-white p-4 hover:border-[#2563EB] transition-colors"
          >
            <div className="text-[11px] font-mono uppercase tracking-wider text-[#64748B] mb-1">
              {post.category}
            </div>
            <div className="font-serif text-base text-[#0F172A] group-hover:text-[#2563EB] transition-colors flex items-start justify-between gap-2">
              <span>{post.title}</span>
              <ArrowRight className="w-4 h-4 shrink-0 mt-1 text-[#64748B] group-hover:text-[#2563EB]" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
