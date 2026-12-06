import type { BlogPost } from "./blog-data";

export type RawScheduledPost = Omit<BlogPost, "readingTime" | "author"> & {
  authorName: "Vikash Kumar" | "Priya Sharma" | "Rahul Sengupta" | "Anjali Das";
};

export const AUTHOR_DIRECTORY: Record<
  RawScheduledPost["authorName"],
  { name: string; role: string; bio: string }
> = {
  "Vikash Kumar": {
    name: "Vikash Kumar",
    role: "Founder & Principal Architect",
    bio: "Vikash Kumar is the Founder & Principal Architect at Cloud Consultancy, leading system design across Next.js platforms, Salesforce CRM integrations, and resilient cloud infrastructure."
  },
  "Priya Sharma": {
    name: "Priya Sharma",
    role: "Principal Full-Stack & Cloud Architect",
    bio: "Priya Sharma architects high-throughput web applications, edge compute pipelines, and distributed backend systems at Cloud Consultancy."
  },
  "Rahul Sengupta": {
    name: "Rahul Sengupta",
    role: "Senior Mobile & Systems Engineer",
    bio: "Rahul Sengupta leads mobile architecture and local-first storage engineering across iOS, Android, Flutter, and React Native systems."
  },
  "Anjali Das": {
    name: "Anjali Das",
    role: "Senior Technical & Systems Architect",
    bio: "Anjali Das is a Senior Technical & Systems Architect at Cloud Consultancy focusing on full-stack web & mobile architecture, technical SEO engineering, WCAG accessibility, and web security hardening."
  }
};

