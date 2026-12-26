import type { Metadata } from "next";
import { getServiceBySlug } from "./services-data";
import { SALESFORCE_CLOUDS } from "./salesforce-data";
import { CITIES, CITY_LIST, CityProfile, CitySlug } from "./cities";
import {
  CITY_SERVICE_OVERRIDES,
  buildLocalizedCityServiceContent
} from "./city-service-localization";
import { LOCATIONS } from "./locations-data";
import { SITE_CONFIG, buildMetadata } from "./seo-config";
import { PORTFOLIO_PROJECTS } from "./portfolio-data";
import { getServerPublishedBlogPosts as getPublishedBlogPosts } from "./blog-mdx-server";

export type CityServiceSlug =
  | "website-development"
  | "shopify-bigcommerce-development"
  | "salesforce-consulting"
  | "ios-app-development"
  | "android-app-development"
  | "cross-platform-app-development"
  | "ui-ux-design"
  | "plugins-extensions-development"
  | "seo-technical-seo"
  | "devops-consulting";

export interface CityServiceConfig {
  slug: CityServiceSlug;
  /** Short title <= 23 chars so `${shortTitle} in ${city} | Cloud Consultancy` stays <= 60 chars */
  seoShortTitle: string;
  displayTitle: string;
  keywordModifierLabel: string;
  parentServiceUrl: string;
  parentServiceLabel: string;
  matchedServiceSlug?: string;
  matchedPortfolioSlug: string;
  matchedBlogSlug: string;
  heroImage: string;
  categoryLabel: string;
}

export const CITY_SERVICES: Record<CityServiceSlug, CityServiceConfig> = {
  "website-development": {
    slug: "website-development",
    seoShortTitle: "Website Development",
    displayTitle: "Next.js & Web Development",
    keywordModifierLabel: "Custom Websites & Web Portals",
    parentServiceUrl: "/services/website-development/",
    parentServiceLabel: "Website Development Practice",
    matchedServiceSlug: "website-development",
    matchedPortfolioSlug: "fintech-portfolio-dashboard",
    matchedBlogSlug: "nextjs-16-partial-prerendering-performance-benchmark",
    heroImage: "/images/service_web_dev.webp",
    categoryLabel: "Web Engineering"
  },
  "shopify-bigcommerce-development": {
    slug: "shopify-bigcommerce-development",
    seoShortTitle: "Shopify & BigCommerce",
    displayTitle: "Shopify & BigCommerce Development",
    keywordModifierLabel: "Custom Storefronts & Checkout Architecture",
    parentServiceUrl: "/services/shopify-bigcommerce-development/",
    parentServiceLabel: "E-Commerce Engineering Practice",
    matchedServiceSlug: "shopify-bigcommerce-development",
    matchedPortfolioSlug: "specialty-apparel-shopify-store",
    matchedBlogSlug: "shopify-headless-vs-liquid-os-2-architecture-guide",
    heroImage: "/images/service_shopify_bigcommerce.webp",
    categoryLabel: "E-Commerce"
  },
  "salesforce-consulting": {
    slug: "salesforce-consulting",
    seoShortTitle: "Salesforce Consulting",
    displayTitle: "Salesforce Consulting & CRM Engineering",
    keywordModifierLabel: "Apex, LWC, Flows & ERP Sync",
    parentServiceUrl: "/salesforce/",
    parentServiceLabel: "Salesforce CRM Practice",
    matchedPortfolioSlug: "b2b-salesforce-quoting-automation",
    matchedBlogSlug: "salesforce-platform-events-change-data-capture-kafka",
    heroImage: "/images/service_salesforce_support.webp",
    categoryLabel: "CRM & Enterprise"
  },
  "ios-app-development": {
    slug: "ios-app-development",
    seoShortTitle: "iOS App Development",
    displayTitle: "Native iOS & iPadOS App Development",
    keywordModifierLabel: "Swift 6, SwiftUI & Apple Ecosystem",
    parentServiceUrl: "/services/ios-app-development/",
    parentServiceLabel: "iOS App Engineering Practice",
    matchedServiceSlug: "ios-app-development",
    matchedPortfolioSlug: "telehealth-ios-consultation-app",
    matchedBlogSlug: "flutter-vs-react-native-enterprise-comparison",
    heroImage: "/images/service_ios_app.webp",
    categoryLabel: "Mobile Engineering"
  },
  "android-app-development": {
    slug: "android-app-development",
    seoShortTitle: "Android App Development",
    displayTitle: "Native Android App Development",
    keywordModifierLabel: "Kotlin, Jetpack Compose & Hardware Sync",
    parentServiceUrl: "/services/android-app-development/",
    parentServiceLabel: "Android Engineering Practice",
    matchedServiceSlug: "android-app-development",
    matchedPortfolioSlug: "fleet-mobility-cross-platform-app",
    matchedBlogSlug: "flutter-vs-react-native-enterprise-comparison",
    heroImage: "/images/service_android_app.webp",
    categoryLabel: "Mobile Engineering"
  },
  "cross-platform-app-development": {
    slug: "cross-platform-app-development",
    seoShortTitle: "Cross-Platform Apps",
    displayTitle: "Cross-Platform App Development",
    keywordModifierLabel: "Flutter & React Native for iOS and Android",
    parentServiceUrl: "/services/cross-platform-app-development/",
    parentServiceLabel: "Cross-Platform Mobile Practice",
    matchedServiceSlug: "cross-platform-app-development",
    matchedPortfolioSlug: "fleet-mobility-cross-platform-app",
    matchedBlogSlug: "flutter-vs-react-native-enterprise-comparison",
    heroImage: "/images/service_cross_platform.webp",
    categoryLabel: "Mobile Engineering"
  },
  "ui-ux-design": {
    slug: "ui-ux-design",
    seoShortTitle: "UI/UX Design Services",
    displayTitle: "Product UI/UX Design & Design Systems",
    keywordModifierLabel: "Figma Tokens, Accessibility & UX Workflows",
    parentServiceUrl: "/services/ui-ux-design/",
    parentServiceLabel: "UI/UX Design Practice",
    matchedServiceSlug: "ui-ux-design",
    matchedPortfolioSlug: "modular-analytics-design-system",
    matchedBlogSlug: "nextjs-vs-wordpress-2026-business-guide",
    heroImage: "/images/service_ui_ux.webp",
    categoryLabel: "Product Design"
  },
  "plugins-extensions-development": {
    slug: "plugins-extensions-development",
    seoShortTitle: "Plugins & Extensions",
    displayTitle: "Custom Plugins, Extensions & Integrations",
    keywordModifierLabel: "Chrome MV3, Shopify Apps & Webhook APIs",
    parentServiceUrl: "/services/plugins-extensions-development/",
    parentServiceLabel: "Plugins & Integrations Practice",
    matchedServiceSlug: "plugins-extensions-development",
    matchedPortfolioSlug: "fintech-portfolio-dashboard",
    matchedBlogSlug: "chrome-extension-manifest-v3-migration-guide",
    heroImage: "/images/service_plugins_extensions.webp",
    categoryLabel: "Platform Extensions"
  },
  "seo-technical-seo": {
    slug: "seo-technical-seo",
    seoShortTitle: "Technical SEO Agency",
    displayTitle: "Technical SEO & Search Architecture",
    keywordModifierLabel: "Core Web Vitals, Schema & Crawl Governance",
    parentServiceUrl: "/services/seo/",
    parentServiceLabel: "Technical SEO Practice",
    matchedServiceSlug: "seo",
    matchedPortfolioSlug: "saas-technical-seo-architecture",
    matchedBlogSlug: "technical-seo-checklist-for-high-growth-startups",
    heroImage: "/images/service_seo.webp",
    categoryLabel: "Organic Growth"
  },
  "devops-consulting": {
    slug: "devops-consulting",
    seoShortTitle: "Cloud & DevOps Services",
    displayTitle: "Cloud Architecture & DevOps Consulting",
    keywordModifierLabel: "AWS, GCP, Terraform IaC & CI/CD",
    parentServiceUrl: "/services/cloud-devops/",
    parentServiceLabel: "Cloud & DevOps Practice",
    matchedServiceSlug: "cloud-devops",
    matchedPortfolioSlug: "saas-technical-seo-architecture",
    matchedBlogSlug: "hardening-content-security-policy-removing-x-powered-by",
    heroImage: "/images/cloud_workspace_hero.webp",
    categoryLabel: "Cloud Infrastructure"
  }
};

