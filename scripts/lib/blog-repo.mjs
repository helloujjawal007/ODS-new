import fs from "fs";
import path from "path";

export const REPO_ROOT = process.cwd();
export const PLAN_PATH = path.join(REPO_ROOT, "content", "blog", "plan.json");
export const DRAFTS_DIR = path.join(REPO_ROOT, "content", "blog", "drafts");
export const PUBLISHED_DIR = path.join(REPO_ROOT, "content", "blog", "published");
export const LEGACY_POSTS_DIR = path.join(REPO_ROOT, "src", "blog", "posts");

export function readPlan() {
  const raw = fs.readFileSync(PLAN_PATH, "utf8");
  return JSON.parse(raw);
}

export function writePlan(plan) {
  plan.updatedAt = new Date().toISOString();
  fs.writeFileSync(PLAN_PATH, JSON.stringify(plan, null, 2) + "\n", "utf8");
}

export function getLegacyPostSlugs() {
  if (!fs.existsSync(LEGACY_POSTS_DIR)) return [];
  return fs
    .readdirSync(LEGACY_POSTS_DIR)
    .filter((f) => f.endsWith(".ts") && f !== "index.ts")
    .map((f) => f.replace(/\.ts$/, ""));
}

function extractRegexMatches(filePath, regex) {
  if (!fs.existsSync(filePath)) return [];
  const txt = fs.readFileSync(filePath, "utf8");
  const out = [];
  let m;
  while ((m = regex.exec(txt)) !== null) out.push(m[1]);
  return out;
}

export function collectValidInternalPaths() {
  const paths = new Set([
    "/",
    "/services/",
    "/salesforce/",
    "/locations/",
    "/portfolio/",
    "/process/",
    "/blog/",
    "/authors/",
    "/about/",
    "/contact/",
    "/privacy/",
    "/terms/"
  ]);

  // Services
  const serviceSlugs = extractRegexMatches(
    path.join(REPO_ROOT, "src", "lib", "services-data.ts"),
    /slug:\s*"([a-z0-9-]+)"/g
  );
  for (const s of serviceSlugs) paths.add(`/services/${s}/`);

  // Portfolio
  const portfolioSlugs = extractRegexMatches(
    path.join(REPO_ROOT, "src", "lib", "portfolio-data.ts"),
    /slug:\s*"([a-z0-9-]+)"/g
  );
  for (const p of portfolioSlugs) paths.add(`/portfolio/${p}/`);

  // Authors
  for (const a of ["anjali", "janki"]) paths.add(`/authors/${a}/`);

  // Locations (states)
  const locSlugs = [
    ...extractRegexMatches(path.join(REPO_ROOT, "src", "lib", "locations-data.ts"), /slug:\s*"([a-z0-9-]+)"/g),
    ...extractRegexMatches(path.join(REPO_ROOT, "src", "lib", "locations-extra.ts"), /slug:\s*"([a-z0-9-]+)"/g)
  ];
  for (const l of locSlugs) paths.add(`/locations/${l}/`);

  // Cities & city-service pairs
  const citiesTxt = fs.readFileSync(path.join(REPO_ROOT, "src", "lib", "cities.ts"), "utf8");
  const cityPairRegex = /slug:\s*"([a-z0-9-]+)"[\s\S]*?stateSlug:\s*"([a-z0-9-]+)"/g;
  const cityServiceSlugs = extractRegexMatches(
    path.join(REPO_ROOT, "src", "lib", "city-services-data.ts"),
    /slug:\s*"([a-z0-9-]+)"/g
  );
  let cm;
  while ((cm = cityPairRegex.exec(citiesTxt)) !== null) {
    const citySlug = cm[1];
    const stateSlug = cm[2];
    for (const cs of cityServiceSlugs) {
      paths.add(`/locations/${stateSlug}/${citySlug}/${cs}/`);
    }
  }

  // Legacy published blog posts
  for (const slug of getLegacyPostSlugs()) {
    paths.add(`/blog/${slug}/`);
  }

  // Published MDX posts
  if (fs.existsSync(PUBLISHED_DIR)) {
    for (const f of fs.readdirSync(PUBLISHED_DIR)) {
      if (f.endsWith(".mdx") || f.endsWith(".md")) {
        paths.add(`/blog/${f.replace(/\.mdx?$/, "")}/`);
      }
    }
  }

  return paths;
}
