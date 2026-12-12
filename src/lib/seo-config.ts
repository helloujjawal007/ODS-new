import type { Metadata } from "next";

const siteUrl = 
  process.env.NEXT_PUBLIC_SITE_URL || 
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : null) || 
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : null) || 
  "https://cloudconsultancy.in";

export const SITE_CONFIG = {
  name: "Cloud Consultancy",
  legalName: "Cloud Consultancy",
  url: siteUrl,
  description: "We engineer scalable cloud platforms, full-stack websites, and Salesforce CRM integrations for growing businesses and global enterprises.",
  author: "Cloud Consultancy",
  foundingDate: "2021",
  targetMarkets: "Worldwide / Global",
  deliveryMode: "Global remote engineering and cloud consultancy",
  contact: {
    email: "cloudconsultancy.ad@gmail.com",
    phone: "+91 9142590800",
    phoneDisplay: "+91 91425 90800",
    whatsapp: "919142590800",
    address: "Salt Lake Tech Hub, Sector V",
    city: "Kolkata",
    state: "West Bengal",
    zip: "700091",
    country: "India"
  },
  social: {
    twitter: "https://twitter.com/cloudconsultin",
    linkedin: "https://linkedin.com/company/cloudconsultancy",
    github: "https://github.com/cloudconsultancy"
  }
};

export function getOrganizationJsonLd() {
  const orgId = `${SITE_CONFIG.url}/#organization`;
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
    "@id": orgId,
    "name": SITE_CONFIG.name,
    "legalName": SITE_CONFIG.legalName,
    "url": SITE_CONFIG.url,
    "logo": `${SITE_CONFIG.url}/brand/cloud-consultancy-icon.png`,
    "description": SITE_CONFIG.description,
    "foundingDate": SITE_CONFIG.foundingDate,
    "founder": {
      "@type": "Person",
      "name": "Vikash Kumar"
    },
    "email": SITE_CONFIG.contact.email,
    "telephone": SITE_CONFIG.contact.phone,
    "areaServed": "Worldwide",
    "contactPoint": {
      "@type": "ContactPoint",
      "contactType": "customer service",
      "email": SITE_CONFIG.contact.email,
      "telephone": SITE_CONFIG.contact.phone,
      "availableLanguage": ["English"]
    },
    "address": {
      "@type": "PostalAddress",
      "streetAddress": SITE_CONFIG.contact.address,
      "addressLocality": SITE_CONFIG.contact.city,
      "addressRegion": SITE_CONFIG.contact.state,
      "postalCode": SITE_CONFIG.contact.zip,
      "addressCountry": SITE_CONFIG.contact.country
    },
    "sameAs": [
      SITE_CONFIG.social.twitter,
      SITE_CONFIG.social.linkedin,
      SITE_CONFIG.social.github
      // Add verified directory URLs once live:
      // "[PLACEHOLDER: Clutch]",
      // "[PLACEHOLDER: GoodFirms]",
      // "[PLACEHOLDER: DesignRush]",
      // "[PLACEHOLDER: Crunchbase]"
    ],
    "priceRange": "$$$$"
  };
}

export function getWebSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_CONFIG.url}/#website`,
    "name": SITE_CONFIG.name,
    "url": SITE_CONFIG.url,
    "description": SITE_CONFIG.description,
    "publisher": {
      "@id": `${SITE_CONFIG.url}/#organization`
    }
  };
}

export function getServiceJsonLd(service: {
  title: string;
  tagline: string;
  slug: string;
  heroImage: string;
}) {
  const serviceUrl = `${SITE_CONFIG.url}/services/${service.slug}/`;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${serviceUrl}#service`,
    "url": serviceUrl,
    "image": service.heroImage.startsWith("http") ? service.heroImage : `${SITE_CONFIG.url}${service.heroImage}`,
    "serviceType": service.title,
    "name": service.title,
    "description": service.tagline,
    "provider": {
      "@id": `${SITE_CONFIG.url}/#organization`,
      "@type": "ProfessionalService",
      "name": SITE_CONFIG.name,
      "url": SITE_CONFIG.url
    },
    "areaServed": "Global",
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Digital Services",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": service.title
          }
        }
      ]
    }
  };
}

export function getFaqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };
}

export function getBreadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": `${SITE_CONFIG.url}${item.url}`
    }))
  };
}