export const CITY_SERVICE_LIST: CityServiceConfig[] = Object.values(CITY_SERVICES);

export function getAllCityServicePairs(): Array<{
  stateSlug: string;
  citySlug: CitySlug;
  serviceSlug: CityServiceSlug;
}> {
  const pairs: Array<{
    stateSlug: string;
    citySlug: CitySlug;
    serviceSlug: CityServiceSlug;
  }> = [];

  for (const city of CITY_LIST) {
    for (const svc of CITY_SERVICE_LIST) {
      pairs.push({
        stateSlug: city.stateSlug,
        citySlug: city.slug,
        serviceSlug: svc.slug
      });
    }
  }
  return pairs;
}

export function buildCityServiceMetadata(
  stateSlug: string,
  citySlug: CitySlug,
  serviceSlug: CityServiceSlug
): Metadata {
  const city = CITIES[citySlug];
  const service = CITY_SERVICES[serviceSlug];
  const override = CITY_SERVICE_OVERRIDES[`${citySlug}::${serviceSlug}`];
  const title = override?.metaTitle || `${service.seoShortTitle} in ${city.shortName}`;

  const rawDescription =
    override?.metaDescription ||
    `${service.displayTitle} for ${city.name}, ${city.stateCode} teams. ${service.keywordModifierLabel}, ${city.overlapWindow.split("(")[0].trim()}, Day 1 repo access.`;
  const description =
    rawDescription.length > 158
      ? `${service.displayTitle} for ${city.name}, ${city.stateCode} teams. Direct senior engineers, daily US timezone overlap, and Day 1 repo access.`
      : rawDescription;

  return buildMetadata({
    title,
    skipBrandSuffix: title.length > 40,
    description,
    path: `/locations/${stateSlug}/${citySlug}/${serviceSlug}/`,
    image: {
      url: service.heroImage,
      width: 1200,
      height: 675,
      alt: `${override?.displayTitle || service.displayTitle} for ${city.name}, ${city.stateCode}`
    }
  });
}

