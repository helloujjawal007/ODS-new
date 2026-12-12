import type { BlogPost } from "@/lib/blog-data";
import { AUTHOR_DIRECTORY } from "@/lib/authors-data";

const post: BlogPost = {
  "slug": "distributed-rate-limiting-redis-token-bucket-algorithm",
  "metaTitle": "Redis Distributed Rate Limiting",
  "title": "Distributed API Rate Limiting with Atomic Redis Lua Token Buckets",
  "excerpt": "Protecting multitenant APIs from burst scraping and cascading origin overload using atomic Redis Lua token bucket scripts and clean RFC-compliant retry headers.",
  "category": "Security",
  "publishedAt": "November 24, 2026",
  "publishedAtIso": "2026-11-24T00:00:00+05:30",
  "publishedModifiedIso": "2026-12-12T23:50:00+05:30",
  "lastUpdatedLabel": "December 12, 2026",
  "featured": false,
  "coverImage": "/images/blog_nov24_redis_token_bucket.webp",
  "pillar": "cloud-devops",
  "toc": [
    {
      "id": "fixed-window-burst-flaw",
      "title": "Fixed-Window Boundary Spikes Explained"
    },
    {
      "id": "atomic-lua-token-bucket",
      "title": "Atomic Redis Lua Token Bucket Implementation"
    },
    {
      "id": "headers-and-fail-policy",
      "title": "Standard RateLimit Headers & Failure Modes"
    }
  ],
  "content": "\n## Fixed-Window Boundary Spikes Explained\n\nSimple counter-per-minute rate limiters fail at window seams. If an abusive client fires 100 requests at `12:00:59` and another 100 at `12:01:01`, two consecutive seconds absorb double the intended capacity, overwhelming connection pools on backend workers.\n\nSeparate `GET` + `SET` calls across stateless serverless Next.js routes also suffer from race conditions under concurrency, allowing parallel requests to read identical remaining counts and bypass quota limits. Our [Cloud & DevOps Engineers](/services/cloud-devops/) solve both issues by computing token replenishment inside one atomic Redis Lua script.\n\n## Atomic Redis Lua Token Bucket Implementation\n\nRedis executes Lua scripts single-threadedly, meaning refill math, remaining token subtraction, and TTL updates execute in one atomic round-trip with predictable memory usage.\n\n```lua\n-- Atomic Token Bucket: KEYS[1] = key, ARGV = [capacity, refillPerSec, nowSec, requested]\nlocal data = redis.call(\"HMGET\", KEYS[1], \"tokens\", \"ts\")\nlocal capacity = tonumber(ARGV[1])\nlocal rate = tonumber(ARGV[2])\nlocal now = tonumber(ARGV[3])\nlocal cost = tonumber(ARGV[4])\n\nlocal tokens = tonumber(data[1]) or capacity\nlocal last = tonumber(data[2]) or now\ntokens = math.min(capacity, tokens + math.max(0, now - last) * rate)\n\nlocal allowed = 0\nif tokens >= cost then\n  tokens = tokens - cost\n  allowed = 1\nend\n\nredis.call(\"HMSET\", KEYS[1], \"tokens\", tokens, \"ts\", now)\nredis.call(\"EXPIRE\", KEYS[1], math.ceil(capacity / rate) * 2)\nreturn { allowed, math.floor(tokens) }\n```\n\n## Standard RateLimit Headers & Failure Modes\n\nReturn accurate `Retry-After` and `RateLimit-Remaining` headers aligned with [Redis Scripting Guidelines](https://redis.io/docs/latest/develop/interact/programmability/eval-intro/) and [RFC 6585 Status 429](https://datatracker.ietf.org/doc/html/rfc6585).\n\n- Partition buckets by API key, tenant ID, and route risk class instead of global IP alone (corporate NAT gateways share IPs).\n- Configure public read endpoints to fail open during a brief Redis blip while authentication endpoints fail closed or drop back to local memory LRU guards.\n- Exclude static assets and health probes so autoscalers remain accurate during mitigated traffic spikes.\n\nNeed hardened API gateway protection before scaling enterprise partners? Review our [security and infrastructure capabilities](/services/cloud-devops/).\n    ",
  "readingTime": "2 min read",
  "author": AUTHOR_DIRECTORY["Janki"]
};

export default post;
