import type { BlogPost } from "@/lib/blog-data";
import { AUTHOR_DIRECTORY } from "@/lib/authors-data";

const post: BlogPost = {
  "slug": "passkeys-webauthn-fido2-enterprise-authentication",
  "metaTitle": "Passkeys & WebAuthn Auth Guide",
  "title": "Implementing Passkeys and FIDO2 Hardware Authentication in Enterprise Web Apps",
  "excerpt": "Migrating B2B customer portals from SMS OTPs to phishing-resistant WebAuthn passkeys with strict RP ID pinning, challenge binding, and recovery workflows.",
  "category": "Security",
  "publishedAt": "November 25, 2026",
  "publishedAtIso": "2026-11-25T00:00:00+05:30",
  "publishedModifiedIso": "2026-12-12T23:50:00+05:30",
  "lastUpdatedLabel": "December 12, 2026",
  "featured": false,
  "coverImage": "/images/blog_nov25_passkeys_webauthn_fido2.webp",
  "pillar": "website-development",
  "toc": [
    {
      "id": "phishing-resistance",
      "title": "Origin-Bound Cryptography vs. SMS Phishing"
    },
    {
      "id": "registration-assertion-flow",
      "title": "Challenge Lifecycles & Counter Checks"
    },
    {
      "id": "device-loss-recovery",
      "title": "Enterprise Account Recovery & Multi-Key Policies"
    }
  ],
  "content": "\n## Origin-Bound Cryptography vs. SMS Phishing\n\nPassword hashes and six-digit SMS codes do not stop adversary-in-the-middle reverse proxies. Because WebAuthn binds every asymmetric key pair cryptographically to the exact TLS origin (`rpId`), a browser or hardware key refuses to sign assertions on lookalike typosquatted domains.\n\nWhen architecting B2B portals in our [Website Development Practice](/services/website-development/) alongside CSP controls detailed in our [Next.js HTTP Security Guide](/blog/hardening-content-security-policy-removing-x-powered-by/), passkeys eliminate credential-stuffing support tickets while accelerating login completion.\n\n## Challenge Lifecycles & Counter Checks\n\nNever store cryptographic challenges in browser cookies where replay across concurrent tabs is trivial. Generate single-use 32-byte random buffers inside Redis with a 120-second expiration, tie them directly to an authentication ceremony ID, and verify:\n\n- The clientDataJSON `origin` strictly matches your production HTTPS domain and `type` equals `webauthn.get`.\n- The authenticatorData flags confirm user presence (`UP`) and user verification (`UV`) when enforcing biometric or PIN entry.\n- The credential signature passes against the stored COSE public key before updating `signCount` tracking per [W3C WebAuthn Level 2](https://www.w3.org/TR/webauthn-2/).\n\n```ts\n// Delete the short-lived challenge atomically on verification attempt\nconst expectedChallenge = await redis.getdel(`webauthn:challenge:${ceremonyId}`);\nif (!expectedChallenge) {\n  return Response.json({ error: \"Expired authentication ceremony\" }, { status: 400 });\n}\n```\n\n## Enterprise Account Recovery & Multi-Key Policies\n\nFollow [NIST SP 800-63B Digital Identity Guidelines](https://pages.nist.gov/800-63-3/sp800-63b.html) by encouraging users to enroll at least two credentials (such as a platform biometric passkey plus a secondary hardware USB key or IT-managed SSO fallback). Store explicit human-readable device labels and creation timestamps so administrators can revoke a lost workstation without locking out the user's backup key.\n    ",
  "readingTime": "2 min read",
  "author": AUTHOR_DIRECTORY["Anjali"]
};

export default post;
