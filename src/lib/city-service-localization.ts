import type { CityProfile } from "./cities";
import type { CityServiceConfig, CityServiceSlug } from "./city-services-data";

export interface LocalizedPoint {
  title: string;
  desc: string;
}

export interface LocalizedDeliverable {
  title: string;
  desc: string;
  iconName: string;
}

export interface LocalizedProcessStep {
  step: string;
  title: string;
  desc: string;
}

export interface LocalizedFaq {
  question: string;
  answer: string;
}

export interface CustomDeepDiveSection {
  eyebrow: string;
  heading: string;
  paragraphs: string[];
  bullets: { title: string; detail: string }[];
}

export interface CityServiceOverride {
  seoShortTitle?: string;
  displayTitle?: string;
  metaTitle?: string;
  metaDescription?: string;
  customSection: CustomDeepDiveSection;
  extraFaqs?: LocalizedFaq[];
}

export interface CityServiceLocalizedBundle {
  heroLead: string;
  problemSectionTitle: string;
  deliverablesIntro: string;
  processIntro: string;
  bottomCtaTitle: string;
  bottomCtaBody: string;
  problemPoints: LocalizedPoint[];
  deliverables: LocalizedDeliverable[];
  processSteps: LocalizedProcessStep[];
  regionalDeepDive: CustomDeepDiveSection;
  localizedFaqs: LocalizedFaq[];
  override?: CityServiceOverride;
}

