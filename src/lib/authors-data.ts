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
    slug: "anjali",
    name: "Anjali",
    role: "Senior Technical & Systems Architect",
    bio: "Anjali is a Senior Technical & Systems Architect at Cloud Consultancy focusing on full-stack web architecture, technical SEO engineering, e-commerce performance, WCAG accessibility, and web security hardening.",
    extendedBio:
      "At Cloud Consultancy, Anjali leads technical SEO audits, Next.js App Router performance engineering, Shopify/BigCommerce B2B integrations, and WCAG 2.2 AA accessibility systems for US technology businesses operating across US-timezone overlap.",
    location: "Kolkata, India (US-Timezone Overlap)",
    focusAreas: [
      "Technical SEO & Next.js App Router",
      "E-Commerce Architecture (Shopify & BigCommerce)",
      "UI/UX Systems & WCAG 2.2 Accessibility",
      "Security Headers & Core Web Vitals"
    ],
    avatar: "/images/team_architect_anjali.webp"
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
    ],
    avatar: "/images/team_architect_janki.webp"
  }
];

export const AUTHOR_DIRECTORY: Record<
  "Anjali" | "Janki",
  { name: string; role: string; bio: string; avatar?: string }
> = {
  "Anjali": {
    name: AUTHOR_PROFILES[0].name,
    role: AUTHOR_PROFILES[0].role,
    bio: AUTHOR_PROFILES[0].bio,
    avatar: AUTHOR_PROFILES[0].avatar
  },
  "Janki": {
    name: AUTHOR_PROFILES[1].name,
    role: AUTHOR_PROFILES[1].role,
    bio: AUTHOR_PROFILES[1].bio,
    avatar: AUTHOR_PROFILES[1].avatar
  }
};

export function getAuthorBySlug(slug: string): AuthorProfile | undefined {
  return AUTHOR_PROFILES.find((a) => a.slug === slug);
}

export function getAuthorByName(name: string): AuthorProfile | undefined {
  const slug = toAuthorSlug(name);
  return AUTHOR_PROFILES.find((a) => a.slug === slug || a.name.toLowerCase() === name.toLowerCase());
}
