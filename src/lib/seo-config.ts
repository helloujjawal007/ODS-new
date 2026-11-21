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
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": SITE_CONFIG.name,
    "legalName": SITE_CONFIG.legalName,
    "url": SITE_CONFIG.url,
    "logo": `${SITE_CONFIG.url}/brand/cloud-consultancy-icon.png`,
    "description": SITE_CONFIG.description,
    "email": SITE_CONFIG.contact.email,
    "telephone": SITE_CONFIG.contact.phone,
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
    ],
    "priceRange": "$$$$"
  };
}

export function getServiceJsonLd(service: {
  title: string;
  tagline: string;
  slug: string;
  heroImage: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": service.title,
    "name": service.title,
    "description": service.tagline,
    "provider": {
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
    "@type": "ProfessionalService",
    "name": `Cloud Consultancy: ${loc.name}`,
    "url": `${SITE_CONFIG.url}/locations/${loc.slug}/`,
    "description": loc.metaDescription,
    "image": loc.images?.hero ? `${SITE_CONFIG.url}${loc.images.hero}` : `${SITE_CONFIG.url}/brand/cloud-consultancy-icon.png`,
    "telephone": SITE_CONFIG.contact.phone,
    "email": SITE_CONFIG.contact.email,
    "priceRange": "$$$$",
    "areaServed": {
      "@type": "AdministrativeArea",
      "name": loc.name,
      "sameAs": loc.wikiUrl
    },
    "provider": {
      "@type": "Organization",
      "name": SITE_CONFIG.name,
      "url": SITE_CONFIG.url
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
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
}

export function buildMetadata({
  title,
  description,
  path,
  image,
  type = "website",
  publishedTime,
  modifiedTime,
  authors
}: MetadataInput): Metadata {
  const canonicalPath = path.startsWith("/") ? path : `/${path}`;
  const normalizedPath = canonicalPath.endsWith("/") ? canonicalPath : `${canonicalPath}/`;
  const canonicalUrl = `${SITE_CONFIG.url}${normalizedPath}`;

  const cleanTitle = title.replace(/\s*\|\s*Cloud Consultancy.*$/i, "").trim();
  const fullTitle = cleanTitle ? `${cleanTitle} | ${SITE_CONFIG.name}` : SITE_CONFIG.name;
  const cleanDescription = description.length > 155 ? `${description.slice(0, 151).trim()}…` : description;

  const defaultImageUrl = `${SITE_CONFIG.url}/images/hero_digital_tech.jpg`;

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
    title: cleanTitle,
    description: cleanDescription,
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
