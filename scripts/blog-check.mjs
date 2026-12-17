import fs from "fs";
import path from "path";
import {
  readPlan,
  DRAFTS_DIR,
  PUBLISHED_DIR,
  getLegacyPostSlugs,
  collectValidInternalPaths
} from "./lib/blog-repo.mjs";
import { evaluateBlogQualityGate } from "../src/lib/blog-gate.mjs";

const plan = readPlan();
const entries = plan.entries || [];
const planSlugs = entries.map((e) => e.slug);
const legacySlugs = getLegacyPostSlugs();
const validInternalPaths = collectValidInternalPaths();

let hasErrors = false;

// 1. Duplicate slugs in plan.json
const seen = new Set();
for (const slug of planSlugs) {
  if (seen.has(slug)) {
    console.error(`ERROR: Duplicate slug in plan.json: ${slug}`);
    hasErrors = true;
  }
  seen.add(slug);
}

// 2. Clashes with legacy posts
for (const slug of planSlugs) {
  if (legacySlugs.includes(slug)) {
    console.error(`ERROR: Slug clashes with existing post in src/blog/posts/: ${slug}`);
    hasErrors = true;
  }
}

// 3. Per-entry checks
for (const entry of entries) {
  const draftPath = path.join(DRAFTS_DIR, `${entry.slug}.mdx`);
  const pubPath = path.join(PUBLISHED_DIR, `${entry.slug}.mdx`);
  const filePath = entry.status === "published" ? pubPath : draftPath;

  if ((entry.status === "drafted" || entry.status === "approved" || entry.status === "published") && !fs.existsSync(filePath)) {
    console.error(`ERROR: Missing file for ${entry.id} (${entry.status}): ${filePath}`);
    hasErrors = true;
    continue;
  }

  if (!fs.existsSync(filePath)) continue;

  const rawMdx = fs.readFileSync(filePath, "utf8");
  const gate = evaluateBlogQualityGate({
    slug: entry.slug,
    rawMdx,
    validInternalPaths,
    existingPublishedSlugs: legacySlugs,
    planSlugs
  });

  const failed = gate.checks.filter((c) => !c.passed);
  const nonPlaceholderFailed = failed.filter((c) => c.id !== "placeholders" && c.id !== "author");
  if (nonPlaceholderFailed.length > 0) {
    for (const c of nonPlaceholderFailed) {
      console.error(`ERROR [${entry.slug}] ${c.label}: ${c.detail}`);
      hasErrors = true;
    }
  }

  if (gate.markers.length > 0) {
    const level = entry.status === "published" ? "ERROR" : "WARN";
    if (entry.status === "published") hasErrors = true;
    console.log(`${level} [${entry.slug}] ${gate.markers.length} unresolved [PLACEHOLDER]/[VERIFY] marker(s)`);
  } else {
    console.log(`OK [${entry.slug}] (${gate.wordCount} words, 0 unresolved markers)`);
  }
}

if (hasErrors) {
  console.error("\nblog:check FAILED.");
  process.exit(1);
} else {
  console.log("\nblog:check PASSED (structural checks valid; resolve [PLACEHOLDER]/[VERIFY] warnings before publishing).");
}