export const RAW_SCHEDULED_BLOG_POSTS: RawScheduledPost[] = [
  {
    slug: "react-19-server-actions-optimistic-ui-patterns",
    metaTitle: "React 19 Server Actions & Optimistic UI",
    title: "React 19 Server Actions & Optimistic UI Patterns in Production",
    excerpt:
      "How to structure Next.js 16 form mutations with React 19 useActionState, useOptimistic, and idempotent server validation without race conditions or stale cache views.",
    category: "Web Development",
    publishedAt: "November 20, 2026",
    publishedAtIso: "2026-11-20T00:00:00+05:30",
    featured: true,
    coverImage: "/images/blog_nov20_react_server_actions.webp",
    pillar: "website-development",
    authorName: "Priya Sharma",
    toc: [
      { id: "mutation-lifecycle", title: "Server Action Mutation Lifecycle" },
      { id: "optimistic-rollback", title: "Deterministic Optimistic Updates & Rollback" },
      { id: "validation-idempotency", title: "Zod Boundaries & Revalidation Discipline" }
    ],
    content: `
## Server Action Mutation Lifecycle

React 19 formalizes async transitions alongside Next.js 16 Server Actions so form mutations execute over typed RPC endpoints instead of hand-rolled fetch boilerplate. In our [Custom Website Development](/services/website-development/) builds and the [Fintech Portfolio Dashboard](/portfolio/fintech-portfolio-dashboard/), consolidating form state through \`useActionState\` eliminates separate loading, error, and stale-closure flags across multi-step client forms.

Every Server Action behaves like a public HTTP endpoint regardless of whether a form rendered it inside a modal. Treat incoming \`FormData\` and JSON arguments as untrusted payloads, authenticate the caller inside the action body, and return structured field errors with HTTP-equivalent status semantics.

## Deterministic Optimistic Updates & Rollback

Calling \`useOptimistic\` lets the interface reflect an update in the exact frame the user submits, while React automatically discards temporary speculative state if the transition rejects or finishes out of order. Keep optimistic entries stamped with a client correlation key so rapid double clicks never duplicate visible rows.

\`\`\`tsx
"use client";
import { useActionState, useOptimistic } from "react";
import { saveChecklistAction } from "./actions";

export function TaskToggleList({ initialItems }: { initialItems: TaskItem[] }) {
  const [optimisticItems, toggleOptimistic] = useOptimistic(
    initialItems,
    (state, targetId: string) =>
      state.map((item) => (item.id === targetId ? { ...item, done: !item.done } : item))
  );

  const [state, submitAction, isPending] = useActionState(saveChecklistAction, { error: null });

  return (
    <form action={async (fd) => { toggleOptimistic(String(fd.get("id"))); await submitAction(fd); }}>
      {optimisticItems.map((item) => (
        <button key={item.id} name="id" value={item.id} disabled={isPending}>
          {item.title} {item.done ? "(Done)" : "(Open)"}
        </button>
      ))}
      {state.error && <p role="alert">{state.error}</p>}
    </form>
  );
}
\`\`\`

## Zod Boundaries & Revalidation Discipline

Run schema validation at the top of every action using strict rules as outlined in the [React Actions Reference](https://react.dev/reference/rsc/server-actions) and [Next.js Data Updating Guide](https://nextjs.org/docs/app/getting-started/updating-data). Once PostgreSQL commits the transaction, call narrow \`revalidateTag\` invalidations for affected records instead of flushing the entire layout tree.

- Validate session ownership inside every Server Action before touching database rows.
- Attach idempotency tokens to submission buttons so impatient network retries return the committed result.
- Prefer structured return objects over thrown exceptions for expected validation errors so client boundaries stay intact.

Ready to modernize complex interactive dashboards? Reach our engineering team via the [project scoping form](/contact/).
    `
  },
  {
    slug: "cloudflare-workers-edge-routing-signed-sessions",
    metaTitle: "Edge Routing & Signed Sessions",
    title: "Edge Routing & Signed Session Architecture on Global Compute Workers",
    excerpt:
      "Designing low-latency HMAC-SHA256 stateless session verification, regional canary traffic splits, and fail-open health guards on globally distributed edge workers.",
    category: "Performance",
    publishedAt: "November 21, 2026",
    publishedAtIso: "2026-11-21T00:00:00+05:30",
    featured: true,
    coverImage: "/images/blog_nov21_edge_routing_workers.webp",
    pillar: "cloud-devops",
    authorName: "Vikash Kumar",
    toc: [
      { id: "edge-token-verification", title: "Sub-Millisecond WebCrypto Session Checks" },
      { id: "regional-canary-splits", title: "Deterministic Canary Routing & Failover" },
      { id: "cache-key-normalization", title: "Normalizing Cache Keys at the Edge" }
    ],
    content: `
## Sub-Millisecond WebCrypto Session Checks

Routing every authenticated HTML document check back to a single origin database introduces 120ms to 300ms of cross-continental RTT before the first byte renders. Inside our [Cloud & DevOps Engineering](/services/cloud-devops/) practice, we verify short-lived HMAC-SHA256 or EdDSA session cookies directly inside edge workers using the native Web Crypto API.

Because verification runs in V8 isolates within milliseconds of the caller's POP location, revoked cookies can be short-circuited against a replicated edge KV list while valid public pages hit regional cache immediately without cold container boot.

\`\`\`ts
export async function verifySignedCookie(token: string, secretKey: CryptoKey): Promise<boolean> {
  const [payloadB64, sigB64] = token.split(".");
  if (!payloadB64 || !sigB64) return false;
  const enc = new TextEncoder();
  const sigBytes = Uint8Array.from(atob(sigB64.replace(/-/g, "+").replace(/_/g, "/")), (c) =>
    c.charCodeAt(0)
  );
  return crypto.subtle.verify("HMAC", secretKey, sigBytes, enc.encode(payloadB64));
}
\`\`\`

## Deterministic Canary Routing & Failover

Canary releases at the edge work best when bucketed by a stable hash of account ID or anonymized session cookie instead of random per-request flips. A deterministic assignment ensures the user never bounces between Next.js deployment revisions mid-checkout.

1. Read the release cohort header or cookie and compute an integer bucket between 0 and 99.
2. Route cohorts below the configured rollout weight to the candidate origin pool.
3. Wrap candidate upstream fetches with a strict timeout and idempotent fallback rule for safe GET routes.

## Normalizing Cache Keys at the Edge

Marketing query parameters like \`utm_source\`, \`fbclid\`, and \`gclid\` fragment CDN hit ratios across identical landing pages. Strip tracking keys during request normalization at the edge following the [Cloudflare Workers Request Guide](https://developers.cloudflare.com/workers/runtime-apis/request/) and [MDN SubtleCrypto Documentation](https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto), forwarding raw analytics strings only inside asynchronous beacons.

When your multi-region stack needs predictable TTFB worldwide, [connect with our cloud architects](/contact/) to review your edge routing topology.
    `
  },
  {
    slug: "online-database-schema-migrations-expand-contract",
    metaTitle: "Online DB Migrations Pattern",
    title: "Online Database Schema Migrations Using the Expand and Contract Pattern",
    excerpt:
      "Preventing PostgreSQL metadata table locks and deployment outages during rolling releases by splitting column renames and constraints into safe backwards-compatible phases.",
    category: "Web Development",
    publishedAt: "November 22, 2026",
    publishedAtIso: "2026-11-22T00:00:00+05:30",
    featured: false,
    coverImage: "/images/blog_nov22_schema_expand_contract.webp",
    pillar: "cloud-devops",
    authorName: "Priya Sharma",
    toc: [
      { id: "lock-queue-cascade", title: "Why ACCESS EXCLUSIVE Locks stall Production" },
      { id: "expand-backfill-switch", title: "Four-Stage Expand, Dual-Write, Backfill & Contract" },
      { id: "not-valid-constraints", title: "Validating Constraints Online in PostgreSQL" }
    ],
    content: `
## Why ACCESS EXCLUSIVE Locks Stall Production

Running \`ALTER TABLE accounts RENAME COLUMN phone TO mobile_number;\` or adding a validated \`NOT NULL\` constraint directly in a busy PostgreSQL cluster acquires an \`ACCESS EXCLUSIVE\` lock. Even if the DDL command takes milliseconds, it queues behind any active analytics query and blocks every subsequent \`SELECT\` and \`INSERT\` behind it until all web worker pools time out.

During rolling container updates, old application pods and new pods run concurrently against the same database. If deployment A removes a column before old pods stop querying it, HTTP 500 spikes hit live users immediately.

## Four-Stage Expand, Dual-Write, Backfill & Contract

As part of our [Cloud & DevOps Architecture](/services/cloud-devops/) and [Custom Web Platforms](/services/website-development/), every destructive schema evolution follows four sequential deployments:

1. **Expand**: Add the nullable target column (\`mobile_number\`) alongside the legacy column without blocking readers.
2. **Dual-Write & Read Fallback**: Deploy application code that writes both columns inside one transaction and reads \`COALESCE(mobile_number, phone)\`.
3. **Throttled Backfill**: Run keyset-paginated batch updates (\`LIMIT 1000\`) with brief pauses so autovacuum and write IOPS remain healthy.
4. **Contract**: Deploy code reading exclusively from \`mobile_number\`, then drop the deprecated column once metrics stay flat for a full release window.

## Validating Constraints Online in PostgreSQL

Never ask PostgreSQL to scan an entire live table while holding an exclusive lock. Create constraints using \`NOT VALID\` first, which takes only a brief lock to record metadata, then run \`VALIDATE CONSTRAINT\` under a lighter lock that permits concurrent reads and writes per the [PostgreSQL ALTER TABLE Docs](https://www.postgresql.org/docs/current/sql-altertable.html).

\`\`\`sql
SET lock_timeout = '2s';
ALTER TABLE orders ADD CONSTRAINT fk_orders_tenant
  FOREIGN KEY (tenant_id) REFERENCES tenants(id) NOT VALID;

-- Executed in a subsequent step with concurrent reads/writes allowed
ALTER TABLE orders VALIDATE CONSTRAINT fk_orders_tenant;
\`\`\`

Always set a strict \`lock_timeout\` in migration runners as recommended in [PostgreSQL Lock Management](https://www.postgresql.org/docs/current/explicit-locking.html) so stalled migrations abort cleanly instead of queueing production traffic.
    `
  },
  {
    slug: "end-to-end-type-safety-zod-openapi-typescript",
    metaTitle: "Zod & OpenAPI Type Contracts",
    title: "End-to-End API Type Safety with Zod Schemas and Strict OpenAPI Contracts",
    excerpt:
      "Eliminating silent JSON contract drift between Next.js backends, TypeScript web clients, and mobile apps by generating versioned OpenAPI specs from runtime Zod schemas.",
    category: "Web Development",
    publishedAt: "November 23, 2026",
    publishedAtIso: "2026-11-23T00:00:00+05:30",
    featured: false,
    coverImage: "/images/blog_nov23_zod_openapi_contracts.webp",
    pillar: "website-development",
    authorName: "Priya Sharma",
    toc: [
      { id: "trust-boundary-trap", title: "Where TypeScript Interfaces Fail at Runtime" },
      { id: "single-schema-registry", title: "Generating OpenAPI 3.1 from Zod Registries" },
      { id: "ci-breaking-diff-gate", title: "Automated CI Breaking-Change Gates" }
    ],
    content: `
## Where TypeScript Interfaces Fail at Runtime

Standard TypeScript \`interface\` declarations vanish at compile time. When an external webhook, partner integration, or outdated mobile build posts an unexpected field shape, blind type assertions let \`undefined\` values propagate into billing or persistence code before failing unpredictably.

Across our [Website Development Practice](/services/website-development/) and [Cross-Platform App Delivery](/services/cross-platform-app-development/), shared packages define runtime schemas once using Zod and export both inferred TypeScript types and OpenAPI documentation from the same source tree.

## Generating OpenAPI 3.1 from Zod Registries

Using schema registries cleanly binds HTTP paths, request validation rules, union error payloads, and example responses together. Client web bundles and Swift/Kotlin code generators consume the emitted OpenAPI document without hand-writing DTO classes.

\`\`\`ts
import { z } from "zod";

export const InvoiceFilterSchema = z
  .object({
    tenantId: z.string().uuid(),
    status: z.enum(["open", "paid", "void"]).default("open"),
    cursor: z.string().max(128).optional()
  })
  .strict();

export type InvoiceFilter = z.infer<typeof InvoiceFilterSchema>;
\`\`\`

Marking request validators with \`.strict()\` prevents unvalidated property injection and catches client payload typos during integration tests instead of silently ignoring extra fields.

## Automated CI Breaking-Change Gates

Every pull request that modifies shared schemas runs an automated spec diff against the \`main\` branch following the [Zod Documentation](https://zod.dev/) and the [OpenAPI 3.1 Specification](https://spec.openapis.org/oas/v3.1.0). Adding an optional response attribute passes automatically; renaming a required field or narrowing an enum triggers a mandatory version bump before merge.

- Keep domain DTO schemas free of database ORM imports so client bundles never pull server adapters.
- Return machine-readable error codes alongside field paths for predictable client form mapping.
- Archive dated OpenAPI specs per release tag for external webhook partners.
    `
  },
  {
    slug: "distributed-rate-limiting-redis-token-bucket-algorithm",
    metaTitle: "Redis Distributed Rate Limiting",
    title: "Distributed API Rate Limiting with Atomic Redis Lua Token Buckets",
    excerpt:
      "Protecting multitenant APIs from burst scraping and cascading origin overload using atomic Redis Lua token bucket scripts and clean RFC-compliant retry headers.",
    category: "Security",
    publishedAt: "November 24, 2026",
    publishedAtIso: "2026-11-24T00:00:00+05:30",
    featured: false,
    coverImage: "/images/blog_nov24_redis_token_bucket.webp",
    pillar: "cloud-devops",
    authorName: "Vikash Kumar",
    toc: [
      { id: "fixed-window-burst-flaw", title: "Fixed-Window Boundary Spikes Explained" },
      { id: "atomic-lua-token-bucket", title: "Atomic Redis Lua Token Bucket Implementation" },
      { id: "headers-and-fail-policy", title: "Standard RateLimit Headers & Failure Modes" }
    ],
    content: `
## Fixed-Window Boundary Spikes Explained

Simple counter-per-minute rate limiters fail at window seams. If an abusive client fires 100 requests at \`12:00:59\` and another 100 at \`12:01:01\`, two consecutive seconds absorb double the intended capacity, overwhelming connection pools on backend workers.

Separate \`GET\` + \`SET\` calls across stateless serverless Next.js routes also suffer from race conditions under concurrency, allowing parallel requests to read identical remaining counts and bypass quota limits. Our [Cloud & DevOps Engineers](/services/cloud-devops/) solve both issues by computing token replenishment inside one atomic Redis Lua script.

## Atomic Redis Lua Token Bucket Implementation

Redis executes Lua scripts single-threadedly, meaning refill math, remaining token subtraction, and TTL updates execute in one atomic round-trip with predictable memory usage.

\`\`\`lua
-- Atomic Token Bucket: KEYS[1] = key, ARGV = [capacity, refillPerSec, nowSec, requested]
local data = redis.call("HMGET", KEYS[1], "tokens", "ts")
local capacity = tonumber(ARGV[1])
local rate = tonumber(ARGV[2])
local now = tonumber(ARGV[3])
local cost = tonumber(ARGV[4])

local tokens = tonumber(data[1]) or capacity
local last = tonumber(data[2]) or now
tokens = math.min(capacity, tokens + math.max(0, now - last) * rate)

local allowed = 0
if tokens >= cost then
  tokens = tokens - cost
  allowed = 1
end

redis.call("HMSET", KEYS[1], "tokens", tokens, "ts", now)
redis.call("EXPIRE", KEYS[1], math.ceil(capacity / rate) * 2)
return { allowed, math.floor(tokens) }
\`\`\`

## Standard RateLimit Headers & Failure Modes

Return accurate \`Retry-After\` and \`RateLimit-Remaining\` headers aligned with [Redis Scripting Guidelines](https://redis.io/docs/latest/develop/interact/programmability/eval-intro/) and [RFC 6585 Status 429](https://datatracker.ietf.org/doc/html/rfc6585).

- Partition buckets by API key, tenant ID, and route risk class instead of global IP alone (corporate NAT gateways share IPs).
- Configure public read endpoints to fail open during a brief Redis blip while authentication endpoints fail closed or drop back to local memory LRU guards.
- Exclude static assets and health probes so autoscalers remain accurate during mitigated traffic spikes.

Need hardened API gateway protection before scaling enterprise partners? Review our [security and infrastructure capabilities](/services/cloud-devops/).
    `
  },
  {
    slug: "passkeys-webauthn-fido2-enterprise-authentication",
    metaTitle: "Passkeys & WebAuthn Auth Guide",
    title: "Implementing Passkeys and FIDO2 Hardware Authentication in Enterprise Web Apps",
    excerpt:
      "Migrating B2B customer portals from SMS OTPs to phishing-resistant WebAuthn passkeys with strict RP ID pinning, challenge binding, and recovery workflows.",
    category: "Security",
    publishedAt: "November 25, 2026",
    publishedAtIso: "2026-11-25T00:00:00+05:30",
    featured: false,
    coverImage: "/images/blog_nov25_passkeys_webauthn_fido2.webp",
    pillar: "website-development",
    authorName: "Anjali Das",
    toc: [
      { id: "phishing-resistance", title: "Origin-Bound Cryptography vs. SMS Phishing" },
      { id: "registration-assertion-flow", title: "Challenge Lifecycles & Counter Checks" },
      { id: "device-loss-recovery", title: "Enterprise Account Recovery & Multi-Key Policies" }
    ],
    content: `
## Origin-Bound Cryptography vs. SMS Phishing

Password hashes and six-digit SMS codes do not stop adversary-in-the-middle reverse proxies. Because WebAuthn binds every asymmetric key pair cryptographically to the exact TLS origin (\`rpId\`), a browser or hardware key refuses to sign assertions on lookalike typosquatted domains.

When architecting B2B portals in our [Website Development Practice](/services/website-development/) alongside CSP controls detailed in our [Next.js HTTP Security Guide](/blog/hardening-content-security-policy-removing-x-powered-by/), passkeys eliminate credential-stuffing support tickets while accelerating login completion.

## Challenge Lifecycles & Counter Checks

Never store cryptographic challenges in browser cookies where replay across concurrent tabs is trivial. Generate single-use 32-byte random buffers inside Redis with a 120-second expiration, tie them directly to an authentication ceremony ID, and verify:

- The clientDataJSON \`origin\` strictly matches your production HTTPS domain and \`type\` equals \`webauthn.get\`.
- The authenticatorData flags confirm user presence (\`UP\`) and user verification (\`UV\`) when enforcing biometric or PIN entry.
- The credential signature passes against the stored COSE public key before updating \`signCount\` tracking per [W3C WebAuthn Level 2](https://www.w3.org/TR/webauthn-2/).

\`\`\`ts
// Delete the short-lived challenge atomically on verification attempt
const expectedChallenge = await redis.getdel(\`webauthn:challenge:\${ceremonyId}\`);
if (!expectedChallenge) {
  return Response.json({ error: "Expired authentication ceremony" }, { status: 400 });
}
\`\`\`

## Enterprise Account Recovery & Multi-Key Policies

Follow [NIST SP 800-63B Digital Identity Guidelines](https://pages.nist.gov/800-63-3/sp800-63b.html) by encouraging users to enroll at least two credentials (such as a platform biometric passkey plus a secondary hardware USB key or IT-managed SSO fallback). Store explicit human-readable device labels and creation timestamps so administrators can revoke a lost workstation without locking out the user's backup key.
    `
  },
  {
    slug: "opentelemetry-distributed-tracing-span-waterfalls",
    metaTitle: "OpenTelemetry Distributed Tracing",
    title: "Production Observability with OpenTelemetry Traces, W3C Context & Span Waterfalls",
    excerpt:
      "Wiring end-to-end traceparent headers from Next.js Route Handlers into PostgreSQL queries and background workers to pinpoint tail-latency bottlenecks fast.",
    category: "Performance",
    publishedAt: "November 26, 2026",
    publishedAtIso: "2026-11-26T00:00:00+05:30",
    featured: false,
    coverImage: "/images/blog_nov26_opentelemetry_tracing.webp",
    pillar: "cloud-devops",
    authorName: "Vikash Kumar",
    toc: [
      { id: "logs-vs-span-context", title: "Moving Beyond Isolated JSON Logs" },
      { id: "w3c-traceparent-propagation", title: "Propagating Context Across Queue Workers" },
      { id: "tail-sampling-cost-control", title: "Head vs. Tail Sampling Without Bloat" }
    ],
    content: `
## Moving Beyond Isolated JSON Logs

Aggregate p95 metrics tell you that checkout got slower, yet plain log lines rarely isolate whether time disappeared inside TLS handshakes, an N+1 ORM loop, a third-party webhook timeout, or lock wait in PostgreSQL. Instrumenting spans with OpenTelemetry captures hierarchical parent-child timing across every microservice hop.

In our [Cloud & DevOps Engagements](/services/cloud-devops/) and high-volume [Salesforce Middleware Pipelines](/portfolio/b2b-salesforce-quoting-automation/), structured spans automatically attach \`trace_id\` and \`span_id\` keys to every log event so engineers filter a whole transaction timeline in one click.

## Propagating Context Across Queue Workers

HTTP client libraries handle W3C \`traceparent\` headers automatically, whereas async SQS, BullMQ, and Kafka workers frequently drop trace context unless serialized cleanly into message attributes. Extract active context before publishing and restore it inside the worker consumer:

\`\`\`ts
import { context, propagation, trace } from "@opentelemetry/api";

export function publishJobWithTrace(queueName: string, payload: Record<string, unknown>) {
  const carrier: Record<string, string> = {};
  propagation.inject(context.active(), carrier);
  return enqueueMessage(queueName, { payload, traceHeaders: carrier });
}
\`\`\`

Using explicit spans around external ERP or CRM calls lets APM waterfalls expose exact retry delays and payload sizes defined under [OpenTelemetry JS SDK Docs](https://opentelemetry.io/docs/languages/js/) and the [W3C Trace Context Standard](https://www.w3.org/TR/trace-context/).

## Head vs. Tail Sampling Without Bloat

Capturing 100% of health checks creates prohibitive storage bills. Apply probabilistic head sampling (5% to 10%) for fast 200 OK routes while configuring collector tail-sampling policies to preserve 100% of traces containing HTTP 5xx failures or response durations above 800ms. Keep high-cardinality secrets out of span attributes by hashing user tokens before emission.
    `
  },
  {
    slug: "wcag-2-2-aa-keyboard-accessibility-react-tailwind",
    metaTitle: "WCAG 2.2 AA React Accessibility",
    title: "Engineering WCAG 2.2 AA Keyboard Accessibility in React Design Systems",
    excerpt:
      "Building predictable roving tabindex navigation, unobscured sticky focus guards, accessible contrast tokens, and automated Playwright axe gates in React and Tailwind.",
    category: "Web Development",
    publishedAt: "November 27, 2026",
    publishedAtIso: "2026-11-27T00:00:00+05:30",
    featured: true,
    coverImage: "/images/blog_nov27_wcag_keyboard_a11y.webp",
    pillar: "ui-ux-design",
    authorName: "Anjali Das",
    toc: [
      { id: "wcag-2-2-new-criteria", title: "What WCAG 2.2 AA Changes for Engineering" },
      { id: "focus-restoration-roving-tabindex", title: "Focus Restoration & Composite Widgets" },
      { id: "automated-playwright-axe-ci", title: "Blocking Regressions with CI Axe Scans" }
    ],
    content: `
## What WCAG 2.2 AA Changes for Engineering

WCAG 2.2 elevates real-world usability criteria that directly govern layout CSS and React component behavior. Sticky navigation headers can no longer cover focused form inputs or anchors when a visitor tabs down a page (**2.4.11 Focus Not Obscured**), and clickable icon buttons must meet minimum **24x24 CSS pixel** hit targets (**2.5.8 Target Size Minimum**).

During component engineering in our [UI/UX Design Systems Practice](/services/ui-ux-design/) and projects like our [Modular Analytics Design System](/portfolio/modular-analytics-design-system/), we bake accessible focus-visible outlines and \`scroll-mt-28\` offsets directly into primitive design tokens so developers inherit compliance automatically.

## Focus Restoration & Composite Widgets

Every disclosure dialog, mega-menu drawer, and tab panel must follow deterministic keyboard contracts:

1. Opening a dialog moves focus into the dialog panel or first primary action while keeping background landmarks inert (\`aria-modal="true"\`).
2. Pressing \`Escape\` closes the active drawer and returns focus synchronously to the exact button that triggered it.
3. Composite widgets like tab bars and dropdown lists use **roving tabindex** (\`tabIndex={isActive ? 0 : -1}\`) with Arrow keys so users step past groups in one \`Tab\` press instead of tabbing through 40 sub-links.

\`\`\`tsx
<button
  type="button"
  aria-expanded={open}
  aria-controls={panelId}
  className="min-h-[44px] min-w-[44px] rounded-[6px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
>
  Filter Categories
</button>
\`\`\`

## Blocking Regressions with CI Axe Scans

Reference [W3C WCAG 2.2 Quick Reference](https://www.w3.org/WAI/WCAG22/quickref/) alongside the [WAI-ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/) when specifying custom widgets. Wire Playwright with \`@axe-core/playwright\` on key user flows so color-contrast failures (\`4.5:1\` normal text, \`3:1\` UI controls), missing accessible names, or duplicate ARIA IDs block pull requests before reaching staging.
    `
  },
  {
    slug: "terraform-modular-aws-ecs-infrastructure-ci-cd",
    metaTitle: "Modular Terraform for AWS ECS",
    title: "Modular Terraform Infrastructure for Multi-AZ AWS ECS Services and CI/CD",
    excerpt:
      "Structuring reusable Terraform child modules with OIDC GitHub Actions credentials, remote state locking, VPC private subnets, and blue/green Fargate service rollouts.",
    category: "Performance",
    publishedAt: "November 28, 2026",
    publishedAtIso: "2026-11-28T00:00:00+05:30",
    featured: false,
    coverImage: "/images/blog_nov28_terraform_aws_ecs.webp",
    pillar: "cloud-devops",
    authorName: "Vikash Kumar",
    toc: [
      { id: "state-isolation-oidc", title: "Environment State Isolation & Short-Lived OIDC" },
      { id: "ecs-fargate-module-boundaries", title: "ECS Fargate & Least-Privilege IAM Modules" },
      { id: "circuit-breaker-rollbacks", title: "Deployment Circuit Breakers & Auto-Rollback" }
    ],
    content: `
## Environment State Isolation & Short-Lived OIDC

Sharing a single monolithic Terraform state file across staging, database networking, and production ECS clusters creates unnecessary blast radius whenever an engineer runs a plan. Inside our [Cloud & DevOps Practice](/services/cloud-devops/), teams separate networking, data stores, and compute services into layered state keys stored remotely with DynamoDB or native S3 locking.

Long-lived static IAM access keys in GitHub Secrets create unnecessary exposure risk. Configure AWS IAM OIDC identity providers so CI runners mint ephemeral 15-minute role tokens bound exclusively to protected branches and repository identities.

## ECS Fargate & Least-Privilege IAM Modules

Avoid passing monolithic variable blocks into fragile templates. Wrap repeatable container primitives (ALB target groups, ECS Task Definitions, CloudWatch Log groups with retention ceilings, and scoped execution vs. task roles) in versioned internal modules following [HashiCorp Terraform Module Standards](https://developer.hashicorp.com/terraform/language/modules/develop).

\`\`\`hcl
resource "aws_ecs_service" "web" {
  name            = "\${var.env}-web-service"
  cluster         = var.cluster_id
  task_definition = aws_ecs_task_definition.web.arn
  desired_count   = var.desired_count
  launch_type     = "FARGATE"

  deployment_circuit_breaker {
    enable   = true
    rollback = true
  }
}
\`\`\`

## Deployment Circuit Breakers & Auto-Rollback

When a misconfigured environment variable or failing container health probe breaks startup in a new task revision, AWS ECS \`deployment_circuit_breaker\` halts replacement and rolls traffic automatically back to the last healthy revision per [Amazon ECS Deployment Docs](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-type-ecs.html). Pair multi-AZ private subnet placement with target-tracking CPU and request-count scaling so sudden traffic bursts provision tasks smoothly.
    `
  },
  {
    slug: "offline-first-mobile-sync-crdts-sqlite-wal",
    metaTitle: "Offline Mobile Sync Architecture",
    title: "Offline-First Mobile Data Sync with SQLite WAL and Deterministic Conflict Resolution",
    excerpt:
      "Designing reliable field-service mobile apps with local SQLite Write-Ahead Logging, outbox mutation queues, monotonic sequence cursors, and field-level merge strategies.",
    category: "Mobile Engineering",
    publishedAt: "November 29, 2026",
    publishedAtIso: "2026-11-29T00:00:00+05:30",
    featured: false,
    coverImage: "/images/blog_nov29_offline_mobile_sync.webp",
    pillar: "cross-platform-app-development",
    authorName: "Rahul Sengupta",
    toc: [
      { id: "outbox-mutation-queue", title: "Local SQLite Storage & Outbox Queueing" },
      { id: "deterministic-merge-rules", title: "Conflict Resolution Without Blind Last-Write-Wins" },
      { id: "delta-checkpoint-cursor", title: "Resumable Delta Sync Over Cellular Dropouts" }
    ],
    content: `
## Local SQLite Storage & Outbox Queueing

Field technicians, logistics drivers, and clinical staff cannot pause critical workflows whenever underground garages or rural cellular towers drop connectivity. In our [Cross-Platform App Engineering](/services/cross-platform-app-development/) and the [Fleet Mobility App Case Study](/portfolio/fleet-mobility-cross-platform-app/), every user write commits directly to an embedded SQLite database running in Write-Ahead Logging (\`WAL\`) mode alongside an append-only local outbox table.

Because WAL mode lets readers run concurrently without waiting on background disk flushes, scrolling through thousands of cached inspection records remains fluid even while heavy sync batches commit locally.

\`\`\`sql
PRAGMA journal_mode = WAL;
PRAGMA synchronous = NORMAL;

CREATE TABLE IF NOT EXISTS sync_outbox (
  id TEXT PRIMARY KEY,
  entity_type TEXT NOT NULL,
  entity_id TEXT NOT NULL,
  field_patch_json TEXT NOT NULL,
  client_seq INTEGER NOT NULL,
  idempotency_key TEXT UNIQUE NOT NULL,
  created_at_ms INTEGER NOT NULL
);
\`\`\`

## Conflict Resolution Without Blind Last-Write-Wins

Naively overwriting entire rows using device clocks triggers silent data corruption whenever client time drifts or two inspectors edit disjoint fields offline. Store updates as granular property patches or state-based Hybrid Logical Clock tuples so updating a signature timestamp never wipes a coworker's inventory count edit on the same work order.

- Use append-only server logs for financial adjustments and dispatch audit trails.
- Apply commutative set unions (Add-Wins or CRDT state vectors) for checklists and photo attachments.
- Surface explicit UI conflict banners only for mutually exclusive state transitions like cancellation vs. completion.

## Resumable Delta Sync Over Cellular Dropouts

Refer to the [SQLite Write-Ahead Logging Spec](https://sqlite.org/wal.html) and [Android WorkManager Reliable Background Tasks](https://developer.android.com/topic/libraries/architecture/workmanager) when scheduling outbox drains. Anchor pulls to an authoritative server monotonic sequence ID instead of timestamps so dropped mid-page packets resume cleanly from the exact acknowledged cursor without missing rows.
    `
  },
  {
    slug: "structured-data-json-ld-knowledge-graph-seo",
    metaTitle: "Connected JSON-LD Entity SEO",
    title: "Semantic Entity Graphs: Linking JSON-LD Schema.org Nodes for Enterprise SEO",
    excerpt:
      "Replacing fragmented standalone schema tags with unified @id-linked JSON-LD knowledge graphs connecting Organization, Services, Case Studies, Authors, and Articles.",
    category: "Technical SEO",
    publishedAt: "November 30, 2026",
    publishedAtIso: "2026-11-30T00:00:00+05:30",
    featured: false,
    coverImage: "/images/blog_nov30_jsonld_entity_graph.webp",
    pillar: "seo",
    authorName: "Anjali Das",
    toc: [
      { id: "fragmented-blocks-problem", title: "The Pitfall of Disconnected Schema Snippets" },
      { id: "uri-id-node-linking", title: "Canonical @id Anchoring Across Routes" },
      { id: "schema-ci-validation", title: "Automating Build-Time Schema Integrity" }
    ],
    content: `
## The Pitfall of Disconnected Schema Snippets

Many enterprise sites drop independent JSON-LD blocks into different React layouts, repeating incomplete \`Organization\`, \`LocalBusiness\`, or generic string \`author\` labels with conflicting phone numbers and broken logo dimensions. Search engines parse those fragments as unverified duplicates instead of one authoritative entity tree.

Inside our [Technical SEO Architecture Practice](/services/seo/) and projects like our [SaaS SEO Platform Rebuild](/portfolio/saas-technical-seo-architecture/), we emit unified JSON-LD graphs anchored cleanly through stable \`@id\` URIs across every route.

## Canonical @id Anchoring Across Routes

Assign an immutable URI fragment such as \`https://cloudconsultancy.in/#organization\` to the root company entity, then link \`Service\`, \`Person\`, \`WebPage\`, and \`BlogPosting\` blocks back to that identifier by reference. When an engineer writes a guide, \`author.worksFor\` connects straight back to the verified company node without duplicating addresses across 500 pages.

\`\`\`ts
export function buildLinkedArticleSchema(postUrl: string, headline: string, authorName: string) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://cloudconsultancy.in/#organization",
        name: "Cloud Consultancy"
      },
      {
        "@type": "BlogPosting",
        "@id": \`\${postUrl}#article\`,
        headline,
        mainEntityOfPage: { "@id": postUrl },
        publisher: { "@id": "https://cloudconsultancy.in/#organization" },
        author: { "@type": "Person", name: authorName }
      }
    ]
  };
}
\`\`\`

## Automating Build-Time Schema Integrity

Follow [Google Search Central Structured Data Policies](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data) and [Schema.org @id Graph Semantics](https://schema.org/docs/datamodel.html) strictly: ensure every declared headline, publish timestamp, image path, and breadcrumb matches visible rendered DOM elements. Run automated JSON parse + URL assertions inside CI so schema regressions never hit production crawlers.
    `
  },
  {
    slug: "ios-swiftui-concurrency-actors-memory-profiling",
    metaTitle: "Swift 6 Concurrency & Profiling",
    title: "Swift 6 Strict Concurrency, Actors, and Instruments Memory Profiling on iOS",
    excerpt:
      "Preventing data races, duplicate OAuth token refreshes, SwiftUI main-thread hitches, and closure retain cycles using Swift Actors and MetricKit diagnostics.",
    category: "Mobile Engineering",
    publishedAt: "December 1, 2026",
    publishedAtIso: "2026-12-01T00:00:00+05:30",
    featured: false,
    coverImage: "/images/blog_dec01_swift_actors_concurrency.webp",
    pillar: "ios-app-development",
    authorName: "Rahul Sengupta",
    toc: [
      { id: "mainactor-isolation-rules", title: "Strict MainActor Boundaries in SwiftUI" },
      { id: "coalesced-actor-refresh", title: "Single-Flight Token Coalescing with Actors" },
      { id: "instruments-metrickit-audits", title: "Hunting Retain Cycles with Instruments" }
    ],
    content: `
## Strict MainActor Boundaries in SwiftUI

In high-frequency clinical or financial mobile feeds, dispatching JSON decoding or SQLite sorting onto the main UI queue quickly blows past the 8.3ms frame budget required by 120Hz ProMotion displays. In our [Native iOS App Development](/services/ios-app-development/) and the [Telehealth iOS Consultation App](/portfolio/telehealth-ios-consultation-app/), domain coordinators operate inside isolated background executors while view models strictly publish \`@MainActor\` state snapshots.

Enabling Swift 6 complete concurrency checking turns subtle shared-mutable-state crashes into compile-time diagnostics before code ever ships to TestFlight.

## Single-Flight Token Coalescing with Actors

When four dashboard views wake from background simultaneously and detect an expired OAuth access token, naive async helpers trigger four concurrent refresh calls, risking token revocation on strict identity providers. An isolated Swift \`actor\` deduplicates in-flight requests cleanly by holding the active \`Task\` handle across \`await\` boundaries.

\`\`\`swift
actor AuthTokenStore {
  private var currentRefresh: Task<String, Error>?

  func validAccessToken() async throws -> String {
    if let inFlight = currentRefresh {
      return try await inFlight.value
    }
    let task = Task { () -> String in
      defer { currentRefresh = nil }
      return try await self.exchangeRefreshToken()
    }
    currentRefresh = task
    return try await task.value
  }
}
\`\`\`

## Hunting Retain Cycles with Instruments

Verify memory ceilings under [Apple Swift Concurrency Documentation](https://developer.apple.com/documentation/swift/concurrency) and the [Instruments Memory Profiling Guide](https://developer.apple.com/documentation/xcode/gathering-information-about-memory-use) prior to every major submission. Check the Allocations and Leaks instruments after navigating rapidly through video rooms or image carousels, confirming weak self captures prevent zombie view controllers from holding megabytes of decoded buffers in RAM.
    `
  },
  {
    slug: "shopify-functions-rust-wasm-checkout-extensions",
    metaTitle: "Shopify Rust Wasm Functions",
    title: "High-Speed Shopify Functions in Rust WebAssembly for Deterministic Checkout Rules",
    excerpt:
      "Migrating legacy Shopify Scripts onto sandboxed Rust WebAssembly Shopify Functions with bounded GraphQL inputs, volume B2B pricing tiers, and strict instruction budgets.",
    category: "E-Commerce",
    publishedAt: "December 2, 2026",
    publishedAtIso: "2026-12-02T00:00:00+05:30",
    featured: false,
    coverImage: "/images/blog_dec02_shopify_rust_wasm.webp",
    pillar: "shopify-bigcommerce-development",
    authorName: "Anjali Das",
    toc: [
      { id: "scripts-to-wasm-functions", title: "Replacing Legacy Scripts with Sandboxed Wasm" },
      { id: "graphql-input-scoping", title: "Bounding Input Queries & Instruction Limits" },
      { id: "deterministic-rust-testing", title: "Unit Testing Cart Tiers Locally with Cargo" }
    ],
    content: `
## Replacing Legacy Scripts with Sandboxed Wasm

Enterprise Shopify Plus brands retiring Ruby Scripts gain substantial runtime resilience with **Shopify Functions**: compiled WebAssembly binaries executing inside Shopify's checkout infrastructure without external network calls or third-party app downtime risk. Inside our [Shopify & BigCommerce Engineering Practice](/services/shopify-bigcommerce-development/) and the [Specialty Apparel Store Build](/portfolio/specialty-apparel-shopify-store/), compiling custom discount, payment-gate, and delivery-routing functions in Rust keeps p99 execution times comfortably under 5 milliseconds.

Unlike JavaScript runtimes pulling large bundle parsers, Rust compiles into tiny standalone \`.wasm\` binaries with deterministic memory consumption even across 150-line wholesale carts.

## Bounding Input Queries & Instruction Limits

Shopify imposes tight limits on compiled binary size, payload serialization size, and dynamic Wasm instructions executed per checkout update. Keep GraphQL input queries focused strictly on required metafields and customer tags:

\`\`\`rust
use shopify_function::prelude::*;
use shopify_function::Result;

#[shopify_function_target(query_path = "src/run.graphql", schema_path = "schema.graphql")]
fn run(input: run::input::ResponseData) -> Result<run::output::FunctionRunResult> {
    let total_units: i64 = input.cart.lines.iter().map(|line| line.quantity).sum();
    if total_units < 12 {
        return Ok(run::output::FunctionRunResult {
            discounts: vec![],
            discount_application_strategy: run::output::DiscountApplicationStrategy::FIRST,
        });
    }
    Ok(compute_wholesale_tier_discount(&input))
}
\`\`\`

## Unit Testing Cart Tiers Locally with Cargo

Follow [Shopify Functions Architecture Requirements](https://shopify.dev/docs/apps/build/functions) alongside the [Shopify Rust Function Crate Docs](https://shopify.dev/docs/api/functions) to simulate complex B2B cart combinations locally using \`cargo test\` JSON fixtures. Pair backend Function discounts cleanly with Checkout UI Extensions so buyers see unlocked wholesale thresholds clearly inside the cart drawer prior to submitting payment.
    `
  },
  {
    slug: "android-jetpack-compose-baseline-profiles-startup",
    metaTitle: "Android Baseline Profiles Guide",
    title: "Cutting Cold-Start Latency in Jetpack Compose Using Android Baseline Profiles",
    excerpt:
      "Accelerating initial screen render times on Android devices by collecting Jetpack Macrobenchmark execution traces and bundling ART AOT Baseline Profiles with R8.",
    category: "Mobile Engineering",
    publishedAt: "December 3, 2026",
    publishedAtIso: "2026-12-03T00:00:00+05:30",
    featured: false,
    coverImage: "/images/blog_dec03_android_baseline_profiles.webp",
    pillar: "android-app-development",
    authorName: "Rahul Sengupta",
    toc: [
      { id: "compose-jit-cold-start", title: "Why Compose Cold Starts Lag on First Install" },
      { id: "macrobenchmark-generation", title: "Automating Baseline Profile Generation in CI" },
      { id: "r8-startup-dex-layout", title: "Startup DEX Layout & Measured Field Gains" }
    ],
    content: `
## Why Compose Cold Starts Lag on First Install

Because Jetpack Compose renders UI components as library Kotlin bytecode distributed inside your APK instead of precompiled OEM framework classes, fresh app installs interpret or JIT-compile core composable measure passes during the user's very first session. On mid-tier Android handsets, unoptimized startup JIT work commonly pushes Time to Initial Display past two seconds alongside visible frame jank on first scroll.

Across our [Native Android App Projects](/services/android-app-development/), bundling curated ART Baseline Profiles directs the Android runtime and Play Store Cloud Profiles to ahead-of-time compile critical UI initialization paths during app installation.

## Automating Baseline Profile Generation in CI

Hand-maintaining class-name rule files breaks whenever composable signatures change. Use the official Gradle \`androidx.baselineprofile\` plugin alongside UI Automator user journeys covering launch, bottom-bar tab switches, and lazy-list fling physics:

\`\`\`kotlin
@RunWith(AndroidJUnit4::class)
class StartupBaselineGenerator {
  @get:Rule
  val baselineRule = BaselineProfileRule()

  @Test
  fun generateStartupProfile() = baselineRule.collect(
    packageName = "in.cloudconsultancy.mobile",
    includeInStartupProfile = true
  ) {
    pressHome()
    startActivityAndWait()
    device.wait(Until.hasObject(By.res("home_feed_list")), 5_000)
  }
}
\`\`\`

## Startup DEX Layout & Measured Field Gains

Marking \`includeInStartupProfile = true\` prioritizes critical launch classes into the primary \`classes.dex\` file under [Android Baseline Profiles Documentation](https://developer.android.com/topic/performance/baselineprofiles/overview) and [Jetpack Macrobenchmark Guidelines](https://developer.android.com/topic/performance/benchmarking/macrobenchmark-overview). Combine Baseline Profiles with R8 full-mode shrinking to cut median cold startup latency by 30% to 40% across mid-range production fleets.
    `
  },
  {
    slug: "salesforce-bulk-api-2-high-volume-data-cloud",
    metaTitle: "Salesforce Bulk API 2.0 Design",
    title: "Engineering High-Throughput Salesforce Bulk API 2.0 Pipelines with Idempotent Upserts",
    excerpt:
      "Loading hundreds of thousands of ERP and billing records into Salesforce safely via automated CSV chunking, External ID upserts, and FailedRecordResults triage.",
    category: "Enterprise CRM",
    publishedAt: "December 4, 2026",
    publishedAtIso: "2026-12-04T00:00:00+05:30",
    featured: false,
    coverImage: "/images/blog_dec04_salesforce_bulk_api2.webp",
    pillar: "salesforce",
    authorName: "Vikash Kumar",
    toc: [
      { id: "rest-vs-bulk2-architecture", title: "When REST Batches Fail Large Nightly Syncs" },
      { id: "external-id-idempotent-csv", title: "RFC-4180 CSV Streaming & External ID Keys" },
      { id: "unprocessed-replay-queue", title: "Triage & Replay via FailedRecordResults" }
    ],
    content: `
## When REST Batches Fail Large Nightly Syncs

Attempting to push 250,000 updated invoice line items or product pricebook entries over standard Salesforce REST or Composite endpoints rapidly consumes daily tenant API allocations and stalls behind row-locking contention. Within our [Enterprise Salesforce Practice](/salesforce/) and engagements like our [B2B Salesforce Quoting System](/portfolio/b2b-salesforce-quoting-automation/), large batch synchronizations move cleanly onto **Salesforce Bulk API 2.0**.

Bulk API 2.0 automatically splits uploaded CSV payloads server-side into parallel ingestion batches, managing Salesforce asynchronous worker queues without forcing client middleware to calculate optimal 2,000-row batch sizes manually.

## RFC-4180 CSV Streaming & External ID Keys

Always bind ingestion jobs to an indexed **External ID** field on the target sObject (\`ERP_Account_Id__c\`) so network retries execute cleanly as idempotent \`upsert\` mutations instead of creating duplicate Account records. Sort input rows by parent lookup ID before streaming CSV payloads so parallel Salesforce workers avoid touching the same parent Account lock simultaneously.

\`\`\`ts
export async function startBulkUpsertJob(objectName: string, externalIdField: string) {
  return salesforceFetch("/services/data/v61.0/jobs/ingest", {
    method: "POST",
    body: JSON.stringify({
      object: objectName,
      externalIdFieldName: externalIdField,
      operation: "upsert",
      contentType: "CSV",
      lineEnding: "LF"
    })
  });
}
\`\`\`

## Triage & Replay via FailedRecordResults

Once the job enters \`JobComplete\` status per the [Salesforce Bulk API 2.0 Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_asynch.meta/api_asynch/bulk_api_2_0.htm) and [Salesforce Data Skew Best Practices](https://architect.salesforce.com/design/decision-guides/data-skew), stream both \`successfulResults\` and \`failedResults\`. Transient \`UNABLE_TO_LOCK_ROW\` failures route directly to an automated retry job with backoff, while picklist or validation-rule errors page operations teams with exact CSV line context.
    `
  },
  {
    slug: "rag-hybrid-vector-search-postgresql-pgvector-production",
    metaTitle: "PostgreSQL pgvector Hybrid RAG",
    title: "Production Hybrid Retrieval: Combining PostgreSQL pgvector HNSW with BM25 Ranking",
    excerpt:
      "Unifying HNSW dense semantic embeddings, GIN lexical full-text search, tenant row-level permissions, and Reciprocal Rank Fusion inside one transactional PostgreSQL query.",
    category: "Web Development",
    publishedAt: "December 5, 2026",
    publishedAtIso: "2026-12-05T00:00:00+05:30",
    featured: true,
    coverImage: "/images/blog_dec05_pgvector_hybrid_rag.webp",
    pillar: "website-development",
    authorName: "Priya Sharma",
    toc: [
      { id: "pure-vector-blindspot", title: "Where Dense Embeddings Miss Exact Codes" },
      { id: "rrf-fusion-cte-sql", title: "Reciprocal Rank Fusion in Single-Pass SQL" },
      { id: "tenant-acls-hnsw-tuning", title: "Tenant Isolation & HNSW Recall Tuning" }
    ],
    content: `
## Where Dense Embeddings Miss Exact Codes

Pure cosine similarity vector search captures natural-language paraphrases smoothly, yet frequently ranks irrelevant neighbors ahead of exact SKU strings, error codes (\`ERR_CONNECTION_RESET\`), or compliance clause numbers. Running a separate dedicated vector database also forces teams to replicate multitenant access-control lists asynchronously, risking delayed permission leaks across customer workspaces.

When engineering internal knowledge assistants inside our [Custom Web Application Practice](/services/website-development/), storing embeddings inside the primary **PostgreSQL** instance with \`pgvector\` fuses semantic search, lexical keyword matching, and strict tenant permissions in a single ACID transaction.

## Reciprocal Rank Fusion in Single-Pass SQL

Combine an HNSW cosine candidate set alongside a native PostgreSQL \`tsvector\` GIN lexical candidate set using **Reciprocal Rank Fusion (RRF)** right inside one SQL query:

\`\`\`sql
WITH semantic AS (
  SELECT id, ROW_NUMBER() OVER (ORDER BY embedding <=> $1) AS rank
  FROM knowledge_chunks
  WHERE tenant_id = $3
  ORDER BY embedding <=> $1
  LIMIT 40
),
lexical AS (
  SELECT id, ROW_NUMBER() OVER (ORDER BY ts_rank_cd(tsv, q) DESC) AS rank
  FROM knowledge_chunks, websearch_to_tsquery('english', $2) AS q
  WHERE tenant_id = $3 AND tsv @@ q
  LIMIT 40
)
SELECT c.id, c.title,
       COALESCE(1.0 / (60 + s.rank), 0) + COALESCE(1.0 / (60 + l.rank), 0) AS rrf_score
FROM knowledge_chunks c
LEFT JOIN semantic s USING (id)
LEFT JOIN lexical l USING (id)
WHERE s.id IS NOT NULL OR l.id IS NOT NULL
ORDER BY rrf_score DESC
LIMIT 8;
\`\`\`

## Tenant Isolation & HNSW Recall Tuning

Refer to [pgvector HNSW Indexing Documentation](https://github.com/pgvector/pgvector#hnsw) and [PostgreSQL Full-Text Search Controls](https://www.postgresql.org/docs/current/textsearch-controls.html) when configuring \`hnsw.iterative_scan\` in pgvector 0.8+ so strict tenant filters never starve top-K recall when one account owns a narrow subset of rows. Keep chunk metadata compact with normalized section titles so LLM answer synthesis cites verifiable internal source URLs reliably.
    `
  }
];
