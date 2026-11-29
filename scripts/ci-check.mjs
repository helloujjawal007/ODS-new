import fs from "fs";
import path from "path";

const BANNED_PATTERNS = [
  "100% on-time",
  "0 scope creep",
  "bleeding 53%",
  "FinVantage",
  "Zenith SaaS",
  "Zenith design system",
  "CloudSphere",
  "AuraMed",
  "LogiFleet",
  "UrbanRider",
  "Aeterna DTC",
  "DataSync Edge",
  "30 to 60 days",
  "99.98%",
  "100% Certified",
  "speed diagnostic tool",
  "www.cloudconsultancy.in"
];

function walkFiles(dir, exts = [".ts", ".tsx"]) {
  let out = [];
  for (const entry of fs.readdirSync(dir)) {
    const full = path.join(dir, entry);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) {
      if (entry !== "node_modules" && entry !== ".next" && entry !== ".git") {
        out = out.concat(walkFiles(full, exts));
      }
    } else if (exts.some((ext) => entry.endsWith(ext))) {
      out.push(full);
    }
  }
  return out;
}

const srcFiles = walkFiles("src");
const failures = [];

for (const file of srcFiles) {
  // proxy.ts intentionally redirects www.cloudconsultancy.in -> apex
  const content = fs.readFileSync(file, "utf8");
  for (const banned of BANNED_PATTERNS) {
    if (banned === "www.cloudconsultancy.in" && file.endsWith("proxy.ts")) continue;
    if (content.includes(banned)) {
      failures.push(`[BANNED PHRASE] ${file}: contains "${banned}"`);
    }
  }
}

// Check route consistency: Services, States, Cities
const servicesContent = fs.readFileSync("src/lib/services-data.ts", "utf8");
const serviceSlugs = [...servicesContent.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]);
for (const slug of serviceSlugs) {
  const p = path.join("src/app/services", slug, "page.tsx");
  if (!fs.existsSync(p)) failures.push(`[MISSING ROUTE] ${p}`);
}

const locData = fs.readFileSync("src/lib/locations-data.ts", "utf8");
const locExtra = fs.readFileSync("src/lib/locations-extra.ts", "utf8");
const stateSlugs = [...new Set([...(locData + "\n" + locExtra).matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]))];
for (const slug of stateSlugs) {
  const p = path.join("src/app/locations", slug, "page.tsx");
  if (!fs.existsSync(p)) failures.push(`[MISSING ROUTE] ${p}`);
}

const citiesContent = fs.readFileSync("src/lib/cities.ts", "utf8");
const cityEntries = [...citiesContent.matchAll(/slug:\s*"([^"]+)"[\s\S]*?stateSlug:\s*"([^"]+)"/g)].map((m) => ({
  city: m[1],
  state: m[2]
}));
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
for (const { city, state } of cityEntries) {
  for (const svc of cityServiceSlugs) {
    const p = path.join("src/app/locations", state, city, svc, "page.tsx");
    if (!fs.existsSync(p)) failures.push(`[MISSING ROUTE] ${p}`);
  }
}

// Verify seo-config buildMetadata sets canonical + og:url
const seoConfig = fs.readFileSync("src/lib/seo-config.ts", "utf8");
if ((!seoConfig.includes("canonical: normalizedPath") && !seoConfig.includes("canonical: canonicalUrl")) || !seoConfig.includes("url: canonicalUrl")) {
  failures.push("[SEO] buildMetadata must set both canonical and openGraph.url");
}

// Verify ServicesHubPage derives count from SERVICES.length
const servicesHub = fs.readFileSync("src/app/services/ServicesHubPage.tsx", "utf8");
if (!servicesHub.includes("String(SERVICES.length)")) {
  failures.push("[FACTS] ServicesHubPage must derive discipline count from SERVICES.length");
}

console.log("=== CI GUARDRAILS CHECK ===");
console.log(`Scanned ${srcFiles.length} source files (${serviceSlugs.length} services, ${stateSlugs.length} states, ${cityEntries.length * cityServiceSlugs.length} city-services)`);
if (failures.length > 0) {
  for (const f of failures) console.error(f);
  process.exit(1);
}
console.log("ALL CI GUARDRAILS PASSED!");
