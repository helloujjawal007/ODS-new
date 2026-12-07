export interface AuthorProfile {
  slug: string;
  name: string;
  role: string;
  bio: string;
  extendedBio: string;
  location: string;
  focusAreas: string[];
  avatar?: string;
}

export function toAuthorSlug(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export const AUTHOR_PROFILES: AuthorProfile[] = [
  {
    slug: "anjali-das",
    name: "Anjali Das",
    role: "Senior Technical & Systems Architect",
    bio: "Anjali Das is a Senior Technical & Systems Architect at Cloud Consultancy focusing on full-stack web architecture, technical SEO engineering, e-commerce performance, WCAG accessibility, and web security hardening.",
    extendedBio:
      "At Cloud Consultancy, Anjali Das leads technical SEO audits, Next.js App Router performance engineering, Shopify/BigCommerce B2B integrations, and WCAG 2.2 AA accessibility systems for US technology businesses operating across US-timezone overlap.",
    location: "Kolkata, India (US-Timezone Overlap)",
    focusAreas: [
      "Technical SEO & Next.js App Router",
      "E-Commerce Architecture (Shopify & BigCommerce)",
      "UI/UX Systems & WCAG 2.2 Accessibility",
      "Security Headers & Core Web Vitals"
    ]
  },
  {
    slug: "janki",
    name: "Janki",
    role: "Lead Solutions & Cloud Architect",
    bio: "Janki is a Lead Solutions & Cloud Architect at Cloud Consultancy focusing on Salesforce CRM engineering, mobile application architecture, custom enterprise software scoping, and managed Kubernetes infrastructure.",
    extendedBio:
      "Working directly with US founders, CTOs, and revenue operations teams from Cloud Consultancy, Janki scopes fixed-milestone Salesforce CRM deployments, native Kotlin vs. Flutter mobile roadmaps, and Terraform-backed AWS EKS and Google GKE cloud infrastructure.",
    location: "Kolkata, India (US-Timezone Overlap)",
    focusAreas: [
      "Salesforce CRM & Integration Architecture",
      "Native Android (Kotlin) & Cross-Platform Mobile",
      "Custom Software & SaaS Architecture",
      "Cloud Infrastructure (EKS, GKE & Terraform)"
    ]
  },
  {
    slug: "vikash-kumar",
    name: "Vikash Kumar",
    role: "Founder & Principal Architect",
    bio: "Vikash Kumar is the Founder & Principal Architect at Cloud Consultancy, leading system design across Next.js platforms, Salesforce CRM integrations, and resilient cloud infrastructure.",
    extendedBio:
      "Vikash Kumar founded Cloud Consultancy to give US software teams direct access to senior systems architects without agency account layers—overseeing complex Salesforce Data Cloud streaming, custom Next.js builds, and enterprise engineering governance.",
    location: "Kolkata, India (US-Timezone Overlap)",
    focusAreas: [
      "Enterprise System Architecture",
      "Salesforce Bulk API & Event-Driven CRM",
      "Next.js Full-Stack Delivery"
    ],
    avatar: "/images/team_architect_vikash.webp"
  },
  {
    slug: "priya-sharma",
    name: "Priya Sharma",
    role: "Principal Full-Stack & Cloud Architect",
    bio: "Priya Sharma architects high-throughput web applications, edge compute pipelines, and distributed backend systems at Cloud Consultancy.",
    extendedBio:
      "Priya Sharma specializes in AWS/GCP cloud platforms, Next.js partial prerendering, distributed rate limiting, and high-throughput web backend infrastructure built for clean latency and full client ownership.",
    location: "Kolkata, India (US-Timezone Overlap)",
    focusAreas: [
      "Cloud Infrastructure & Edge Caching",
      "Distributed APIs & Security",
      "Next.js & React Performance"
    ],
    avatar: "/images/team_architect_priya.webp"
  },
  {
    slug: "rahul-sengupta",
    name: "Rahul Sengupta",
    role: "Senior Mobile & Systems Engineer",
    bio: "Rahul Sengupta leads mobile architecture and local-first storage engineering across iOS, Android, Flutter, and React Native systems.",
    extendedBio:
      "Rahul Sengupta oversees native Swift 6 concurrency, Jetpack Compose startup optimization, and offline-first CRDT/SQLite WAL mobile architectures for US healthcare, logistics, and field-service products.",
    location: "Kolkata, India (US-Timezone Overlap)",
    focusAreas: [
      "Native iOS (SwiftUI) & Android (Kotlin)",
      "Offline-First Mobile Synchronization",
      "Flutter & React Native Engineering"
    ]
  }
];

export const AUTHOR_DIRECTORY: Record<
  "Vikash Kumar" | "Priya Sharma" | "Rahul Sengupta" | "Anjali Das" | "Janki",
  { name: string; role: string; bio: string }
> = {
  "Vikash Kumar": {
    name: AUTHOR_PROFILES[2].name,
    role: AUTHOR_PROFILES[2].role,
    bio: AUTHOR_PROFILES[2].bio
  },
  "Priya Sharma": {
    name: AUTHOR_PROFILES[3].name,
    role: AUTHOR_PROFILES[3].role,
    bio: AUTHOR_PROFILES[3].bio
  },
  "Rahul Sengupta": {
    name: AUTHOR_PROFILES[4].name,
    role: AUTHOR_PROFILES[4].role,
    bio: AUTHOR_PROFILES[4].bio
  },
  "Anjali Das": {
    name: AUTHOR_PROFILES[0].name,
    role: AUTHOR_PROFILES[0].role,
    bio: AUTHOR_PROFILES[0].bio
  },
  "Janki": {
    name: AUTHOR_PROFILES[1].name,
    role: AUTHOR_PROFILES[1].role,
    bio: AUTHOR_PROFILES[1].bio
  }
};

export function getAuthorBySlug(slug: string): AuthorProfile | undefined {
  return AUTHOR_PROFILES.find((a) => a.slug === slug);
}

export function getAuthorByName(name: string): AuthorProfile | undefined {
  const slug = toAuthorSlug(name);
  return AUTHOR_PROFILES.find((a) => a.slug === slug || a.name.toLowerCase() === name.toLowerCase());
}
