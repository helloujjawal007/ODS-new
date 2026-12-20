#!/usr/bin/env node
/**
 * Submits all URLs from the live sitemap.xml to IndexNow (Bing, Yandex, Naver, Seznam).
 * Usage: npm run indexnow
 */

const SITE_HOST = "cloudconsultancy.in";
const SITE_ORIGIN = `https://${SITE_HOST}`;
const INDEXNOW_KEY = "a4f9c2e81b7d40368e5f1a9c3d7b2e04";
const KEY_LOCATION = `${SITE_ORIGIN}/${INDEXNOW_KEY}.txt`;
const SITEMAP_URL = `${SITE_ORIGIN}/sitemap.xml`;

async function main() {
  console.log(`Fetching sitemap: ${SITEMAP_URL}`);
  const res = await fetch(SITEMAP_URL);
  if (!res.ok) {
    throw new Error(`Failed to fetch sitemap (${res.status})`);
  }
  const xml = await res.text();
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
  if (urls.length === 0) {
    throw new Error("No <loc> URLs found in sitemap.xml");
  }

  console.log(`Submitting ${urls.length} URLs to IndexNow...`);
  const payload = {
    host: SITE_HOST,
    key: INDEXNOW_KEY,
    keyLocation: KEY_LOCATION,
    urlList: urls
  };

  const submitRes = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(payload)
  });

  const body = await submitRes.text();
  console.log(`IndexNow response: ${submitRes.status} ${submitRes.statusText}`);
  if (body) console.log(body);
  if (!submitRes.ok) {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error("IndexNow submission failed:", err.message);
  process.exit(1);
});
