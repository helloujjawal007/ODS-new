import { notFound, redirect } from "next/navigation";
import { getAdminSession, isBlogAdminEnabled } from "@/lib/admin-auth";
import { readBlogRepoFile, readPlanFromRepo } from "@/lib/admin-github";
import { parseMdxFrontmatter } from "@/lib/blog-frontmatter.mjs";
import { countMarkdownWords, extractUnresolvedMarkers } from "@/lib/blog-gate.mjs";
import AdminBlogDashboard, { type DashboardRow } from "@/components/admin/AdminBlogDashboard";

export const dynamic = "force-dynamic";

export default async function AdminBlogDashboardPage() {
  if (!isBlogAdminEnabled()) {
    notFound();
  }
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login/");
  }

  const { plan } = await readPlanFromRepo();
  const rows: DashboardRow[] = await Promise.all(
    plan.entries.map(async (entry) => {
      const file =
        (await readBlogRepoFile(`content/blog/published/${entry.slug}.mdx`)) ||
        (await readBlogRepoFile(`content/blog/drafts/${entry.slug}.mdx`));
      let wordCount = 0;
      let unresolvedCount = 0;
      let lastUpdated = entry.publishedAt || plan.updatedAt || "-";

      if (file) {
        const parsed = parseMdxFrontmatter(file.content);
        wordCount = countMarkdownWords(parsed.content);
        unresolvedCount = extractUnresolvedMarkers(file.content).length;
        if (typeof parsed.data.dateModified === "string" && parsed.data.dateModified) {
          lastUpdated = parsed.data.dateModified;
        }
      }

      return {
        id: entry.id,
        title: entry.title,
        slug: entry.slug,
        status: entry.status,
        wordCount,
        unresolvedCount,
        suggestedDate: entry.suggestedDate || "-",
        lastUpdated
      };
    })
  );

  return <AdminBlogDashboard rows={rows} />;
}
