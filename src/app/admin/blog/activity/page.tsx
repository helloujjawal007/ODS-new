import { notFound, redirect } from "next/navigation";
import { getAdminSession, isBlogAdminEnabled } from "@/lib/admin-auth";
import { getAdminAuditActivity } from "@/lib/admin-github";

export const dynamic = "force-dynamic";

export default async function AdminBlogActivityPage() {
  if (!isBlogAdminEnabled()) {
    notFound();
  }
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login/");
  }

  const activity = await getAdminAuditActivity();

  return (
    <div className="space-y-8">
      <h1 className="font-serif text-3xl text-[#0F172A]">Publish Runs &amp; Audit Log</h1>

      {!activity.configured ? (
        <div className="p-4 rounded bg-amber-50 border border-amber-200 text-sm text-amber-900">
          Set GITHUB_TOKEN and GITHUB_REPO to load live GitHub Actions runs and commit audit history.
        </div>
      ) : null}

      <section className="bg-white border border-[#E2E8F0] rounded-[8px] p-5">
        <h2 className="font-serif text-xl text-[#0F172A] mb-3">Recent Publish Workflow Runs</h2>
        {activity.runs.length === 0 ? (
          <p className="text-xs text-[#64748B]">No workflow runs recorded yet.</p>
        ) : (
          <ul className="divide-y divide-[#E2E8F0] text-xs">
            {activity.runs.map((r) => (
              <li key={r.id} className="py-2.5 flex items-center justify-between gap-4">
                <div>
                  <span className="font-medium text-[#0F172A]">{r.name}</span>{" "}
                  <span className="font-mono text-[#64748B]">by @{r.actor} · {r.createdAt}</span>
                </div>
                <div className="flex items-center gap-3 font-mono">
                  <span>{r.status}{r.conclusion ? ` (${r.conclusion})` : ""}</span>
                  <a href={r.url} target="_blank" rel="noopener noreferrer" className="text-[#2563EB] hover:underline">
                    View
                  </a>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="bg-white border border-[#E2E8F0] rounded-[8px] p-5">
        <h2 className="font-serif text-xl text-[#0F172A] mb-3">Last 50 Blog Audit Commits</h2>
        {activity.commits.length === 0 ? (
          <p className="text-xs text-[#64748B]">No commits found under content/blog.</p>
        ) : (
          <ul className="divide-y divide-[#E2E8F0] text-xs">
            {activity.commits.map((c) => (
              <li key={c.sha} className="py-2.5 flex items-center justify-between gap-4">
                <div>
                  <span className="font-mono text-[#2563EB] mr-2">{c.sha}</span>
                  <span className="font-medium text-[#0F172A]">{c.message}</span>
                  <span className="font-mono text-[#64748B] ml-2">by @{c.actor} · {c.date}</span>
                </div>
                <a href={c.url} target="_blank" rel="noopener noreferrer" className="font-mono text-[#2563EB] hover:underline">
                  Diff
                </a>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
