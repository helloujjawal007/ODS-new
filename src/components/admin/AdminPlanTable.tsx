"use client";

import { useState } from "react";
import type { PlanEntry } from "@/lib/admin-github";

export default function AdminPlanTable({ initialEntries }: { initialEntries: PlanEntry[] }) {
  const [entries, setEntries] = useState<PlanEntry[]>(initialEntries);
  const [savingSlug, setSavingSlug] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  async function saveRow(entry: PlanEntry) {
    setSavingSlug(entry.slug);
    setStatusMsg(null);
    const res = await fetch("/api/admin/blog/plan/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        slug: entry.slug,
        status: entry.status === "published" ? undefined : entry.status,
        notes: entry.notes
      })
    });
    const data = (await res.json()) as { error?: string };
    setSavingSlug(null);
    if (!res.ok) {
      setStatusMsg(`Error (${entry.slug}): ${data.error || "Failed"}`);
    } else {
      setStatusMsg(`Saved plan updates for ${entry.slug}.`);
    }
  }

  return (
    <div className="space-y-4">
      <h1 className="font-serif text-3xl text-[#0F172A]">Blog Content Plan</h1>
      {statusMsg ? (
        <div className="p-3 rounded bg-slate-100 border border-slate-300 text-xs font-mono">{statusMsg}</div>
      ) : null}
      <div className="bg-white border border-[#E2E8F0] rounded-[8px] overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-[#F8FAFC] border-b border-[#E2E8F0] font-mono text-[#64748B]">
            <tr>
              <th className="px-3 py-3">ID</th>
              <th className="px-3 py-3">Title &amp; Query</th>
              <th className="px-3 py-3">Status</th>
              <th className="px-3 py-3">Notes</th>
              <th className="px-3 py-3">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E8F0]">
            {entries.map((e, idx) => (
              <tr key={e.slug}>
                <td className="px-3 py-3 font-mono">{e.id}</td>
                <td className="px-3 py-3">
                  <div className="font-medium text-sm text-[#0F172A]">{e.title}</div>
                  <div className="font-mono text-[#64748B]">{e.primaryQuery}</div>
                </td>
                <td className="px-3 py-3">
                  {e.status === "published" ? (
                    <span className="font-mono font-semibold text-emerald-700">published</span>
                  ) : (
                    <select
                      value={e.status}
                      onChange={(ev) => {
                        const next = [...entries];
                        next[idx] = { ...e, status: ev.target.value as PlanEntry["status"] };
                        setEntries(next);
                      }}
                      className="px-2 py-1 border border-[#CBD5E1] rounded bg-white font-mono"
                    >
                      <option value="idea">idea</option>
                      <option value="briefed">briefed</option>
                      <option value="drafted">drafted</option>
                      <option value="approved">approved</option>
                    </select>
                  )}
                </td>
                <td className="px-3 py-3 min-w-[260px]">
                  <input
                    type="text"
                    value={e.notes}
                    onChange={(ev) => {
                      const next = [...entries];
                      next[idx] = { ...e, notes: ev.target.value };
                      setEntries(next);
                    }}
                    className="w-full px-2 py-1 border border-[#CBD5E1] rounded"
                  />
                </td>
                <td className="px-3 py-3">
                  <button
                    type="button"
                    disabled={savingSlug === e.slug}
                    onClick={() => saveRow(e)}
                    className="px-3 py-1 rounded bg-[#0F172A] text-white font-medium disabled:bg-[#94A3B8]"
                  >
                    {savingSlug === e.slug ? "Saving..." : "Save"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
