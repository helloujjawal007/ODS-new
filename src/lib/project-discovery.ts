export type ProjectDomain =
  | "ecommerce"
  | "mobile"
  | "cloud"
  | "crm"
  | "automation"
  | "ai"
  | "web";

export interface SuggestedPrompt {
  label: string;
  prompt: string;
}

export interface AdaptiveQuestion {
  id: string;
  question: string;
  options: string[];
}

export interface RoadmapPhase {
  phase: string;
  focus: string;
}

export interface ProjectBlueprint {
  domain: ProjectDomain;
  domainLabel: string;
  mappedService: string;
  projectTitle: string;
  requirementBrief: string;
  recommendedSolution: string;
  techStack: {
    frontend: string;
    backend: string;
    database: string;
    infrastructure: string;
    integrations: string[];
  };
  keyModules: string[];
  architectureLayers: { layer: string; detail: string }[];
  developmentPhases: RoadmapPhase[];
  preliminaryTimeline: string;
  estimatedComplexity: "Focused" | "Moderate" | "Enterprise";
  complexityRationale: string;
  disclaimer: string;
  formTechTags: string[];
  architecturePriorities: string[];
  platformLabel: string;
}

export const SUGGESTED_PROMPTS: SuggestedPrompt[] = [
  {
    label: "E-Commerce Website",
    prompt: "I want to build an e-commerce website with online payments and inventory tracking."
  },
  {
    label: "Mobile Application",
    prompt: "I need a mobile application for my business across iOS and Android."
  },
  {
    label: "AWS Cloud Migration",
    prompt: "I want to migrate my existing infrastructure to AWS with automated CI/CD."
  },
  {
    label: "Custom CRM System",
    prompt: "I need a custom CRM system integrated with our billing and web leads."
  },
  {
    label: "Business Automation",
    prompt: "I want to automate my business operations across intake, approvals, and reporting."
  },
  {
    label: "AI Website Chatbot",
    prompt: "I need an AI-powered chatbot for my website trained on our help docs."
  }
];

const DOMAIN_KEYWORDS: { domain: ProjectDomain; keywords: string[] }[] = [
  {
    domain: "ecommerce",
    keywords: [
      "ecommerce",
      "e-commerce",
      "store",
      "storefront",
      "shopify",
      "bigcommerce",
      "checkout",
      "cart",
      "product catalog",
      "inventory",
      "sell online",
      "marketplace",
      "woocommerce"
    ]
  },
  {
    domain: "mobile",
    keywords: [
      "mobile",
      "android",
      "ios",
      "iphone",
      "flutter",
      "react native",
      "kotlin",
      "swift",
      "app store",
      "play store"
    ]
  },
  {
    domain: "cloud",
    keywords: [
      "aws",
      "azure",
      "gcp",
      "google cloud",
      "cloud",
      "migrate",
      "migration",
      "kubernetes",
      "eks",
      "gke",
      "docker",
      "terraform",
      "devops",
      "ci/cd",
      "infrastructure"
    ]
  },
  {
    domain: "crm",
    keywords: [
      "crm",
      "salesforce",
      "hubspot",
      "sales cloud",
      "service cloud",
      "lwc",
      "apex",
      "cpq",
      "mulesoft",
      "lead management",
      "pipeline"
    ]
  },
  {
    domain: "ai",
    keywords: [
      "ai",
      "chatbot",
      "chat bot",
      "llm",
      "gpt",
      "gemini",
      "rag",
      "assistant",
      "knowledge base",
      "vector",
      "agent"
    ]
  },
  {
    domain: "automation",
    keywords: [
      "automate",
      "automation",
      "workflow",
      "operations",
      "webhook",
      "zapier",
      "extension",
      "chrome extension",
      "sync",
      "erp"
    ]
  }
];

