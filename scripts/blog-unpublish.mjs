import fs from "fs";
import path from "path";
import { readPlan, writePlan, DRAFTS_DIR, PUBLISHED_DIR } from "./lib/blog-repo.mjs";
import { parseMdxFrontmatter, stringifyMdxFrontmatter } from "../src/lib/blog-frontmatter.mjs";

const slug = process.argv.slice(2).find((a) => !a.startsWith("--"));
if (!slug || !/^[a-z0-9-]+$/.test(slug)) {
  console.error("Usage: npm run blog:unpublish -- <slug>");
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

if (!fs.existsSync(pubPath)) {
  console.error(`ERROR: Published MDX file not found at ${pubPath}`);
  process.exit(1);
}

const rawMdx = fs.readFileSync(pubPath, "utf8");
const { data, content } = parseMdxFrontmatter(rawMdx);
data.status = "draft";
data.publishDate = null;
data.dateModified = null;

fs.mkdirSync(DRAFTS_DIR, { recursive: true });
fs.writeFileSync(draftPath, stringifyMdxFrontmatter(data, content), "utf8");
fs.unlinkSync(pubPath);

entry.status = "drafted";
entry.publishedAt = null;
writePlan(plan);

console.log(`UNPUBLISHED: "${slug}" moved back to drafts/. It will now return 404 and is excluded from sitemap.xml and RSS.`);
