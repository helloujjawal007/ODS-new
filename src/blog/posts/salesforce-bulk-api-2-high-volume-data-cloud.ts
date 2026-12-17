import type { BlogPost } from "@/lib/blog-data";
import { AUTHOR_DIRECTORY } from "@/lib/authors-data";

const post: BlogPost = {
  "slug": "salesforce-bulk-api-2-high-volume-data-cloud",
  "metaTitle": "Salesforce Bulk API 2.0 Design",
  "title": "Engineering High-Throughput Salesforce Bulk API 2.0 Pipelines with Idempotent Upserts",
  "excerpt": "Loading hundreds of thousands of ERP and billing records into Salesforce safely via automated CSV chunking, External ID upserts, and FailedRecordResults triage.",
  "category": "Enterprise CRM",
  "publishedAt": "December 4, 2026",
  "publishedAtIso": "2026-12-04T00:00:00+05:30",
  "publishedModifiedIso": "2026-12-12T23:50:00+05:30",
  "lastUpdatedLabel": "December 12, 2026",
  "featured": false,
  "coverImage": "/images/blog_dec04_salesforce_bulk_api2.webp",
  "pillar": "salesforce",
  "toc": [
    {
      "id": "rest-vs-bulk2-architecture",
      "title": "When REST Batches Fail Large Nightly Syncs"
    },
    {
      "id": "external-id-idempotent-csv",
      "title": "RFC-4180 CSV Streaming & External ID Keys"
    },
    {
      "id": "unprocessed-replay-queue",
      "title": "Triage & Replay via FailedRecordResults"
    }
  ],
  "content": "\n## When REST Batches Fail Large Nightly Syncs\n\nAttempting to push 250,000 updated invoice line items or product pricebook entries over standard Salesforce REST or Composite endpoints rapidly consumes daily tenant API allocations and stalls behind row-locking contention. Within our [Enterprise Salesforce Practice](/salesforce/) and engagements like our [B2B Salesforce Quoting System](/portfolio/b2b-salesforce-quoting-automation/), large batch synchronizations move cleanly onto **Salesforce Bulk API 2.0**.\n\nBulk API 2.0 automatically splits uploaded CSV payloads server-side into parallel ingestion batches, managing Salesforce asynchronous worker queues without forcing client middleware to calculate optimal 2,000-row batch sizes manually.\n\n## RFC-4180 CSV Streaming & External ID Keys\n\nAlways bind ingestion jobs to an indexed **External ID** field on the target sObject (`ERP_Account_Id__c`) so network retries execute cleanly as idempotent `upsert` mutations instead of creating duplicate Account records. Sort input rows by parent lookup ID before streaming CSV payloads so parallel Salesforce workers avoid touching the same parent Account lock simultaneously.\n\n```ts\nexport async function startBulkUpsertJob(objectName: string, externalIdField: string) {\n  return salesforceFetch(\"/services/data/v61.0/jobs/ingest\", {\n    method: \"POST\",\n    body: JSON.stringify({\n      object: objectName,\n      externalIdFieldName: externalIdField,\n      operation: \"upsert\",\n      contentType: \"CSV\",\n      lineEnding: \"LF\"\n    })\n  });\n}\n```\n\n## Triage & Replay via FailedRecordResults\n\nOnce the job enters `JobComplete` status per the [Salesforce Bulk API 2.0 Developer Guide](https://developer.salesforce.com/docs/platform/api-asynch/guide/bulk-api-2-0.html) and [Salesforce Data Skew Best Practices](https://architect.salesforce.com/decision-guides), stream both `successfulResults` and `failedResults`. Transient `UNABLE_TO_LOCK_ROW` failures route directly to an automated retry job with backoff, while picklist or validation-rule errors page operations teams with exact CSV line context. Our [Chicago Salesforce consulting team](/locations/illinois/chicago/salesforce-consulting/) and [Nashville Salesforce engineering hub](/locations/tennessee/nashville/salesforce-consulting/) apply this exact Bulk API 2.0 pattern for nightly ERP and Data Cloud synchronizations.\n    ",
  "faq": [
    {
      "question": "When should we use Salesforce Bulk API 2.0 instead of the Composite REST API?",
      "answer": "Move to Bulk API 2.0 whenever nightly or batch syncs exceed a few thousand records, such as 250,000 invoice line items or pricebook updates, because Bulk API 2.0 splits CSV payloads server-side and avoids exhausting daily REST API tenant allocations."
    },
    {
      "question": "How do we prevent duplicate records when retrying Bulk API 2.0 jobs?",
      "answer": "Bind every Bulk API 2.0 ingest job to an indexed External ID field on the target sObject (such as ERP_Account_Id__c) and use the upsert operation so network or lock-contention retries remain idempotent."
    },
    {
      "question": "How do we avoid UNABLE_TO_LOCK_ROW errors during parallel Bulk API 2.0 ingestion?",
      "answer": "Sort your CSV input rows by parent lookup ID before streaming the payload to Salesforce so parallel ingestion workers do not update child records under the same parent Account lock simultaneously."
    },
    {
      "question": "How does Bulk API 2.0 report partial row failures?",
      "answer": "Once a job reaches JobComplete status, you stream the failedResults endpoint to retrieve the exact CSV row context and Salesforce error code, routing transient lock errors to exponential-backoff retries and validation errors to operations alerts."
    }
  ],
  "readingTime": "2 min read",
  "author": AUTHOR_DIRECTORY["Janki"]
};

export default post;
