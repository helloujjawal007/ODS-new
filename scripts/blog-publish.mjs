import fs from "fs";
import path from "path";
import { execSync } from "child_process";
import {
  readPlan,
  writePlan,
  DRAFTS_DIR,
  PUBLISHED_DIR,
  getLegacyPostSlugs,
  collectValidInternalPaths
} from "./lib/blog-repo.mjs";
import { parseMdxFrontmatter, stringifyMdxFrontmatter } from "../src/lib/blog-frontmatter.mjs";
import { evaluateBlogQualityGate } from "../src/lib/blog-gate.mjs";

const args = process.argv.slice(2);
const slug = args.find((a) => !a.startsWith("--"));
const dryRun = args.includes("--dry-run");
const force = args.includes("--force");
const shouldPush = args.includes("--push");

if (!slug || !/^[a-z0-9-]+$/.test(slug)) {
  console.error("Usage: npm run blog:publish -- <slug> [--dry-run] [--force] [--push]");
  process.exit(1);
}

const plan = readPlan();
const entry = (plan.entries || []).find((e) => e.slug === slug);
if (!entry) {
  console.error(`ERROR: Slug "${slug}" not found in content/blog/plan.json`);
  process.exit(1);
}

const draftPath = path.join(DRAFTS_DIR, `${slug}.mdx`);
const pubPath = path.join(PUBLISHED_DIR, `${slug}.mdx`);
const sourcePath = fs.existsSync(draftPath) ? draftPath : fs.existsSync(pubPath) ? pubPath : null;

if (!sourcePath) {
  console.error(`ERROR: Neither draft nor published MDX file exists for "${slug}"`);
  process.exit(1);
}

const rawMdx = fs.readFileSync(sourcePath, "utf8");
const gate = evaluateBlogQualityGate({
  slug,
  rawMdx,
  validInternalPaths: collectValidInternalPaths(),
  existingPublishedSlugs: getLegacyPostSlugs(),
  planSlugs: (plan.entries || []).map((e) => e.slug)
});

console.log(`Quality Gate for "${slug}" (${gate.wordCount} words):`);
for (const c of gate.checks) {
  console.log(`  [${c.passed ? "PASS" : "FAIL"}] ${c.label} — ${c.detail}`);
}

if (!gate.passed && !force) {
  console.error("\nREFUSED: Quality gate failed. Fix the items above or pass --force to override.");
  process.exit(1);
}

if (!gate.passed && force) {
  console.warn("\nWARNING: Quality gate failed, proceeding due to --force.");
}

if (dryRun) {
  console.log("\nDRY RUN: No files were modified.");
  process.exit(0);
}

const nowIso = new Date().toISOString();
const { data, content } = parseMdxFrontmatter(rawMdx);
data.status = "published";
data.publishDate = nowIso;
data.dateModified = nowIso;

fs.mkdirSync(PUBLISHED_DIR, { recursive: true });
fs.writeFileSync(pubPath, stringifyMdxFrontmatter(data, content), "utf8");
if (fs.existsSync(draftPath)) {
  fs.unlinkSync(draftPath);
}

entry.status = "published";
entry.publishedAt = nowIso;
writePlan(plan);

if (shouldPush) {
  execSync(`git add -A && git commit -m "Publish blog: ${slug}" && git push origin main`, { stdio: "inherit" });
}

const liveUrl = `https://cloudconsultancy.in/blog/${slug}/`;
console.log(`\nPUBLISHED: ${liveUrl}`);
console.log("Post-publish checklist:");
console.log(`  1. Verify HTTP 200: curl -I ${liveUrl}`);
console.log(`  2. View source & verify JSON-LD @graph at ${liveUrl}`);
console.log(`  3. Google Search Console -> URL Inspection -> Request Indexing for ${liveUrl}`);
