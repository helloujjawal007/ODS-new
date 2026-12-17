import fs from "fs";
import path from "path";
import { readPlan, DRAFTS_DIR, PUBLISHED_DIR } from "./lib/blog-repo.mjs";
import { extractUnresolvedMarkers } from "../src/lib/blog-gate.mjs";

const plan = readPlan();
const rows = [];

for (const entry of plan.entries || []) {
  const draftPath = path.join(DRAFTS_DIR, `${entry.slug}.mdx`);
  const pubPath = path.join(PUBLISHED_DIR, `${entry.slug}.mdx`);
  let markerCount = 0;
  if (fs.existsSync(pubPath)) {
    markerCount = extractUnresolvedMarkers(fs.readFileSync(pubPath, "utf8")).length;
  } else if (fs.existsSync(draftPath)) {
    markerCount = extractUnresolvedMarkers(fs.readFileSync(draftPath, "utf8")).length;
  }
  rows.push({
    id: entry.id,
    status: entry.status,
    slug: entry.slug,
    suggestedDate: entry.suggestedDate || "-",
    unresolvedPlaceholders: markerCount
  });
}

console.log(
  [
    "id".padEnd(9),
    "status".padEnd(10),
    "slug".padEnd(56),
    "suggestedDate".padEnd(26),
    "unresolved"
  ].join(" | ")
);
console.log("-".repeat(120));
for (const r of rows) {
  console.log(
    [
      r.id.padEnd(9),
      r.status.padEnd(10),
      r.slug.padEnd(56),
      r.suggestedDate.padEnd(26),
      String(r.unresolvedPlaceholders)
    ].join(" | ")
  );
}
