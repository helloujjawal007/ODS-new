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
  | "charlotte"
  | "san-jose"
  | "raleigh"
  | "nashville"
  | "salt-lake-city"
  | "minneapolis"
  | "philadelphia"
  | "columbus"
  | "tampa"
  | "portland"
  | "indianapolis"
  | "detroit"
  | "baltimore"
  | "las-vegas"
  | "pittsburgh"
  | "kansas-city";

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
  },
  "san-jose": {
    slug: "san-jose",
    name: "San Jose",
    shortName: "San Jose",
    stateSlug: "california",
    stateName: "California",
    stateCode: "CA",
    region: "West Coast",
    timezoneLabel: "Pacific Time (PT / PST / PDT)",
    overlapWindow: "4 to 5 hours daily overlap (8:00 AM to 12:30 PM PT from our Kolkata studio)",
    corridors: ["Downtown San Jose", "North San Jose Tech Park", "Santa Clara & Cupertino Border"],
    sectors: ["Enterprise SaaS", "AI Infrastructure", "Cloud DevOps", "Hardware-Adjacent Software"],
    regulatoryContext: "Built for California CCPA and CPRA privacy consent signals, Global Privacy Control headers, and strict SOC-2-ready access logging.",
    localSummary:
      "San Jose anchors Silicon Valley's enterprise SaaS, AI infrastructure, and semiconductor-adjacent software ecosystems, where teams demand clean TypeScript architecture, fast iteration, and reliable cloud automation.",
    deliveryNotes:
      "Our Kolkata engineers join morning Pacific Time standups, push directly to your GitHub or GitLab repositories, and ship verified staging builds every two weeks.",
    wikiUrl: "https://en.wikipedia.org/wiki/San_Jose,_California",
    nearbyCitySlugs: ["san-francisco", "los-angeles", "san-diego", "seattle"]
  },
  "raleigh": {
    slug: "raleigh",
    name: "Raleigh",
    shortName: "Raleigh",
    stateSlug: "north-carolina",
    stateName: "North Carolina",
    stateCode: "NC",
    region: "South",
    timezoneLabel: "Eastern Time (ET / EST / EDT)",
    overlapWindow: "4 to 6 hours daily overlap (8:30 AM to 1:30 PM ET from our Kolkata studio)",
    corridors: ["Research Triangle Park", "Downtown Raleigh", "North Hills"],
    sectors: ["Biotech & Life Sciences", "B2B SaaS", "Cloud Engineering", "HealthTech"],
    regulatoryContext: "Structured for strict role-based data isolation, encrypted clinical/SaaS pipelines, and North Carolina data-breach compliance.",
    localSummary:
      "Raleigh and Research Triangle Park combine deep life-sciences R&D with high-growth B2B SaaS companies needing fast Next.js platforms, cloud DevOps, and dependable CRM integrations.",
    deliveryNotes:
      "With up to 6 hours of Eastern Time morning overlap, Raleigh teams collaborate directly with our senior architects on live Slack threads and sprint demos.",
    wikiUrl: "https://en.wikipedia.org/wiki/Raleigh,_North_Carolina",
    nearbyCitySlugs: ["charlotte", "atlanta", "baltimore", "new-york"]
  },
  "nashville": {
    slug: "nashville",
    name: "Nashville",
    shortName: "Nashville",
    stateSlug: "tennessee",
    stateName: "Tennessee",
    stateCode: "TN",
    region: "South",
    timezoneLabel: "Central Time (CT / CST / CDT)",
    overlapWindow: "4 to 5 hours daily overlap (8:30 AM to 1:00 PM CT from our Kolkata studio)",
    corridors: ["Downtown & The Gulch", "Cool Springs / Brentwood", "Music Row"],
    sectors: ["Healthcare IT", "FinTech", "Logistics Software", "Media & Hospitality Tech"],
    regulatoryContext: "Built with HIPAA-conscious access controls, Tennessee Information Protection Act (TIPA) readiness, and encrypted cloud APIs.",
    localSummary:
      "Nashville leads the Southeast in healthcare IT, logistics platforms, and fintech growth, requiring secure patient/provider portals, mobile apps, and scalable cloud infrastructure.",
    deliveryNotes:
      "Our engineers overlap daily with Central Time morning standups in Nashville, delivering clean PRs and Loom progress walkthroughs.",
    wikiUrl: "https://en.wikipedia.org/wiki/Nashville,_Tennessee",
    nearbyCitySlugs: ["atlanta", "charlotte", "indianapolis", "chicago"]
  },
  "salt-lake-city": {
    slug: "salt-lake-city",
    name: "Salt Lake City",
    shortName: "Salt Lake City",
    stateSlug: "utah",
    stateName: "Utah",
    stateCode: "UT",
    region: "Mountain West",
    timezoneLabel: "Mountain Time (MT / MST / MDT)",
    overlapWindow: "4 to 5 hours daily overlap (8:00 AM to 12:30 PM MT from our Kolkata studio)",
    corridors: ["Downtown SLC", "Silicon Slopes / Lehi", "Research Park"],
    sectors: ["B2B SaaS", "Shopify Plus E-Commerce", "FinTech", "Outdoor & Consumer Tech"],
    regulatoryContext: "Engineered for Utah Consumer Privacy Act (UCPA) opt-out compliance, strict CSP headers, and encrypted customer records.",
    localSummary:
      "Salt Lake City and the Silicon Slopes corridor power fast-scaling B2B SaaS products and high-volume Shopify Plus brands where Core Web Vitals and Salesforce CRM velocity directly drive revenue.",
    deliveryNotes:
      "We coordinate daily during Mountain Time morning hours from Kolkata with full source code ownership and two-week sprint milestones.",
    wikiUrl: "https://en.wikipedia.org/wiki/Salt_Lake_City",
    nearbyCitySlugs: ["denver", "las-vegas", "phoenix", "san-francisco"]
  },
  "minneapolis": {
    slug: "minneapolis",
    name: "Minneapolis",
    shortName: "Minneapolis",
    stateSlug: "minnesota",
    stateName: "Minnesota",
    stateCode: "MN",
    region: "Midwest",
    timezoneLabel: "Central Time (CT / CST / CDT)",
    overlapWindow: "4 to 5 hours daily overlap (8:30 AM to 1:00 PM CT from our Kolkata studio)",
    corridors: ["North Loop", "Downtown Minneapolis", "I-494 Enterprise Corridor"],
    sectors: ["Fortune 500 Retail", "MedTech", "Salesforce & ERP", "FinTech"],
    regulatoryContext: "Architected for Minnesota Consumer Data Privacy Act (MCDPA) compliance, enterprise RBAC, and healthcare-grade encryption.",
    localSummary:
      "Minneapolis hosts a dense concentration of Fortune 500 retail, medtech, and financial enterprises that depend on high-performance web platforms, Salesforce/ERP integrations, and accessible UI/UX.",
    deliveryNotes:
      "Our senior engineers join Central Time standups, maintain automated Playwright and unit test suites, and ship predictable two-week sprints.",
    wikiUrl: "https://en.wikipedia.org/wiki/Minneapolis",
    nearbyCitySlugs: ["chicago", "kansas-city", "indianapolis", "detroit"]
  },
  "philadelphia": {
    slug: "philadelphia",
    name: "Philadelphia",
    shortName: "Philadelphia",
    stateSlug: "pennsylvania",
    stateName: "Pennsylvania",
    stateCode: "PA",
    region: "Northeast",
    timezoneLabel: "Eastern Time (ET / EST / EDT)",
    overlapWindow: "4 to 6 hours daily overlap (8:30 AM to 1:30 PM ET from our Kolkata studio)",
    corridors: ["Center City", "University City", "King of Prussia"],
    sectors: ["Healthcare & Biotech", "FinTech", "B2B E-Commerce", "Enterprise SaaS"],
    regulatoryContext: "Designed for HIPAA-conscious patient workflows, strict Content Security Policies, and Pennsylvania breach-readiness standards.",
    localSummary:
      "Philadelphia's biotech, healthcare, and B2B commerce organizations across Center City and University City rely on fast, accessible web apps and resilient Salesforce/ERP pipelines.",
    deliveryNotes:
      "With up to 6 hours of daily Eastern Time overlap, Philadelphia product leaders work directly with our senior engineers on every release.",
    wikiUrl: "https://en.wikipedia.org/wiki/Philadelphia",
    nearbyCitySlugs: ["new-york", "baltimore", "pittsburgh", "boston"]
  },
  "columbus": {
    slug: "columbus",
    name: "Columbus",
    shortName: "Columbus",
    stateSlug: "ohio",
    stateName: "Ohio",
    stateCode: "OH",
    region: "Midwest",
    timezoneLabel: "Eastern Time (ET / EST / EDT)",
    overlapWindow: "4 to 6 hours daily overlap (8:30 AM to 1:30 PM ET from our Kolkata studio)",
    corridors: ["Short North", "Downtown Columbus", "Dublin & Easton Tech Hubs"],
    sectors: ["InsurTech", "Retail Tech", "Logistics & Supply Chain", "Cloud & DevOps"],
    regulatoryContext: "Structured for Ohio Data Protection Act safe-harbor alignment, encrypted customer databases, and automated security auditing.",
    localSummary:
      "Columbus combines major insurance, retail, and logistics enterprises with fast-growing cloud startups needing scalable Next.js portals, Shopify Plus builds, and AWS/Azure infrastructure.",
    deliveryNotes:
      "Our Eastern Time morning overlap supports real-time Slack pairing, live sprint demos, and transparent GitHub pull requests.",
    wikiUrl: "https://en.wikipedia.org/wiki/Columbus,_Ohio",
    nearbyCitySlugs: ["pittsburgh", "indianapolis", "detroit", "chicago"]
  },
  "tampa": {
    slug: "tampa",
    name: "Tampa",
    shortName: "Tampa",
    stateSlug: "florida",
    stateName: "Florida",
    stateCode: "FL",
    region: "South",
    timezoneLabel: "Eastern Time (ET / EST / EDT)",
    overlapWindow: "4 to 6 hours daily overlap (8:30 AM to 1:30 PM ET from our Kolkata studio)",
    corridors: ["Water Street Tampa", "Westshore Business District", "St. Petersburg Innovation District"],
    sectors: ["Cybersecurity", "FinTech", "Healthcare IT", "E-Commerce"],
    regulatoryContext: "Built for Florida Digital Bill of Rights compliance, defense-in-depth API security, and encrypted multi-tenant storage.",
    localSummary:
      "Tampa Bay has grown rapidly in cybersecurity, fintech, and healthcare IT, where organizations demand hardened cloud architectures, fast Next.js applications, and clean CRM automation.",
    deliveryNotes:
      "Our senior architects overlap up to 6 hours daily with Tampa teams on Eastern Time for discovery, code reviews, and sprint demos.",
    wikiUrl: "https://en.wikipedia.org/wiki/Tampa,_Florida",
    nearbyCitySlugs: ["miami", "atlanta", "charlotte", "nashville"]
  },
  "portland": {
    slug: "portland",
    name: "Portland",
    shortName: "Portland",
    stateSlug: "oregon",
    stateName: "Oregon",
    stateCode: "OR",
    region: "West Coast",
    timezoneLabel: "Pacific Time (PT / PST / PDT)",
    overlapWindow: "4 to 5 hours daily overlap (8:00 AM to 12:30 PM PT from our Kolkata studio)",
    corridors: ["Pearl District", "Central Eastside", "Silicon Forest / Hillsboro"],
    sectors: ["DTC & Apparel E-Commerce", "B2B SaaS", "Hardware-Adjacent Software", "CleanTech"],
    regulatoryContext: "Engineered for Oregon Consumer Privacy Act (OCPA) consent and GPC signals, strict CSP headers, and encrypted APIs.",
    localSummary:
      "Portland blends flagship DTC apparel brands and creative commerce with Silicon Forest SaaS and hardware-adjacent engineering teams seeking fast storefronts and maintainable TypeScript platforms.",
    deliveryNotes:
      "We sync daily with Pacific Time teams during Portland morning hours, pairing live Slack collaboration with asynchronous Loom demos.",
    wikiUrl: "https://en.wikipedia.org/wiki/Portland,_Oregon",
    nearbyCitySlugs: ["seattle", "san-francisco", "san-jose", "salt-lake-city"]
  },
  "indianapolis": {
    slug: "indianapolis",
    name: "Indianapolis",
    shortName: "Indianapolis",
    stateSlug: "indiana",
    stateName: "Indiana",
    stateCode: "IN",
    region: "Midwest",
    timezoneLabel: "Eastern Time (ET / EST / EDT)",
    overlapWindow: "4 to 6 hours daily overlap (8:30 AM to 1:30 PM ET from our Kolkata studio)",
    corridors: ["Mass Ave & Downtown Indy", "Carmel Tech Corridor", "Fishers Innovation District"],
    sectors: ["B2B SaaS", "Salesforce CRM & Marketing Cloud", "Life Sciences", "Logistics"],
    regulatoryContext: "Aligned with Indiana Consumer Data Protection Act (INCDPA) data minimization, encryption, and enterprise CRM governance.",
    localSummary:
      "Indianapolis is a premier Midwest B2B SaaS and Salesforce CRM center alongside major life-sciences and logistics operators needing bulkified Apex, custom LWC, and fast Next.js portals.",
    deliveryNotes:
      "With full Eastern Time morning overlap, Indianapolis teams collaborate directly with our certified Salesforce and Next.js architects.",
    wikiUrl: "https://en.wikipedia.org/wiki/Indianapolis",
    nearbyCitySlugs: ["chicago", "columbus", "nashville", "detroit"]
  },
  "detroit": {
    slug: "detroit",
    name: "Detroit",
    shortName: "Detroit",
    stateSlug: "michigan",
    stateName: "Michigan",
    stateCode: "MI",
    region: "Midwest",
    timezoneLabel: "Eastern Time (ET / EST / EDT)",
    overlapWindow: "4 to 6 hours daily overlap (8:30 AM to 1:30 PM ET from our Kolkata studio)",
    corridors: ["Downtown & Corktown", "Auburn Hills", "Ann Arbor Corridor"],
    sectors: ["Mobility & Auto-Tech", "Manufacturing ERP & CRM", "FinTech", "Connected Fleet Apps"],
    regulatoryContext: "Engineered for strict industrial/OEM data isolation, encrypted telematics pipelines, and role-scoped portal authentication.",
    localSummary:
      "Detroit and Southeast Michigan's mobility, automotive supplier, and fintech companies rely on offline-capable mobile fleet apps, modernized ERP/Salesforce bridges, and reliable cloud DevOps.",
    deliveryNotes:
      "Our engineers overlap daily on Eastern Time for sprint planning, pull request reviews, and live staging demonstrations.",
    wikiUrl: "https://en.wikipedia.org/wiki/Detroit",
    nearbyCitySlugs: ["chicago", "columbus", "pittsburgh", "indianapolis"]
  },
  "baltimore": {
    slug: "baltimore",
    name: "Baltimore",
    shortName: "Baltimore",
    stateSlug: "maryland",
    stateName: "Maryland",
    stateCode: "MD",
    region: "Northeast",
    timezoneLabel: "Eastern Time (ET / EST / EDT)",
    overlapWindow: "4 to 6 hours daily overlap (8:30 AM to 1:30 PM ET from our Kolkata studio)",
    corridors: ["Inner Harbor", "Canton & Harbor East", "BWI / Columbia Tech Corridor"],
    sectors: ["Cybersecurity", "Construction IT & Field Systems", "Healthcare Systems", "Logistics"],
    regulatoryContext: "Built for Maryland Online Data Privacy Act (MODPA) strict data minimization, HIPAA readiness, and Azure conditional access.",
    localSummary:
      "Baltimore organizations across healthcare, port logistics, cybersecurity, and commercial construction depend on Azure cloud modernization, field-to-office mobile apps, and hardened Next.js web portals.",
    deliveryNotes:
      "With up to 6 hours of Eastern Time overlap, Baltimore leaders work directly with our senior engineers with full code and cloud ownership.",
    wikiUrl: "https://en.wikipedia.org/wiki/Baltimore",
    nearbyCitySlugs: ["philadelphia", "new-york", "raleigh", "charlotte"]
  },
  "las-vegas": {
    slug: "las-vegas",
    name: "Las Vegas",
    shortName: "Las Vegas",
    stateSlug: "nevada",
    stateName: "Nevada",
    stateCode: "NV",
    region: "Mountain West",
    timezoneLabel: "Pacific Time (PT / PST / PDT)",
    overlapWindow: "4 to 5 hours daily overlap (8:00 AM to 12:30 PM PT from our Kolkata studio)",
    corridors: ["Downtown Innovation District", "Summerlin", "Henderson Tech Corridor"],
    sectors: ["Hospitality Tech", "Event & Ticketing Platforms", "High-Traffic E-Commerce", "FinTech"],
    regulatoryContext: "Architected for Nevada privacy opt-out laws, high-concurrency edge caching, PCI-aware checkout flows, and strict rate limiting.",
    localSummary:
      "Las Vegas hospitality groups, live-event platforms, and high-growth e-commerce brands require edge-cached Next.js storefronts, resilient mobile booking apps, and zero-downtime cloud infrastructure.",
    deliveryNotes:
      "We sync daily during Pacific Time morning hours from Kolkata, delivering load-tested web and mobile releases on two-week sprints.",
    wikiUrl: "https://en.wikipedia.org/wiki/Las_Vegas",
    nearbyCitySlugs: ["los-angeles", "phoenix", "salt-lake-city", "san-diego"]
  },
  "pittsburgh": {
    slug: "pittsburgh",
    name: "Pittsburgh",
    shortName: "Pittsburgh",
    stateSlug: "pennsylvania",
    stateName: "Pennsylvania",
    stateCode: "PA",
    region: "Northeast",
    timezoneLabel: "Eastern Time (ET / EST / EDT)",
    overlapWindow: "4 to 6 hours daily overlap (8:30 AM to 1:30 PM ET from our Kolkata studio)",
    corridors: ["Bakery Square & East Liberty", "Strip District (Robotics Row)", "Oakland"],
    sectors: ["AI & Robotics Software", "HealthTech", "Enterprise SaaS", "Industrial IoT"],
    regulatoryContext: "Designed for encrypted telemetry ingestion, strict API authentication, and HIPAA-conscious health-tech workflows.",
    localSummary:
      "Pittsburgh's Strip District and Bakery Square hub unites robotics, AI, and healthcare-tech startups with established enterprises seeking clean TypeScript frontends, Python/FastAPI backends, and AWS/GCP DevOps.",
    deliveryNotes:
      "Our senior engineers collaborate during Eastern Time morning hours with direct GitHub PR workflows and automated test suites.",
    wikiUrl: "https://en.wikipedia.org/wiki/Pittsburgh",
    nearbyCitySlugs: ["columbus", "philadelphia", "detroit", "baltimore"]
  },
  "kansas-city": {
    slug: "kansas-city",
    name: "Kansas City",
    shortName: "Kansas City",
    stateSlug: "missouri",
    stateName: "Missouri",
    stateCode: "MO",
    region: "Midwest",
    timezoneLabel: "Central Time (CT / CST / CDT)",
    overlapWindow: "4 to 5 hours daily overlap (8:30 AM to 1:00 PM CT from our Kolkata studio)",
    corridors: ["Crossroads Arts District", "Downtown KC", "Crown Center"],
    sectors: ["FinTech", "Supply Chain & Freight Logistics", "Telecom", "B2B SaaS"],
    regulatoryContext: "Built with encrypted financial/logistics pipelines, role-scoped CRM access, and resilient cloud failover.",
    localSummary:
      "Kansas City sits at the center of US freight logistics, fintech, and enterprise telecom, where organizations modernize legacy portals into fast Next.js web apps and integrated Salesforce/ERP workflows.",
    deliveryNotes:
      "Our Central Time overlap window supports daily standups, architecture reviews, and transparent milestone sprint deliveries.",
    wikiUrl: "https://en.wikipedia.org/wiki/Kansas_City,_Missouri",
    nearbyCitySlugs: ["chicago", "minneapolis", "dallas", "denver"]
  }
};

export const CITY_LIST: CityProfile[] = Object.values(CITIES);

export function getCityBySlug(slug: string): CityProfile | undefined {
  return CITIES[slug as CitySlug];
}

export function getCitiesByStateSlug(stateSlug: string): CityProfile[] {
  return CITY_LIST.filter((c) => c.stateSlug === stateSlug);
}