export function getLocationJsonLd(loc: {
  slug: string;
  name: string;
  metaDescription: string;
  wikiUrl: string;
  disciplines: { title: string; desc: string }[];
  images?: { hero: string };
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_CONFIG.url}/locations/${loc.slug}/#service`,
    "name": `Software Engineering & IT Consulting in ${loc.name}`,
    "serviceType": "Software Engineering & Cloud Consulting",
    "url": `${SITE_CONFIG.url}/locations/${loc.slug}/`,
    "description": loc.metaDescription,
    "image": loc.images?.hero ? `${SITE_CONFIG.url}${loc.images.hero}` : `${SITE_CONFIG.url}/brand/cloud-consultancy-icon.png`,
    "provider": {
      "@type": "Organization",
      "@id": `${SITE_CONFIG.url}/#organization`,
      "name": SITE_CONFIG.name,
      "url": SITE_CONFIG.url
    },
    "areaServed": {
      "@type": "AdministrativeArea",
      "name": loc.name,
      "sameAs": loc.wikiUrl
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": `Software Engineering Services in ${loc.name}`,
      "itemListElement": loc.disciplines.map((svc) => ({
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": svc.title,
          "description": svc.desc
        }
      }))
    }
  };
}

export function getHomeLocalBusinessJsonLd(
  locations: { name: string; slug: string; wikiUrl: string }[]
) {
  const coreSlugs = new Set([
    "california",
    "new-york",
    "texas",
    "washington",
    "illinois",
    "massachusetts",
    "florida",
    "georgia"
  ]);
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_CONFIG.url}/#localbusiness`,
    "name": SITE_CONFIG.name,
    "url": SITE_CONFIG.url,
    "image": `${SITE_CONFIG.url}/images/og_preview_banner.webp`,
    "logo": `${SITE_CONFIG.url}/brand/cloud-consultancy-icon.png`,
    "description": SITE_CONFIG.description,
    "telephone": SITE_CONFIG.contact.phone,
    "email": SITE_CONFIG.contact.email,
    "priceRange": "$$$$",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": SITE_CONFIG.contact.address,
      "addressLocality": SITE_CONFIG.contact.city,
      "addressRegion": SITE_CONFIG.contact.state,
      "postalCode": SITE_CONFIG.contact.zip,
      "addressCountry": SITE_CONFIG.contact.country
    },
    "sameAs": [
      SITE_CONFIG.social.twitter,
      SITE_CONFIG.social.linkedin,
      SITE_CONFIG.social.github
      // Add verified directory URLs once live:
      // "[PLACEHOLDER: Clutch]",
      // "[PLACEHOLDER: GoodFirms]",
      // "[PLACEHOLDER: DesignRush]",
      // "[PLACEHOLDER: Crunchbase]"
    ],
    "parentOrganization": {
      "@id": `${SITE_CONFIG.url}/#organization`
    },
    "areaServed": [
      {
        "@type": "Country",
        "name": "United States"
      },
      ...locations
        .filter((loc) => coreSlugs.has(loc.slug))
        .map((loc) => ({
          "@type": "AdministrativeArea",
          "name": loc.name,
          "url": `${SITE_CONFIG.url}/locations/${loc.slug}/`,
          "sameAs": loc.wikiUrl
        }))
    ]
  };
}

export function getWebPageJsonLd(input: {
  type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage" | "Blog";
  title: string;
  description: string;
  path: string;
  image?: string;
}) {
  const normalizedPath = input.path === "/" ? "/" : input.path.endsWith("/") ? input.path : `${input.path}/`;
  const pageUrl = `${SITE_CONFIG.url}${normalizedPath}`;
  return {
    "@context": "https://schema.org",
    "@type": input.type || "WebPage",
    "@id": `${pageUrl}#webpage`,
    "url": pageUrl,
    "name": input.title,
    "description": input.description,
    "isPartOf": {
      "@id": `${SITE_CONFIG.url}/#website`
    },
    "publisher": {
      "@id": `${SITE_CONFIG.url}/#organization`
    },
    ...(input.image
      ? {
          "primaryImageOfPage": {
            "@type": "ImageObject",
            "url": input.image.startsWith("http") ? input.image : `${SITE_CONFIG.url}${input.image}`
          }
        }
      : {})
  };
}

