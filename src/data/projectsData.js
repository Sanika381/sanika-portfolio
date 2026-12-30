export const PROJECTS = [
    {
        id: "ledgerflow",
        number: "01",
        name: "LedgerFlow API",
        stack: "PostgreSQL · Node.js · TypeScript · Redis · Prisma",
        tagline: "Transactional ledger & idempotent webhook orchestration engine",
        year: "2026",
        role: "Backend Architecture & Engineering",
        category: "Distributed Backend",
        metrics: [
            { label: "P99 QUERY LATENCY", value: "14 ms" },
            { label: "THROUGHPUT", value: "2.4k req/s" },
            { label: "DATA INTEGRITY", value: "100% ACID" },
        ],
        diagram: {
            nodes: ["API Gateway", "Redis Idempotency", "PostgreSQL ACID", "Webhook Worker"],
            caption: "SERIALIZABLE TX · ROW LOCKING · RETRY QUEUE",
        },
        overview:
            "LedgerFlow API is a production-grade financial event and state-sync backend designed around PostgreSQL advisory locks, Prisma transactional pipelines, and Redis idempotency keys. It powers multi-tenant balance ledgers, real-time webhook fan-out, and deterministic audit trails.",
        problemStatement:
            "Concurrent checkout and webhook retries caused race conditions, duplicate ledger entries, and lock contention under burst traffic when naive read-then-write SQL queries were executed across distributed Node.js workers.",
        proposedSolution:
            "Designed an append-only double-entry ledger schema in PostgreSQL paired with Redis distributed idempotency guards, batched Prisma transactions, and an outbox worker pattern that guarantees at-least-once webhook delivery without blocking request threads.",
        architectureStack: [
            "PostgreSQL 16 (Partitioned Ledger Tables & Row-Level Locking)",
            "Node.js & TypeScript (Modular Service-Repository Layer)",
            "Prisma ORM (Typed Queries & Deterministic Migrations)",
            "Redis (Idempotency Key Store & Sliding-Window Rate Limiter)",
            "REST APIs & HMAC-Signed Webhook Dispatchers",
        ],
        keyFeatures: [
            "Atomic double-entry ledger mutations with automatic rollback guarantees",
            "Idempotency middleware preventing duplicate writes across network retries",
            "Transactional outbox pattern with exponential-backoff webhook delivery",
            "Cursor-paginated audit logs indexed by tenant, timestamp, and event state",
        ],
        technicalImplementation:
            "Implemented `SELECT ... FOR UPDATE` account-level locking ordered by account UUID to eliminate deadlocks. Wrapped incoming mutations in a Redis NX lock (`TTL 30s`) before committing PostgreSQL ledger rows and outbox events inside a single Prisma `$transaction` block.",
        challengesSolutions: [
            {
                challenge: "Deadlocks when two transfers touched the same pair of accounts in opposite order.",
                solution: "Enforced deterministic ascending UUID lock ordering before acquiring row locks, dropping deadlock rates to zero.",
            },
            {
                challenge: "Slow balance aggregations as the ledger table grew past millions of entries.",
                solution: "Maintained incremental balance snapshots alongside monthly range-partitioned journal tables.",
            },
        ],
        resultsLearnings:
            "Reduced p99 write latency from 118ms to 14ms under 2,400 req/s load tests while maintaining zero balance drift. Reinforced the value of modeling invariants directly at the PostgreSQL schema and locking layer rather than relying solely on application checks.",
        links: {
            github: "https://github.com",
            live: "https://github.com",
            mediaLabel: "PostgreSQL Ledger Schema & Outbox Flow",
        },
    },
    {
        id: "documind-rag",
        number: "02",
        name: "DocuMind RAG",
        stack: "PostgreSQL · pgvector · LangChain · LangGraph · Next.js",
        tagline: "Stateful multi-agent retrieval & citation workspace",
        year: "2026",
        role: "AI & Full-Stack Engineering",
        category: "AI Systems",
        metrics: [
            { label: "RETRIEVAL RECALL", value: "94.2%" },
            { label: "CHUNK INDEX", value: "120k+ vectors" },
            { label: "FIRST TOKEN", value: "380 ms" },
        ],
        diagram: {
            nodes: ["Document Ingest", "Embeddings + pgvector", "LangGraph Router", "Cited Stream"],
            caption: "HYBRID VECTOR + BM25 · AGENTIC VERIFICATION",
        },
        overview:
            "DocuMind RAG combines PostgreSQL (`pgvector`) hybrid search with LangGraph stateful agent routing to answer complex technical questions over internal engineering docs with verifiable inline source citations.",
        problemStatement:
            "Standard single-shot vector similarity search struggled with multi-hop questions, versioned API specs, and hallucinated references when context chunks lacked structural metadata.",
        proposedSolution:
            "Built a multi-step LangGraph pipeline that classifies query intent, runs hybrid semantic (`pgvector` HNSW) + keyword retrieval inside PostgreSQL, re-ranks candidate passages, and verifies every claim against retrieved spans before streaming.",
        architectureStack: [
            "PostgreSQL + pgvector (HNSW Vector Index & Full-Text GIN Index)",
            "LangChain & LangGraph (Cyclic Retrieval & Grounding Graph)",
            "OpenAI / Embeddings Pipeline (Semantic Chunking Worker)",
            "Next.js & TypeScript (Streaming SSE Citation Interface)",
        ],
        keyFeatures: [
            "Hybrid Reciprocal Rank Fusion combining dense embeddings and PostgreSQL `tsvector`",
            "LangGraph conditional re-query loop when retrieval confidence falls below threshold",
            "Token-by-token streamed responses with clickable source-page citations",
            "Tenant-isolated document namespaces with incremental re-indexing",
        ],
        technicalImplementation:
            "Stored document chunks, metadata JSONB, and 1536-dim embeddings in a single PostgreSQL table so access-control filters execute inside the same HNSW index scan. Orchestrated ingest, grading, and synthesis nodes via LangGraph state checkpoints.",
        challengesSolutions: [
            {
                challenge: "Vector filtering by tenant caused post-filter recall drops on smaller workspaces.",
                solution: "Adopted iterative index scanning with partial indexes and tuned `ef_search` per query.",
            },
            {
                challenge: "Markdown tables and code blocks broke mid-syntax under fixed character chunking.",
                solution: "Built an AST-aware markdown splitter preserving headings and fenced code blocks.",
            },
        ],
        resultsLearnings:
            "Improved answer faithfulness to 94.2% on an internal evaluation set and eliminated separate vector-database infrastructure by consolidating relational metadata and vectors in PostgreSQL.",
        links: {
            github: "https://github.com",
            live: "https://github.com",
            mediaLabel: "LangGraph Hybrid Retrieval Pipeline",
        },
    },
    {
        id: "streamqueue-cloud",
        number: "03",
        name: "StreamQueue Cloud",
        stack: "AWS Lambda · SQS · SNS · S3 · CloudFront · Sequelize",
        tagline: "Serverless event-driven media & document pipeline",
        year: "2025",
        role: "Cloud & Backend Developer",
        category: "Cloud Infrastructure",
        metrics: [
            { label: "ASSET DELIVERY", value: "42 ms edge" },
            { label: "JOB RECOVERY", value: "99.98%" },
            { label: "COST REDUCTION", value: "-38%" },
        ],
        diagram: {
            nodes: ["S3 Presigned", "SNS Fan-Out", "SQS + Lambda", "CloudFront CDN"],
            caption: "DEAD-LETTER RECOVERY · EDGE CACHING · AUDIT DB",
        },
        overview:
            "StreamQueue Cloud is a serverless file-ingestion and transformation pipeline built on AWS S3, SNS, SQS, Lambda, and CloudFront, paired with Sequelize-backed PostgreSQL state tracking for every processing stage.",
        problemStatement:
            "Uploading and transforming large client assets synchronously on the main Express API exhausted server memory, caused gateway timeouts, and left orphaned files when processing failed partway.",
        proposedSolution:
            "Moved uploads directly to Amazon S3 via short-lived presigned URLs, fanned out processing jobs through SNS → SQS → AWS Lambda workers with Dead-Letter Queues, and served processed outputs through CloudFront.",
        architectureStack: [
            "Amazon S3 & CloudFront (Direct Uploads & Edge Distribution)",
            "Amazon SNS & SQS (Decoupled Event Fan-Out & DLQ Replay)",
            "AWS Lambda & Node.js (Stateless Worker Functions)",
            "PostgreSQL & Sequelize (Job State Machine & Audit History)",
        ],
        keyFeatures: [
            "Zero-proxy client uploads using scoped S3 presigned POST policies",
            "Automatic Dead-Letter Queue capture with one-click replay tooling",
            "Signed CloudFront URLs for private tenant asset delivery",
            "Real-time job lifecycle tracking persisted via Sequelize hooks",
        ],
        technicalImplementation:
            "Configured S3 `ObjectCreated` events to publish to SNS topics, feeding dedicated SQS queues per job type. Lambda consumers process batches with partial-batch failure reporting so only failed records retry.",
        challengesSolutions: [
            {
                challenge: "Duplicate S3 event notifications triggered redundant Lambda transformations.",
                solution: "Added conditional state transitions in PostgreSQL via Sequelize transactions before starting heavy transforms.",
            },
            {
                challenge: "Cold starts on burst upload batches delayed initial job completion.",
                solution: "Bundled minimal Node.js workers with tree-shaken dependencies, cutting cold starts under 180ms.",
            },
        ],
        resultsLearnings:
            "Eliminated API server upload bottlenecks, cut compute spend by 38%, and delivered cached assets in ~42ms globally via CloudFront.",
        links: {
            github: "https://github.com",
            live: "https://github.com",
            mediaLabel: "AWS Serverless Fan-Out Topology",
        },
    },
    {
        id: "pulsemesh-gateway",
        number: "04",
        name: "PulseMesh Gateway",
        stack: "GraphQL · Express.js · Microservices · JWT · OAuth",
        tagline: "Multi-tenant API federation & zero-trust auth gateway",
        year: "2025",
        role: "System Design & API Engineering",
        category: "Architecture & Auth",
        metrics: [
            { label: "AUTH OVERHEAD", value: "< 4 ms" },
            { label: "UPTIME SLA", value: "99.95%" },
            { label: "SERVICES UNIFIED", value: "6 APIs" },
        ],
        diagram: {
            nodes: ["Client Apps", "JWT / OAuth Edge", "GraphQL Federation", "Microservices"],
            caption: "REFRESH ROTATION · RBAC CLAIMS · DATALOADER",
        },
        overview:
            "PulseMesh Gateway unifies six domain microservices behind a single GraphQL and REST edge layer with centralized OAuth 2.0 login, rotating short-lived JWT tokens, and fine-grained RBAC enforcement.",
        problemStatement:
            "Each internal microservice implemented its own authentication checks and N+1 cross-service HTTP calls, causing inconsistent security policies and sluggish composite responses.",
        proposedSolution:
            "Introduced an Express-based edge gateway enforcing OAuth 2.0 + rotating refresh-token validation, batching downstream microservice calls with DataLoader, and propagating signed identity context headers.",
        architectureStack: [
            "Express.js & TypeScript (Edge Gateway & Middleware Pipeline)",
            "GraphQL (Federated Schema & Batched DataLoaders)",
            "JWT & OAuth 2.0 (RS256 Asymmetric Verification & Token Rotation)",
            "Redis (Revocation Blacklist & Response Fragment Cache)",
        ],
        keyFeatures: [
            "Rotating refresh token family detection to invalidate compromised sessions",
            "Per-resolver GraphQL depth limiting and query cost analysis",
            "Batched downstream service calls preventing N+1 microservice fan-out",
            "Structured correlation-ID tracing across every hop",
        ],
        technicalImplementation:
            "Verified RS256 access tokens at the edge using cached JWKS keys (`<4ms`), checked Redis for revoked session families only on refresh, and injected typed tenant/role claims into downstream service contexts.",
        challengesSolutions: [
            {
                challenge: "Nested GraphQL queries triggered dozens of redundant user-service lookups.",
                solution: "Scoped per-request DataLoader instances that coalesce identical IDs into a single batch endpoint.",
            },
            {
                challenge: "Concurrent browser tabs racing during refresh-token rotation caused false logouts.",
                solution: "Added a 10-second grace window in Redis for the immediately preceding refresh token.",
            },
        ],
        resultsLearnings:
            "Cut composite dashboard API round-trips by 65% and standardized authentication across every backend microservice.",
        links: {
            github: "https://github.com",
            live: "https://github.com",
            mediaLabel: "Zero-Trust Gateway & Token Rotation",
        },
    },
    {
        id: "syncforge-analytics",
        number: "05",
        name: "SyncForge Analytics",
        stack: "Next.js · TypeScript · PostgreSQL · REST APIs · Redis",
        tagline: "External API aggregator & materialized metrics hub",
        year: "2025",
        role: "Full-Stack Developer",
        category: "Data & Integrations",
        metrics: [
            { label: "SYNC CONNECTORS", value: "12+ APIs" },
            { label: "DASHBOARD LOAD", value: "210 ms" },
            { label: "BACKFILL SPEED", value: "5x faster" },
        ],
        diagram: {
            nodes: ["External APIs", "Rate-Aware Sync", "Postgres Views", "Next.js UI"],
            caption: "INCREMENTAL CURSORS · MATERIALIZED ROLLUPS",
        },
        overview:
            "SyncForge Analytics ingests operational data from third-party CRM, billing, and issue-tracking REST APIs into PostgreSQL, surfacing unified real-time KPIs inside a responsive Next.js dashboard.",
        problemStatement:
            "Polling third-party APIs live during dashboard loads hit vendor rate limits and produced inconsistent cross-provider reporting.",
        proposedSolution:
            "Built rate-limit-aware incremental sync workers that checkpoint cursors in PostgreSQL, normalize external payloads into relational tables, and refresh materialized views cached in Redis.",
        architectureStack: [
            "Next.js & TypeScript (App Router & Server Components)",
            "PostgreSQL (Normalized Sync Tables & Materialized Views)",
            "Node.js Workers (Adaptive Backoff & Cursor Checkpointing)",
            "Redis (Hot Metric Cache & Live Sync Status Pub/Sub)",
        ],
        keyFeatures: [
            "Resumable cursor-based ingestion honoring `Retry-After` headers",
            "Materialized PostgreSQL rollups refreshed incrementally",
            "Schema-validated external API adapters using TypeScript contracts",
            "Live sync progress indicators streamed to the dashboard",
        ],
        technicalImplementation:
            "Each connector implements a typed adapter interface returning normalized upserts and the next opaque cursor. Workers commit both data and cursor position atomically in PostgreSQL so interrupted syncs never lose or duplicate pages.",
        challengesSolutions: [
            {
                challenge: "Third-party API pagination shifted during active writes, skipping records.",
                solution: "Combined updated-at lookback windows with idempotent PostgreSQL `ON CONFLICT DO UPDATE` upserts.",
            },
            {
                challenge: "Heavy date-range filters slowed multi-table joins.",
                solution: "Pre-aggregated daily rollup tables with composite `(tenant_id, metric_date)` indexes.",
            },
        ],
        resultsLearnings:
            "Eliminated vendor rate-limit failures and reduced dashboard load times from 4.5s to 210ms across large customer accounts.",
        links: {
            github: "https://github.com",
            live: "https://github.com",
            mediaLabel: "Incremental Connector & Materialized Views",
        },
    },
];
