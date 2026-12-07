import fs from "fs";
import path from "path";

const validStaticRoutes = new Set([
  "/",
  "/about/",
  "/contact/",
  "/privacy/",
  "/terms/",
  "/thank-you/",
  "/contact/thank-you/",
  "/services/",
  "/salesforce/",
  "/locations/",
  "/portfolio/",
  "/process/",
  "/blog/",
  "/authors/",
  "/authors/anjali-das/",
  "/authors/janki/",
  "/authors/vikash-kumar/",
  "/authors/priya-sharma/",
  "/authors/rahul-sengupta/",
  "/robots.txt",
  "/sitemap.xml",
  "/llms.txt",
  "/favicon.ico"
]);

const serviceSlugs = [
  "website-development",
  "seo",
  "android-app-development",
  "ios-app-development",
  "cross-platform-app-development",
  "ui-ux-design",
  "shopify-bigcommerce-development",
  "plugins-extensions-development",
  "cloud-devops"
];

const portfolioSlugs = [
  "fintech-portfolio-dashboard",
  "saas-technical-seo-architecture",
  "telehealth-ios-consultation-app",
  "fleet-mobility-cross-platform-app",
  "b2b-salesforce-quoting-automation",
  "modular-analytics-design-system",
  "specialty-apparel-shopify-store"
];

const blogSlugs = [
  "salesforce-platform-events-change-data-capture-kafka",
  "shopify-headless-vs-liquid-os-2-architecture-guide",
  "hardening-content-security-policy-removing-x-powered-by",
  "resolving-308-redirect-loops-canonical-desync-nextjs",
  "crlf-header-injection-double-submit-race-conditions",
  "salesforce-api-governor-limits-component-drift-case-study",
  "nextjs-16-hydration-mismatch-turbopack-eval-postmortem",
  "nextjs-16-partial-prerendering-performance-benchmark",
  "automating-inbound-lead-qualification-webhooks-crm",
  "bigcommerce-multi-storefront-b2b-dtc-architecture",
  "chrome-extension-manifest-v3-migration-guide",
  "shopify-theme-app-extensions-performance-guide",
  "nextjs-vs-wordpress-2026-business-guide",
  "technical-seo-checklist-for-high-growth-startups",
  "flutter-vs-react-native-enterprise-comparison",
  "salesforce-crm-integration-best-practices",
  "react-19-server-actions-optimistic-ui-patterns",
  "cloudflare-workers-edge-routing-signed-sessions",
  "online-database-schema-migrations-expand-contract",
  "end-to-end-type-safety-zod-openapi-typescript",
  "distributed-rate-limiting-redis-token-bucket-algorithm",
  "passkeys-webauthn-fido2-enterprise-authentication",
  "opentelemetry-distributed-tracing-span-waterfalls",
  "wcag-2-2-aa-keyboard-accessibility-react-tailwind",
  "terraform-modular-aws-ecs-infrastructure-ci-cd",
  "offline-first-mobile-sync-crdts-sqlite-wal",
  "structured-data-json-ld-knowledge-graph-seo",
  "ios-swiftui-concurrency-actors-memory-profiling",
  "shopify-functions-rust-wasm-checkout-extensions",
  "android-jetpack-compose-baseline-profiles-startup",
  "salesforce-bulk-api-2-high-volume-data-cloud",
  "rag-hybrid-vector-search-postgresql-pgvector-production"
];

const locationSlugs = [
  "arizona",
  "colorado",
  "florida",
  "georgia",
  "illinois",
  "indiana",
  "maryland",
  "massachusetts",
  "michigan",
  "minnesota",
  "missouri",
  "nevada",
  "new-jersey",
  "north-carolina",
  "ohio",
  "oregon",
  "pennsylvania",
  "tennessee",
  "utah",
  "virginia",
  "wisconsin",
  "california",
  "new-york",
  "texas",
  "washington",
  "connecticut",
  "south-carolina",
  "alabama",
  "kentucky",
  "iowa",
  "delaware",
  "new-hampshire",
  "washington-dc",
  "arkansas",
  "nebraska",
  "kansas",
  "idaho",
  "louisiana",
  "oklahoma",
  "rhode-island",
  "new-mexico",
  "maine",
  "hawaii",
  "alaska",
  "mississippi",
  "montana",
  "north-dakota",
  "south-dakota",
  "vermont",
  "west-virginia",
  "wyoming"
];

for (const s of serviceSlugs) validStaticRoutes.add(`/services/${s}/`);
for (const s of portfolioSlugs) validStaticRoutes.add(`/portfolio/${s}/`);
for (const s of blogSlugs) validStaticRoutes.add(`/blog/${s}/`);
for (const s of locationSlugs) validStaticRoutes.add(`/locations/${s}/`);

