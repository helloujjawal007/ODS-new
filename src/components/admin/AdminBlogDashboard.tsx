"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

export interface DashboardRow {
  id: string;
  title: string;
  slug: string;
  status: string;
  wordCount: number;
  unresolvedCount: number;
  suggestedDate: string;
  lastUpdated: string;
}

export default function AdminBlogDashboard({ rows }: { rows: DashboardRow[] }) {
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [search, setSearch] = useState<string>("");

  const counts = useMemo(() => {
    const c = { idea: 0, briefed: 0, drafted: 0, approved: 0, published: 0 };
    for (const r of rows) {
      if (r.status in c) c[r.status as keyof typeof c]++;
    }
    return c;
  }, [rows]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return rows.filter((r) => {
      if (statusFilter !== "all" && r.status !== statusFilter) return false;
      if (q && !r.title.toLowerCase().includes(q) && !r.slug.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [rows, statusFilter, search]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-serif text-3xl text-[#0F172A]">Blog Management</h1>
        <div className="flex gap-2">
          <Link
            href="/admin/blog/plan/"
            className="px-3 py-1.5 rounded border border-[#CBD5E1] bg-white text-xs font-medium hover:bg-[#F1F5F9]"
          >
            Edit Plan
          </Link>
          <Link
            href="/admin/blog/activity/"
            className="px-3 py-1.5 rounded border border-[#CBD5E1] bg-white text-xs font-medium hover:bg-[#F1F5F9]"
          >
            Activity Log
          </Link>
        </div>
      </div>

      {/* Status Counters */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {(["idea", "drafted", "approved", "published"] as const).map((st) => (
          <div key={st} className="bg-white border border-[#E2E8F0] rounded-[8px] p-4">
            <div className="text-xs font-mono uppercase text-[#64748B]">{st}</div>
            <div className="text-2xl font-serif text-[#0F172A] mt-1">{counts[st]}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 items-center bg-white border border-[#E2E8F0] rounded-[8px] p-4">
        <input
          type="search"
          placeholder="Search title or slug..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 min-w-[220px] px-3 py-1.5 text-sm border border-[#CBD5E1] rounded-[6px]"
        />
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3 py-1.5 text-sm border border-[#CBD5E1] rounded-[6px] bg-white"
        >
          <option value="all">All statuses</option>
          <option value="idea">idea</option>
          <option value="briefed">briefed</option>
          <option value="drafted">drafted</option>
          <option value="approved">approved</option>
          <option value="published">published</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-white border border-[#E2E8F0] rounded-[8px] overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-xs font-mono text-[#64748B]">
            <tr>
              <th className="px-4 py-3">ID</th>
              <th className="px-4 py-3">Title & Slug</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Words</th>
              <th className="px-4 py-3">Unresolved</th>
              <th className="px-4 py-3">Suggested</th>
              <th className="px-4 py-3">Updated</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E8F0]">
            {filtered.map((r) => (
              <tr key={r.slug} className="hover:bg-[#F8FAFC]">
                <td className="px-4 py-3 font-mono text-xs">{r.id}</td>
                <td className="px-4 py-3">
                  <div className="font-medium text-[#0F172A]">{r.title}</div>
                  <div className="font-mono text-xs text-[#64748B]">{r.slug}</div>
                </td>
                <td className="px-4 py-3 font-mono text-xs">{r.status}</td>
                <td className="px-4 py-3 font-mono text-xs">{r.wordCount}</td>
                <td className="px-4 py-3 font-mono text-xs">
                  <span className={r.unresolvedCount > 0 ? "text-amber-700 font-semibold" : "text-emerald-700"}>
                    {r.unresolvedCount}
                  </span>
                </td>
                <td className="px-4 py-3 font-mono text-xs text-[#64748B]">{r.suggestedDate.slice(0, 10)}</td>
                <td className="px-4 py-3 font-mono text-xs text-[#64748B]">{r.lastUpdated.slice(0, 10)}</td>
                <td className="px-4 py-3 space-x-2 whitespace-nowrap text-xs font-medium">
                  <Link href={`/admin/blog/${r.slug}/`} className="text-[#2563EB] hover:underline">
                    Details
                  </Link>
                  <Link href={`/admin/blog/${r.slug}/edit/`} className="text-[#475569] hover:underline">
                    Edit
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
