import { notFound, redirect } from "next/navigation";
import { getAdminSession, isBlogAdminEnabled, validateBlogSlug } from "@/lib/admin-auth";
import { readBlogRepoFile, readPlanFromRepo } from "@/lib/admin-github";
import { parseMdxFrontmatter } from "@/lib/blog-frontmatter.mjs";
import AdminBlogEditor from "@/components/admin/AdminBlogEditor";

export const dynamic = "force-dynamic";

export default async function AdminBlogEditPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  if (!isBlogAdminEnabled()) {
    notFound();
  }
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login/");
  }

  const { slug } = await params;
  if (!validateBlogSlug(slug)) {
    notFound();
  }

  const { plan } = await readPlanFromRepo();
  const entry = plan.entries.find((e) => e.slug === slug);
  if (!entry) {
    notFound();
  }

  const draftFile = await readBlogRepoFile(`content/blog/drafts/${slug}.mdx`);
  const pubFile = draftFile ? null : await readBlogRepoFile(`content/blog/published/${slug}.mdx`);
  const file = draftFile || pubFile;
  if (!file) {
    notFound();
  }

  const { data, content } = parseMdxFrontmatter(file.content);

  return (
    <AdminBlogEditor
      slug={slug}
      isPublished={entry.status === "published"}
      initialSha={draftFile?.sha || null}
      initialFrontMatter={data}
      initialContent={content}
    />
  );
}
