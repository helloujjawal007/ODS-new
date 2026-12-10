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
  "www.cloudconsultancy.in",
  "Direct PagerDuty",
  "1-Day Reply SLA",
  "Response Guaranteed",
  "4.9 / 5.0",
  "Rankings Secured",
  "Exclusively 100% white-hat",
  "\"0 Error\"",
  "\"DevOps Lead\"",
  "|| \"Anjali\"",
  "\"/*?*\"",
  "Anjali Das"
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

// Check route consistency: Services, Portfolio, Blogs, States, Cities
const servicesContent = fs.readFileSync("src/lib/services-data.ts", "utf8");
const serviceSlugs = [...servicesContent.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]);
for (const slug of serviceSlugs) {
  const p = path.join("src/services", `${slug}.tsx`);
  if (!fs.existsSync(p)) failures.push(`[MISSING SERVICE FILE] ${p}`);
}
if (!fs.existsSync("src/app/services/[slug]/page.tsx")) {
  failures.push("[MISSING ROUTE] src/app/services/[slug]/page.tsx");
}

const portfolioContent = fs.readFileSync("src/lib/portfolio-data.ts", "utf8");
const portfolioSlugs = [...portfolioContent.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]);
for (const slug of portfolioSlugs) {
  const p = path.join("src/portfolio", `${slug}.tsx`);
  if (!fs.existsSync(p)) failures.push(`[MISSING PORTFOLIO FILE] ${p}`);
}
if (!fs.existsSync("src/app/portfolio/[slug]/page.tsx")) {
  failures.push("[MISSING ROUTE] src/app/portfolio/[slug]/page.tsx");
}

const blogContent = fs.readFileSync("src/lib/blog-data.ts", "utf8");
const schedBlogContent = fs.readFileSync("src/lib/scheduled-blog-posts.ts", "utf8");
const blogSlugs = [
  ...new Set(
    [...(blogContent + "\n" + schedBlogContent).matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1])
  )
];
for (const slug of blogSlugs) {
  const p = path.join("src/blog", `${slug}.tsx`);
  if (!fs.existsSync(p)) failures.push(`[MISSING BLOG FILE] ${p}`);
}
if (!fs.existsSync("src/app/blog/[slug]/page.tsx")) {
  failures.push("[MISSING ROUTE] src/app/blog/[slug]/page.tsx");
}

const locData = fs.readFileSync("src/lib/locations-data.ts", "utf8");
const locExtra = fs.readFileSync("src/lib/locations-extra.ts", "utf8");
const stateSlugs = [...new Set([...(locData + "\n" + locExtra).matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]))];
if (!fs.existsSync("src/app/locations/[slug]/page.tsx")) {
  failures.push("[MISSING ROUTE] src/app/locations/[slug]/page.tsx");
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
if (!fs.existsSync("src/app/locations/[slug]/[city]/[service]/page.tsx")) {
  failures.push("[MISSING ROUTE] src/app/locations/[slug]/[city]/[service]/page.tsx");
}
if (!fs.existsSync("src/locations/index.ts")) {
  failures.push("[MISSING REGISTRY] src/locations/index.ts");
}

// Verify seo-config buildMetadata sets canonical + og:url
const seoConfig = fs.readFileSync("src/lib/seo-config.ts", "utf8");
if ((!seoConfig.includes("canonical: normalizedPath") && !seoConfig.includes("canonical: canonicalUrl")) || !seoConfig.includes("url: canonicalUrl")) {
  failures.push("[SEO] buildMetadata must set both canonical and openGraph.url");
}

// Verify ServicesHubPage derives count from SERVICES.length
const servicesHub = fs.readFileSync("src/main-pages/servicesPage.tsx", "utf8");
if (!servicesHub.includes("String(SERVICES.length)")) {
  failures.push("[FACTS] Services hub page must derive discipline count from SERVICES.length");
}

// Verify Footer "Site Maintenance & SLAs" does not point to /services/seo/
const footer = fs.readFileSync("src/components/layout/Footer.tsx", "utf8");
if (/href="\/services\/seo\/"[\s\S]{0,200}Site Maintenance/.test(footer)) {
  failures.push("[LINK] Footer Site Maintenance & SLAs must not link to /services/seo/");
}

// Verify ContactForm includes Cloud & DevOps and Maintenance options
const contactForm = fs.readFileSync("src/components/forms/ContactForm.tsx", "utf8");
if (!contactForm.includes("Cloud Architecture & DevOps") || !contactForm.includes("Website & App Maintenance / SLA Support")) {
  failures.push("[FORM] ContactForm must include Cloud Architecture & DevOps and Maintenance options");
}

// Verify BlogPostDetailPage uses tokenizeContentBlocks and every blog post has balanced code fences & no leaked ## inside prose lines
const blogDetail = fs.readFileSync("src/components/blog/BlogPostDetailPage.tsx", "utf8");
if (!blogDetail.includes("tokenizeContentBlocks") || blogDetail.includes("AUTHOR_BIOS")) {
  failures.push("[BLOG] BlogPostDetailPage must use tokenizeContentBlocks and unified author records");
}
for (const blogFile of ["src/lib/blog-data.ts", "src/lib/scheduled-blog-posts.ts"]) {
  const raw = fs.readFileSync(blogFile, "utf8");
  const fenceMatches = raw.match(/```/g) || [];
  if (fenceMatches.length % 2 !== 0) {
    failures.push(`[BLOG] ${blogFile}: unbalanced code fence count (${fenceMatches.length})`);
  }
}

// Verify buildMetadata does not truncate descriptions with ellipsis
if (seoConfig.includes("slice(0, 151)")) {
  failures.push("[SEO] buildMetadata must not truncate descriptions mid-word with ellipsis");
}

// Verify all blog authors and /authors/ profiles are strictly "Anjali" or "Janki"
const allowedBlogAuthors = new Set(["Anjali", "Janki"]);
const authorsDataRaw = fs.readFileSync("src/lib/authors-data.ts", "utf8");
for (const match of authorsDataRaw.matchAll(/name:\s*"([^"]+)"/g)) {
  if (!allowedBlogAuthors.has(match[1])) {
    failures.push(`[AUTHORS] Unauthorized author profile "${match[1]}" in src/lib/authors-data.ts`);
  }
}
for (const file of [
  "src/lib/blog-data.ts",
  "src/lib/scheduled-blog-posts.ts",
  "src/lib/dec-posts-mon-wed.ts",
  "src/lib/dec-posts-thu-fri.ts",
  "src/lib/dec-posts-sat-sun.ts"
]) {
  const raw = fs.readFileSync(file, "utf8");
  for (const match of raw.matchAll(/authorName:\s*"([^"]+)"|AUTHOR_DIRECTORY\["([^"]+)"\]|"author":\s*\{\s*"name":\s*"([^"]+)"/g)) {
    const author = match[1] || match[2] || match[3];
    if (!allowedBlogAuthors.has(author)) {
      failures.push(`[AUTHORS] Unauthorized blog author "${author}" in ${file}`);
    }
  }
}

console.log("=== CI GUARDRAILS CHECK ===");
console.log(`Scanned ${srcFiles.length} source files (${serviceSlugs.length} services, ${stateSlugs.length} states, ${cityEntries.length * cityServiceSlugs.length} city-services)`);
if (failures.length > 0) {
  for (const f of failures) console.error(f);
  process.exit(1);
}
console.log("ALL CI GUARDRAILS PASSED!");