export function getItemListJsonLd(input: {
  name: string;
  description: string;
  path: string;
  collectionType?: "CollectionPage" | "Blog";
  items: { name: string; url: string; description?: string; itemType?: string }[];
}) {
  const normalizedPath = input.path === "/" ? "/" : input.path.endsWith("/") ? input.path : `${input.path}/`;
  const pageUrl = `${SITE_CONFIG.url}${normalizedPath}`;
  return {
    "@context": "https://schema.org",
    "@type": input.collectionType || "CollectionPage",
    "@id": `${pageUrl}#collection`,
    "url": pageUrl,
    "name": input.name,
    "description": input.description,
    "isPartOf": {
      "@id": `${SITE_CONFIG.url}/#website`
    },
    "mainEntity": {
      "@type": "ItemList",
      "numberOfItems": input.items.length,
      "itemListElement": input.items.map((item, idx) => ({
        "@type": "ListItem",
        "position": idx + 1,
        "name": item.name,
        "url": item.url.startsWith("http") ? item.url : `${SITE_CONFIG.url}${item.url}`,
        ...(item.description
          ? {
              "item": {
                "@type": item.itemType || "Thing",
                "name": item.name,
                "description": item.description,
                "url": item.url.startsWith("http") ? item.url : `${SITE_CONFIG.url}${item.url}`
              }
            }
          : {})
      }))
    }
  };
}

export function getAboutLeadershipJsonLd() {
  const members = [
    {
      name: "Vikash Kumar",
      jobTitle: "Founder & Principal Architect",
      description: "Specializes in scalable cloud platforms, Next.js App Router architectures, and enterprise Salesforce CRM integrations."
    },
    {
      name: "Priya Sharma",
      jobTitle: "Lead Cloud Architect",
      description: "Specializes in AWS/GCP cloud platforms, Next.js partial prerendering, relational databases, and multi-region edge caching."
    },
    {
      name: "Rahul Sengupta",
      jobTitle: "Senior Mobile & Systems Engineer",
      description: "Specializes in Swift/SwiftUI, Kotlin Jetpack Compose, Flutter cross-platform architecture, and browser extensions."
    },
    {
      name: "Anjali",
      jobTitle: "Senior Technical Architect & SEO Systems Engineer",
      description: "Focuses on technical SEO graph architecture, Shopify OS 2.0 storefronts, accessibility, and web security hardening."
    }
  ];

  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${SITE_CONFIG.url}/about/#leadership`,
    "name": "Cloud Consultancy Engineering Leadership",
    "itemListElement": members.map((member, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "item": {
        "@type": "Person",
        "name": member.name,
        "jobTitle": member.jobTitle,
        "description": member.description,
        "worksFor": {
          "@id": `${SITE_CONFIG.url}/#organization`
        }
      }
    }))
  };
}

export function getCaseStudyJsonLd(project: {
  slug: string;
  title: string;
  client: string;
  industry: string;
  summary: string;
  image: string;
  tags?: string[];
  techStack?: string[];
}) {
  const projectUrl = `${SITE_CONFIG.url}/portfolio/${project.slug}/`;
  const keywords = (project.tags || project.techStack || []).join(", ");
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${projectUrl}#case-study`,
    "url": projectUrl,
    "name": project.title,
    "headline": `${project.client}: ${project.title}`,
    "description": project.summary,
    "image": project.image.startsWith("http") ? project.image : `${SITE_CONFIG.url}${project.image}`,
    "genre": project.industry,
    ...(keywords ? { keywords } : {}),
    "author": {
      "@id": `${SITE_CONFIG.url}/#organization`
    },
    "publisher": {
      "@id": `${SITE_CONFIG.url}/#organization`
    }
  };
}

export function getCaseStudyProductJsonLd(project: {
  id?: string;
  slug: string;
  title: string;
  client: string;
  industry: string;
  category?: string;
  summary: string;
  image: string;
}) {
  const projectUrl = `${SITE_CONFIG.url}/portfolio/${project.slug}/`;
  const imageUrl = project.image.startsWith("http")
    ? project.image
    : `${SITE_CONFIG.url}${project.image}`;
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${projectUrl}#product`,
    "url": projectUrl,
    "name": project.title,
    "description": project.summary,
    "image": imageUrl,
    ...(project.id ? { sku: project.id } : {}),
    ...(project.category ? { category: project.category } : {}),
    "brand": {
      "@type": "Brand",
      "name": SITE_CONFIG.name
    },
    "manufacturer": {
      "@id": `${SITE_CONFIG.url}/#organization`
    }
  };
}

