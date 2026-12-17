"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

interface FaqRow {
  q: string;
  a: string;
}

interface SourceRow {
  name: string;
  url: string;
  verifiedAt: string;
}

interface EditorProps {
  slug: string;
  isPublished: boolean;
  initialSha: string | null;
  initialFrontMatter: Record<string, unknown>;
  initialContent: string;
}

export default function AdminBlogEditor({
  slug,
  isPublished,
  initialSha,
  initialFrontMatter,
  initialContent
}: EditorProps) {
  const [sha, setSha] = useState<string | null>(initialSha);
  const [title, setTitle] = useState(String(initialFrontMatter.title || ""));
  const [description, setDescription] = useState(String(initialFrontMatter.description || ""));
  const [primaryQuery, setPrimaryQuery] = useState(String(initialFrontMatter.primaryQuery || ""));
  const [secondaryQueries, setSecondaryQueries] = useState(
    Array.isArray(initialFrontMatter.secondaryQueries)
      ? initialFrontMatter.secondaryQueries.join(", ")
      : ""
  );
  const [author, setAuthor] = useState(String(initialFrontMatter.author || ""));
  const [relatedSlugs, setRelatedSlugs] = useState(
    Array.isArray(initialFrontMatter.relatedSlugs)
      ? initialFrontMatter.relatedSlugs.join(", ")
      : ""
  );
  const [reverseLinks, setReverseLinks] = useState(
    Array.isArray(initialFrontMatter.reverseLinks)
      ? initialFrontMatter.reverseLinks.join(", ")
      : ""
  );
  const [ogImage, setOgImage] = useState(String(initialFrontMatter.ogImage || ""));
  const [faq, setFaq] = useState<FaqRow[]>(
    Array.isArray(initialFrontMatter.faq)
      ? initialFrontMatter.faq.map((f: Record<string, unknown>) => ({
          q: String(f.q || f.question || ""),
          a: String(f.a || f.answer || "")
        }))
      : []
  );
  const [externalSources, setExternalSources] = useState<SourceRow[]>(
    Array.isArray(initialFrontMatter.externalSources)
      ? initialFrontMatter.externalSources.map((s: Record<string, unknown>) => ({
          name: String(s.name || ""),
          url: String(s.url || ""),
          verifiedAt: String(s.verifiedAt || "")
        }))
      : []
  );
  const [content, setContent] = useState(initialContent);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [conflictRemote, setConflictRemote] = useState<string | null>(null);

  const wordCount = useMemo(() => {
    return content
      .replace(/```[\s\S]*?```/g, " ")
      .replace(/[#*|>`[\]()]/g, " ")
      .trim()
      .split(/\s+/)
      .filter(Boolean).length;
  }, [content]);

  const markers = useMemo(() => {
    const raw = `${title} ${description} ${author} ${content}`;
    return [...new Set(raw.match(/\[(?:PLACEHOLDER|VERIFY)[^\]]*\]/g) || [])];
  }, [title, description, author, content]);

  async function handleSave() {
    setSaving(true);
    setStatusMsg(null);
    setErrorMsg(null);
    setConflictRemote(null);

    const fm = {
      ...initialFrontMatter,
      title,
      description,
      primaryQuery,
      secondaryQueries: secondaryQueries
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      author,
      relatedSlugs: relatedSlugs
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      reverseLinks: reverseLinks
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      ogImage,
      faq,
      externalSources
    };

    const res = await fetch("/api/admin/blog/draft/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug, frontMatter: fm, content, expectedSha: sha })
    });
    const data = (await res.json()) as {
      ok?: boolean;
      sha?: string;
      error?: string;
      remoteContent?: string;
    };
    setSaving(false);

    if (res.status === 409) {
      setErrorMsg(data.error || "Edit conflict detected.");
      if (data.remoteContent) setConflictRemote(data.remoteContent);
      return;
    }
    if (!res.ok) {
      setErrorMsg(data.error || "Save failed");
      return;
    }
    if (data.sha) setSha(data.sha);
    setStatusMsg(`Saved draft revision for ${slug} to content/blog/drafts/${slug}.mdx.`);
  }

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setErrorMsg(null);
    const form = new FormData();
    form.append("slug", slug);
    form.append("file", file);
    const res = await fetch("/api/admin/blog/upload/", { method: "POST", body: form });
    const data = (await res.json()) as { ok?: boolean; publicUrl?: string; error?: string };
    setUploading(false);
    if (!res.ok) {
      setErrorMsg(data.error || "Upload failed");
    } else if (data.publicUrl) {
      setOgImage(data.publicUrl);
      setStatusMsg(`Uploaded image: ${data.publicUrl}`);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link href={`/admin/blog/${slug}/`} className="text-xs font-mono text-[#2563EB] hover:underline">
            ← Back to {slug}
          </Link>
          <h1 className="font-serif text-2xl text-[#0F172A] mt-1">Edit Draft: {slug}</h1>
        </div>
        <button
          type="button"
          disabled={saving}
          onClick={handleSave}
          className="px-4 py-2 rounded-[6px] bg-[#2563EB] text-white text-sm font-medium disabled:bg-[#94A3B8]"
        >
          {saving ? "Saving..." : isPublished ? "Save Draft Revision" : "Save Draft"}
        </button>
      </div>

      {isPublished ? (
        <div className="p-4 rounded bg-amber-50 border border-amber-300 text-sm text-amber-950">
          <strong>Published post warning:</strong> Changing a published post&apos;s title, H1, or slug can hurt search rankings. Saving here creates a draft revision in{" "}
          <code className="font-mono">content/blog/drafts/{slug}.mdx</code> and requires running the publish workflow to go live.
        </div>
      ) : null}

      {errorMsg ? (
        <div className="p-3 rounded bg-red-50 border border-red-200 text-sm text-red-800">{errorMsg}</div>
      ) : null}
      {statusMsg ? (
        <div className="p-3 rounded bg-emerald-50 border border-emerald-200 text-sm text-emerald-900">{statusMsg}</div>
      ) : null}
      {conflictRemote ? (
        <div className="p-4 rounded bg-red-50 border border-red-300 space-y-2">
          <div className="text-xs font-mono font-bold text-red-900">Remote file content (for manual diff):</div>
          <textarea
            readOnly
            value={conflictRemote}
            rows={10}
            className="w-full font-mono text-xs p-2 border border-red-200 rounded bg-white"
          />
        </div>
      ) : null}

      {/* Front Matter Form */}
      <div className="bg-white border border-[#E2E8F0] rounded-[8px] p-5 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
        <div>
          <label className="block text-xs font-mono text-[#64748B] mb-1">
            Title ({title.length}/60 chars)
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-3 py-1.5 border border-[#CBD5E1] rounded"
          />
        </div>
        <div>
          <label className="block text-xs font-mono text-[#64748B] mb-1">
            Description ({description.length}/155 chars)
          </label>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full px-3 py-1.5 border border-[#CBD5E1] rounded"
          />
        </div>
        <div>
          <label className="block text-xs font-mono text-[#64748B] mb-1">Primary Query</label>
          <input
            type="text"
            value={primaryQuery}
            onChange={(e) => setPrimaryQuery(e.target.value)}
            className="w-full px-3 py-1.5 border border-[#CBD5E1] rounded"
          />
        </div>
        <div>
          <label className="block text-xs font-mono text-[#64748B] mb-1">Secondary Queries (comma-separated)</label>
          <input
            type="text"
            value={secondaryQueries}
            onChange={(e) => setSecondaryQueries(e.target.value)}
            className="w-full px-3 py-1.5 border border-[#CBD5E1] rounded"
          />
        </div>
        <div>
          <label className="block text-xs font-mono text-[#64748B] mb-1">Author</label>
          <input
            type="text"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            className="w-full px-3 py-1.5 border border-[#CBD5E1] rounded"
          />
        </div>
        <div>
          <label className="block text-xs font-mono text-[#64748B] mb-1">OG Image + Upload (jpg/png/webp, max 2MB)</label>
          <div className="flex gap-2">
            <input
              type="text"
              value={ogImage}
              onChange={(e) => setOgImage(e.target.value)}
              className="flex-1 px-3 py-1.5 border border-[#CBD5E1] rounded font-mono text-xs"
            />
            <label className="px-3 py-1.5 rounded border border-[#CBD5E1] bg-[#F8FAFC] text-xs cursor-pointer">
              {uploading ? "..." : "Upload"}
              <input type="file" accept="image/jpeg,image/png,image/webp" onChange={handleUpload} className="hidden" />
            </label>
          </div>
        </div>
        <div>
          <label className="block text-xs font-mono text-[#64748B] mb-1">Related Slugs (comma-separated)</label>
          <input
            type="text"
            value={relatedSlugs}
            onChange={(e) => setRelatedSlugs(e.target.value)}
            className="w-full px-3 py-1.5 border border-[#CBD5E1] rounded font-mono text-xs"
          />
        </div>
        <div>
          <label className="block text-xs font-mono text-[#64748B] mb-1">Reverse Links (comma-separated paths)</label>
          <input
            type="text"
            value={reverseLinks}
            onChange={(e) => setReverseLinks(e.target.value)}
            className="w-full px-3 py-1.5 border border-[#CBD5E1] rounded font-mono text-xs"
          />
        </div>
      </div>

      {/* FAQ & External Sources */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-[#E2E8F0] rounded-[8px] p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-lg">FAQ Rows ({faq.length})</h2>
            <button
              type="button"
              onClick={() => setFaq([...faq, { q: "", a: "" }])}
              className="px-2.5 py-1 rounded border border-[#CBD5E1] text-xs"
            >
              + Add FAQ
            </button>
          </div>
          {faq.map((row, idx) => (
            <div key={idx} className="p-3 border border-[#E2E8F0] rounded space-y-2 text-xs">
              <input
                type="text"
                placeholder="Question"
                value={row.q}
                onChange={(e) => {
                  const next = [...faq];
                  next[idx] = { ...row, q: e.target.value };
                  setFaq(next);
                }}
                className="w-full px-2 py-1 border border-[#CBD5E1] rounded font-medium"
              />
              <textarea
                placeholder="Answer"
                rows={2}
                value={row.a}
                onChange={(e) => {
                  const next = [...faq];
                  next[idx] = { ...row, a: e.target.value };
                  setFaq(next);
                }}
                className="w-full px-2 py-1 border border-[#CBD5E1] rounded"
              />
              <button
                type="button"
                onClick={() => setFaq(faq.filter((_, i) => i !== idx))}
                className="text-red-600 hover:underline"
              >
                Remove
              </button>
            </div>
          ))}
        </div>

        <div className="bg-white border border-[#E2E8F0] rounded-[8px] p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-lg">External Sources ({externalSources.length})</h2>
            <button
              type="button"
              onClick={() => setExternalSources([...externalSources, { name: "", url: "", verifiedAt: "" }])}
              className="px-2.5 py-1 rounded border border-[#CBD5E1] text-xs"
            >
              + Add Source
            </button>
          </div>
          {externalSources.map((src, idx) => (
            <div key={idx} className="p-3 border border-[#E2E8F0] rounded space-y-2 text-xs">
              <input
                type="text"
                placeholder="Source name"
                value={src.name}
                onChange={(e) => {
                  const next = [...externalSources];
                  next[idx] = { ...src, name: e.target.value };
                  setExternalSources(next);
                }}
                className="w-full px-2 py-1 border border-[#CBD5E1] rounded"
              />
              <input
                type="url"
                placeholder="https://..."
                value={src.url}
                onChange={(e) => {
                  const next = [...externalSources];
                  next[idx] = { ...src, url: e.target.value };
                  setExternalSources(next);
                }}
                className="w-full px-2 py-1 border border-[#CBD5E1] rounded font-mono"
              />
              <input
                type="text"
                placeholder="verifiedAt ISO timestamp"
                value={src.verifiedAt}
                onChange={(e) => {
                  const next = [...externalSources];
                  next[idx] = { ...src, verifiedAt: e.target.value };
                  setExternalSources(next);
                }}
                className="w-full px-2 py-1 border border-[#CBD5E1] rounded font-mono"
              />
              <button
                type="button"
                onClick={() => setExternalSources(externalSources.filter((_, i) => i !== idx))}
                className="text-red-600 hover:underline"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Body Editor & Highlighted Preview */}
      <div className="bg-white border border-[#E2E8F0] rounded-[8px] p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#64748B]">
          <span>Markdown / MDX Body · {wordCount} words</span>
          <span>Unresolved markers: {markers.length}</span>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={24}
            className="w-full p-3 border border-[#CBD5E1] rounded font-mono text-xs leading-relaxed"
          />
          <div className="p-4 border border-[#E2E8F0] rounded bg-[#F8FAFC] overflow-y-auto max-h-[540px] text-sm space-y-3 whitespace-pre-wrap">
            {content.split(/(\[(?:PLACEHOLDER|VERIFY)[^\]]*\])/g).map((part, i) =>
              /^\[(?:PLACEHOLDER|VERIFY)/.test(part) ? (
                <mark key={i} className="bg-amber-200 text-amber-950 px-1 rounded font-mono text-xs">
                  {part}
                </mark>
              ) : (
                <span key={i}>{part}</span>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
