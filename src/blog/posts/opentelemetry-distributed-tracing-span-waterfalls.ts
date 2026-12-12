import type { BlogPost } from "@/lib/blog-data";
import { AUTHOR_DIRECTORY } from "@/lib/authors-data";

const post: BlogPost = {
  "slug": "opentelemetry-distributed-tracing-span-waterfalls",
  "metaTitle": "OpenTelemetry Distributed Tracing",
  "title": "Production Observability with OpenTelemetry Traces, W3C Context & Span Waterfalls",
  "excerpt": "Wiring end-to-end traceparent headers from Next.js Route Handlers into PostgreSQL queries and background workers to pinpoint tail-latency bottlenecks fast.",
  "category": "Performance",
  "publishedAt": "November 26, 2026",
  "publishedAtIso": "2026-11-26T00:00:00+05:30",
  "publishedModifiedIso": "2026-12-12T23:50:00+05:30",
  "lastUpdatedLabel": "December 12, 2026",
  "featured": false,
  "coverImage": "/images/blog_nov26_opentelemetry_tracing.webp",
  "pillar": "cloud-devops",
  "toc": [
    {
      "id": "logs-vs-span-context",
      "title": "Moving Beyond Isolated JSON Logs"
    },
    {
      "id": "w3c-traceparent-propagation",
      "title": "Propagating Context Across Queue Workers"
    },
    {
      "id": "tail-sampling-cost-control",
      "title": "Head vs. Tail Sampling Without Bloat"
    }
  ],
  "content": "\n## Moving Beyond Isolated JSON Logs\n\nAggregate p95 metrics tell you that checkout got slower, yet plain log lines rarely isolate whether time disappeared inside TLS handshakes, an N+1 ORM loop, a third-party webhook timeout, or lock wait in PostgreSQL. Instrumenting spans with OpenTelemetry captures hierarchical parent-child timing across every microservice hop.\n\nIn our [Cloud & DevOps Engagements](/services/cloud-devops/) and high-volume [Salesforce Middleware Pipelines](/portfolio/b2b-salesforce-quoting-automation/), structured spans automatically attach `trace_id` and `span_id` keys to every log event so engineers filter a whole transaction timeline in one click.\n\n## Propagating Context Across Queue Workers\n\nHTTP client libraries handle W3C `traceparent` headers automatically, whereas async SQS, BullMQ, and Kafka workers frequently drop trace context unless serialized cleanly into message attributes. Extract active context before publishing and restore it inside the worker consumer:\n\n```ts\nimport { context, propagation, trace } from \"@opentelemetry/api\";\n\nexport function publishJobWithTrace(queueName: string, payload: Record<string, unknown>) {\n  const carrier: Record<string, string> = {};\n  propagation.inject(context.active(), carrier);\n  return enqueueMessage(queueName, { payload, traceHeaders: carrier });\n}\n```\n\nUsing explicit spans around external ERP or CRM calls lets APM waterfalls expose exact retry delays and payload sizes defined under [OpenTelemetry JS SDK Docs](https://opentelemetry.io/docs/languages/js/) and the [W3C Trace Context Standard](https://www.w3.org/TR/trace-context/).\n\n## Head vs. Tail Sampling Without Bloat\n\nCapturing 100% of health checks creates prohibitive storage bills. Apply probabilistic head sampling (5% to 10%) for fast 200 OK routes while configuring collector tail-sampling policies to preserve 100% of traces containing HTTP 5xx failures or response durations above 800ms. Keep high-cardinality secrets out of span attributes by hashing user tokens before emission.\n    ",
  "readingTime": "2 min read",
  "author": AUTHOR_DIRECTORY["Janki"]
};

export default post;
