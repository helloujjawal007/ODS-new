export type CitySlug =
  | "new-york"
  | "los-angeles"
  | "chicago"
  | "houston"
  | "dallas"
  | "austin"
  | "san-francisco"
  | "seattle"
  | "miami"
  | "atlanta"
  | "boston"
  | "denver"
  | "phoenix"
  | "san-diego"
  | "charlotte";

export interface CityProfile {
  slug: CitySlug;
  name: string;
  shortName: string;
  stateSlug: string;
  stateName: string;
  stateCode: string;
  region: "Northeast" | "West Coast" | "Midwest" | "South" | "Mountain West";
  timezoneLabel: string;
  overlapWindow: string;
  corridors: string[];
  sectors: string[];
  regulatoryContext: string;
  localSummary: string;
  deliveryNotes: string;
  wikiUrl: string;
  nearbyCitySlugs: CitySlug[];
}

export const CITIES: Record<CitySlug, CityProfile> = {
  "new-york": {
    slug: "new-york",
    name: "New York City",
    shortName: "New York",
    stateSlug: "new-york",
    stateName: "New York",
    stateCode: "NY",
    region: "Northeast",
    timezoneLabel: "Eastern Time (ET / EST / EDT)",
    overlapWindow: "4 to 6 hours daily overlap (8:30 AM to 1:30 PM ET from our Kolkata studio)",
    corridors: ["Midtown Manhattan", "Flatiron District", "DUMBO Brooklyn"],
    sectors: ["Financial Services", "B2B SaaS", "Digital Media", "Direct-to-Consumer"],
    regulatoryContext: "Built with controls suited for NY SHIELD Act and 23 NYCRR 500 financial data governance requirements.",
    localSummary:
      "New York City product and engineering leaders work under tight release schedules across Manhattan and Brooklyn. Companies here regularly balance high concurrency, strict data access controls, and fast customer-facing web experiences without taking on excessive agency overhead.",
    deliveryNotes:
      "Our Kolkata engineers join morning Eastern Time standups, review pull requests in your GitHub or GitLab repositories, and ship verified staging builds on a two-week sprint cadence.",
    wikiUrl: "https://en.wikipedia.org/wiki/New_York_City",
    nearbyCitySlugs: ["boston", "charlotte", "chicago", "atlanta"]
  },
  "los-angeles": {
    slug: "los-angeles",
    name: "Los Angeles",
    shortName: "Los Angeles",
    stateSlug: "california",
    stateName: "California",
    stateCode: "CA",
    region: "West Coast",
    timezoneLabel: "Pacific Time (PT / PST / PDT)",
    overlapWindow: "4 to 5 hours daily overlap (8:00 AM to 12:30 PM PT from our Kolkata studio)",
    corridors: ["Silicon Beach", "Downtown LA Arts District", "Santa Monica"],
    sectors: ["DTC E-Commerce", "Media & Entertainment", "Consumer Mobile", "Creator Platforms"],
    regulatoryContext: "Engineered for California CCPA and CPRA privacy consent signals, Global Privacy Control headers, and data deletion workflows.",
    localSummary:
      "Los Angeles brands across Santa Monica, Venice, and Downtown LA rely on responsive mobile apps, fast storefronts, and scalable cloud APIs built for high-traffic product drops and media audiences.",
    deliveryNotes:
      "We sync daily with Pacific Time product owners during morning overlap hours in LA, combining direct Slack communication with asynchronous Loom walkthroughs for overnight progress.",
    wikiUrl: "https://en.wikipedia.org/wiki/Los_Angeles",
    nearbyCitySlugs: ["san-francisco", "san-diego", "seattle", "phoenix"]
  },
  "chicago": {
    slug: "chicago",
    name: "Chicago",
    shortName: "Chicago",
    stateSlug: "illinois",
    stateName: "Illinois",
    stateCode: "IL",
    region: "Midwest",
    timezoneLabel: "Central Time (CT / CST / CDT)",
    overlapWindow: "4 to 5 hours daily overlap (8:00 AM to 1:00 PM CT from our Kolkata studio)",
    corridors: ["West Loop / Fulton Market", "The Loop", "River North"],
    sectors: ["Logistics & Supply Chain", "FinTech & Trading", "B2B Distribution", "Healthcare Ops"],
    regulatoryContext: "Architected with attention to Illinois BIPA and regional commercial data protection requirements.",
    localSummary:
      "Chicago technology organizations bridge enterprise back-office systems with modern customer portals, order workflows, and real-time freight and trading dashboards across the Midwest.",
    deliveryNotes:
      "Our engineering team overlaps with Central Time morning blocks for architecture reviews, sprint planning, and production release support from our Kolkata studio.",
    wikiUrl: "https://en.wikipedia.org/wiki/Chicago",
    nearbyCitySlugs: ["dallas", "austin", "new-york", "atlanta"]
  },
  "houston": {
    slug: "houston",
    name: "Houston",
    shortName: "Houston",
    stateSlug: "texas",
    stateName: "Texas",
    stateCode: "TX",
    region: "South",
    timezoneLabel: "Central Time (CT / CST / CDT)",
    overlapWindow: "4 to 5 hours daily overlap (8:00 AM to 1:00 PM CT from our Kolkata studio)",
    corridors: ["Energy Corridor", "Downtown Houston", "Texas Medical Center"],
    sectors: ["Energy & Industrial Ops", "Healthcare Systems", "Logistics", "Enterprise B2B"],
    regulatoryContext: "Structured for Texas Data Privacy and Security Act (TDPSA) compliance and role-based enterprise access control.",
    localSummary:
      "Houston enterprises across energy, medical operations, and industrial logistics depend on dependable web portals, field-ready mobile apps, and structured CRM data pipelines.",
    deliveryNotes:
      "We maintain live Central Time morning overlap for direct standups, Jira grooming, and production handoffs directly into your cloud accounts.",
    wikiUrl: "https://en.wikipedia.org/wiki/Houston",
    nearbyCitySlugs: ["dallas", "austin", "chicago", "atlanta"]
  },
  "dallas": {
    slug: "dallas",
    name: "Dallas",
    shortName: "Dallas",
    stateSlug: "texas",
    stateName: "Texas",
    stateCode: "TX",
    region: "South",
    timezoneLabel: "Central Time (CT / CST / CDT)",
    overlapWindow: "4 to 5 hours daily overlap (8:00 AM to 1:00 PM CT from our Kolkata studio)",
    corridors: ["Uptown Dallas", "Las Colinas", "Legacy West / Plano"],
    sectors: ["Enterprise SaaS", "Telecommunications", "Financial Operations", "Supply Chain"],
    regulatoryContext: "Built around Texas TDPSA opt-out flows, encrypted storage policies, and strict audit logging.",
    localSummary:
      "Across Dallas-Fort Worth and Legacy West, regional headquarters and growth-stage software teams need scalable Salesforce integrations, modern web platforms, and maintainable cloud infrastructure.",
    deliveryNotes:
      "Dallas stakeholders get predictable two-week sprint deliveries and 4 to 5 hours of live Central Time collaboration every business day.",
    wikiUrl: "https://en.wikipedia.org/wiki/Dallas",
    nearbyCitySlugs: ["austin", "houston", "chicago", "denver"]
  },
  "austin": {
    slug: "austin",
    name: "Austin",
    shortName: "Austin",
    stateSlug: "texas",
    stateName: "Texas",
    stateCode: "TX",
    region: "South",
    timezoneLabel: "Central Time (CT / CST / CDT)",
    overlapWindow: "4 to 5 hours daily overlap (8:00 AM to 1:00 PM CT from our Kolkata studio)",
    corridors: ["Downtown Austin", "The Domain", "East Austin Tech Corridor"],
    sectors: ["B2B SaaS", "Developer Tools", "Cloud Software", "E-Commerce"],
    regulatoryContext: "Aligned with Texas Data Privacy and Security Act (TDPSA) standards and secure API token governance.",
    localSummary:
      "Austin startups and scaling SaaS businesses move fast on product iterations, organic acquisition, and CRM automation without wanting bloated vendor overhead.",
    deliveryNotes:
      "We commit clean TypeScript, Apex, and Terraform directly to your GitHub repositories and sync during Austin morning business hours.",
    wikiUrl: "https://en.wikipedia.org/wiki/Austin,_Texas",
    nearbyCitySlugs: ["dallas", "houston", "denver", "san-francisco"]
  },
  "san-francisco": {
    slug: "san-francisco",
    name: "San Francisco",
    shortName: "San Francisco",
    stateSlug: "california",
    stateName: "California",
    stateCode: "CA",
    region: "West Coast",
    timezoneLabel: "Pacific Time (PT / PST / PDT)",
    overlapWindow: "4 to 5 hours daily overlap (8:00 AM to 12:30 PM PT from our Kolkata studio)",
    corridors: ["SoMa", "Financial District", "Mission Bay"],
    sectors: ["Enterprise SaaS", "AI & Developer Platforms", "FinTech", "Cloud Infrastructure"],
    regulatoryContext: "Configured for California CCPA/CPRA privacy controls, strict Content Security Policy headers, and SOC-ready audit logging.",
    localSummary:
      "San Francisco software teams hold a high bar for TypeScript quality, Core Web Vitals, API latency, and predictable CI/CD automation across SoMa and the Bay Area.",
    deliveryNotes:
      "Operating from Kolkata, we align evening engineering hours with San Francisco morning standups for live code reviews, architecture planning, and sprint demos.",
    wikiUrl: "https://en.wikipedia.org/wiki/San_Francisco",
    nearbyCitySlugs: ["los-angeles", "san-diego", "seattle", "austin"]
  },
  "seattle": {
    slug: "seattle",
    name: "Seattle",
    shortName: "Seattle",
    stateSlug: "washington",
    stateName: "Washington",
    stateCode: "WA",
    region: "West Coast",
    timezoneLabel: "Pacific Time (PT / PST / PDT)",
    overlapWindow: "4 to 5 hours daily overlap (8:00 AM to 12:30 PM PT from our Kolkata studio)",
    corridors: ["South Lake Union", "Downtown Seattle", "Bellevue Tech Corridor"],
    sectors: ["Cloud Services", "Enterprise SaaS", "Retail & Logistics Tech", "Digital Health"],
    regulatoryContext: "Designed for Washington My Health My Data Act (MHMDA) consent isolation and multi-region AWS/GCP cloud practices.",
    localSummary:
      "Seattle and Bellevue organizations require well-tested cloud backends, high-throughput Next.js frontends, and crisp technical documentation that integrates cleanly with internal teams.",
    deliveryNotes:
      "Our engineers pair directly with Pacific Northwest technical leads every morning PT and deliver documented pull requests across your existing CI workflows.",
    wikiUrl: "https://en.wikipedia.org/wiki/Seattle",
    nearbyCitySlugs: ["san-francisco", "los-angeles", "denver", "chicago"]
  },
  "miami": {
    slug: "miami",
    name: "Miami",
    shortName: "Miami",
    stateSlug: "florida",
    stateName: "Florida",
    stateCode: "FL",
    region: "South",
    timezoneLabel: "Eastern Time (ET / EST / EDT)",
    overlapWindow: "4 to 6 hours daily overlap (8:30 AM to 1:30 PM ET from our Kolkata studio)",
    corridors: ["Brickell", "Wynwood", "Coral Gables"],
    sectors: ["Cross-Border FinTech", "Hospitality & Travel", "PropTech", "Logistics"],
    regulatoryContext: "Structured for Florida Digital Bill of Rights (FDBR) requirements and multi-currency payment workflows.",
    localSummary:
      "Miami companies in Brickell and Wynwood serve both domestic US and Latin American customers, needing multilingual storefronts, cross-platform mobile apps, and reliable CRM routing.",
    deliveryNotes:
      "Eastern Time teams enjoy up to 6 hours of direct overlap with our Kolkata studio, allowing real-time Slack threads, sprint planning, and rapid deployments.",
    wikiUrl: "https://en.wikipedia.org/wiki/Miami",
    nearbyCitySlugs: ["atlanta", "charlotte", "new-york", "houston"]
  },
  "atlanta": {
    slug: "atlanta",
    name: "Atlanta",
    shortName: "Atlanta",
    stateSlug: "georgia",
    stateName: "Georgia",
    stateCode: "GA",
    region: "South",
    timezoneLabel: "Eastern Time (ET / EST / EDT)",
    overlapWindow: "4 to 6 hours daily overlap (8:30 AM to 1:30 PM ET from our Kolkata studio)",
    corridors: ["Midtown Tech Square", "Buckhead", "Alpharetta"],
    sectors: ["Payments & FinTech", "Supply Chain Software", "B2B SaaS", "Healthcare IT"],
    regulatoryContext: "Engineered with encrypted data pipelines, RBAC controls, and audit trails fit for Southeast payment and logistics firms.",
    localSummary:
      "Atlanta anchors major US payments infrastructure, logistics operations, and Midtown SaaS growth, creating constant demand for reliable APIs, mobile experiences, and technical SEO.",
    deliveryNotes:
      "We collaborate live during Eastern Time morning windows across Midtown and Alpharetta teams while pushing tested code overnight.",
    wikiUrl: "https://en.wikipedia.org/wiki/Atlanta",
    nearbyCitySlugs: ["charlotte", "miami", "new-york", "dallas"]
  },
  "boston": {
    slug: "boston",
    name: "Boston",
    shortName: "Boston",
    stateSlug: "massachusetts",
    stateName: "Massachusetts",
    stateCode: "MA",
    region: "Northeast",
    timezoneLabel: "Eastern Time (ET / EST / EDT)",
    overlapWindow: "4 to 6 hours daily overlap (8:30 AM to 1:30 PM ET from our Kolkata studio)",
    corridors: ["Kendall Square", "Back Bay", "Seaport District"],
    sectors: ["Biotech & Life Sciences", "EdTech", "B2B Software", "FinTech"],
    regulatoryContext: "Built for Massachusetts 201 CMR 17.00 data security standards, strict TLS enforcement, and privacy-first architecture.",
    localSummary:
      "Boston and Cambridge teams in Kendall Square and Seaport demand research-grade accuracy, WCAG accessibility compliance, and scalable software architecture across regulated sectors.",
    deliveryNotes:
      "Eastern Time overlap provides 4 to 6 hours of synchronous daily communication alongside clear milestone deliverables and full code ownership.",
    wikiUrl: "https://en.wikipedia.org/wiki/Boston",
    nearbyCitySlugs: ["new-york", "charlotte", "chicago", "seattle"]
  },
  "denver": {
    slug: "denver",
    name: "Denver",
    shortName: "Denver",
    stateSlug: "colorado",
    stateName: "Colorado",
    stateCode: "CO",
    region: "Mountain West",
    timezoneLabel: "Mountain Time (MT / MST / MDT)",
    overlapWindow: "4 to 5 hours daily overlap (8:00 AM to 12:30 PM MT from our Kolkata studio)",
    corridors: ["LoDo / Union Station", "Denver Tech Center", "Boulder Corridor"],
    sectors: ["Cloud SaaS", "CleanTech & Energy", "Aerospace & Defense Tech", "Consumer Brands"],
    regulatoryContext: "Configured with Colorado Privacy Act (CPA) consent workflows and secure multi-region cloud backups.",
    localSummary:
      "Denver and Front Range software teams value transparent engineering partnerships, clean Next.js marketing platforms, and scalable product codebases built without agency bloat.",
    deliveryNotes:
      "Our Kolkata engineers hold a daily 4 to 5 hour overlap window with Mountain Time morning hours for live standups, PR reviews, and release checks.",
    wikiUrl: "https://en.wikipedia.org/wiki/Denver",
    nearbyCitySlugs: ["phoenix", "austin", "dallas", "chicago"]
  },
  "phoenix": {
    slug: "phoenix",
    name: "Phoenix",
    shortName: "Phoenix",
    stateSlug: "arizona",
    stateName: "Arizona",
    stateCode: "AZ",
    region: "Mountain West",
    timezoneLabel: "Mountain Standard Time (MST, year-round)",
    overlapWindow: "4 to 5 hours daily overlap (8:00 AM to 12:30 PM MST from our Kolkata studio)",
    corridors: ["Downtown Phoenix", "Tempe Innovation District", "Scottsdale Airpark"],
    sectors: ["Healthcare Ops", "FinTech", "Semiconductor & Manufacturing", "E-Commerce"],
    regulatoryContext: "Designed for encrypted customer records, field-level CRM permissions, and high-availability API uptime.",
    localSummary:
      "Across Phoenix, Tempe, and Scottsdale, expanding operations in healthcare, logistics, and fintech require dependable mobile apps, custom web portals, and automated cloud pipelines.",
    deliveryNotes:
      "Because Phoenix observes MST year-round, we coordinate predictable morning overlap sessions from Kolkata alongside recorded sprint walkthroughs.",
    wikiUrl: "https://en.wikipedia.org/wiki/Phoenix,_Arizona",
    nearbyCitySlugs: ["denver", "los-angeles", "san-diego", "dallas"]
  },
  "san-diego": {
    slug: "san-diego",
    name: "San Diego",
    shortName: "San Diego",
    stateSlug: "california",
    stateName: "California",
    stateCode: "CA",
    region: "West Coast",
    timezoneLabel: "Pacific Time (PT / PST / PDT)",
    overlapWindow: "4 to 5 hours daily overlap (8:00 AM to 12:30 PM PT from our Kolkata studio)",
    corridors: ["Sorrento Valley", "UTC / La Jolla", "Downtown Gaslamp"],
    sectors: ["Biotech & MedTech", "Defense & Aerospace", "Direct-to-Consumer", "B2B SaaS"],
    regulatoryContext: "Built for California CCPA/CPRA compliance, role-based access rules, and clean customer privacy preferences.",
    localSummary:
      "San Diego's life-science, consumer hardware, and SaaS teams depend on compliant software engineering, mobile companion apps, and technical SEO to reach national buyers.",
    deliveryNotes:
      "We sync daily during San Diego morning hours from Kolkata, pushing tested PRs into your repositories with clear technical documentation.",
    wikiUrl: "https://en.wikipedia.org/wiki/San_Diego",
    nearbyCitySlugs: ["los-angeles", "san-francisco", "phoenix", "seattle"]
  },
  "charlotte": {
    slug: "charlotte",
    name: "Charlotte",
    shortName: "Charlotte",
    stateSlug: "north-carolina",
    stateName: "North Carolina",
    stateCode: "NC",
    region: "South",
    timezoneLabel: "Eastern Time (ET / EST / EDT)",
    overlapWindow: "4 to 6 hours daily overlap (8:30 AM to 1:30 PM ET from our Kolkata studio)",
    corridors: ["Uptown Charlotte", "South End", "University Research Park"],
    sectors: ["Banking & FinTech", "Insurance Tech", "Energy Services", "Enterprise IT"],
    regulatoryContext: "Structured for strict financial data isolation, North Carolina breach-notification readiness, and role-scoped Salesforce governance.",
    localSummary:
      "Charlotte is a major East Coast financial and enterprise services center where reliability, clean CRM architecture, and secure cloud deployments drive digital operations.",
    deliveryNotes:
      "With up to 6 hours of direct Eastern Time overlap, Charlotte teams work closely with our senior engineers on architecture reviews and production rollouts.",
    wikiUrl: "https://en.wikipedia.org/wiki/Charlotte,_North_Carolina",
    nearbyCitySlugs: ["atlanta", "miami", "new-york", "boston"]
  }
};

export const CITY_LIST: CityProfile[] = Object.values(CITIES);

export function getCityBySlug(slug: string): CityProfile | undefined {
  return CITIES[slug as CitySlug];
}

export function getCitiesByStateSlug(stateSlug: string): CityProfile[] {
  return CITY_LIST.filter((c) => c.stateSlug === stateSlug);
}