const cityHubPairs = [
  { state: "new-york", city: "new-york" },
  { state: "california", city: "los-angeles" },
  { state: "california", city: "san-francisco" },
  { state: "california", city: "san-diego" },
  { state: "texas", city: "houston" },
  { state: "texas", city: "dallas" },
  { state: "texas", city: "austin" },
  { state: "illinois", city: "chicago" },
  { state: "washington", city: "seattle" },
  { state: "florida", city: "miami" },
  { state: "georgia", city: "atlanta" },
  { state: "massachusetts", city: "boston" },
  { state: "colorado", city: "denver" },
  { state: "arizona", city: "phoenix" },
  { state: "north-carolina", city: "charlotte" },
  { state: "california", city: "san-jose" },
  { state: "north-carolina", city: "raleigh" },
  { state: "tennessee", city: "nashville" },
  { state: "utah", city: "salt-lake-city" },
  { state: "minnesota", city: "minneapolis" },
  { state: "pennsylvania", city: "philadelphia" },
  { state: "ohio", city: "columbus" },
  { state: "florida", city: "tampa" },
  { state: "oregon", city: "portland" },
  { state: "indiana", city: "indianapolis" },
  { state: "michigan", city: "detroit" },
  { state: "maryland", city: "baltimore" },
  { state: "nevada", city: "las-vegas" },
  { state: "pennsylvania", city: "pittsburgh" },
  { state: "missouri", city: "kansas-city" }
];
const cityServiceSlugs = [
  "website-development",
  "shopify-bigcommerce-development",
  "salesforce-consulting",
  "ios-app-development",
  "android-app-development",
  "cross-platform-app-development",
  "ui-ux-design",
  "plugins-extensions-development",
  "seo-technical-seo",
  "devops-consulting"
];
for (const { state, city } of cityHubPairs) {
  for (const svc of cityServiceSlugs) {
    validStaticRoutes.add(`/locations/${state}/${city}/${svc}/`);
  }
}

function getAllFiles(dir, exts = [".ts", ".tsx", ".js", ".mjs", ".json", ".md"]) {
  let files = [];
  for (const item of fs.readdirSync(dir)) {
    const fullPath = path.join(dir, item);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      if (item !== "node_modules" && item !== ".next" && item !== ".git") {
        files = files.concat(getAllFiles(fullPath, exts));
      }
    } else if (exts.some(ext => item.endsWith(ext))) {
      files.push(fullPath);
    }
  }
  return files;
}

const files = getAllFiles("src");
const brokenLinks = [];
const allFoundLinks = new Set();

// Regex matching internal routes in code and markdown
const linkRegex = /(?:["'`](\/(?:[a-zA-Z0-9_\-]+\/)+[a-zA-Z0-9_\-]*|(?:\/about|\/contact|\/privacy|\/terms|\/thank-you|\/services|\/salesforce|\/locations|\/portfolio|\/process|\/blog)\/?)["'`]|\]\((\/[^)\s]+)\))/g;

for (const file of files) {
  const content = fs.readFileSync(file, "utf8");
  let match;
  while ((match = linkRegex.exec(content)) !== null) {
    let url = match[1] || match[2];
    if (!url) continue;
    url = url.trim();
    if (url.startsWith("/images/") || url.startsWith("/api/") || url.startsWith("/_next/") || url.startsWith("/data/") || url.startsWith("/brand/")) {
      continue;
    }
    if (file.endsWith("robots.ts") || file.endsWith("proxy.ts")) continue;
    // ignore placeholders or variable strings
    if (url.includes("${") || url.includes("{")) continue;

    const cleanUrl = url.split("?")[0].split("#")[0];
    const isFileAsset = cleanUrl.endsWith(".xml") || cleanUrl.endsWith(".txt") || cleanUrl.endsWith(".ico");
    const normalized = isFileAsset || cleanUrl.endsWith("/") ? cleanUrl : `${cleanUrl}/`;
    allFoundLinks.add(normalized);
    if (!validStaticRoutes.has(normalized)) {
      brokenLinks.push({ file, link: url, normalized });
    }
  }
}

console.log(`\n=== INTERNAL LINK AUDIT ===`);
console.log(`Total unique internal routes referenced: ${allFoundLinks.size}`);
console.log(`Broken internal links detected: ${brokenLinks.length}`);
for (const b of brokenLinks) {
  console.log(`  [BROKEN] ${b.file}: "${b.link}" -> normalized: "${b.normalized}"`);
}
if (brokenLinks.length === 0) {
  console.log(`ALL INTERNAL LINKS RESOLVE TO VALID APPLICATION ROUTES!`);
}
