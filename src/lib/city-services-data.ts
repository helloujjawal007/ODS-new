import type { Metadata } from "next";
import { getServiceBySlug } from "./services-data";
import { SALESFORCE_CLOUDS, SALESFORCE_FAQS, SALESFORCE_HERO_PILLARS } from "./salesforce-data";
import { CITIES, CITY_LIST, CityProfile, CitySlug } from "./cities";
import { LOCATIONS } from "./locations-data";
import { SITE_CONFIG, buildMetadata } from "./seo-config";
import { PORTFOLIO_PROJECTS } from "./portfolio-data";
import { getPublishedBlogPosts } from "./blog-data";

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
    heroImage: "/images/service_web_dev.jpg",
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
    heroImage: "/images/service_shopify_bigcommerce.jpg",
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
    heroImage: "/images/service_salesforce_support.jpg",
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
    heroImage: "/images/service_ios_app.jpg",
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
    heroImage: "/images/service_android_app.jpg",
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
    heroImage: "/images/service_cross_platform.jpg",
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
    heroImage: "/images/service_ui_ux.jpg",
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
    heroImage: "/images/service_plugins_extensions.jpg",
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
    heroImage: "/images/service_seo.jpg",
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
    heroImage: "/images/cloud_workspace_hero.jpg",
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
  const title = `${service.seoShortTitle} in ${city.shortName}`;

  const rawDescription = `${service.displayTitle} for ${city.name}, ${city.stateCode} teams. ${service.keywordModifierLabel}, ${city.overlapWindow.split("(")[0].trim()}, full source ownership.`;
  const description =
    rawDescription.length > 155
      ? `${service.displayTitle} for ${city.name}, ${city.stateCode} companies. Direct senior engineers, daily US timezone overlap, and full code ownership.`
      : rawDescription;

  return buildMetadata({
    title,
    description,
    path: `/locations/${stateSlug}/${citySlug}/${serviceSlug}/`,
    image: {
      url: service.heroImage,
      width: 1200,
      height: 675,
      alt: `${service.displayTitle} for ${city.name}, ${city.stateCode}`
    }
  });
}

export function getResolvedCityServiceData(
  stateSlug: string,
  citySlug: CitySlug,
  serviceSlug: CityServiceSlug
) {
  const city = CITIES[citySlug];
  const config = CITY_SERVICES[serviceSlug];
  const stateData = LOCATIONS.find((l) => l.slug === stateSlug);

  if (!city || !config || city.stateSlug !== stateSlug || !stateData) {
    return null;
  }

  const baseService = config.matchedServiceSlug
    ? getServiceBySlug(config.matchedServiceSlug)
    : undefined;

  const matchedCaseStudy =
    PORTFOLIO_PROJECTS.find((p) => p.slug === config.matchedPortfolioSlug) ||
    PORTFOLIO_PROJECTS[0];

  const publishedBlogs = getPublishedBlogPosts();
  const matchedBlog =
    publishedBlogs.find((b) => b.slug === config.matchedBlogSlug) || publishedBlogs[0];

  const problemPoints = baseService
    ? baseService.problemPoints
    : [
        {
          title: "Unbulkified Apex & Governor Limit Crashes",
          desc: "Triggers querying inside loops or recursive record flows fail during peak quote volume and ERP sync windows."
        },
        {
          title: "Slow Legacy Visualforce & Page Layouts",
          desc: "Outdated UI components slow down sales reps and account teams during live customer calls and CPQ approvals."
        },
        {
          title: "Disconnected Web & ERP Data",
          desc: "Manual spreadsheet transfers between Next.js portals, ERP billing systems, and Salesforce objects create reconciliation errors."
        }
      ];

  const deliverables = baseService
    ? baseService.deliverables
    : SALESFORCE_HERO_PILLARS.map((p) => ({
        title: p.title,
        desc: p.desc,
        iconName: "Code2"
      }));

  const techStack = baseService
    ? baseService.techStack
    : SALESFORCE_CLOUDS.flatMap((c) =>
        c.coreTech.slice(0, 2).map((t) => ({
          name: t,
          category: c.badge,
          badge: "Salesforce"
        }))
      );

  const processSteps = baseService
    ? baseService.process
    : [
        {
          step: "01",
          title: "Org & Dependency Audit",
          desc: "Inspect active Apex triggers, Flows, SOQL queries, and external integration error logs."
        },
        {
          step: "02",
          title: "Solution Blueprint",
          desc: "Document data model updates, security permissions, and governor-safe integration contracts."
        },
        {
          step: "03",
          title: "Sandbox Sprint Delivery",
          desc: "Implement LWC, bulkified Apex, and record flows in isolated sandboxes with SFDX Git commits."
        },
        {
          step: "04",
          title: "Test Validation & Release",
          desc: "Verify >= 85% automated Apex test coverage, UAT sign-off, and structured release deployment."
        }
      ];

  const baseFaqs = baseService
    ? baseService.faqs.slice(0, 3)
    : SALESFORCE_FAQS.slice(0, 3);

  const localizedFaqs = [
    {
      question: `How does your Kolkata studio collaborate on ${config.seoShortTitle} with teams in ${city.name}?`,
      answer: `We schedule ${city.overlapWindow}. Engineers commit directly to your organization's Git repository, respond to Slack or Microsoft Teams messages in real time during your morning block, and walk through sprint demos every two weeks.`
    },
    {
      question: `How do you collaborate with ${city.name} teams on ${city.stateCode} privacy and code ownership?`,
      answer: `We work with your compliance team to implement requested technical controls (such as encryption, access controls, and consent hooks). You get direct repository access from Day 1 with full IP transfer upon final payment under a standard mutual NDA.`
    },
    ...baseFaqs
  ];

  return {
    city,
    stateData,
    config,
    baseService,
    matchedCaseStudy,
    matchedBlog,
    problemPoints,
    deliverables,
    techStack,
    processSteps,
    localizedFaqs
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
      "@type": "ProfessionalService",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
      email: SITE_CONFIG.contact.email,
      telephone: SITE_CONFIG.contact.phone,
      address: {
        "@type": "PostalAddress",
        streetAddress: SITE_CONFIG.contact.address,
        addressLocality: SITE_CONFIG.contact.city,
        addressRegion: SITE_CONFIG.contact.state,
        postalCode: SITE_CONFIG.contact.zip,
        addressCountry: SITE_CONFIG.contact.country
      }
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
