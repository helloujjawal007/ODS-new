import type { BlogPost } from "@/lib/blog-data";
import { AUTHOR_DIRECTORY } from "@/lib/authors-data";

const post: BlogPost = {
  "slug": "hardening-content-security-policy-removing-x-powered-by",
  "metaTitle": "Hardening CSP & HTTP Headers",
  "title": "Next.js Security Hardening: Configuring Content-Security-Policy and HTTP Headers",
  "excerpt": "Production web security guide: removing framework headers, configuring Content-Security-Policy with React hydration, and testing in CI.",
  "category": "Security",
  "publishedAt": "October 26, 2026",
  "publishedModifiedIso": "2026-12-12T23:50:00+05:30",
  "lastUpdatedLabel": "December 12, 2026",
  "readingTime": "3 min read",
  "featured": false,
  "coverImage": "/images/blog_security_headers_csp.webp",
  "pillar": "website-development",
  "toc": [
    {
      "id": "the-penetration-audit",
      "title": "1. The Audit: Framework Fingerprinting & Header Disclosure Risks"
    },
    {
      "id": "csp-nonce-hydration-conflicts",
      "title": "2. The Challenge: Script Nonces vs Next.js Hydration"
    },
    {
      "id": "hardening-next-config",
      "title": "3. The Implementation: poweredByHeader: false & Defensive Headers"
    },
    {
      "id": "security-txt-and-rfc-standards",
      "title": "4. Going Beyond: RFC 9116 security.txt & Automated Verification"
    }
  ],
  "content": "## 1. The Audit: Framework Fingerprinting & Header Disclosure Risks\n\nWhen security teams and vulnerability scanners inspect web applications, one of the first elements evaluated is HTTP response header hygiene. By default, standard Next.js deployments emit an **X-Powered-By: Next.js** header.\n\nWhile knowing a site uses Next.js is not an exploit by itself, broadcasting framework versions in response headers assists automated scrapers in profiling server technology stacks. The [OWASP Secure Headers Project](https://owasp.org/projects/secure-headers-project) advises removing server technology signatures to minimize unnecessary information disclosure.\n\n![Security Architects Reviewing Penetration Hardening Logs](/images/blog_inline_csp_lab_collaboration.webp \"Infrastructure engineering team verifying HSTS preload compliance and HTTP security headers.\")\n\n## 2. The Challenge: Script Nonces vs Next.js Hydration\n\nImplementing a Content-Security-Policy (CSP) in modern React and Next.js applications involves trade-offs. The strictest standard (a cryptographically random nonce generated per request in middleware) requires all inline scripts to carry matching `nonce` attributes.\n\nHowever, during rapid development, Turbopack evaluation, or when integrating third-party tools like Google Tag Manager, static nonces can block legitimate hydration scripts. If you use external resources like Google Fonts, your policy must also explicitly allow both the stylesheet endpoint (`fonts.googleapis.com` under `style-src`) and the font binary endpoint (`fonts.gstatic.com` under `font-src`), otherwise typography requests will be blocked.\n\n![OWASP Defense-in-Depth Header and CSP Policy Matrix](/images/blog_inline_csp_security_matrix.webp \"Architecture blueprint detailing Content-Security-Policy directives, framing restrictions, and HSTS preload policies.\")\n\nFor many teams, a pragmatic initial policy uses `'self'` for all primary assets, whitelists trusted third-party origins, and restricts framing with `frame-ancestors 'none'`.\n\n## 3. The Implementation: poweredByHeader: false & Defensive Headers\n\nWe configure security headers centrally in `next.config.ts` so they apply across every route handler and static asset:\n\n- **Suppress Framework Headers:** Set `poweredByHeader: false` in the root configuration object.\n- **HSTS Enforcement:** Enforce HTTP Strict Transport Security (`max-age=63072000; includeSubDomains; preload`) to require HTTPS connections.\n- **Clickjacking Protection:** Set `X-Frame-Options: DENY` and `frame-ancestors 'none'` to block iframe embeddings.\n- **MIME Sniffing Prevention:** Set `X-Content-Type-Options: nosniff` to instruct browsers to honor declared content types.\n- **Referrer Privacy:** Set `Referrer-Policy: strict-origin-when-cross-origin`.\n\n```typescript\n// next.config.ts: Production Security Headers\nimport type { NextConfig } from 'next';\n\nconst nextConfig: NextConfig = {\n  poweredByHeader: false,\n  async headers() {\n    return [\n      {\n        source: '/(.*)',\n        headers: [\n          {\n            key: 'Content-Security-Policy',\n            value: \"default-src 'self'; script-src 'self' 'unsafe-eval' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https:; font-src 'self' data: https://fonts.gstatic.com; connect-src 'self' https://www.googleapis.com; frame-ancestors 'none'; base-uri 'self'; form-action 'self';\"\n          },\n          { key: 'X-Frame-Options', value: 'DENY' },\n          { key: 'X-Content-Type-Options', value: 'nosniff' },\n          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },\n          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()' },\n          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },\n          { key: 'X-DNS-Prefetch-Control', value: 'on' }\n        ]\n      }\n    ];\n  }\n};\n\nexport default nextConfig;\n```\n\n## 4. Going Beyond: RFC 9116 security.txt & Automated Verification\n\nTo provide responsible security researchers with a clear reporting path, we deploy an RFC 9116 security policy at `/.well-known/security.txt`. This specifies contact information (`mailto:cloudconsultancy.ad@gmail.com`), expiration timestamps, and preferred languages.\n\nWe integrate automated header verification into our test runner (`scripts/qa-runner.mjs`) to verify all 7 defensive headers on every deployment. Teams hardening Chromium extensions under strict CSP rules can also review our [Chrome Extension Manifest V3 Migration Guide](/blog/chrome-extension-manifest-v3-migration-guide/). To learn more about how our team approaches full-stack infrastructure, explore our [Custom Website Development](/services/website-development/) services or [contact our engineering team](/contact/) for an architecture review.",
  "author": AUTHOR_DIRECTORY["Anjali"]
};

export default post;
