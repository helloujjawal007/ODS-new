"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

interface GateCheck {
  id: string;
  label: string;
  passed: boolean;
  detail: string;
}

interface AdminBlogDetailClientProps {
  slug: string;
  status: string;
  wordCount: number;
  checks: GateCheck[];
  passed: boolean;
  markers: string[];
  schemaTypes: string[];
}

export default function AdminBlogDetailClient({
  slug,
  status,
  wordCount,
  checks,
  passed,
  markers,
  schemaTypes
}: AdminBlogDetailClientProps) {
  const router = useRouter();
  const [modalMode, setModalMode] = useState<"publish" | "unpublish" | null>(null);
  const [typedSlug, setTypedSlug] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [runStatus, setRunStatus] = useState<string | null>(null);
  const [runUrl, setRunUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const liveUrl = `https://cloudconsultancy.in/blog/${slug}/`;

  async function pollRun() {
    for (let i = 0; i < 6; i++) {
      await new Promise((r) => setTimeout(r, 4000));
      const res = await fetch("/api/admin/blog/activity/");
      if (!res.ok) continue;
      const data = (await res.json()) as {
        runs?: Array<{ status: string; conclusion: string | null; url: string }>;
      };
      const latest = data.runs?.[0];
      if (latest) {
        setRunStatus(`${latest.status}${latest.conclusion ? ` (${latest.conclusion})` : ""}`);
        setRunUrl(latest.url);
        if (latest.status === "completed") break;
      }
    }
  }

  async function dispatch(dryRun: boolean, action: "publish" | "unpublish") {
    setBusy(true);
    setError(null);
    setMessage(null);
    try {
      const res = await fetch("/api/admin/blog/publish/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, dryRun, action })
      });
      const data = (await res.json()) as { error?: string; ok?: boolean };
      if (!res.ok) {
        setError(data.error || "Request failed");
      } else {
        setMessage(
          dryRun
            ? `Dry run dispatched for ${slug}.`
            : `${action === "publish" ? "Publish" : "Unpublish"} workflow dispatched for ${slug}.`
        );
        setModalMode(null);
        setTypedSlug("");
        pollRun();
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Network error");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white border border-[#E2E8F0] rounded-[8px] p-5">
        <div>
          <div className="text-xs font-mono text-[#64748B]">
            Slug: {slug} · Status: <span className="font-semibold text-[#0F172A]">{status}</span> · {wordCount} words
          </div>
          <h1 className="font-serif text-2xl text-[#0F172A] mt-1">Post Gate &amp; Publish Controls</h1>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => router.refresh()}
            className="px-3 py-1.5 rounded border border-[#CBD5E1] bg-white text-xs font-medium hover:bg-[#F1F5F9]"
          >
            Re-check
          </button>
          <Link
            href={`/admin/blog/${slug}/edit/`}
            className="px-3 py-1.5 rounded border border-[#CBD5E1] bg-white text-xs font-medium hover:bg-[#F1F5F9]"
          >
            Edit Draft
          </Link>
          <button
            type="button"
            disabled={busy}
            onClick={() => dispatch(true, "publish")}
            className="px-3 py-1.5 rounded border border-[#CBD5E1] bg-white text-xs font-medium hover:bg-[#F1F5F9]"
          >
            Dry run
          </button>
          <button
            type="button"
            disabled={busy || !passed}
            onClick={() => {
              setTypedSlug("");
              setModalMode("publish");
            }}
            className="px-3 py-1.5 rounded bg-[#2563EB] disabled:bg-[#94A3B8] text-white text-xs font-medium"
          >
            Publish
          </button>
          <button
            type="button"
            disabled={busy || status !== "published"}
            onClick={() => {
              setTypedSlug("");
              setModalMode("unpublish");
            }}
            className="px-3 py-1.5 rounded bg-red-600 disabled:bg-[#CBD5E1] text-white text-xs font-medium"
          >
            Unpublish
          </button>
        </div>
      </div>

      {error ? (
        <div className="p-3 rounded bg-red-50 border border-red-200 text-sm text-red-800">{error}</div>
      ) : null}
      {message ? (
        <div className="p-4 rounded bg-emerald-50 border border-emerald-200 text-sm text-emerald-950 space-y-2">
          <div>{message}</div>
          {runStatus ? (
            <div className="text-xs font-mono">
              Workflow status: {runStatus}{" "}
              {runUrl ? (
                <a href={runUrl} target="_blank" rel="noopener noreferrer" className="underline ml-2">
                  View Run
                </a>
              ) : null}
            </div>
          ) : null}
          <div className="pt-2 border-t border-emerald-200 text-xs space-y-1">
            <div className="flex items-center gap-2">
              <span className="font-mono">{liveUrl}</span>
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard.writeText(liveUrl);
                  setCopied(true);
                }}
                className="px-2 py-0.5 rounded bg-white border border-emerald-300 text-emerald-900"
              >
                {copied ? "Copied" : "Copy URL"}
              </button>
            </div>
            <div>Post-publish checklist: verify HTTP 200 · view-source schema check · GSC URL Inspection → Request Indexing</div>
          </div>
        </div>
      ) : null}

      {/* Quality Gate Checklist */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-[#E2E8F0] rounded-[8px] p-5">
          <h2 className="font-serif text-lg text-[#0F172A] mb-3">Quality Gate Checklist</h2>
          <ul className="space-y-2 text-xs">
            {checks.map((c) => (
              <li key={c.id} className="flex items-start justify-between gap-3 border-b border-[#F1F5F9] pb-2">
                <div>
                  <span className={c.passed ? "text-emerald-700 font-bold mr-2" : "text-red-700 font-bold mr-2"}>
                    [{c.passed ? "PASS" : "FAIL"}]
                  </span>
                  <span className="font-medium text-[#0F172A]">{c.label}</span>
                  <div className="font-mono text-[#64748B] mt-0.5">{c.detail}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-6">
          <div className="bg-white border border-[#E2E8F0] rounded-[8px] p-5">
            <h2 className="font-serif text-lg text-[#0F172A] mb-2">Schema Summary</h2>
            <p className="text-xs font-mono text-[#475569] mb-3">
              Output @graph types: {schemaTypes.join(", ")}
            </p>
            <a
              href="https://validator.schema.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-medium text-[#2563EB] hover:underline"
            >
              Open Schema Markup Validator →
            </a>
          </div>

          <div className="bg-white border border-[#E2E8F0] rounded-[8px] p-5">
            <h2 className="font-serif text-lg text-[#0F172A] mb-2">
              Unresolved [PLACEHOLDER] / [VERIFY] ({markers.length})
            </h2>
            {markers.length === 0 ? (
              <p className="text-xs text-emerald-700">None remaining.</p>
            ) : (
              <ul className="list-disc pl-5 text-xs font-mono text-amber-900 space-y-1">
                {markers.map((m, i) => (
                  <li key={i}>{m}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      {modalMode ? (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-[10px] max-w-md w-full p-6 space-y-4 shadow-xl">
            <h3 className="font-serif text-xl text-[#0F172A]">
              {modalMode === "publish" ? "Confirm Blog Publish" : "Confirm Blog Unpublish"}
            </h3>
            {modalMode === "unpublish" ? (
              <p className="text-sm text-red-700">
                Warning: Unpublishing moves this post back to drafts. The live URL will return HTTP 404 and drop out of sitemap.xml and RSS.
              </p>
            ) : (
              <p className="text-sm text-[#475569]">
                All quality gate checks passed. Type the slug <code className="font-mono font-bold">{slug}</code> below to dispatch the publish workflow.
              </p>
            )}
            <input
              type="text"
              value={typedSlug}
              onChange={(e) => setTypedSlug(e.target.value)}
              placeholder={slug}
              className="w-full px-3 py-2 border border-[#CBD5E1] rounded text-sm font-mono"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setModalMode(null)}
                className="px-3 py-1.5 rounded border border-[#CBD5E1] text-xs font-medium"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={busy || typedSlug !== slug}
                onClick={() => dispatch(false, modalMode)}
                className={`px-4 py-1.5 rounded text-white text-xs font-medium ${
                  modalMode === "unpublish"
                    ? "bg-red-600 disabled:bg-[#CBD5E1]"
                    : "bg-[#2563EB] disabled:bg-[#CBD5E1]"
                }`}
              >
                {busy ? "Dispatching..." : modalMode === "publish" ? "Confirm Publish" : "Confirm Unpublish"}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
