import type { BlogPost } from "@/lib/blog-data";
import { AUTHOR_DIRECTORY } from "@/lib/authors-data";

const post: BlogPost = {
  "slug": "online-database-schema-migrations-expand-contract",
  "metaTitle": "Online DB Migrations Pattern",
  "title": "Online Database Schema Migrations Using the Expand and Contract Pattern",
  "excerpt": "Preventing PostgreSQL metadata table locks and deployment outages during rolling releases by splitting column renames and constraints into safe backwards-compatible phases.",
  "category": "Web Development",
  "publishedAt": "November 22, 2026",
  "publishedAtIso": "2026-11-22T00:00:00+05:30",
  "publishedModifiedIso": "2026-12-12T23:50:00+05:30",
  "lastUpdatedLabel": "December 12, 2026",
  "featured": false,
  "coverImage": "/images/blog_nov22_schema_expand_contract.webp",
  "pillar": "cloud-devops",
  "toc": [
    {
      "id": "lock-queue-cascade",
      "title": "Why ACCESS EXCLUSIVE Locks stall Production"
    },
    {
      "id": "expand-backfill-switch",
      "title": "Four-Stage Expand, Dual-Write, Backfill & Contract"
    },
    {
      "id": "not-valid-constraints",
      "title": "Validating Constraints Online in PostgreSQL"
    }
  ],
  "content": "\n## Why ACCESS EXCLUSIVE Locks Stall Production\n\nRunning `ALTER TABLE accounts RENAME COLUMN phone TO mobile_number;` or adding a validated `NOT NULL` constraint directly in a busy PostgreSQL cluster acquires an `ACCESS EXCLUSIVE` lock. Even if the DDL command takes milliseconds, it queues behind any active analytics query and blocks every subsequent `SELECT` and `INSERT` behind it until all web worker pools time out.\n\nDuring rolling container updates, old application pods and new pods run concurrently against the same database. If deployment A removes a column before old pods stop querying it, HTTP 500 spikes hit live users immediately.\n\n## Four-Stage Expand, Dual-Write, Backfill & Contract\n\nAs part of our [Cloud & DevOps Architecture](/services/cloud-devops/) and [Custom Web Platforms](/services/website-development/), every destructive schema evolution follows four sequential deployments:\n\n1. **Expand**: Add the nullable target column (`mobile_number`) alongside the legacy column without blocking readers.\n2. **Dual-Write & Read Fallback**: Deploy application code that writes both columns inside one transaction and reads `COALESCE(mobile_number, phone)`.\n3. **Throttled Backfill**: Run keyset-paginated batch updates (`LIMIT 1000`) with brief pauses so autovacuum and write IOPS remain healthy.\n4. **Contract**: Deploy code reading exclusively from `mobile_number`, then drop the deprecated column once metrics stay flat for a full release window.\n\n## Validating Constraints Online in PostgreSQL\n\nNever ask PostgreSQL to scan an entire live table while holding an exclusive lock. Create constraints using `NOT VALID` first, which takes only a brief lock to record metadata, then run `VALIDATE CONSTRAINT` under a lighter lock that permits concurrent reads and writes per the [PostgreSQL ALTER TABLE Docs](https://www.postgresql.org/docs/current/sql-altertable.html).\n\n```sql\nSET lock_timeout = '2s';\nALTER TABLE orders ADD CONSTRAINT fk_orders_tenant\n  FOREIGN KEY (tenant_id) REFERENCES tenants(id) NOT VALID;\n\n-- Executed in a subsequent step with concurrent reads/writes allowed\nALTER TABLE orders VALIDATE CONSTRAINT fk_orders_tenant;\n```\n\nAlways set a strict `lock_timeout` in migration runners as recommended in [PostgreSQL Lock Management](https://www.postgresql.org/docs/current/explicit-locking.html) so stalled migrations abort cleanly instead of queueing production traffic.\n    ",
  "readingTime": "2 min read",
  "author": AUTHOR_DIRECTORY["Anjali"]
};

export default post;
