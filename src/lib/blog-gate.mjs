import { parseMdxFrontmatter } from "./blog-frontmatter.mjs";

export function countMarkdownWords(markdown) {
  return String(markdown || "")
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/[#*|>`[\]()]/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

export function extractUnresolvedMarkers(rawMdx) {
  const matches = String(rawMdx || "").match(/\[(?:PLACEHOLDER|VERIFY)[^\]]*\]/g) || [];
  return [...new Set(matches)];
}

export function extractInternalLinks(markdown) {
  const links = [];
  const regex = /\]\((\/[^)\s#?]+)/g;
  let m;
  while ((m = regex.exec(String(markdown || ""))) !== null) {
    const rawPath = m[1];
    const normalized = rawPath.endsWith("/") ? rawPath : `${rawPath}/`;
    links.push(normalized);
  }
  return [...new Set(links)];
}

/**
 * Run the shared blog quality gate on a draft or published MDX file.
 * @param {object} opts
 * @param {string} opts.slug
 * @param {string} opts.rawMdx
 * @param {Set<string>} opts.validInternalPaths
 * @param {string[]} opts.existingPublishedSlugs
 * @param {string[]} opts.planSlugs
 */
export function evaluateBlogQualityGate({
  slug,
  rawMdx,
  validInternalPaths,
  existingPublishedSlugs = [],
  planSlugs = []
}) {
  const { data, content } = parseMdxFrontmatter(rawMdx);
  const checks = [];

  // 1. No unresolved [PLACEHOLDER] or [VERIFY]
  const markers = extractUnresolvedMarkers(rawMdx);
  checks.push({
    id: "placeholders",
    label: "No unresolved [PLACEHOLDER] or [VERIFY] markers",
    passed: markers.length === 0,
    detail:
      markers.length === 0
        ? "0 unresolved markers"
        : `${markers.length} unresolved: ${markers.slice(0, 3).join("; ")}${markers.length > 3 ? "..." : ""}`
  });

  // 2. External sources verifiedAt
  const sources = Array.isArray(data.externalSources) ? data.externalSources : [];
  const missingVerified = sources.filter((s) => !s.verifiedAt || String(s.verifiedAt).trim() === "");
  checks.push({
    id: "externalSources",
    label: "All external sources have verifiedAt",
    passed: sources.length > 0 && missingVerified.length === 0,
    detail:
      sources.length === 0
        ? "No externalSources in front matter"
        : missingVerified.length === 0
          ? `${sources.length} source(s) verified`
          : `Missing verifiedAt on: ${missingVerified.map((s) => s.name || s.url).join(", ")}`
  });

  // 3. Word count >= 1500
  const wordCount = countMarkdownWords(content);
  checks.push({
    id: "wordCount",
    label: "Word count >= 1,500 words",
    passed: wordCount >= 1500,
    detail: `${wordCount} words`
  });

  // 4. Author present
  const author = String(data.author || "").trim();
  const authorOk = Boolean(author) && !/\[(?:PLACEHOLDER|VERIFY)/i.test(author);
  checks.push({
    id: "author",
    label: "Author specified and confirmed",
    passed: authorOk,
    detail: author ? author : "Missing author"
  });

  // 5. FAQ present
  const faq = Array.isArray(data.faq) ? data.faq : [];
  const validFaq = faq.filter((item) => (item.q || item.question) && (item.a || item.answer));
  checks.push({
    id: "faq",
    label: "FAQ items present",
    passed: validFaq.length > 0,
    detail: `${validFaq.length} FAQ item(s)`
  });

  // 6. Title <= 60 chars
  const title = String(data.title || "");
  checks.push({
    id: "titleLength",
    label: "Title <= 60 characters",
    passed: title.length > 0 && title.length <= 60,
    detail: `${title.length} chars`
  });

  // 7. Description <= 155 chars
  const desc = String(data.description || "");
  checks.push({
    id: "descriptionLength",
    label: "Description <= 155 characters",
    passed: desc.length > 0 && desc.length <= 155,
    detail: `${desc.length} chars`
  });

  // 8. Internal link targets exist
  const bodyLinks = extractInternalLinks(content);
  const reverseLinks = Array.isArray(data.reverseLinks)
    ? data.reverseLinks.map((l) => (l.endsWith("/") ? l : `${l}/`))
    : [];
  const allLinks = [...new Set([...bodyLinks, ...reverseLinks])];
  const brokenLinks = allLinks.filter((l) => !validInternalPaths.has(l));
  checks.push({
    id: "internalLinks",
    label: "All internal link targets exist",
    passed: brokenLinks.length === 0,
    detail:
      brokenLinks.length === 0
        ? `${allLinks.length} internal link(s) valid`
        : `Missing target(s): ${brokenLinks.join(", ")}`
  });

  // 9. Duplicate slug check
  const planCount = planSlugs.filter((s) => s === slug).length;
  const dupLegacy = existingPublishedSlugs.includes(slug);
  checks.push({
    id: "duplicateSlug",
    label: "No duplicate slug",
    passed: planCount <= 1 && !dupLegacy,
    detail:
      planCount > 1
        ? `Duplicate slug in plan.json (${planCount}x)`
        : dupLegacy
          ? "Slug already exists in src/blog/posts/"
          : "Unique slug"
  });

  const passed = checks.every((c) => c.passed);
  return {
    passed,
    wordCount,
    markers,
    checks
  };
}