function hashSeed(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function pick<T>(items: T[], seed: number, offset = 0): T {
  return items[(seed + offset) % items.length];
}

export const CITY_SERVICE_OVERRIDES: Record<string, CityServiceOverride> = {
  "austin::devops-consulting": {
    seoShortTitle: "Kubernetes & Cloud DevOps",
    displayTitle: "Kubernetes, Cloud Architecture & DevOps Consulting",
    metaTitle: "Kubernetes & Cloud DevOps in Austin",
    metaDescription:
      "Senior Kubernetes (EKS/GKE), Helm, Terraform IaC, and cloud FinOps engineers for Austin SaaS and AI teams. Daily CT overlap & Day 1 repo access.",
    customSection: {
      eyebrow: "Austin Container Orchestration & FinOps",
      heading: "Kubernetes Consulting in Austin",
      paragraphs: [
        "Fast-scaling software companies across Silicon Hills, The Domain, and Downtown Austin frequently outgrow single-instance containers and brittle manual cloud scripts. Our Kubernetes consulting practice designs production Amazon EKS and Google Kubernetes Engine (GKE) clusters built around predictable scaling, zero-downtime rollouts, and strict namespace isolation.",
        "We package application workloads in versioned Helm charts and Kustomize overlays paired with GitOps delivery pipelines, Horizontal Pod Autoscaling (HPA), and KEDA event-driven autoscalers. Workloads absorb traffic bursts during product launches and enterprise onboarding waves without over-provisioning expensive GPU or compute nodes.",
        "To eliminate runaway AWS and GCP bills, our Austin cloud engineers configure Karpenter node consolidation, Spot instance fallbacks for stateless workers, PodDisruptionBudgets for safe rolling upgrades, and Prometheus/Grafana FinOps dashboards that surface per-namespace unit economics."
      ],
      bullets: [
        {
          title: "Production Amazon EKS & Google GKE Blueprints",
          detail:
            "Multi-AZ control planes, IRSA/Workload Identity least-privilege IAM, private VPC subnets, and automated cluster-version upgrade runbooks."
        },
        {
          title: "Helm Charts & GitOps CI/CD Pipelines",
          detail:
            "Standardized Helm templates, canary/blue-green ArgoCD or GitHub Actions rollouts, and automated container vulnerability scanning before promotion."
        },
        {
          title: "KEDA / HPA Autoscaling & FinOps Cost Control",
          detail:
            "Workload right-sizing, Karpenter bin-packing, and resource quotas cutting idle Austin SaaS cluster spend while protecting p99 API latency."
        }
      ]
    },
    extraFaqs: [
      {
        question: "Do you support Amazon EKS, Google GKE, and Helm migrations for Austin startups?",
        answer:
          "Yes. We migrate Docker Compose, ECS, and legacy VM workloads onto production Amazon EKS or Google GKE clusters using versioned Helm charts, Terraform modules, and zero-downtime blue/green traffic cutovers."
      }
    ]
  },
  "houston::android-app-development": {
    seoShortTitle: "Android App Development",
    displayTitle: "Native Android App Development in Houston",
    metaTitle: "Android App Development in Houston",
    metaDescription:
      "Kotlin & Jetpack Compose Android apps for Houston energy, Texas Medical Center healthcare & Port logistics teams. Offline sync, BLE & Day 1 repo access.",
    customSection: {
      eyebrow: "Houston Field, Medical & Maritime Mobile Engineering",
      heading: "Houston Industrial, Medical & Logistics Android Engineering",
      paragraphs: [
        "Houston Android deployments operate in demanding physical environments—from West Houston Energy Corridor field sites with intermittent cellular coverage to high-security clinical workflows around the Texas Medical Center and barcode-driven freight terminals near the Port of Houston.",
        "Our Android engineers build native Kotlin and Jetpack Compose applications backed by Room SQLite WAL persistence, WorkManager exponential retry queues, and Bluetooth Low Energy (BLE) sensor pairing. Field crews capture inspection photos, valve telemetry, and digital sign-offs completely offline and synchronize conflict-free deltas once connectivity returns.",
        "For healthcare and enterprise logistics operators across Greater Houston, we implement Android Keystore hardware-backed encryption, biometric session locks, ruggedized Zebra/Honeywell scanner SDK bindings, and Google Play Enterprise managed distribution."
      ],
      bullets: [
        {
          title: "Energy & Field-Service Offline SQLite Sync",
          detail:
            "Room local persistence, background WorkManager synchronization, GPS breadcrumbs, and BLE diagnostic sensor pairing for low-connectivity sites."
        },
        {
          title: "Texas Medical Center Clinical Security",
          detail:
            "Hardware-backed Android Keystore encryption, session timeouts, audit trails, and role-based access engineered with your compliance team."
        },
        {
          title: "Port of Houston & Freight Dispatch Hardware",
          detail:
            "Native camera/Zebra barcode scanning, manifest verification, and real-time dispatch alerts tuned for ruggedized warehouse Android fleets."
        }
      ]
    },
    extraFaqs: [
      {
        question: "Can you build offline-first Android field apps for Houston energy and logistics crews?",
        answer:
          "Yes. We use Kotlin, Room SQLite with WAL mode, and Android WorkManager to store inspections, signatures, and telemetry locally during dead-zone field operations and sync automatically when network connectivity returns."
      }
    ]
  },
  "austin::salesforce-consulting": {
    seoShortTitle: "Salesforce Consulting",
    displayTitle: "Salesforce Consulting & RevOps Engineering in Austin",
    metaTitle: "Salesforce Consulting in Austin, TX",
    metaDescription:
      "Senior Salesforce architects for Austin SaaS & hardware teams. Bulkified Apex, LWC, CPQ quoting, and CDC/Kafka sync on Central Time overlap.",
    customSection: {
      eyebrow: "Silicon Hills PLG & Enterprise CRM Architecture",
      heading: "Salesforce Architecture Built for Austin Growth Teams",
      paragraphs: [
        "Austin B2B SaaS and hardware teams across Silicon Hills and Downtown Austin frequently hit a ceiling when self-serve signups collide with enterprise CPQ quoting, usage-based billing, and multi-org CRM synchronization.",
        "We re-architect brittle Process Builder chains and unbulkified Apex triggers into modular Flow orchestration, high-speed Lightning Web Components (LWC), and Change Data Capture (CDC) pipelines that keep product telemetry and NetSuite/Stripe billing synchronized without governor limit failures."
      ],
      bullets: [
        {
          title: "Product-Led Growth (PLG) to Sales-Assisted Sync",
          detail:
            "Event-driven CDC and Platform Event queues streaming usage telemetry into Lead/Account scoring without exhausting daily REST limits."
        },
        {
          title: "CPQ & Enterprise Quoting Speed",
          detail:
            "Custom LWC quote configurators replacing sluggish Visualforce pages so Austin account executives close complex multi-year contracts faster."
        }
      ]
    }
  },
  "austin::cross-platform-app-development": {
    seoShortTitle: "Cross-Platform Apps",
    displayTitle: "Cross-Platform App Development in Austin",
    metaTitle: "Cross-Platform App Development Austin",
    metaDescription:
      "Flutter & React Native engineers building 60fps iOS and Android apps for Austin startups & product teams. Offline sync & Day 1 repo access.",
    customSection: {
      eyebrow: "Unified iOS & Android Product Delivery in Austin",
      heading: "Flutter & React Native Engineering for Austin Launches",
      paragraphs: [
        "Austin product teams launching across consumer health, fintech, and connected hardware need both iOS and Android shipping on unified sprint schedules rather than maintaining two divergent native roadmaps.",
        "Our engineers build shared Flutter and React Native TypeScript codebases with native platform channels for Apple HealthKit, BLE wearables, offline SQLite queues, and smooth 60fps animations."
      ],
      bullets: [
        {
          title: "Single Codebase, Native Platform Bridges",
          detail:
            "Shared business logic and design tokens paired with Swift/Kotlin native modules for BLE hardware, push notifications, and biometrics."
        },
        {
          title: "App Store & Google Play Release Governance",
          detail:
            "Automated Fastlane / GitHub Actions beta tracks to TestFlight and Play Internal Testing at every two-week sprint milestone."
        }
      ]
    }
  },
  "austin::android-app-development": {
    seoShortTitle: "Android App Development",
    displayTitle: "Native Android App Development in Austin",
    metaTitle: "Android App Development in Austin, TX",
    metaDescription:
      "Native Kotlin & Jetpack Compose Android developers for Austin startups, IoT hardware, and SaaS teams. Daily Central Time overlap & Day 1 repo access.",
    customSection: {
      eyebrow: "Austin Native Kotlin & Hardware Mobile Engineering",
      heading: "Jetpack Compose & Offline-First Android in Austin",
      paragraphs: [
        "From Silicon Hills IoT wearables to field-operations tablets across Central Texas, native Kotlin and Jetpack Compose give Austin teams deterministic hardware access, low battery drain, and smooth 120Hz responsiveness.",
        "We pair declarative Compose UI with Hilt dependency injection, Room local-first persistence, and baseline startup profile optimization so apps launch cleanly across consumer and enterprise Android devices."
      ],
      bullets: [
        {
          title: "BLE & Connected Hardware Telemetry",
          detail:
            "Reliable Bluetooth GATT scanning, firmware OTA triggers, and background foreground-service health monitors for Austin hardware startups."
        },
        {
          title: "Baseline Profiles & Startup Optimization",
          detail:
            "Ahead-of-time ART compilation profiles eliminating first-frame jank and accelerating cold app startup times."
        }
      ]
    }
  },
  "chicago::seo-technical-seo": {
    seoShortTitle: "Technical SEO Agency",
    displayTitle: "Technical SEO & Search Architecture in Chicago",
    metaTitle: "Technical SEO Consulting in Chicago",
    metaDescription:
      "Crawl budget optimization, JSON-LD schema & Core Web Vitals engineering for Chicago B2B, manufacturing & SaaS sites. Code-level implementation.",
    customSection: {
      eyebrow: "Chicago B2B Catalog & Enterprise Search Engineering",
      heading: "Code-Level Technical SEO for Chicago Organizations",
      paragraphs: [
        "Chicago B2B manufacturers, distributors, logistics providers, and SaaS companies across the Loop and Fulton Market often lose organic visibility to parameterized catalog traps, client-side JavaScript rendering delays, and broken canonical chains across multi-thousand-SKU architectures.",
        "Unlike marketing vendors that stop at audit spreadsheets, our engineers fix Next.js, Shopify, and legacy routing directly inside your codebase—optimizing server rendering, automated XML sitemaps, Organization/Product/FAQ JSON-LD graphs, and mobile Core Web Vitals."
      ],
      bullets: [
        {
          title: "Faceted Catalog & Crawl Budget Governance",
          detail:
            "Canonical consolidation, robots directives, and zero-hop 301 normalization eliminating duplicate parameter index bloat."
        },
        {
          title: "Programmatic Schema & Core Web Vitals",
          detail:
            "Validated JSON-LD structured data paired with LCP < 1.2s and CLS < 0.05 engineering directly in your production templates."
        }
      ]
    }
  },
  "new-york::website-development": {
    seoShortTitle: "Website Development",
    displayTitle: "Next.js & Web Development in New York City",
    metaTitle: "Next.js Web Development in New York",
    metaDescription:
      "Senior Next.js, React & TypeScript engineers serving Manhattan & Brooklyn fintech, media & SaaS teams. Sub-second edge speed & NY SHIELD controls.",
    customSection: {
      eyebrow: "Manhattan & Brooklyn High-Concurrency Web Architecture",
      heading: "Sub-Second Next.js Platforms for New York Enterprises",
      paragraphs: [
        "New York City financial platforms, digital publishers, and B2B SaaS leaders across Midtown, Flatiron, and DUMBO demand sub-second edge rendering, strict CSP/XSS hardening, and reliable Salesforce/CMS pipelines under heavy traffic.",
        "We build App Router architectures using React Server Components, edge caching, strict TypeScript API contracts, and technical controls aligned with NY SHIELD Act and 23 NYCRR 500 governance requirements."
      ],
      bullets: [
        {
          title: "Edge SSR & Headless CMS Composability",
          detail:
            "Next.js 16 Incremental Static Regeneration and Sanity/Contentful previews engineered for fast editorial publishing."
        },
        {
          title: "NY SHIELD & Financial Portal Security",
          detail:
            "Strict Content-Security-Policy headers, RBAC middleware, and automated Playwright regression gates on every pull request."
        }
      ]
    }
  },
  "san-francisco::devops-consulting": {
    seoShortTitle: "Cloud & DevOps Services",
    displayTitle: "Cloud Architecture & DevOps in San Francisco",
    metaTitle: "Cloud & DevOps Consulting San Francisco",
    metaDescription:
      "Terraform IaC, Kubernetes (EKS/GKE), multi-region AWS/GCP & CI/CD automation for San Francisco AI & SaaS engineering teams.",
    customSection: {
      eyebrow: "Bay Area Multi-Region Cloud & AI Infrastructure",
      heading: "Terraform, Kubernetes & CI/CD for San Francisco Teams",
      paragraphs: [
        "San Francisco AI startups and enterprise SaaS teams across SOMA and the Financial District need reproducible cloud infrastructure that scales GPU/worker workloads cleanly without configuration drift or runaway AWS/GCP spend.",
        "We deliver modular Terraform IaC, multi-AZ EKS/GKE clusters, GitHub Actions canary pipelines, and Prometheus/Grafana observability in your own cloud accounts."
      ],
      bullets: [
        {
          title: "Zero-Drift Terraform & Multi-Region VPCs",
          detail:
            "Least-privilege IAM, private service networking, and automated state locking across staging and production."
        },
        {
          title: "High-Velocity CI/CD & Cost Governance",
          detail:
            "Automated container builds, preview environments per PR, and right-sized compute pools keeping cloud burn predictable."
        }
      ]
    }
  }
};

interface DomainTemplate {
  stackFocus: string;
  bottleneckThemes: [string, string, string];
  deliverableThemes: [string, string, string, string];
  processAngles: [string, string, string, string, string];
  architectureNarrative: (city: CityProfile) => string;
}

const DOMAIN_TEMPLATES: Record<CityServiceSlug, DomainTemplate> = {
  "website-development": {
    stackFocus: "Next.js App Router, React 19, TypeScript, PostgreSQL & Headless CMS",
    bottleneckThemes: [
      "Monolithic CMS & Slow Hydration Latency",
      "Fragile Lead Intake & CRM Webhook Drops",
      "Accessibility, Security Headers & SEO Gaps"
    ],
    deliverableThemes: [
      "Edge-Cached Next.js App Router Platform",
      "Strict TypeScript APIs & Database Layer",
      "Editorial Headless CMS & Preview Workflows",
      "Automated Core Web Vitals & Playwright QA"
    ],
    processAngles: [
      "Information Architecture & CWV Baseline Audit",
      "Component Design Tokens & API Contract Spec",
      "App Router, SSR & CMS Sprint Implementation",
      "Security Header, WCAG & Playwright Verification",
      "Production Edge Cutover & Post-Launch Warranty"
    ],
    architectureNarrative: (c) =>
      `Web platforms serving ${c.name} organizations across ${c.corridors[0]} and ${c.corridors[1] || c.corridors[0]} must stay responsive during ${c.sectors[0]} demand spikes while preserving clean editorial workflows for ${c.sectors[1] || c.sectors[0]} teams.`
  },
  "shopify-bigcommerce-development": {
    stackFocus: "Shopify OS 2.0, Hydrogen, Checkout Extensibility, BigCommerce MSF & ERP Sync",
    bottleneckThemes: [
      "Bloated Commercial Themes Hurting Mobile Conversion",
      "ERP, Warehouse & Inventory Sync Latency",
      "Fragmented Checkout Extensions & Tracking Pixels"
    ],
    deliverableThemes: [
      "Bespoke Shopify OS 2.0 / BigCommerce Theme",
      "Real-Time ERP, PIM & Inventory Webhooks",
      "Checkout Extensibility & B2B Pricing Logic",
      "Edge Asset Optimization & Analytics Hygiene"
    ],
    processAngles: [
      "Storefront Speed, App Bloat & ERP Audit",
      "Figma Merchandising Blocks & Catalog Modeling",
      "Liquid OS 2.0 / Hydrogen & Webhook Engineering",
      "Flash-Sale Load Testing & 301 Redirect QA",
      "Zero-Downtime Launch & Campaign Support"
    ],
    architectureNarrative: (c) =>
      `Retail and B2B commerce brands operating around ${c.corridors[0]} and ${c.corridors[1] || c.corridors[0]} need fast mobile product discovery, resilient inventory synchronization across ${c.sectors[0]} catalogs, and privacy-compliant checkout tracking.`
  },
  "salesforce-consulting": {
    stackFocus: "Salesforce Apex, Lightning Web Components (LWC), Flows, CDC & MuleSoft/REST",
    bottleneckThemes: [
      "Apex CPU Timeouts & Unbulkified Automation",
      "Slow Visualforce Screens Slowing Revenue Teams",
      "Out-of-Sync ERP, Billing & Web Lead Data"
    ],
    deliverableThemes: [
      "Bulkified Apex Trigger & Flow Framework",
      "Modern Lightning Web Component (LWC) Workspaces",
      "CDC / Platform Event Asynchronous Sync Bridges",
      "SFDX Git CI/CD & Sandbox Release Governance"
    ],
    processAngles: [
      "Org Schema, Governor Limits & Flow Audit",
      "Data Model & Async Event Architecture Blueprint",
      "Sandbox LWC & Bulkified Apex Development",
      "UAT Sign-Off & >= 85% Test Coverage Gate",
      "Production Cutover & Ongoing CRM Stewardship"
    ],
    architectureNarrative: (c) =>
      `Revenue and service organizations in ${c.name} spanning ${c.sectors[0]} and ${c.sectors[1] || c.sectors[0]} depend on predictable Salesforce quoting, deduplicated intake from web forms, and audit-ready permission models across ${c.corridors[0]}.`
  },
  "ios-app-development": {
    stackFocus: "Swift 6, SwiftUI, CoreData / SwiftData, HealthKit, BLE & APNs",
    bottleneckThemes: [
      "Main-Thread UI Jank & Memory Pressure",
      "Unreliable Offline Caching in Mobile Sessions",
      "App Store Review & Privacy Manifest Friction"
    ],
    deliverableThemes: [
      "Native Swift 6 & SwiftUI Application",
      "Actor-Isolated Concurrency & Local Persistence",
      "Biometric Auth, Keychain & Push Workflows",
      "TestFlight CI/CD & App Store Release Package"
    ],
    processAngles: [
      "iOS UX Flows & Device Capability Architecture",
      "SwiftUI Prototype & Data Synchronization Spec",
      "Native Feature Sprints & TestFlight Previews",
      "Instruments Profiling & Privacy Manifest QA",
      "App Store Submission & Version Maintenance"
    ],
    architectureNarrative: (c) =>
      `Apple mobile users across ${c.name}—from ${c.corridors[0]} executives to ${c.sectors[0]} field and consumer teams—expect instant cold launches, Keychain-secured authentication, and uninterrupted offline persistence.`
  },
  "android-app-development": {
    stackFocus: "Kotlin, Jetpack Compose, Room SQLite, WorkManager, BLE & Play Integrity",
    bottleneckThemes: [
      "Hardware Fragmentation & Frame Drops",
      "Field Connectivity Drops & Battery Drain",
      "Target SDK & Google Play Compliance Risks"
    ],
    deliverableThemes: [
      "Declarative Jetpack Compose Android App",
      "Offline-First Room SQLite & WorkManager Sync",
      "Hardware Keystore, BLE & Scanner Integrations",
      "Automated Play Internal Track & Baseline Profiles"
    ],
    processAngles: [
      "Device Matrix, Offline State & Hardware Audit",
      "Material You UI & Local Schema Architecture",
      "Kotlin Compose Sprints & Play Internal Builds",
      "Macrobenchmark, Crash-Free & Security QA",
      "Google Play Release & SDK Maintenance"
    ],
    architectureNarrative: (c) =>
      `Enterprise and consumer Android deployments across ${c.name} and ${c.corridors[0]} demand consistent performance across diverse OEM devices, resilient local SQLite sync for ${c.sectors[0]} workflows, and strict Google Play policy readiness.`
  },
  "cross-platform-app-development": {
    stackFocus: "Flutter / Dart, React Native, TypeScript, Native Swift/Kotlin Bridges & SQLite",
    bottleneckThemes: [
      "Duplicated Cost of Two Separate Native Apps",
      "JS Bridge Stutter on Complex Lists & Maps",
      "Inconsistent Native Camera, BLE & Push Behavior"
    ],
    deliverableThemes: [
      "Unified iOS & Android Flutter / React Native App",
      "Custom Native Swift & Kotlin Platform Channels",
      "Offline SQLite Sync & Conflict Resolution",
      "Dual-Store Fastlane & CI Release Automation"
    ],
    processAngles: [
      "Platform Parity & Native Bridge Feasibility Audit",
      "Shared Design System & State Store Blueprint",
      "Bi-Weekly TestFlight & Play Beta Sprint Builds",
      "60fps Device Profiling & Store Compliance QA",
      "Simultaneous iOS/Android Launch & Retainers"
    ],
    architectureNarrative: (c) =>
      `Multi-platform product teams across ${c.corridors[0]} and ${c.corridors[1] || c.corridors[0]} use unified Flutter or React Native engineering to ship ${c.sectors[0]} and ${c.sectors[1] || c.sectors[0]} features simultaneously on iOS and Android without doubling engineering overhead.`
  },
  "ui-ux-design": {
    stackFocus: "Figma Variables, Design Tokens, WCAG 2.2 AA Accessibility & React/Tailwind",
    bottleneckThemes: [
      "Inconsistent UI Patterns Across Product Teams",
      "High Drop-Offs in Complex Onboarding & Dashboards",
      "Design-to-Code Drift & Accessibility Gaps"
    ],
    deliverableThemes: [
      "Tokenized Figma Component System",
      "Interactive Multi-Breakpoint Prototypes",
      "WCAG 2.2 AA Contrast & Keyboard Audit",
      "Production-Ready Tailwind / React Code Specs"
    ],
    processAngles: [
      "UX Heuristic, Funnel & Accessibility Audit",
      "Information Architecture & Wireframe Flows",
      "Figma Design Tokens & Component Library Build",
      "Interactive Stakeholder Testing & Handoff Specs",
      "Design-QA Pairing During Engineering Sprints"
    ],
    architectureNarrative: (c) =>
      `Design systems for ${c.name} teams in ${c.sectors[0]} and ${c.sectors[1] || c.sectors[0]} bridge Figma variables directly to production React tokens so teams across ${c.corridors[0]} ship accessible, consistent interfaces twice as fast.`
  },
  "plugins-extensions-development": {
    stackFocus: "Chromium Manifest V3, TypeScript, Service Workers, declarativeNetRequest & Serverless APIs",
    bottleneckThemes: [
      "Manifest V2 Deprecation & Extension Shutdowns",
      "Manual Copy-Paste Workflows Across Portals",
      "Fragile Webhook Integrations & CSP Rejections"
    ],
    deliverableThemes: [
      "Manifest V3 Chrome & Microsoft Edge Extension",
      "Private Enterprise App / Shopify Extension",
      "Rate-Limited Webhook & OAuth2 Middleware",
      "Automated Chrome Web Store CI Submissions"
    ],
    processAngles: [
      "Permissions Minimization & CSP Security Audit",
      "Popup UI, Content Script & Worker Blueprint",
      "MV3 Service Worker & Token Vault Implementation",
      "Chrome Web Store Policy & XSS Verification",
      "Private Workspace Rollout & Browser Beta QA"
    ],
    architectureNarrative: (c) =>
      `Internal operations and SaaS teams across ${c.name} in ${c.sectors[0]} eliminate manual tab-switching across ${c.corridors[0]} workflows with least-privilege Manifest V3 extensions, Shopify private apps, and authenticated webhook relays.`
  },
  "seo-technical-seo": {
    stackFocus: "Next.js SSR/ISR, JSON-LD Knowledge Graphs, Core Web Vitals & Search Console Diagnostics",
    bottleneckThemes: [
      "Client-Side Rendering Blocking Search Crawlers",
      "Canonical Desyncs & Parameterized Crawl Waste",
      "Failing Mobile LCP, CLS & INP Thresholds"
    ],
    deliverableThemes: [
      "Code-Level Crawlability & Canonical Remediation",
      "Programmatic Service, FAQ & Article JSON-LD",
      "Core Web Vitals Latency & Layout Tuning",
      "Commercial Topic Cluster & Internal Link Graph"
    ],
    processAngles: [
      "Full Log-File, Crawler & Search Console Audit",
      "Commercial Keyword Gap & IA Restructuring",
      "Repository Metadata, Canonicals & Schema Build",
      "Mobile CWV Regression Testing & Sitemap QA",
      "Continuous Indexing & Visibility Monitoring"
    ],
    architectureNarrative: (c) =>
      `Commercial search visibility in ${c.name}'s competitive ${c.sectors[0]} and ${c.sectors[1] || c.sectors[0]} markets requires clean server-rendered HTML, non-duplicated canonical graphs, and structured JSON-LD shipped directly inside production codebases.`
  },
  "devops-consulting": {
    stackFocus: "AWS, Microsoft Azure, GCP, Terraform IaC, Docker, Kubernetes & GitHub Actions",
    bottleneckThemes: [
      "Configuration Drift & Manual Deployment Outages",
      "Over-Provisioned Cloud Instances & Egress Waste",
      "Single-AZ Downtime & Unverified Secret Hygiene"
    ],
    deliverableThemes: [
      "Modular Terraform Infrastructure as Code",
      "Containerized Blue/Green GitHub Actions CI/CD",
      "Hardened VPC Networking & Secrets Rotation",
      "Prometheus, Grafana & Cloud Spend Telemetry"
    ],
    processAngles: [
      "Cloud Topology, IAM & FinOps Cost Audit",
      "Terraform Module & Network Segmentation Design",
      "Dockerization & Automated Preview CI/CD",
      "Blue/Green Cutover & Failover Load Verification",
      "Continuous Observability & Cost Right-Sizing"
    ],
    architectureNarrative: (c) =>
      `Engineering teams across ${c.corridors[0]} and ${c.corridors[1] || c.corridors[0]} rely on reproducible Terraform modules, automated container pipelines, and multi-AZ resilience tailored for ${c.sectors[0]} uptime and ${c.stateCode} security governance.`
  }
};

export function buildLocalizedCityServiceContent(
  city: CityProfile,
  config: CityServiceConfig
): CityServiceLocalizedBundle {
  const key = `${city.slug}::${config.slug}`;
  const override = CITY_SERVICE_OVERRIDES[key];
  const domain = DOMAIN_TEMPLATES[config.slug];
  const seed = hashSeed(key);

  const sector0 = city.sectors[0];
  const sector1 = city.sectors[1] || city.sectors[0];
  const sector2 = city.sectors[2] || sector0;
  const corridor0 = city.corridors[0];
  const corridor1 = city.corridors[1] || city.corridors[0];
  const corridorList = city.corridors.join(", ");
  const overlapShort = city.overlapWindow.split("(")[0].trim();

  const heroOpeners = [
    `Across ${city.name} (${corridorList}), engineering and product leads in ${sector0} and ${sector1} rely on resilient ${config.seoShortTitle.toLowerCase()} built for long-term maintainability.`,
    `In ${city.name}'s ${corridor0} and ${corridor1} corridors, ${sector0} and ${sector1} teams partner directly with our senior architects for ${config.keywordModifierLabel.toLowerCase()}.`,
    `Serving ${city.name}, ${city.stateCode} organizations from ${corridor0} to ${corridor1}, we engineer ${config.keywordModifierLabel.toLowerCase()} aligned with ${sector0} velocity and ${city.stateCode} governance.`,
    `Companies scaling ${sector0} and ${sector1} products in ${city.name}, ${city.stateCode} work directly with our senior systems team for dependable ${config.seoShortTitle.toLowerCase()}.`
  ];

  const heroClosers = [
    `Two-week sprint increments match ${city.timezoneLabel} hours, pairing Day 1 repository visibility with IP transfer at final payment.`,
    `Every ${city.shortName} sprint runs on live ${overlapShort} schedules with transparent milestone billing and full repository handover upon final settlement.`,
    `We commit daily into your ${city.shortName} GitHub or GitLab organization during ${city.timezoneLabel} business hours with full IP transfer upon project completion.`
  ];

  const heroLead = `${pick(heroOpeners, seed)} ${city.localSummary} ${pick(heroClosers, seed, 1)}`;

  const problemTitles = [
    `How ${sector0} Teams Outgrow Legacy ${config.seoShortTitle}`,
    `${domain.bottleneckThemes[0]} in ${city.shortName}`,
    `${domain.bottleneckThemes[1]} Across ${corridor0}`,
    `${domain.bottleneckThemes[2]} for ${city.stateCode} Operators`
  ];

  const p1Bodies = [
    `${city.shortName} ${sector0} organizations around ${corridor0} often stall when legacy templates and brittle dependencies slow releases. We migrate bottlenecks onto ${domain.stackFocus}.`,
    `Teams building ${sector0} platforms in ${corridor0} frequently lose engineering cycles to technical debt and sluggish performance. Replacing ad-hoc scripts with ${domain.stackFocus} restores predictable shipping speed.`,
    `Across ${city.name}, ${sector0} leaders in ${corridor0} move away from fragile legacy tooling by standardizing on modular ${domain.stackFocus} built for long-term maintainability.`
  ];
  const p2Bodies = [
    `Growing ${sector1} and ${sector2} teams across ${corridor1} hit integration bottlenecks when web portals, mobile clients, and back-office databases drift out of sync. Asynchronous queues and idempotent retries prevent dropped records.`,
    `Operators in ${corridor1} spanning ${sector1} and ${sector2} need customer interfaces connected cleanly to CRM and ERP databases without manual exports or race conditions.`,
    `When ${sector1} workflows across ${corridor1} rely on disconnected third-party tools, latency and reconciliation gaps multiply; decoupled APIs keep state consistent.`
  ];
  const p3Bodies = [
    `Operating in ${city.stateName} requires technical discipline around performance and governance. ${city.regulatoryContext} Automated security checks and CI telemetry protect every release.`,
    `Meeting ${city.stateCode} customer expectations in ${city.shortName} means pairing sub-second speed with solid data controls: ${city.regulatoryContext}`,
    `For ${city.name} teams handling sensitive ${sector0} records, ${city.regulatoryContext} We enforce those technical safeguards directly inside your CI/CD gates.`
  ];

  const problemPoints: LocalizedPoint[] = [
    {
      title: problemTitles[seed % 2 === 0 ? 1 : 0],
      desc: pick(p1Bodies, seed)
    },
    {
      title: problemTitles[2],
      desc: pick(p2Bodies, seed, 1)
    },
    {
      title: problemTitles[3],
      desc: pick(p3Bodies, seed, 2)
    }
  ];

  const deliverables: LocalizedDeliverable[] = [
    {
      title: `${domain.deliverableThemes[0]} (${city.shortName})`,
      desc: `Architected around ${sector0} traffic patterns in ${city.name} using ${domain.stackFocus} inside clean, vendor-neutral repositories.`,
      iconName: "Code2"
    },
    {
      title: `${sector1} API & Workflow Bridges`,
      desc: `${domain.deliverableThemes[1]} uniting ${corridor0} internal systems, customer portals, and partner APIs reliably.`,
      iconName: "Layers"
    },
    {
      title: `${city.stateCode} Privacy & Security Safeguards`,
      desc: `${domain.deliverableThemes[2]} incorporating ${city.regulatoryContext}`,
      iconName: "ShieldCheck"
    },
    {
      title: `${corridor1} QA, Telemetry & Runbooks`,
      desc: `${domain.deliverableThemes[3]} delivered straight into your ${city.shortName} Git organization with actionable operational docs.`,
      iconName: "Terminal"
    }
  ];

  const step3Pool = [
    `Engineers ship tested pull requests inside your ${city.shortName} repositories every sprint during ${overlapShort} (${city.timezoneLabel}).`,
    `Senior developers implement ${sector0} features in your Git workspace with daily ${city.timezoneLabel} async updates and live ${corridor0} stakeholder reviews.`,
    `We deliver modular TypeScript and ${config.seoShortTitle.toLowerCase()} increments across two-week sprints timed to ${city.name}'s ${overlapShort} window.`
  ];
  const step4Pool = [
    `Automated unit, API contract, and end-to-end Playwright checks validate ${sector1} user journeys toward our 90% coverage goal prior to staging sign-off.`,
    `Every ${city.shortName} release candidate runs through Core Web Vitals profiling, ${city.stateCode} security header checks, and regression suites before demo.`,
    `Staging environments in your cloud account undergo automated integration and load verification so ${corridor1} teams approve real builds, not slide decks.`
  ];
  const step5Pool = [
    `Zero-downtime deployment to your ${city.name} production accounts includes 30 days of defect warranty coverage and optional ongoing SLA retainers.`,
    `Production cutover verifies DNS, observability alerts, and rollback hooks, transitioning smoothly into a 30-day warranty and full IP transfer upon final payment.`,
    `After launch in ${city.shortName}, we back every deployment with 30-day regression warranty coverage and flexible monthly maintenance blocks.`
  ];

  const processSteps: LocalizedProcessStep[] = [
    {
      step: "01",
      title: `${city.shortName} ${domain.processAngles[0]}`,
      desc: `We review your existing ${sector0} architecture, latency telemetry, and ${corridor0} workflow bottlenecks before writing production code.`
    },
    {
      step: "02",
      title: `${sector1} ${domain.processAngles[1]}`,
      desc: `Our senior architects finalize data schemas, ${city.stateCode} technical controls, and a fixed-scope milestone plan with your ${city.shortName} leads.`
    },
    {
      step: "03",
      title: `${city.name} ${domain.processAngles[2]}`,
      desc: pick(step3Pool, seed)
    },
    {
      step: "04",
      title: `${city.stateCode} ${domain.processAngles[3]}`,
      desc: pick(step4Pool, seed, 1)
    },
    {
      step: "05",
      title: `${corridor0} ${domain.processAngles[4]}`,
      desc: pick(step5Pool, seed, 2)
    }
  ];

  const regionalDeepDive: CustomDeepDiveSection = override?.customSection || {
    eyebrow: `${city.name} Sector & Corridor Architecture`,
    heading: `How We Architect ${config.seoShortTitle} for ${city.name} Teams`,
    paragraphs: [
      domain.architectureNarrative(city),
      `Operating in ${city.region} markets across ${corridorList}, ${city.shortName} technical leaders need engineering partners who commit clean code directly into company-owned repositories rather than hiding behind opaque agency layers. ${city.deliveryNotes}`
    ],
    bullets: [
      {
        title: `${sector0} & ${sector1} Domain Alignment`,
        detail: `Architecture patterns tuned for ${sector0}, ${sector1}, and ${sector2} workloads across ${corridor0} and ${corridor1}.`
      },
      {
        title: `${city.stateCode} Governance & Privacy Engineering`,
        detail: `${city.regulatoryContext} Implemented collaboratively with your security and legal stakeholders.`
      },
      {
        title: `${city.timezoneLabel} Sprint Cadence`,
        detail: `Live morning standups, Slack/Teams pairing during ${overlapShort}, and async Loom walkthroughs for overnight progress.`
      }
    ]
  };

  const faq3Pool = [
    `${city.regulatoryContext} Working alongside your ${city.shortName} legal/security leads, we configure technical safeguards in code, provide Day 1 Git access, and complete full IP transfer on final payment.`,
    `All ${city.name} engagements start with mutual NDA protection and Day 1 repository visibility. ${city.regulatoryContext} Full intellectual property transfers upon final milestone settlement.`,
    `We align technical controls with ${city.stateName} expectations (${city.regulatoryContext}) while committing directly into your ${corridor0} team's repositories from Day 1 until final IP handover.`
  ];
  const faq4Pool = [
    `Builds for ${city.name} ${sector0} teams target < 1.2s Largest Contentful Paint, < 0.05 layout shift, automated tests toward 90% coverage, and a 30-day post-launch warranty.`,
    `Every ${city.shortName} ${config.seoShortTitle.toLowerCase()} release undergoes Core Web Vitals benchmarking, accessibility checks, and 30-day regression warranty coverage after go-live.`,
    `Quality gates for ${corridor1} deployments verify sub-1.2s LCP speed targets, strict TypeScript safety, automated Playwright tests, and 30-day warranty protection.`
  ];
  const faq5Pool = [
    `We review ${city.name} technical briefs within 1 business day and typically launch scoped ${sector0} sprints within 1 to 2 weeks of discovery.`,
    `After your inquiry (replied to within 1 business day), our architects map milestones for your ${corridor0} roadmap and kick off sprints within 1–2 weeks.`,
    `${city.shortName} teams receive initial scoping feedback within 1 business day, with dedicated engineers onboarded onto your ${sector1} backlog inside 10 business days.`
  ];

  const localizedFaqs: LocalizedFaq[] = [
    ...(override?.extraFaqs || []),
    {
      question: `How does your team collaborate on ${config.seoShortTitle} with companies in ${city.name}?`,
      answer: `We schedule ${city.overlapWindow}. Engineers commit directly into your ${city.shortName} organization's GitHub or GitLab repositories, join live ${city.timezoneLabel} standups, and deliver interactive staging builds every two weeks.`
    },
    {
      question: `What ${city.shortName} industries do you support for ${config.seoShortTitle.toLowerCase()}?`,
      answer: `Our engineering practice works closely with ${sector0}, ${sector1}, and ${sector2} teams across ${corridorList}, tailoring ${domain.stackFocus} to each sector's operational and security demands.`
    },
    {
      question: `How do you handle ${city.stateCode} data privacy and repository ownership?`,
      answer: pick(faq3Pool, seed)
    },
    {
      question: `What performance and quality benchmarks govern ${city.shortName} deliveries?`,
      answer: pick(faq4Pool, seed, 1)
    },
    {
      question: `How soon can an engagement kick off for our ${corridor0} team?`,
      answer: pick(faq5Pool, seed, 2)
    }
  ].slice(0, 6);

  const problemHeadingPool = [
    `Why ${city.shortName} ${sector0} Teams Modernize Their Stack`,
    `Key ${config.seoShortTitle} Bottlenecks in ${city.name}`,
    `Solving ${sector0} & ${sector1} Stack Constraints in ${city.shortName}`
  ];

  const bottomCtaTitlePool = [
    `Scope Your ${city.name} ${config.seoShortTitle} Roadmap`,
    `Launch ${sector0} ${config.seoShortTitle} in ${city.shortName}`,
    `Partner With Senior ${config.seoShortTitle} Engineers for ${city.name}`
  ];

  const bottomCtaBodyPool = [
    `Share your ${sector0} goals, target stack, and timeline for ${corridor0}. Our leads review briefs within 1 business day with milestone estimates.`,
    `Building or modernizing ${sector1} systems across ${city.name}, ${city.stateCode}? Send your brief and get senior architecture feedback within 1 business day.`,
    `Tell us what your ${corridor1} team is shipping next—we respond within 1 business day with clear sprint milestones and Day 1 repo access.`
  ];

  return {
    heroLead,
    problemSectionTitle: pick(problemHeadingPool, seed),
    deliverablesIntro: `Tailored ${domain.stackFocus} deliverables for ${city.name}'s ${sector0} and ${sector1} organizations—engineered for ${city.stateCode} reliability and clean cloud handoffs.`,
    processIntro: `Predictable two-week agile sprints structured around ${city.timezoneLabel} reviews and continuous staging deployments for ${city.shortName} stakeholders.`,
    bottomCtaTitle: pick(bottomCtaTitlePool, seed),
    bottomCtaBody: pick(bottomCtaBodyPool, seed, 1),
    problemPoints,
    deliverables,
    processSteps,
    regionalDeepDive,
    localizedFaqs,
    override
  };
}
