import type { BlogPost } from "@/lib/blog-data";
import { AUTHOR_DIRECTORY } from "@/lib/authors-data";

const post: BlogPost = {
  "slug": "rag-hybrid-vector-search-postgresql-pgvector-production",
  "metaTitle": "PostgreSQL pgvector Hybrid RAG",
  "title": "Production Hybrid Retrieval: Combining PostgreSQL pgvector HNSW with BM25 Ranking",
  "excerpt": "Unifying HNSW dense semantic embeddings, GIN lexical full-text search, tenant row-level permissions, and Reciprocal Rank Fusion inside one transactional PostgreSQL query.",
  "category": "Web Development",
  "publishedAt": "December 5, 2026",
  "publishedAtIso": "2026-12-05T00:00:00+05:30",
  "publishedModifiedIso": "2026-12-12T23:50:00+05:30",
  "lastUpdatedLabel": "December 12, 2026",
  "featured": true,
  "coverImage": "/images/blog_dec05_pgvector_hybrid_rag.webp",
  "pillar": "website-development",
  "toc": [
    {
      "id": "pure-vector-blindspot",
      "title": "Where Dense Embeddings Miss Exact Codes"
    },
    {
      "id": "rrf-fusion-cte-sql",
      "title": "Reciprocal Rank Fusion in Single-Pass SQL"
    },
    {
      "id": "tenant-acls-hnsw-tuning",
      "title": "Tenant Isolation & HNSW Recall Tuning"
    }
  ],
  "content": "\n## Where Dense Embeddings Miss Exact Codes\n\nPure cosine similarity vector search captures natural-language paraphrases smoothly, yet frequently ranks irrelevant neighbors ahead of exact SKU strings, error codes (`ERR_CONNECTION_RESET`), or compliance clause numbers. Running a separate dedicated vector database also forces teams to replicate multitenant access-control lists asynchronously, risking delayed permission leaks across customer workspaces.\n\nWhen engineering internal knowledge assistants inside our [Custom Web Application Practice](/services/website-development/), storing embeddings inside the primary **PostgreSQL** instance with `pgvector` fuses semantic search, lexical keyword matching, and strict tenant permissions in a single ACID transaction.\n\n## Reciprocal Rank Fusion in Single-Pass SQL\n\nCombine an HNSW cosine candidate set alongside a native PostgreSQL `tsvector` GIN lexical candidate set using **Reciprocal Rank Fusion (RRF)** right inside one SQL query:\n\n```sql\nWITH semantic AS (\n  SELECT id, ROW_NUMBER() OVER (ORDER BY embedding <=> $1) AS rank\n  FROM knowledge_chunks\n  WHERE tenant_id = $3\n  ORDER BY embedding <=> $1\n  LIMIT 40\n),\nlexical AS (\n  SELECT id, ROW_NUMBER() OVER (ORDER BY ts_rank_cd(tsv, q) DESC) AS rank\n  FROM knowledge_chunks, websearch_to_tsquery('english', $2) AS q\n  WHERE tenant_id = $3 AND tsv @@ q\n  LIMIT 40\n)\nSELECT c.id, c.title,\n       COALESCE(1.0 / (60 + s.rank), 0) + COALESCE(1.0 / (60 + l.rank), 0) AS rrf_score\nFROM knowledge_chunks c\nLEFT JOIN semantic s USING (id)\nLEFT JOIN lexical l USING (id)\nWHERE s.id IS NOT NULL OR l.id IS NOT NULL\nORDER BY rrf_score DESC\nLIMIT 8;\n```\n\n## Tenant Isolation & HNSW Recall Tuning\n\nRefer to [pgvector HNSW Indexing Documentation](https://github.com/pgvector/pgvector#hnsw) and [PostgreSQL Full-Text Search Controls](https://www.postgresql.org/docs/current/textsearch-controls.html) when configuring `hnsw.iterative_scan` in pgvector 0.8+ so strict tenant filters never starve top-K recall when one account owns a narrow subset of rows. Keep chunk metadata compact with normalized section titles so LLM answer synthesis cites verifiable internal source URLs reliably.\n    ",
  "readingTime": "2 min read",
  "author": AUTHOR_DIRECTORY["Anjali"]
};

export default post;