export function getProcessHowToJsonLd(
  steps: { number: string; title: string; desc: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "@id": `${SITE_CONFIG.url}/process/#howto`,
    "name": "Cloud Consultancy 5-Stage Software Engineering Process",
    "description": "Milestone-driven software architecture, UI/UX design, sprint engineering, Core Web Vitals tuning, and continuous maintenance.",
    "step": steps.map((step, index) => ({
      "@type": "HowToStep",
      "position": index + 1,
      "name": `${step.number}. ${step.title}`,
      "text": step.desc,
      "url": `${SITE_CONFIG.url}/process/#stage-${step.number}`
    }))
  };
}

export interface MetadataInput {
  title: string;
  description: string;
  path: string;
  image?: {
    url: string;
    width?: number;
    height?: number;
    alt?: string;
  } | string;
  noIndex?: boolean;
  skipBrandSuffix?: boolean;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
}

function normalizeMetaDescription(raw: string): string {
  const clean = raw.replace(/\s+/g, " ").trim();
  if (clean.length <= 172) return clean;
  const firstPeriod = clean.indexOf(". ");
  if (firstPeriod >= 75 && firstPeriod <= 165) {
    return clean.slice(0, firstPeriod + 1);
  }
  const cut = clean.slice(0, 165);
  const lastSpace = cut.lastIndexOf(" ");
  const trimmed = (lastSpace > 100 ? cut.slice(0, lastSpace) : cut).replace(/[,;:\-\u2014\s]+$/, "");
  return trimmed.endsWith(".") ? trimmed : `${trimmed}.`;
}

export function buildMetadata({
  title,
  description,
  path,
  image,
  noIndex = false,
  skipBrandSuffix = false,
  type = "website",
  publishedTime,
  modifiedTime,
  authors
}: MetadataInput): Metadata {
  const canonicalPath = path.startsWith("/") ? path : `/${path}`;
  const normalizedPath = canonicalPath.endsWith("/") ? canonicalPath : `${canonicalPath}/`;
  const canonicalUrl = `${SITE_CONFIG.url}${normalizedPath}`;

  const cleanTitle = title.replace(/\s*\|\s*Cloud Consultancy.*$/i, "").trim();
  const fullTitle = skipBrandSuffix
    ? title.trim()
    : cleanTitle
    ? `${cleanTitle} | ${SITE_CONFIG.name}`
    : SITE_CONFIG.name;
  const cleanDescription = normalizeMetaDescription(description);

  const defaultImageUrl = `${SITE_CONFIG.url}/images/hero_digital_tech.webp`;

  let ogImage: { url: string; width: number; height: number; alt: string };
  if (!image) {
    ogImage = {
      url: defaultImageUrl,
      width: 1200,
      height: 630,
      alt: fullTitle
    };
  } else if (typeof image === "string") {
    ogImage = {
      url: image.startsWith("http") ? image : `${SITE_CONFIG.url}${image}`,
      width: 1200,
      height: 630,
      alt: fullTitle
    };
  } else {
    ogImage = {
      url: image.url.startsWith("http") ? image.url : `${SITE_CONFIG.url}${image.url}`,
      width: image.width || 1200,
      height: image.height || 630,
      alt: image.alt || fullTitle
    };
  }

  return {
    title: skipBrandSuffix ? { absolute: fullTitle } : cleanTitle,
    description: cleanDescription,
    ...(noIndex
      ? {
          robots: {
            index: false,
            follow: true
          }
        }
      : {}),
    alternates: {
      canonical: normalizedPath
    },
    openGraph: {
      type,
      locale: "en_US",
      url: canonicalUrl,
      title: fullTitle,
      description: cleanDescription,
      siteName: SITE_CONFIG.name,
      images: [ogImage],
      ...(type === "article" && publishedTime ? { publishedTime, modifiedTime, authors } : {})
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: cleanDescription,
      images: [ogImage.url],
      creator: "@cloudconsultin"
    }
  };
}