export function detectProjectDomain(prompt: string): ProjectDomain {
  const normalized = prompt.toLowerCase();
  let bestDomain: ProjectDomain = "web";
  let bestScore = 0;

  for (const entry of DOMAIN_KEYWORDS) {
    let score = 0;
    for (const kw of entry.keywords) {
      if (normalized.includes(kw)) {
        score += kw.includes(" ") ? 2 : 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestDomain = entry.domain;
    }
  }

  return bestDomain;
}

export function getDomainLabel(domain: ProjectDomain): string {
  switch (domain) {
    case "ecommerce":
      return "E-Commerce Platform";
    case "mobile":
      return "Mobile App Engineering";
    case "cloud":
      return "Cloud & DevOps Architecture";
    case "crm":
      return "CRM & Enterprise Integration";
    case "automation":
      return "Operations & Workflow Automation";
    case "ai":
      return "AI Assistant & Knowledge Systems";
    case "web":
    default:
      return "Web Platform & Technical SEO";
  }
}

export function getQuestionsForDomain(domain: ProjectDomain): AdaptiveQuestion[] {
  switch (domain) {
    case "ecommerce":
      return [
        {
          id: "products",
          question: "What products will you sell?",
          options: [
            "Physical DTC products",
            "B2B wholesale / bulk SKUs",
            "Digital products or subscriptions",
            "Multi-vendor marketplace"
          ]
        },
        {
          id: "payments",
          question: "Do you need payment gateway integration?",
          options: [
            "Yes — Stripe + Apple/Google Pay",
            "Yes — Multi-currency + tax automation",
            "Yes — B2B invoicing / Net terms",
            "Standard built-in checkout only"
          ]
        },
        {
          id: "inventory",
          question: "Do you need inventory management?",
          options: [
            "Yes — Built-in real-time stock tracking",
            "Yes — Sync with ERP / warehouse",
            "Basic SKU catalog management",
            "Not needed (digital / services)"
          ]
        },
        {
          id: "approach",
          question: "Do you need an existing platform or a custom solution?",
          options: [
            "Custom Next.js + PostgreSQL build",
            "Shopify OS 2.0 / Shopify Plus",
            "Headless Shopify / BigCommerce",
            "Not sure — recommend best fit"
          ]
        }
      ];

    case "cloud":
      return [
        {
          id: "cloud_provider",
          question: "Which cloud platform are you currently using or targeting?",
          options: [
            "AWS (EC2, ECS, EKS, RDS)",
            "Google Cloud (Cloud Run, GKE)",
            "Microsoft Azure",
            "On-premises / VPS moving to cloud"
          ]
        },
        {
          id: "cloud_mode",
          question: "Are you planning a migration or a new infrastructure?",
          options: [
            "Zero-downtime cloud migration",
            "New greenfield Terraform IaC setup",
            "Containerization & CI/CD modernization",
            "Cloud cost & reliability audit"
          ]
        },
        {
          id: "cloud_security",
          question: "What are your scalability and security requirements?",
          options: [
            "Auto-scaling web & API workloads",
            "Multi-region high availability",
            "Strict VPC, KMS & compliance controls",
            "Predictable staging + FinOps cost caps"
          ]
        }
      ];

    case "mobile":
      return [
        {
          id: "mobile_os",
          question: "Android, iOS, or both?",
          options: [
            "Both iOS & Android (Cross-Platform)",
            "Native Android (Kotlin) first",
            "Native iOS (SwiftUI) first",
            "Separate Native iOS + Android"
          ]
        },
        {
          id: "mobile_backend",
          question: "Do you already have a backend?",
          options: [
            "No — need backend API & database",
            "Yes — existing REST / GraphQL API",
            "Using Firebase or Supabase",
            "Need to connect to existing CRM/ERP"
          ]
        },
        {
          id: "mobile_features",
          question: "What are the primary app functionalities?",
          options: [
            "Customer accounts, bookings & payments",
            "Offline-first sync & field workflows",
            "Real-time tracking, push & notifications",
            "Hardware / BLE / camera integrations"
          ]
        }
      ];

    case "crm":
      return [
        {
          id: "crm_type",
          question: "What type of CRM architecture do you need?",
          options: [
            "Custom internal CRM web application",
            "Salesforce Sales / Service Cloud build",
            "Legacy CRM migration & cleanup",
            "Custom LWC quoting & portal layer"
          ]
        },
        {
          id: "crm_integrations",
          question: "Which systems must integrate with the CRM?",
          options: [
            "Web forms, marketing & email tools",
            "Billing, Stripe & ERP invoicing",
            "High-volume event / webhook sync",
            "Standalone team workspace first"
          ]
        },
        {
          id: "crm_priority",
          question: "What is your biggest operational bottleneck today?",
          options: [
            "Lead routing & follow-up speed",
            "Manual quoting & spreadsheet tracking",
            "API limits & unreliable data sync",
            "Role-based dashboards & permissions"
          ]
        }
      ];

    case "automation":
      return [
        {
          id: "auto_scope",
          question: "Which operations do you want to automate first?",
          options: [
            "Client intake, CRM & email workflows",
            "Order fulfillment, billing & reporting",
            "Internal approvals & team notifications",
            "Browser workflow / Chrome extension"
          ]
        },
        {
          id: "auto_systems",
          question: "Where does your data live today?",
          options: [
            "Spreadsheets, email & manual tools",
            "CRM + accounting / billing SaaS",
            "PostgreSQL / internal REST APIs",
            "Multiple disconnected SaaS apps"
          ]
        },
        {
          id: "auto_reliability",
          question: "What reliability controls do you need?",
          options: [
            "Retry queues & failure Slack alerts",
            "Role-based human approval steps",
            "Audit logs & deduplication keys",
            "Scheduled nightly batch jobs"
          ]
        }
      ];

    case "ai":
      return [
        {
          id: "ai_purpose",
          question: "What should the AI assistant handle primarily?",
          options: [
            "Website customer support & lead capture",
            "Internal knowledge & document search (RAG)",
            "Guided onboarding or product scoping",
            "Ticket triage & CRM drafting"
          ]
        },
        {
          id: "ai_sources",
          question: "Where is your knowledge or content stored?",
          options: [
            "Website pages & product catalog",
            "PDFs, Notion, or Google Docs",
            "SQL database & internal APIs",
            "Helpdesk tickets & FAQ records"
          ]
        },
        {
          id: "ai_guardrails",
          question: "Which production guardrails are required?",
          options: [
            "Strict citations & grounded answers",
            "Rate limiting & token cost caps",
            "Seamless handoff to human support",
            "PII redaction & private VPC hosting"
          ]
        }
      ];

    case "web":
    default:
      return [
        {
          id: "web_type",
          question: "What type of web platform are you building?",
          options: [
            "Custom SaaS application or client portal",
            "High-converting company site + CMS",
            "Legacy site speed & Technical SEO rescue",
            "Interactive calculator or B2B dashboard"
          ]
        },
        {
          id: "web_priorities",
          question: "What are your top engineering priorities?",
          options: [
            "Core Web Vitals & Technical SEO",
            "Auth, role permissions & Postgres DB",
            "Third-party API & CRM webhooks",
            "WCAG accessibility & design tokens"
          ]
        },
        {
          id: "web_stage",
          question: "What is your current starting point?",
          options: [
            "Brand new / greenfield build",
            "Replacing WordPress or legacy code",
            "Upgrading an existing React / Next.js app",
            "Adding ongoing maintenance SLA"
          ]
        }
      ];
  }
}

export function generateProjectBlueprint(
  _rawPrompt: string,
  domain: ProjectDomain,
  answers: Record<string, string>,
  extraNotes?: string
): ProjectBlueprint {
  const domainLabel = getDomainLabel(domain);
  const disclaimer =
    "Preliminary recommendation generated from your requirements — final architecture, timeline, and fixed-scope pricing are confirmed by a senior engineer within 1 business day.";
  const standardPhases: RoadmapPhase[] = [
    { phase: "1. Discovery & Spec", focus: "Scope lock, data model, API contracts & milestone plan" },
    { phase: "2. UI/UX & System Design", focus: "Wireframes, responsive tokens & component hierarchy" },
    { phase: "3. Core Engineering", focus: "Iterative sprint delivery with Day 1 Git repo access" },
    { phase: "4. QA & Security Hardening", focus: "Automated checks, Core Web Vitals & security review" },
    { phase: "5. Deployment & Handover", focus: "Production rollout, monitoring & 30-day warranty" }
  ];

  const briefSuffix = extraNotes?.trim() ? ` Additional context: ${extraNotes.trim()}` : "";

  if (domain === "ecommerce") {
    const approach = answers.approach || "Custom Next.js + PostgreSQL build";
    const isShopify = approach.toLowerCase().includes("shopify");
    const isHeadless = approach.toLowerCase().includes("headless");
    const isErp = (answers.inventory || "").toLowerCase().includes("erp");
    const isB2B =
      (answers.products || "").toLowerCase().includes("b2b") ||
      (answers.payments || "").toLowerCase().includes("b2b");

    return {
      domain,
      domainLabel,
      mappedService: "Shopify & BigCommerce Storefront",
      projectTitle: isShopify
        ? isHeadless
          ? "Headless Shopify & Next.js Commerce Platform"
          : "Shopify OS 2.0 / Plus Storefront Architecture"
        : "Custom Next.js E-Commerce Platform",
      requirementBrief: `Build a conversion-focused e-commerce platform for ${(answers.products || "online catalog sales").toLowerCase()}, configured with ${(answers.payments || "secure online checkout").toLowerCase()} and ${(answers.inventory || "real-time inventory management").toLowerCase()}.${briefSuffix}`,
      recommendedSolution: isShopify
        ? "Deploy Shopify OS 2.0 (or Plus for B2B price lists) backed by modular Liquid/Web Component sections or a Storefront API frontend to preserve sub-second edge delivery and low maintenance overhead."
        : "Architect a custom Next.js App Router storefront backed by a typed API layer and relational PostgreSQL database so catalog rules, checkout, and inventory locks run cleanly without platform lock-in.",
      techStack: {
        frontend: isShopify && !isHeadless ? "Shopify OS 2.0 Liquid / Tailwind CSS" : "Next.js 16 / React / Tailwind CSS",
        backend: isShopify ? "Shopify Storefront API & Node.js Webhooks" : "Node.js / TypeScript API Routes",
        database: isShopify ? "Shopify Catalog + PostgreSQL Audit Store" : "PostgreSQL",
        infrastructure: "Vercel Edge / AWS CloudFront & S3 Media",
        integrations: [
          answers.payments?.includes("B2B") ? "Stripe Invoicing & Net Terms" : "Stripe / Apple Pay / Google Pay",
          isErp ? "ERP / Warehouse Inventory Sync" : "Built-In Stock & SKU Manager",
          "Transactional Email & Order Webhooks"
        ]
      },
      keyModules: [
        "Product & Variant Catalog",
        "Cart & Idempotent Checkout Flow",
        isErp ? "Bi-Directional ERP Inventory Sync" : "Inventory & Order Management",
        isB2B ? "B2B Tiered Pricing & Account Portal" : "Customer Accounts & Order Tracking",
        "Admin Merchandising Dashboard"
      ],
      architectureLayers: [
        { layer: "Storefront Edge", detail: "ISR-cached product & category pages for fast LCP & SEO" },
        { layer: "Commerce API", detail: "Server-validated cart totals, tax rules & webhook retries" },
        { layer: "Data & Inventory", detail: "Transactional stock reservations preventing oversells" },
        { layer: "Operations", detail: "Admin dashboard, fulfillment alerts & automated receipts" }
      ],
      developmentPhases: standardPhases,
      preliminaryTimeline: isErp || isB2B ? "6 – 10 Weeks (Preliminary)" : "4 – 7 Weeks (Preliminary)",
      estimatedComplexity: isErp || isB2B || isHeadless ? "Enterprise" : "Moderate",
      complexityRationale: isErp || isB2B
        ? "Includes multi-tier pricing or external ERP inventory synchronization."
        : "Standard storefront catalog, payment gateway, and order lifecycle.",
      disclaimer,
      formTechTags: ["Next.js / React", "Shopify / OS 2.0 / Hydrogen", "PostgreSQL / Supabase", "Tailwind CSS"],
      architecturePriorities: ["Core Web Vitals & Performance", "API, CRM & Webhook Integrations"],
      platformLabel: isShopify ? "Shopify / Shopify Plus" : "Brand New / Greenfield Build"
    };
  }

  if (domain === "cloud") {
    const provider = answers.cloud_provider || "AWS (EC2, ECS, EKS, RDS)";
    const isGcp = provider.toLowerCase().includes("google");
    const isAzure = provider.toLowerCase().includes("azure");
    const targetCloud = isGcp ? "Google Cloud (Cloud Run / GKE)" : isAzure ? "Microsoft Azure (AKS / Container Apps)" : "AWS (ECS Fargate / EKS / RDS)";
    const isMigration = (answers.cloud_mode || "").toLowerCase().includes("migration");
    const isHighSec = (answers.cloud_security || "").toLowerCase().includes("compliance");

    return {
      domain,
      domainLabel,
      mappedService: "Cloud Architecture & DevOps",
      projectTitle: isMigration ? `${targetCloud.split(" ")[0]} Zero-Downtime Migration & IaC` : `${targetCloud.split(" ")[0]} Production Cloud Infrastructure`,
      requirementBrief: `Design and deliver ${(answers.cloud_mode || "a resilient cloud infrastructure").toLowerCase()} targeting ${provider}, engineered for ${(answers.cloud_security || "high availability and automated scaling").toLowerCase()}.${briefSuffix}`,
      recommendedSolution: `Codify VPC networking, private subnets, container orchestration, and managed relational storage using modular Terraform IaC paired with GitHub Actions CI/CD pipelines and automated rollback gates.`,
      techStack: {
        frontend: "Internal Observability & Status Dashboards",
        backend: "Dockerized Microservices / Node.js & API Gateways",
        database: isGcp ? "Managed Cloud SQL (PostgreSQL) & Memorystore" : "Managed RDS (PostgreSQL) & ElastiCache Redis",
        infrastructure: `${targetCloud} + Terraform IaC`,
        integrations: [
          "GitHub Actions CI/CD Pipelines",
          "OpenTelemetry / Prometheus Monitoring",
          isHighSec ? "KMS Envelope Encryption & IAM Least Privilege" : "Automated Secret Manager & TLS"
        ]
      },
      keyModules: [
        "Modular Terraform Infrastructure Code",
        "Private VPC & Security Group Boundaries",
        "Automated Blue/Green CI/CD Pipeline",
        "Centralized Logging & Alerting Stack",
        isMigration ? "Staged DNS Cutover & Rollback Runbook" : "Auto-Scaling & FinOps Budget Alerts"
      ],
      architectureLayers: [
        { layer: "Edge & Ingress", detail: "WAF, TLS termination & rate-limited load balancer" },
        { layer: "Compute Layer", detail: "Auto-scaling containers across multi-AZ private subnets" },
        { layer: "Managed Data", detail: "Encrypted RDS/Cloud SQL backups & Redis cache" },
        { layer: "Governance", detail: "Terraform state locking, CI security scans & FinOps budgets" }
      ],
      developmentPhases: standardPhases,
      preliminaryTimeline: isMigration ? "4 – 8 Weeks (Preliminary)" : "3 – 6 Weeks (Preliminary)",
      estimatedComplexity: isHighSec || isMigration ? "Enterprise" : "Moderate",
      complexityRationale: isMigration
        ? "Requires parallel staging validation and staged cutover without downtime."
        : "Modular IaC provisioning, CI/CD automation, and observability baseline.",
      disclaimer,
      formTechTags: ["AWS / Cloudflare", "Docker / Kubernetes", "PostgreSQL / Supabase"],
      architecturePriorities: ["Security & Privacy Hardening", "Platform Upgrade & Migration"],
      platformLabel: "Other / Custom Infrastructure"
    };
  }

  if (domain === "mobile") {
    const osChoice = answers.mobile_os || "Both iOS & Android (Cross-Platform)";
    const isNativeAndroid = osChoice.includes("Native Android");
    const isNativeIos = osChoice.includes("Native iOS");
    const isSeparateNative = osChoice.includes("Separate Native");
    const needsBackend = (answers.mobile_backend || "").toLowerCase().includes("need backend");
    const isOffline = (answers.mobile_features || "").toLowerCase().includes("offline");

    return {
      domain,
      domainLabel,
      mappedService: isNativeAndroid || isNativeIos || isSeparateNative
        ? "Mobile App Development (iOS & Android)"
        : "Cross-Platform App (Flutter / React Native)",
      projectTitle: isNativeAndroid
        ? "Native Android (Kotlin) Business Application"
        : isNativeIos
        ? "Native iOS (SwiftUI) Business Application"
        : "Cross-Platform Mobile Application (iOS & Android)",
      requirementBrief: `Develop a mobile application targeting ${osChoice.toLowerCase()}, supporting ${(answers.mobile_features || "core user workflows").toLowerCase()} with ${(answers.mobile_backend || "a scalable backend integration").toLowerCase()}.${briefSuffix}`,
      recommendedSolution: isNativeAndroid || isNativeIos || isSeparateNative
        ? "Build native mobile clients with local encrypted persistence and background sync queues so hardware access, UI responsiveness, and OS lifecycle resilience remain top-tier."
        : "Use a single shared Flutter or React Native codebase with native platform bridges for push notifications, biometrics, and local SQLite persistence to ship faster across both stores.",
      techStack: {
        frontend: isNativeAndroid
          ? "Kotlin / Jetpack Compose"
          : isNativeIos
          ? "Swift 6 / SwiftUI"
          : "Flutter or React Native (TypeScript)",
        backend: needsBackend ? "Node.js / TypeScript REST & WebSocket API" : "Existing Client REST / GraphQL API",
        database: isOffline ? "Local SQLite / Room + Cloud PostgreSQL" : "PostgreSQL / Supabase",
        infrastructure: "AWS / GCP API Hosting + Fastlane Store CI",
        integrations: [
          "Push Notifications (FCM & APNs)",
          "OAuth2 / Biometric Auth",
          answers.mobile_features?.includes("payments") ? "Stripe / In-App Billing" : "Crashlytics & Release Telemetry"
        ]
      },
      keyModules: [
        "Onboarding & Secure Authentication",
        isOffline ? "Offline-First Sync Engine & Conflict Queue" : "Real-Time API State Synchronization",
        "Core Business Workflow Screens",
        "Push Notifications & Deep Linking",
        "App Store / Google Play Release Pipeline"
      ],
      architectureLayers: [
        { layer: "Mobile Client", detail: "Responsive native/cross-platform UI with 60fps navigation" },
        { layer: "Local Storage", detail: isOffline ? "SQLite/Room offline queue with retry sync" : "Secure token & session cache" },
        { layer: "API Gateway", detail: "Authenticated JSON endpoints with payload compression" },
        { layer: "Release Ops", detail: "Automated TestFlight / Play Internal Track builds" }
      ],
      developmentPhases: standardPhases,
      preliminaryTimeline: needsBackend || isSeparateNative ? "8 – 12 Weeks (Preliminary)" : "5 – 8 Weeks (Preliminary)",
      estimatedComplexity: needsBackend || isOffline || isSeparateNative ? "Enterprise" : "Moderate",
      complexityRationale:
        needsBackend || isOffline
          ? "Includes backend API engineering or offline synchronization logic alongside mobile builds."
          : "Focused mobile UI client connecting to existing APIs.",
      disclaimer,
      formTechTags: isNativeAndroid
        ? ["Android (Kotlin)", "Node.js / TypeScript"]
        : isNativeIos
        ? ["iOS (Swift / SwiftUI)", "Node.js / TypeScript"]
        : ["Flutter", "React Native", "Node.js / TypeScript"],
      architecturePriorities: ["Mobile App & Offline Sync", "API, CRM & Webhook Integrations"],
      platformLabel: "Brand New / Greenfield Build"
    };
  }

  if (domain === "crm") {
    const isSalesforce = (answers.crm_type || "").toLowerCase().includes("salesforce") || (answers.crm_type || "").toLowerCase().includes("lwc");
    const isHighVol = (answers.crm_integrations || "").toLowerCase().includes("event");

    return {
      domain,
      domainLabel,
      mappedService: "Salesforce CRM Engineering & Sync",
      projectTitle: isSalesforce ? "Salesforce CRM Architecture & Integration Hub" : "Custom Enterprise CRM & Pipeline System",
      requirementBrief: `Deliver ${(answers.crm_type || "a tailored CRM platform").toLowerCase()} integrating ${(answers.crm_integrations || "core sales and billing channels").toLowerCase()} to solve ${(answers.crm_priority || "lead routing and reporting workflows").toLowerCase()}.${briefSuffix}`,
      recommendedSolution: isSalesforce
        ? "Implement bulkified Apex triggers, custom Lightning Web Components (LWC), and decoupled webhook/CDC queues so CRM automation never breaches governor limits during traffic spikes."
        : "Build a custom Next.js + PostgreSQL CRM workspace with role-based permissions, pipeline stage automation, and idempotent webhooks for billing and web lead capture.",
      techStack: {
        frontend: isSalesforce ? "Salesforce LWC + Next.js Customer Portal" : "Next.js 16 / React / Tailwind CSS",
        backend: isSalesforce ? "Bulkified Apex + Node.js Integration Bridge" : "Node.js / TypeScript Workflow API",
        database: isSalesforce ? "Salesforce Objects + PostgreSQL Sync Store" : "PostgreSQL",
        infrastructure: isSalesforce ? "Salesforce DX CI + AWS Serverless Workers" : "AWS ECS / Vercel + Redis Queues",
        integrations: [
          "Web Lead Deduplication & Routing",
          "Stripe / ERP Billing Sync",
          isHighVol ? "CDC / Webhook Retry Queues" : "Slack & Email Activity Logging"
        ]
      },
      keyModules: [
        "Lead Capture & Deduplication Engine",
        "Custom Pipeline, Account & Deal Views",
        "Role-Based Permissions & Audit Trail",
        "Automated Quoting & Task Triggers",
        "Bi-Directional Billing / ERP Sync"
      ],
      architectureLayers: [
        { layer: "Workspace UI", detail: "Fast pipeline tables, search & deal detail views" },
        { layer: "Sync Middleware", detail: "Queued, idempotent webhooks avoiding API limits" },
        { layer: "Core CRM Data", detail: "Normalized Account, Contact, Deal & Activity schema" },
        { layer: "Governance", detail: "Field-level RBAC, audit logs & automated alerts" }
      ],
      developmentPhases: standardPhases,
      preliminaryTimeline: isHighVol ? "6 – 10 Weeks (Preliminary)" : "4 – 8 Weeks (Preliminary)",
      estimatedComplexity: isHighVol ? "Enterprise" : "Moderate",
      complexityRationale: "Combines multi-object CRM workflows with reliable external API synchronization.",
      disclaimer,
      formTechTags: isSalesforce
        ? ["Salesforce (Apex / LWC)", "Node.js / TypeScript", "GraphQL / REST APIs"]
        : ["Next.js / React", "Node.js / TypeScript", "PostgreSQL / Supabase"],
      architecturePriorities: ["API, CRM & Webhook Integrations", "Security & Privacy Hardening"],
      platformLabel: isSalesforce ? "Salesforce Org (Existing / Migration)" : "Brand New / Greenfield Build"
    };
  }

  if (domain === "ai") {
    const isRag = (answers.ai_purpose || "").toLowerCase().includes("knowledge");
    return {
      domain,
      domainLabel,
      mappedService: "High-Performance Website (Next.js)",
      projectTitle: isRag ? "Grounded RAG Knowledge & Search Platform" : "AI Website Assistant & Lead Qualification System",
      requirementBrief: `Build an AI-powered assistant focused on ${(answers.ai_purpose || "customer support and lead capture").toLowerCase()}, grounded in ${(answers.ai_sources || "your website and documentation").toLowerCase()} with ${(answers.ai_guardrails || "source citations and rate limiting").toLowerCase()}.${briefSuffix}`,
      recommendedSolution:
        "Implement a server-side Retrieval-Augmented Generation (RAG) pipeline using PostgreSQL pgvector embeddings, strict system-prompt grounding, streaming responses, and seamless CRM lead/support handoff—keeping all API keys strictly server-side.",
      techStack: {
        frontend: "Next.js 16 / React Streaming Chat UI",
        backend: "Node.js / TypeScript Server Actions & API Routes",
        database: "PostgreSQL + pgvector Embeddings",
        infrastructure: "Edge Rate Limiting (Redis) + Automated Doc Indexing",
        integrations: [
          "Server-Side LLM Provider API (Gemini / OpenAI)",
          "Automated Content Ingestion Pipeline",
          "CRM / Support Ticket Handoff Webhook"
        ]
      },
      keyModules: [
        "Document Chunking & Embedding Sync",
        "Grounded RAG Retrieval with Citations",
        "Streaming Conversational UI Widget",
        "IP Rate Limiting & Prompt Guardrails",
        "Human Handoff & Lead Capture Sync"
      ],
      architectureLayers: [
        { layer: "Widget UI", detail: "Accessible streaming chat drawer matching site tokens" },
        { layer: "Orchestration API", detail: "Server-side retrieval, citation checks & rate caps" },
        { layer: "Vector Store", detail: "PostgreSQL pgvector hybrid semantic + keyword index" },
        { layer: "Handoff & Analytics", detail: "CRM lead escalation & unanswered-query logs" }
      ],
      developmentPhases: standardPhases,
      preliminaryTimeline: "4 – 6 Weeks (Preliminary)",
      estimatedComplexity: "Moderate",
      complexityRationale: "Requires grounded retrieval indexing, streaming APIs, and abuse/cost rate limiting.",
      disclaimer,
      formTechTags: ["Next.js / React", "Node.js / TypeScript", "PostgreSQL / Supabase", "GraphQL / REST APIs"],
      architecturePriorities: ["API, CRM & Webhook Integrations", "Security & Privacy Hardening"],
      platformLabel: "Next.js / React Web App"
    };
  }

  if (domain === "automation") {
    const isExtension = (answers.auto_scope || "").toLowerCase().includes("extension");
    return {
      domain,
      domainLabel,
      mappedService: isExtension ? "Custom Plugins & Browser Extensions" : "High-Performance Website (Next.js)",
      projectTitle: isExtension ? "Custom Browser Extension & Workflow Bridge" : "Operations Automation & Integration Hub",
      requirementBrief: `Automate ${(answers.auto_scope || "core business operations").toLowerCase()} across ${(answers.auto_systems || "your existing SaaS tools and databases").toLowerCase()} with ${(answers.auto_reliability || "reliable retries and audit logging").toLowerCase()}.${briefSuffix}`,
      recommendedSolution:
        "Replace brittle manual spreadsheets and point-to-point scripts with an event-driven TypeScript orchestration service featuring idempotency keys, dead-letter retries, and an internal operations console.",
      techStack: {
        frontend: isExtension ? "Chrome Manifest V3 / React Extension UI" : "Next.js 16 Internal Operations Dashboard",
        backend: "Node.js / TypeScript Event Workers & Cron Jobs",
        database: "PostgreSQL Job Ledger + Redis Queue",
        infrastructure: "AWS Lambda / ECS Workers + Slack Alerting",
        integrations: [
          "Signed Webhook Receivers (HMAC)",
          "CRM, Billing & Spreadsheet Connectors",
          "Automated Failure Alerts & Audit Trail"
        ]
      },
      keyModules: [
        "Webhook Ingestion & Signature Verification",
        "Idempotent Retry & Dead-Letter Queue",
        "Approval & Exception Review Console",
        "Scheduled Sync & Reconciliation Jobs",
        "Slack / Email Operational Alerts"
      ],
      architectureLayers: [
        { layer: "Trigger Layer", detail: "Webhooks, form events & scheduled cron dispatchers" },
        { layer: "Queue & Workers", detail: "Idempotent TypeScript workers with exponential backoff" },
        { layer: "Audit Ledger", detail: "PostgreSQL job history for instant replay & debugging" },
        { layer: "Ops Console", detail: "Human-in-the-loop approvals & exception handling" }
      ],
      developmentPhases: standardPhases,
      preliminaryTimeline: "3 – 6 Weeks (Preliminary)",
      estimatedComplexity: "Focused",
      complexityRationale: "Targeted workflow connectors, queue reliability, and an internal ops view.",
      disclaimer,
      formTechTags: ["Node.js / TypeScript", "PostgreSQL / Supabase", "GraphQL / REST APIs"],
      architecturePriorities: ["API, CRM & Webhook Integrations", "Security & Privacy Hardening"],
      platformLabel: "Other / Custom Infrastructure"
    };
  }

  // Default: Web Platform & Technical SEO
  const isSeoRescue = (answers.web_type || "").toLowerCase().includes("seo");
  const isLegacy = (answers.web_stage || "").toLowerCase().includes("wordpress");

  return {
    domain: "web",
    domainLabel,
    mappedService: isSeoRescue ? "Technical SEO & Speed Optimization" : "High-Performance Website (Next.js)",
    projectTitle: isSeoRescue
      ? "Next.js Performance & Technical SEO Architecture"
      : isLegacy
      ? "Legacy Web Modernization to Next.js Platform"
      : "Custom Next.js Web Application & Portal",
    requirementBrief: `Architect ${(answers.web_type || "a modern web platform").toLowerCase()} starting from ${(answers.web_stage || "a greenfield build").toLowerCase()}, prioritized around ${(answers.web_priorities || "Core Web Vitals, security, and scalability").toLowerCase()}.${briefSuffix}`,
    recommendedSolution:
      "Deliver a TypeScript-strict Next.js 16 App Router architecture with server-rendered routes, clean canonical/schema metadata, sub-second asset delivery, and modular backend APIs owned 100% in your Git repository.",
    techStack: {
      frontend: "Next.js 16 / React / Tailwind CSS",
      backend: "Node.js / TypeScript Server Components & APIs",
      database: "PostgreSQL / Supabase",
      infrastructure: "Vercel / AWS CloudFront + CI Checks",
      integrations: [
        "Structured Data (JSON-LD) & Sitemaps",
        "CRM Lead & Analytics Tracking",
        "CSP Security Headers & Automated Audits"
      ]
    },
    keyModules: [
      "Responsive Design System & Landing Pages",
      "Technical SEO Routing & JSON-LD Schema",
      "Lead Capture & CRM Webhook Pipeline",
      "Auth / CMS or Portal Role Permissions",
      "Core Web Vitals & CI Quality Gate"
    ],
    architectureLayers: [
      { layer: "App Router UI", detail: "Static/ISR pages with zero layout shift & crisp typography" },
      { layer: "API & Auth", detail: "Validated Server Actions, rate limiting & clean redirects" },
      { layer: "Data Store", detail: "Typed PostgreSQL schema or headless CMS integration" },
      { layer: "CI/CD & SEO", detail: "Automated link audit, typechecks & Lighthouse budgets" }
    ],
    developmentPhases: standardPhases,
    preliminaryTimeline: isSeoRescue ? "2 – 4 Weeks (Preliminary)" : "4 – 7 Weeks (Preliminary)",
    estimatedComplexity: isSeoRescue ? "Focused" : "Moderate",
    complexityRationale: isSeoRescue
      ? "Focused remediation of rendering, canonicals, and Core Web Vitals."
      : "Full-stack Next.js platform with database, integrations, and SEO foundation.",
    disclaimer,
    formTechTags: ["Next.js / React", "Node.js / TypeScript", "Tailwind CSS", "PostgreSQL / Supabase"],
    architecturePriorities: ["Core Web Vitals & Performance", "Technical SEO & Accessibility"],
    platformLabel: isLegacy ? "WordPress / Legacy PHP" : "Next.js / React Web App"
  };
}

export function formatBlueprintDetails(
  prompt: string,
  blueprint: ProjectBlueprint,
  questions: AdaptiveQuestion[],
  answers: Record<string, string>,
  extraNotes: string
): string {
  const qaLines = questions
    .map((q) => `- ${q.question} ${answers[q.id] || "Not specified"}`)
    .join("\n");

  const fullSummary = [
    `CLIENT REQUIREMENT:\n${prompt.trim()}`,
    extraNotes.trim() ? `ADDITIONAL NOTES:\n${extraNotes.trim()}` : "",
    `ADAPTIVE DISCOVERY ANSWERS:\n${qaLines}`,
    `PRELIMINARY BLUEPRINT (${blueprint.projectTitle}):`,
    `- Complexity: ${blueprint.estimatedComplexity} | Timeline: ${blueprint.preliminaryTimeline}`,
    `- Stack: ${blueprint.techStack.frontend} | ${blueprint.techStack.backend} | ${blueprint.techStack.database}`,
    `- Key Modules: ${blueprint.keyModules.join(", ")}`
  ]
    .filter(Boolean)
    .join("\n\n");

  return fullSummary.slice(0, 3900);
}
