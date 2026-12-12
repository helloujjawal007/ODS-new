import type { BlogPost } from "@/lib/blog-data";
import { AUTHOR_DIRECTORY } from "@/lib/authors-data";

const post: BlogPost = {
  "slug": "crlf-header-injection-double-submit-race-conditions",
  "metaTitle": "CRLF Injection & Form Defense",
  "title": "Preventing CRLF Header Injection & Double-Click Race Conditions in Serverless Next.js API Routes",
  "excerpt": "Security audit fixes: sanitizing CRLF header injection payloads in mailers and preventing duplicate CRM leads with idempotency keys.",
  "category": "Security",
  "publishedAt": "October 24, 2026",
  "publishedModifiedIso": "2026-12-12T23:50:00+05:30",
  "lastUpdatedLabel": "December 12, 2026",
  "readingTime": "3 min read",
  "featured": false,
  "coverImage": "/images/blog_form_crlf_security.webp",
  "pillar": "website-development",
  "toc": [
    {
      "id": "vulnerability-disclosure-crlf",
      "title": "1. The Threat Vector: CRLF Email Injection & SMTP Smuggling"
    },
    {
      "id": "double-submit-lead-fragmentation",
      "title": "2. The UX Bug: Double-Click Race Conditions in High-Latency Forms"
    },
    {
      "id": "sanitization-and-idempotency-keys",
      "title": "3. The Fix: Regex Sanitization, Honeypots & SHA-256 Idempotency"
    },
    {
      "id": "automated-security-fuzzing",
      "title": "4. Penetration Testing: Writing Automated OWASP Fuzzers in CI"
    }
  ],
  "content": "## 1. The Threat Vector: CRLF Email Injection & SMTP Smuggling\n\nDuring our comprehensive OWASP Top 10 penetration audit for our [Custom Website Development](/services/website-development/) platform, our automated security scanner flagged a potential **CRLF (Carriage Return / Line Feed)** vulnerability in serverless contact form handlers.\n\nWhen a malicious user submits field values containing unescaped \\r\\n sequences (e.g., victim@test.com\\r\\nBcc: attacker@evil.com), legacy mailers interpret the carriage return as an instruction to inject unauthorized SMTP headers. This allows bad actors to abuse transactional corporate email dispatchers for unauthorized spam relaying.\n\n![Security Engineers Performing Automated Penetration Fuzzing](/images/blog_inline_security_team_audit.webp \"Security architects auditing API route handlers, rate limiters, and cryptographic input sanitizers.\")\n\n## 2. The UX Bug: Double-Click Race Conditions in High-Latency Forms\n\nA second critical issue identified during mobile testing was the **double-click race condition**. On slower 3G/4G cellular connections, users frequently tapped the 'Send Message' button twice in rapid succession.\n\nWithout client debouncing and server-side idempotency keys, both requests reached the Next.js API handler concurrently, generating duplicated lead tickets in customer inboxes and fragmented conversation threads in the CRM database.\n\n![SMTP Header Packet Inspection and Sanitization Flow](/images/blog_inline_crlf_packet_inspection.webp \"Cybersecurity diagram demonstrating character-level CRLF stripping and HMAC SHA-256 idempotency cache lookups.\")\n\n## 3. The Fix: Regex Sanitization, Honeypots & SHA-256 Idempotency\n\nWe implemented a defense-in-depth sanitization library in src/lib/security.ts:\n\n1. **Header Stripping:** A strict regular expression replaces all carriage returns (\\r), line feeds (\\n), and null bytes with empty strings before passing values into email headers.\n2. **Silent Honeypot:** Added an invisible honeypot field. If automated spam bots populate the field, the server returns an HTTP 200 simulation while silently discarding the payload.\n3. **Cryptographic Idempotency Caching:** Form submissions generate an SHA-256 hash from the submitter email, name, and message body. If a duplicate hash arrives within 5,000 milliseconds, the handler rejects the submission with **HTTP 409 Conflict**.\n\n```typescript\n// src/lib/security.ts: CRLF Header Sanitization\nexport function sanitizeHeader(input: string): string {\n  if (!input) return '';\n  return input\n    .replace(/[\\r\\n\\0]/g, '')\n    .trim()\n    .slice(0, 255);\n}\n\n// In-Memory Idempotency Cache for Fast Serverless Debouncing\nconst submissionCache = new Map<string, number>();\n\nexport function isDuplicateSubmission(fingerprint: string, windowMs = 5000): boolean {\n  const now = Date.now();\n  const lastTime = submissionCache.get(fingerprint);\n  if (lastTime && now - lastTime < windowMs) {\n    return true;\n  }\n  submissionCache.set(fingerprint, now);\n  return false;\n}\n```\n\n## 4. Penetration Testing: Writing Automated OWASP Fuzzers in CI\n\nTo ensure no regressions, we added an automated fuzzing suite in our QA test runner (scripts/qa-runner.mjs). The suite automatically injects CRLF payloads, script tags, and duplicate burst requests, verifying that the server rejects attacks with clean HTTP 400/409 codes.",
  "author": AUTHOR_DIRECTORY["Janki"]
};

export default post;
