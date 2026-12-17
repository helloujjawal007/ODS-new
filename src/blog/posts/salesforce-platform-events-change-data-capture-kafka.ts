import type { BlogPost } from "@/lib/blog-data";
import { AUTHOR_DIRECTORY } from "@/lib/authors-data";

const post: BlogPost = {
  "slug": "salesforce-platform-events-change-data-capture-kafka",
  "metaTitle": "Salesforce CDC & Kafka Guide",
  "title": "Event-Driven Salesforce Architecture: Change Data Capture (CDC) & Platform Events with Apache Kafka",
  "excerpt": "Decouple high-throughput systems from Salesforce governor limits using Change Data Capture, Platform Events, and Apache Kafka consumers.",
  "category": "Enterprise CRM",
  "publishedAt": "November 19, 2026",
  "publishedModifiedIso": "2026-12-12T23:50:00+05:30",
  "lastUpdatedLabel": "December 12, 2026",
  "readingTime": "4 min read",
  "featured": true,
  "coverImage": "/images/blog_salesforce_event_driven_kafka.webp",
  "pillar": "salesforce",
  "ctaBox": {
    "title": "Need help implementing this?",
    "body": "Our Salesforce architects design resilient Change Data Capture streams, Pub/Sub API bridges, and Kafka event pipelines tailored to your org governor limits.",
    "primaryHref": "/salesforce/",
    "primaryLabel": "Explore Our Salesforce Practice",
    "secondaryHref": "/contact/?service=salesforce",
    "secondaryLabel": "Book an Architecture Scope"
  },
  "toc": [
    {
      "id": "point-to-point-sync-pitfalls",
      "title": "1. The Anti-Pattern: Synchronous Point-to-Point Sync & Governor Limit Exhaustion"
    },
    {
      "id": "salesforce-cdc-and-platform-events",
      "title": "2. Decoupled Pub/Sub: Change Data Capture (CDC) vs High-Volume Platform Events"
    },
    {
      "id": "kafka-consumer-and-replay-id",
      "title": "3. Resilient Ingestion: Emp-Connector, Kafka Partitions & Replay ID Retention"
    },
    {
      "id": "production-implementation-and-monitoring",
      "title": "4. Production Blueprint: Apex Event Publishing, Idempotency & Dead Letter Queues"
    }
  ],
  "content": "## 1. The Anti-Pattern: Synchronous Point-to-Point Sync & Governor Limit Exhaustion\n\nIn high-volume enterprise organizations, integrating Salesforce with external ERPs, data warehouses, and customer web applications via synchronous REST or SOAP calls is an architectural anti-pattern. Every synchronous call ties up Apex worker threads, consumes valuable daily API allocations, and exposes the CRM to third-party network latency.\n\nDuring traffic surges (such as flash marketing sales or fiscal quarter-end reporting), synchronous integration calls fail with Apex CPU timeouts (`Apex CPU time limit exceeded`) or multitenant governor limit breaches. As detailed in our [B2B Salesforce Quoting Case Study](/portfolio/b2b-salesforce-quoting-automation/), synchronous failures risk permanent record drop and unrecoverable lead attribution errors.\n\n![Event-Driven Data Pipeline Connecting Salesforce CDC to Apache Kafka](/images/blog_inline_cdc_kafka_pipeline.webp \"Architecture diagram illustrating delta-only Change Data Capture payloads streaming into Kafka multi-broker partitions.\")\n\nTo eliminate governor limit contention, modern architects transition to an **asynchronous event-driven architecture (EDA)**, decoupling Salesforce orgs through native pub/sub streaming.\n\n## 2. Decoupled Pub/Sub: Change Data Capture (CDC) vs High-Volume Platform Events\n\nSalesforce provides two native streaming primitives on its multitenant event bus:\n\n- **Change Data Capture (CDC):** Automatically emits granular JSON/Avro mutation events whenever an sObject record (such as `Lead`, `Account`, or `Opportunity`) is created, updated, deleted, or undeleted. Crucially, CDC sends delta-only field payloads, drastically reducing network serialization overhead.\n- **High-Volume Platform Events:** Custom event definitions tailored for application-specific notifications, cross-cloud messaging, and high-frequency webhook ingestion without touching persistent database tables.\n\nBy leveraging the Salesforce Pub/Sub API (backed by high-performance gRPC and CometD), external consumers subscribe to event channels without consuming standard synchronous REST API credits. Learn more about our specialized implementation standards on our dedicated [Salesforce Consulting & LWC Engineering Practice](/salesforce/) page.\n\n## 3. Resilient Ingestion: Emp-Connector, Kafka Partitions & Replay ID Retention\n\nThe central challenge in real-world streaming pipelines is handling network disconnects, worker crashes, and scheduled seasonal Salesforce maintenance windows without dropping a single event.\n\n![Replay ID Checkpoint Telemetry and Automatic Reconnection Stream](/images/blog_inline_event_replay_telemetry.webp \"Engineering telemetry showing Redis Replay ID checkpoints recovering 14,820 buffered events with reliable message delivery.\")\n\nThe Salesforce event bus stores published events for **72 hours**. Each event carries an opaque, monotonically increasing **Replay ID**. By persisting the latest committed Replay ID in Redis or PostgreSQL, a Node.js ingestion daemon can reconnect after outages and resume replay exactly from where it paused.\n\n```typescript\n// nodejs-pubsub-consumer.ts: Resilient-Message-Delivery Salesforce Streaming Bridge\nimport { PubSubApiClient, ReplayPreset } from '@salesforce/pubsub-api-client';\nimport { Kafka } from 'kafkajs';\nimport Redis from 'ioredis';\n\nconst redis = new Redis(process.env.REDIS_URL);\nconst kafka = new Kafka({ brokers: [process.env.KAFKA_BROKER] });\nconst producer = kafka.producer();\n\nexport async function startCdcBridge() {\n  await producer.connect();\n  const client = new PubSubApiClient();\n  await client.init();\n\n  const lastReplayId = await redis.get('salesforce:lead:last_replay_id');\n\n  const subscription = await client.subscribe({\n    topicName: '/data/LeadChangeEvent',\n    replayPreset: lastReplayId ? ReplayPreset.CUSTOM : ReplayPreset.LATEST,\n    replayId: lastReplayId ? Buffer.from(lastReplayId, 'hex') : undefined,\n  });\n\n  subscription.on('data', async (event) => {\n    const recordId = event.payload.ChangeEventHeader.recordIds[0];\n    \n    // Partition by RecordId to guarantee in-order delivery per CRM record\n    await producer.send({\n      topic: 'salesforce.cdc.leads',\n      messages: [{\n        key: recordId,\n        value: JSON.stringify(event.payload),\n        headers: { replayId: event.replayId.toString('hex') }\n      }]\n    });\n\n    // Persist checkpoint\n    await redis.set('salesforce:lead:last_replay_id', event.replayId.toString('hex'));\n  });\n}\n```\n\n## 4. Production Blueprint: Apex Event Publishing, Idempotency & Dead Letter Queues\n\nFor enterprise resilience, every event consumer must enforce strict idempotency. Because network retries can result in at-least-once delivery, downstream consumers compute a deterministic SHA-256 idempotency key (`RecordId + CommitTimestamp + ChangeType`) before executing business logic.\n\nKey pillars of our production event architecture include:\n\n- **Partition Key Alignment:** Partitioning Kafka topics by Salesforce `RecordId` ensures that all updates to a single lead or account execute in strictly chronological sequence across distributed worker squads.\n- **Dead Letter Queues (DLQ):** Poison-pill payloads or schema mismatches are diverted to a dedicated DLQ (`salesforce.cdc.dlq`) with automated Slack alerts, isolating transient failures from halting consumer partitions.\n- **Holistic Ecosystem Synergy:** Connecting Salesforce event logs directly with custom [Next.js Web Applications](/services/website-development/) and [Shopify Storefronts](/services/shopify-bigcommerce-development/).\n\nTo explore how we remediate governor limits and architect enterprise streaming solutions, review our [Salesforce API Governor Limits Postmortem](/blog/salesforce-api-governor-limits-component-drift-case-study/), our [Inbound Lead Qualification Webhook Guide](/blog/automating-inbound-lead-qualification-webhooks-crm/), or schedule an architectural consultation on our [Contact Page](/contact/). Teams rolling out event-driven CRM architectures can also connect directly with our [Salesforce consultants in Nashville](/locations/tennessee/nashville/salesforce-consulting/), [Chicago Salesforce integration team](/locations/illinois/chicago/salesforce-consulting/), [Salesforce consultants in Boston](/locations/massachusetts/boston/salesforce-consulting/), [Atlanta Salesforce CRM specialists](/locations/georgia/atlanta/salesforce-consulting/), [Charlotte Salesforce engineering hub](/locations/north-carolina/charlotte/salesforce-consulting/), and [Miami Salesforce automation practice](/locations/florida/miami/salesforce-consulting/). For cloud infrastructure teams managing the underlying Kafka brokers and Redis checkpoints, explore our [Cloud & DevOps Consulting practice](/services/cloud-devops/) or connect with our [Los Angeles Salesforce consulting hub](/locations/california/los-angeles/salesforce-consulting/).",
  "faq": [
    {
      "question": "What is the difference between Salesforce Platform Events and Change Data Capture (CDC)?",
      "answer": "Change Data Capture automatically emits delta payloads whenever records on enabled standard or custom objects are created, updated, or deleted, whereas Platform Events are custom event schemas published explicitly by Apex, Flow, or external APIs for business-level workflows."
    },
    {
      "question": "How long does the Salesforce event bus retain events for replay?",
      "answer": "Salesforce retains published Platform Events and CDC events on the event bus for 72 hours. Persisting each committed Replay ID in Redis or PostgreSQL allows your Node.js Pub/Sub API consumer to reconnect and resume without losing events after outages."
    },
    {
      "question": "How do we guarantee in-order processing and idempotency in Kafka?",
      "answer": "Partition Kafka topics by Salesforce RecordId so all updates to a given lead or account execute sequentially, and compute a deterministic SHA-256 idempotency key from RecordId, CommitTimestamp, and ChangeType before mutating downstream databases."
    },
    {
      "question": "Does subscribing to the Salesforce Pub/Sub API consume standard REST API limits?",
      "answer": "Subscribing over gRPC via the Pub/Sub API uses dedicated event delivery allocations rather than synchronous REST API call limits, preventing high-volume CRM updates from starving other integrations."
    }
  ],
  "author": AUTHOR_DIRECTORY["Janki"]
};

export default post;