export function getResolvedCityServiceData(
  stateSlug: string,
  citySlug: CitySlug,
  serviceSlug: CityServiceSlug
) {
  const city = CITIES[citySlug];
  const baseConfig = CITY_SERVICES[serviceSlug];
  const stateData = LOCATIONS.find((l) => l.slug === stateSlug);

  if (!city || !baseConfig || city.stateSlug !== stateSlug || !stateData) {
    return null;
  }

  const baseService = baseConfig.matchedServiceSlug
    ? getServiceBySlug(baseConfig.matchedServiceSlug)
    : undefined;

  const matchedCaseStudy =
    PORTFOLIO_PROJECTS.find((p) => p.slug === baseConfig.matchedPortfolioSlug) ||
    PORTFOLIO_PROJECTS[0];

  const publishedBlogs = getPublishedBlogPosts();
  const pinnedSlugBlog = publishedBlogs.find((b) => b.slug === baseConfig.matchedBlogSlug);
  const matchingCategoryBlogs = publishedBlogs.filter(
    (b) => b.slug === baseConfig.matchedBlogSlug || b.pillar === baseConfig.matchedServiceSlug
  );
  const blogPool = matchingCategoryBlogs.length > 0 ? matchingCategoryBlogs : publishedBlogs;
  const cityBlogIndex =
    city.slug.split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0) % blogPool.length;
  // Pin the canonical ranking guide on Salesforce & Plugins city pages so bidirectional blog links stay intact
  const matchedBlog =
    (baseConfig.slug === "salesforce-consulting" ||
      baseConfig.slug === "plugins-extensions-development") &&
    pinnedSlugBlog
      ? pinnedSlugBlog
      : blogPool[cityBlogIndex] || publishedBlogs[0];

  const localized = buildLocalizedCityServiceContent(city, baseConfig);
  const config: CityServiceConfig = {
    ...baseConfig,
    seoShortTitle: localized.override?.seoShortTitle || baseConfig.seoShortTitle,
    displayTitle: localized.override?.displayTitle || baseConfig.displayTitle
  };

  const techStack = baseService
    ? baseService.techStack
    : SALESFORCE_CLOUDS.flatMap((c) =>
        c.coreTech.slice(0, 2).map((t) => ({
          name: t,
          category: c.badge,
          badge: "Salesforce"
        }))
      );

  return {
    city,
    stateData,
    config,
    baseService,
    matchedCaseStudy,
    matchedBlog,
    heroLead: localized.heroLead,
    problemSectionTitle: localized.problemSectionTitle,
    deliverablesIntro: localized.deliverablesIntro,
    processIntro: localized.processIntro,
    bottomCtaTitle: localized.bottomCtaTitle,
    bottomCtaBody: localized.bottomCtaBody,
    problemPoints: localized.problemPoints,
    deliverables: localized.deliverables,
    techStack,
    processSteps: localized.processSteps,
    regionalDeepDive: localized.regionalDeepDive,
    localizedFaqs: localized.localizedFaqs
  };
}

export function getSiblingCityLinks(
  city: CityProfile,
  serviceSlug: CityServiceSlug
) {
  return city.nearbyCitySlugs.map((slug) => {
    const target = CITIES[slug];
    return {
      name: target.shortName,
      stateCode: target.stateCode,
      href: `/locations/${target.stateSlug}/${target.slug}/${serviceSlug}/`
    };
  });
}

export function getSameCityOtherServices(
  city: CityProfile,
  currentServiceSlug: CityServiceSlug
) {
  return CITY_SERVICE_LIST.filter((s) => s.slug !== currentServiceSlug).map(
    (s) => ({
      label: s.seoShortTitle,
      category: s.categoryLabel,
      href: `/locations/${city.stateSlug}/${city.slug}/${s.slug}/`
    })
  );
}

export function getCityServiceJsonLd(
  city: CityProfile,
  config: CityServiceConfig,
  canonicalPath: string
) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_CONFIG.url}${canonicalPath}#service`,
    name: `${config.displayTitle} in ${city.name}, ${city.stateCode}`,
    serviceType: config.displayTitle,
    description: `${config.displayTitle} and ${config.keywordModifierLabel.toLowerCase()} delivered for companies in ${city.name}, ${city.stateName}.`,
    url: `${SITE_CONFIG.url}${canonicalPath}`,
    provider: {
      "@id": `${SITE_CONFIG.url}/#organization`,
      "@type": "Organization",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url
    },
    areaServed: {
      "@type": "City",
      name: city.name,
      sameAs: city.wikiUrl,
      containedInPlace: {
        "@type": "State",
        name: city.stateName
      }
    }
  };
}
