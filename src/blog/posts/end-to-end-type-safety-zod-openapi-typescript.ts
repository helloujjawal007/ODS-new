import type { BlogPost } from "@/lib/blog-data";
import { AUTHOR_DIRECTORY } from "@/lib/authors-data";

const post: BlogPost = {
  "slug": "end-to-end-type-safety-zod-openapi-typescript",
  "metaTitle": "Zod & OpenAPI Type Contracts",
  "title": "End-to-End API Type Safety with Zod Schemas and Strict OpenAPI Contracts",
  "excerpt": "Eliminating silent JSON contract drift between Next.js backends, TypeScript web clients, and mobile apps by generating versioned OpenAPI specs from runtime Zod schemas.",
  "category": "Web Development",
  "publishedAt": "November 23, 2026",
  "publishedAtIso": "2026-11-23T00:00:00+05:30",
  "publishedModifiedIso": "2026-12-12T23:50:00+05:30",
  "lastUpdatedLabel": "December 12, 2026",
  "featured": false,
  "coverImage": "/images/blog_nov23_zod_openapi_contracts.webp",
  "pillar": "website-development",
  "toc": [
    {
      "id": "trust-boundary-trap",
      "title": "Where TypeScript Interfaces Fail at Runtime"
    },
    {
      "id": "single-schema-registry",
      "title": "Generating OpenAPI 3.1 from Zod Registries"
    },
    {
      "id": "ci-breaking-diff-gate",
      "title": "Automated CI Breaking-Change Gates"
    }
  ],
  "content": "\n## Where TypeScript Interfaces Fail at Runtime\n\nStandard TypeScript `interface` declarations vanish at compile time. When an external webhook, partner integration, or outdated mobile build posts an unexpected field shape, blind type assertions let `undefined` values propagate into billing or persistence code before failing unpredictably.\n\nAcross our [Website Development Practice](/services/website-development/) and [Cross-Platform App Delivery](/services/cross-platform-app-development/), shared packages define runtime schemas once using Zod and export both inferred TypeScript types and OpenAPI documentation from the same source tree.\n\n## Generating OpenAPI 3.1 from Zod Registries\n\nUsing schema registries cleanly binds HTTP paths, request validation rules, union error payloads, and example responses together. Client web bundles and Swift/Kotlin code generators consume the emitted OpenAPI document without hand-writing DTO classes.\n\n```ts\nimport { z } from \"zod\";\n\nexport const InvoiceFilterSchema = z\n  .object({\n    tenantId: z.string().uuid(),\n    status: z.enum([\"open\", \"paid\", \"void\"]).default(\"open\"),\n    cursor: z.string().max(128).optional()\n  })\n  .strict();\n\nexport type InvoiceFilter = z.infer<typeof InvoiceFilterSchema>;\n```\n\nMarking request validators with `.strict()` prevents unvalidated property injection and catches client payload typos during integration tests instead of silently ignoring extra fields.\n\n## Automated CI Breaking-Change Gates\n\nEvery pull request that modifies shared schemas runs an automated spec diff against the `main` branch following the [Zod Documentation](https://zod.dev/) and the [OpenAPI 3.1 Specification](https://spec.openapis.org/oas/v3.1.0). Adding an optional response attribute passes automatically; renaming a required field or narrowing an enum triggers a mandatory version bump before merge.\n\n- Keep domain DTO schemas free of database ORM imports so client bundles never pull server adapters.\n- Return machine-readable error codes alongside field paths for predictable client form mapping.\n- Archive dated OpenAPI specs per release tag for external webhook partners.\n    ",
  "readingTime": "2 min read",
  "author": AUTHOR_DIRECTORY["Anjali"]
};

export default post;
