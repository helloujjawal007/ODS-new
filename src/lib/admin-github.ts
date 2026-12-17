import fs from "fs";
import path from "path";
import { assertAllowedBlogPath } from "./admin-auth";

const GITHUB_API = "https://api.github.com";

export interface PlanEntry {
  id: string;
  title: string;
  slug: string;
  primaryQuery: string;
  secondaryQueries: string[];
  evidence: string;
  targetPages: string[];
  status: "idea" | "briefed" | "drafted" | "approved" | "published";
  author: string;
  suggestedDate: string;
  publishedAt: string | null;
  notes: string;
}

export interface BlogPlan {
  version: number;
  updatedAt: string;
  entries: PlanEntry[];
}

function getGitHubConfig() {
  const token = process.env.GITHUB_TOKEN || "";
  const repo = process.env.GITHUB_REPO || "";
  const workflow = process.env.GITHUB_PUBLISH_WORKFLOW || "publish-blog.yml";
  return { token, repo, workflow };
}

function ghHeaders(token: string) {
  return {
    Authorization: `Bearer ${token}`,
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "cloud-consultancy-blog-admin"
  };
}

export async function readBlogRepoFile(
  relPath: string
): Promise<{ content: string; sha: string | null; source: "github" | "local" } | null> {
  const safePath = assertAllowedBlogPath(relPath);
  const { token, repo } = getGitHubConfig();

  if (token && repo) {
    const res = await fetch(`${GITHUB_API}/repos/${repo}/contents/${safePath}`, {
      headers: ghHeaders(token),
      cache: "no-store"
    });
    if (res.status === 404) return null;
    if (!res.ok) {
      throw new Error(`GitHub Contents API read failed (${res.status}) for ${safePath}`);
    }
    const json = (await res.json()) as { content?: string; sha?: string };
    const decoded = json.content
      ? Buffer.from(json.content.replace(/\n/g, ""), "base64").toString("utf8")
      : "";
    return { content: decoded, sha: json.sha || null, source: "github" };
  }

  // Read-only local repo fallback when GITHUB_TOKEN/GITHUB_REPO are not set
  const fullPath = path.join(/*turbopackIgnore: true*/ process.cwd(), safePath);
  if (!fs.existsSync(fullPath)) return null;
  return {
    content: fs.readFileSync(fullPath, "utf8"),
    sha: null,
    source: "local"
  };
}

export async function writeBlogRepoFile(opts: {
  relPath: string;
  content: string | Buffer;
  message: string;
  expectedSha?: string | null;
}): Promise<{ sha: string; commitUrl?: string }> {
  const safePath = assertAllowedBlogPath(opts.relPath);
  const { token, repo } = getGitHubConfig();
  if (!token || !repo) {
    throw new Error("GITHUB_TOKEN and GITHUB_REPO must be configured to commit changes.");
  }

  const encoded = Buffer.isBuffer(opts.content)
    ? opts.content.toString("base64")
    : Buffer.from(opts.content, "utf8").toString("base64");

  const body: Record<string, string> = {
    message: opts.message,
    content: encoded,
    branch: "main"
  };
  if (opts.expectedSha) {
    body.sha = opts.expectedSha;
  }

  const res = await fetch(`${GITHUB_API}/repos/${repo}/contents/${safePath}`, {
    method: "PUT",
    headers: {
      ...ghHeaders(token),
      "Content-Type": "application/json"
    },
    body: JSON.stringify(body)
  });

  if (res.status === 409 || res.status === 422) {
    const errText = await res.text();
    const err = new Error(`SHA conflict or validation error on ${safePath}: ${errText}`) as Error & {
      status?: number;
    };
    err.status = 409;
    throw err;
  }
  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`GitHub Contents API write failed (${res.status}): ${errText}`);
  }

  const data = (await res.json()) as {
    content?: { sha?: string };
    commit?: { html_url?: string };
  };
  return {
    sha: data.content?.sha || "",
    commitUrl: data.commit?.html_url
  };
}

export async function readPlanFromRepo(): Promise<{ plan: BlogPlan; sha: string | null }> {
  const file = await readBlogRepoFile("content/blog/plan.json");
  if (!file) {
    throw new Error("content/blog/plan.json not found");
  }
  return {
    plan: JSON.parse(file.content) as BlogPlan,
    sha: file.sha
  };
}

export async function dispatchPublishWorkflow(opts: {
  slug: string;
  dryRun: boolean;
  action: "publish" | "unpublish";
}): Promise<void> {
  const { token, repo, workflow } = getGitHubConfig();
  if (!token || !repo) {
    throw new Error("GITHUB_TOKEN and GITHUB_REPO must be configured to dispatch workflows.");
  }

  const res = await fetch(
    `${GITHUB_API}/repos/${repo}/actions/workflows/${encodeURIComponent(workflow)}/dispatches`,
    {
      method: "POST",
      headers: {
        ...ghHeaders(token),
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        ref: "main",
        inputs: {
          slug: opts.slug,
          dry_run: String(opts.dryRun),
          open_pr: "false",
          action: opts.action
        }
      })
    }
  );

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`GitHub workflow dispatch failed (${res.status}): ${text}`);
  }
}

export async function getAdminAuditActivity() {
  const { token, repo, workflow } = getGitHubConfig();
  if (!token || !repo) {
    return { configured: false, runs: [], commits: [] };
  }

  const [runsRes, commitsRes] = await Promise.all([
    fetch(
      `${GITHUB_API}/repos/${repo}/actions/workflows/${encodeURIComponent(workflow)}/runs?per_page=25`,
      { headers: ghHeaders(token), cache: "no-store" }
    ),
    fetch(`${GITHUB_API}/repos/${repo}/commits?path=content/blog&per_page=50`, {
      headers: ghHeaders(token),
      cache: "no-store"
    })
  ]);

  const runsJson = runsRes.ok
    ? ((await runsRes.json()) as {
        workflow_runs?: Array<{
          id: number;
          name: string;
          status: string;
          conclusion: string | null;
          created_at: string;
          html_url: string;
          actor?: { login?: string };
          display_title?: string;
        }>;
      })
    : { workflow_runs: [] };

  const commitsJson = commitsRes.ok
    ? ((await commitsRes.json()) as Array<{
        sha: string;
        html_url: string;
        commit?: {
          message?: string;
          author?: { name?: string; date?: string };
        };
        author?: { login?: string };
      }>)
    : [];

  return {
    configured: true,
    runs: (runsJson.workflow_runs || []).map((r) => ({
      id: r.id,
      name: r.display_title || r.name,
      status: r.status,
      conclusion: r.conclusion,
      createdAt: r.created_at,
      url: r.html_url,
      actor: r.actor?.login || "unknown"
    })),
    commits: commitsJson.slice(0, 50).map((c) => ({
      sha: c.sha.slice(0, 7),
      message: c.commit?.message || "",
      actor: c.author?.login || c.commit?.author?.name || "unknown",
      date: c.commit?.author?.date || "",
      url: c.html_url
    }))
  };
}
