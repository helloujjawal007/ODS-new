import type { BlogPost } from "@/lib/blog-data";
import { AUTHOR_DIRECTORY } from "@/lib/authors-data";

const post: BlogPost = {
  "slug": "chrome-extension-manifest-v3-migration-guide",
  "metaTitle": "Chrome Extension Manifest V3 Migration Guide (2026)",
  "title": "Chrome Extension Manifest V3 Migration Guide (2026)",
  "excerpt": "Migrate from Manifest V2 to V3 with our comparison table and error prevention guide. Boost your extension's Chrome Web Store approval chances and user trust.",
  "category": "Plugins & Extensions",
  "publishedAt": "October 11, 2026",
  "publishedModifiedIso": "2026-12-12T23:50:00+05:30",
  "lastUpdatedLabel": "December 12, 2026",
  "readingTime": "4 min read",
  "featured": false,
  "coverImage": "/images/blog_browser_extension.webp",
  "pillar": "plugins-extensions-development",
  "snippetDefinition": {
    "question": "What is Manifest V3?",
    "answer": "Manifest V3 (MV3) is Google's Chrome extension architecture standard that replaces persistent background pages with ephemeral service workers, switches blocking chrome.webRequest handlers to declarativeNetRequest JSON rules, and prohibits remote code or eval(). This sandboxed model cuts memory overhead, hardens browser security, and is required for Chrome Web Store submissions."
  },
  "ctaBox": {
    "title": "Need Senior Engineers to Migrate Your Chrome Extension to MV3?",
    "body": "We rewrite legacy MV2 background pages into strict TypeScript Manifest V3 service workers, migrate webRequest rules to declarativeNetRequest, and manage Chrome Web Store reviews.",
    "primaryHref": "/services/plugins-extensions-development/",
    "primaryLabel": "Explore Browser Extension Services",
    "secondaryHref": "/contact/?service=plugins",
    "secondaryLabel": "Request MV3 Migration Scope"
  },
  "toc": [
    {
      "id": "the-manifest-v3-imperative",
      "title": "Why Manifest V3 Is Mandatory in 2026"
    },
    {
      "id": "background-pages-to-service-workers",
      "title": "Replacing Persistent Background Pages with Ephemeral Workers"
    },
    {
      "id": "declarative-net-request",
      "title": "Network Interception via declarativeNetRequest Rules"
    },
    {
      "id": "secure-storage-and-oauth",
      "title": "Secure Token Storage & OAuth2 Flow in Sandboxes"
    },
    {
      "id": "passing-web-store-review",
      "title": "Navigating Chrome Web Store Privacy Reviews"
    },
    {
      "id": "mv2-vs-mv3-comparison",
      "title": "MV2 vs MV3 Comparison Table"
    },
    {
      "id": "common-migration-errors",
      "title": "Common Migration Errors & Fixes"
    }
  ],
  "content": "\n## Why Manifest V3 Is Mandatory in 2026\n\nGoogle Chrome and Microsoft Edge have officially deprecated Manifest V2. Legacy extensions relying on persistent background pages and arbitrary `eval()` execution are disabled for users and blocked from the Chrome Web Store.\n\n**Manifest V3 (MV3)** shifts extension engineering toward stricter security sandboxing, ephemeral background service workers, and privacy-first network control.\n\n## MV2 vs MV3 Comparison Table\n\n| Feature | Manifest V2 (Legacy) | Manifest V3 (Current) |\n| --- | --- | --- |\n| Background Execution | Persistent background page active continuously | Ephemeral service worker waking on events and suspending after 30s idle |\n| Network Interception | Blocking `chrome.webRequest` in JS | Declarative `declarativeNetRequest` JSON rulesets |\n| State Persistence | Global in-memory JS variables | `chrome.storage.local` / `chrome.storage.session` + `chrome.alarms` |\n| Dynamic Code & `eval()` | Permitted in extension pages | Strictly prohibited; remote hosted JS blocked |\n| Store Submission Status | Deprecated & disabled in Chrome/Edge | Required for Chrome Web Store & Edge Add-ons |\n\n## Replacing Persistent Background Pages with Ephemeral Workers\n\nIn Manifest V2, background scripts ran indefinitely in memory. In MV3, background logic executes inside a **Service Worker** that starts on demand and shuts down after 30 seconds of inactivity.\n\nThis requires state to be stored persistently instead of global JavaScript variables:\n\n```typescript\n// src/background/service-worker.ts\nchrome.runtime.onInstalled.addListener(() => {\n  chrome.storage.local.set({ extensionActive: true });\n});\n\n// Use event-driven listeners instead of setInterval loops\nchrome.alarms.create('syncQueue', { periodInMinutes: 15 });\nchrome.alarms.onAlarm.addListener((alarm) => {\n  if (alarm.name === 'syncQueue') {\n    processPendingDataQueue();\n  }\n});\n```\n\n![Manifest V3 Ephemeral Service Worker Lifecycle](/images/blog_inline_extension_service_worker.webp \"Security engineers reviewing event-driven background service workers and token encryption vaults.\")\n\n## Network Interception via declarativeNetRequest Rules\n\nManifest V3 replaces the synchronous `chrome.webRequest` API with `declarativeNetRequest`. Instead of intercepting every HTTP request through JavaScript, developers declare static rulesets in JSON that the browser engine evaluates natively:\n\n```json\n[\n  {\n    \"id\": 1,\n    \"priority\": 1,\n    \"action\": { \"type\": \"modifyHeaders\", \"requestHeaders\": [{ \"header\": \"X-Cloud-Client\", \"operation\": \"set\", \"value\": \"v2.1\" }] },\n    \"condition\": { \"urlFilter\": \"api.cloudconsultancy.in/*\", \"resourceTypes\": [\"xmlhttprequest\"] }\n  }\n]\n```\n\nThis eliminates JavaScript execution overhead on every browser network packet, dramatically improving browser memory consumption.\n\n## Secure Token Storage & OAuth2 Flow in Sandboxes\n\nNever store plain-text API secrets or private tokens in `window.localStorage`. Instead:\n1. Use `chrome.storage.session` for in-memory session tokens that clear automatically when the browser closes.\n2. Leverage `chrome.identity.launchWebAuthFlow` for OAuth2 authentication flows without exposing redirect endpoints.\n3. Proxy all sensitive database requests through your central backend API.\n\n![Chrome Web Store DevTools Audit & Sandbox Testing](/images/blog_inline_extension_devtools_audit.webp \"Lead developer testing declarativeNetRequest performance rules in browser DevTools.\")\n\n## Common Migration Errors & Fixes\n\n1. **Losing Auth State on Worker Suspension:** Global variables reset when Chromium terminates an idle service worker after 30 seconds. Persist tokens and queue cursors in `chrome.storage.local` or `chrome.storage.session`.\n2. **Using `setInterval` for Sync Loops:** Timer callbacks stop when the service worker sleeps. Replace timers with `chrome.alarms.create()` and register top-level listeners synchronously.\n3. **Deprecated `chrome.webRequestBlocking` Calls:** Chrome Web Store rejects MV3 manifests requesting blocking webRequest access for consumer extensions. Rewrite header and redirect logic using `declarativeNetRequest` static or session rules.\n4. **Strict CSP `eval()` or Remote Script Rejections:** Bundlers emitting `new Function()` or remote CDN imports fail store policy audits. Configure Webpack/Vite for static ES module output with `'script-src' 'self'`.\n5. **Calling `DOMParser` or `window` in Service Workers:** Service workers lack DOM access. Move HTML parsing into an Offscreen Document (`chrome.offscreen.createDocument`) or content script.\n6. **Missing Split `host_permissions`:** Putting URL origins inside `permissions` throws manifest schema errors. Move host patterns into the dedicated `host_permissions` key and keep `activeTab` minimal.\n\n## Navigating Chrome Web Store Privacy Reviews\n\nTo achieve immediate store review approval:\n- Request only minimal permissions: Avoid `<all_urls>` unless essential; scope permissions strictly to active tabs (`activeTab`) or specific domain wildcards.\n- Provide a clear, transparent Privacy Policy link detailing that user data is never sold or harvested.\n- Ensure your manifest description matches the actual user-facing functionality of the extension popup.\n\nNeed engineers to modernize or maintain your browser extension? Explore our [Custom Plugins & Browser Extensions Practice](/services/plugins-extensions-development/) or [request a scoping review](/contact/).\n    ",
  "author": AUTHOR_DIRECTORY["Janki"]
};

export default post;
