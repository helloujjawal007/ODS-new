import type { LocationData } from "./locations-data";

function hashState(slug: string): number {
  let h = 2166136261;
  for (let i = 0; i < slug.length; i++) {
    h ^= slug.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function formatStateMetaTitle(name: string): string {
  const fullCompany = `Custom Software Company in ${name}`;
  if (fullCompany.length <= 40) return fullCompany;
  const compact = `Custom Software in ${name}`;
  if (compact.length <= 40) return compact;
  return `Software Engineering: ${name}`;
}

export function enrichLocationData(loc: LocationData): LocationData {
  // Task 2: Protect Nebraska's existing title, H1, and copy verbatim
  if (loc.slug === "nebraska") {
    return loc;
  }
  const seed = hashState(loc.slug);
  const topCities = loc.majorCities.slice(0, 3).join(", ");
  const cityPair = loc.majorCities.slice(0, 2).join(" & ");
  const primaryMetro = loc.metros[0];
  const secondaryMetro = loc.metros[1] || loc.metros[0];
  const primarySector = loc.economicFocus.split(",")[0]?.trim() || loc.economicFocus;
  const tzShort = loc.timezone.split("(")[0].trim();

  const metaTitle = formatStateMetaTitle(loc.name);
  const h1 = `Custom Software Development & IT Consulting in ${loc.name}`;
  const rawMetaDesc = `Senior engineers building web apps, Salesforce & cloud for ${loc.name} (${cityPair}) teams. ${tzShort} overlap & Day 1 repo access.`;
  const metaDescription =
    rawMetaDesc.length > 155
      ? `Senior engineers building web, Salesforce & cloud software in ${loc.name} (${cityPair}). ${tzShort} overlap & Day 1 repo access.`
      : rawMetaDesc;

  const summaryLeads = [
    `Across ${loc.name} (${topCities}), technology teams building ${loc.economicFocus.toLowerCase()} software need dependable architecture without bloated agency overhead. From ${primaryMetro.name} (${primaryMetro.role}) to ${secondaryMetro.name}, organizations rely on modular TypeScript platforms, resilient CRM integrations, and maintainable cloud infrastructure.`,
    `In ${loc.name}, engineering leaders across ${topCities} balance rapid shipping cycles in ${primarySector} with strict operational reliability. Whether modernizing workflows around ${primaryMetro.name} or scaling distributed products across ${secondaryMetro.name}, teams need direct access to senior engineers.`,
    `${loc.name} businesses operating across ${topCities} demand clean full-stack architecture tailored to ${loc.economicFocus}. Pairing ${primaryMetro.role} requirements in ${primaryMetro.name} with scalable API design eliminates technical debt before it slows down customer growth.`
  ];

  const summarySecondPool = [
    `Our Kolkata engineering team works with ${loc.name} CTOs during ${loc.timezoneOverlap}, pushing code daily into ${loc.stateCode} client repositories with staging demos every fortnight and IP transfer completed at final settlement.`,
    `Through ${loc.timezoneOverlap}, senior engineers collaborate live with ${cityPair} stakeholders, committing directly inside private ${loc.name} Git organizations from Day 1 until final IP handover upon completion.`,
    `Teams in ${loc.name} get direct ${tzShort} overlap (${loc.timezoneOverlap}), bi-weekly staging releases, Day 1 source repository access, and full intellectual property assignment upon final invoice settlement.`
  ];

  const executiveSummary = `${summaryLeads[seed % summaryLeads.length]}\n\n${summarySecondPool[(seed + 1) % summarySecondPool.length]}`;

  const disciplines: LocationData["disciplines"] = [
    {
      title: `${loc.name} Next.js & TypeScript Platforms`,
      focus: `App Router, SSR & Edge Performance (${primaryMetro.techStack.slice(0, 3).join(" · ")})`,
      desc: `Custom customer portals and web applications engineered for ${primarySector} workloads in ${cityPair}, targeting sub-1.2s Largest Contentful Paint and WCAG accessibility.`,
      metrics: "LCP < 1.2s Target, WCAG 2.2 AA"
    },
    {
      title: `Salesforce CRM & ERP Bridges for ${loc.stateCode}`,
      focus: `Bulkified Apex, LWC, Flows & ${secondaryMetro.role}`,
      desc: `Governor-safe Salesforce customization and asynchronous webhook pipelines syncing ${loc.name} web apps, quoting flows, and ERP ledgers for ${secondaryMetro.name} operations.`,
      metrics: "Event-Driven Sync, Bulkified Apex"
    },
    {
      title: `iOS, Android & Cross-Platform Apps (${loc.stateCode})`,
      focus: "Swift, Kotlin, Flutter & Offline SQLite",
      desc: `Native and cross-platform mobile builds built for ${loc.name} field teams and consumers across ${topCities}, featuring encrypted local storage and smooth 60fps UI.`,
      metrics: "Offline Sync Ready, 60 FPS UI"
    },
    {
      title: `${loc.name} Multi-Cloud & DevOps Automation`,
      focus: `AWS, Azure, GCP, Terraform IaC (${primaryMetro.name})`,
      desc: `Reproducible Terraform cloud environments, Docker/Kubernetes pipelines, and ${loc.statuteName}-aligned network hardening for ${loc.stateCode} workloads.`,
      metrics: "99.9% Uptime Target, IaC Pipelines"
    }
  ];

  const architectureBlueprint: LocationData["architectureBlueprint"] = {
    presentation: `Next.js App Router, React Server Components, and global edge caching tuned for ${loc.name} audiences across ${topCities}.`,
    gateway: `Edge WAF, API gateway rate limiting, and TLS 1.3 enforcement built collaboratively with ${loc.stateCode} teams around ${loc.statuteName}.`,
    crmSync: `Asynchronous Salesforce CDC, bulkified Apex triggers, and idempotent queues supporting ${loc.caseStudy.industry} and ${primarySector} pipelines.`,
    database: `Managed PostgreSQL with pooled connections, Redis caching, and field-level encryption tailored for ${primaryMetro.name} production scale.`
  };

  const cadencePool = [
    `Two-week sprints matched to ${loc.name} ${tzShort} calendars with staging builds and async walkthroughs for ${cityPair} teams.`,
    `Fixed bi-weekly delivery cycles synced to ${loc.stateCode} ${tzShort} morning standups and live PR previews.`,
    `Iterative two-week milestones delivering tested ${primarySector} features directly to ${loc.name} staging environments.`
  ];
  const covPool = [
    `Automated unit, API, and Playwright browser checks covering ${loc.stateCode} critical flows toward a 90% coverage bar.`,
    `Strict TypeScript validation paired with automated unit and E2E suites targeting 90% coverage on ${primarySector} releases.`,
    `Continuous CI test gates combining Vitest/Jest suites and Playwright browser checks across ${loc.name} user journeys.`
  ];
  const ipPool = [
    `Your ${loc.stateCode} org receives Day 1 Git/cloud visibility, with full IP transfer completed at final invoice payment.`,
    `Direct Day 1 commits into ${loc.name} client repositories and full IP assignment upon final project payment.`,
    `Zero vendor lock-in: Day 1 GitHub/GitLab access for ${cityPair} stakeholders and full IP transfer upon final payment.`
  ];
  const slaPool = [
    `Structured production incident triage and synthetic uptime alerts tuned for ${loc.name} ${primaryMetro.name} workloads.`,
    `Fast 1-business-day response cadence backed by proactive uptime checks for ${loc.stateCode} production stacks.`,
    `Documented escalation runbooks and continuous health checks protecting ${loc.name} launches post-cutover.`
  ];

  const deliveryFramework: LocationData["deliveryFramework"] = {
    sprintCadence: cadencePool[seed % cadencePool.length],
    testCoverage: covPool[(seed + 1) % covPool.length],
    codeOwnership: ipPool[(seed + 2) % ipPool.length],
    incidentSla: slaPool[seed % slaPool.length]
  };

  const faq3Pool = [
    `${loc.name} clients receive Day 1 access to GitHub/GitLab repositories, Figma files, and cloud accounts, with full IP transfer finalized upon final payment.`,
    `Under our Terms, ${loc.stateCode} organizations hold Day 1 visibility into every commit and acquire 100% exclusive IP ownership upon final invoice settlement.`,
    `Everything built for your ${cityPair} team lives inside your own cloud and repository accounts from Day 1, with full IP transfer completing at final payment.`
  ];
  const faq5Pool = [
    `We respond to ${loc.name} briefs within 1 business day, map out milestones inside 2 to 3 business days post-discovery, and kick off most sprints within 1 to 2 weeks.`,
    `After your discovery call (replied within 1 business day), our ${primaryMetro.name} delivery squad delivers a technical SOW in 2–3 business days and starts sprints in 1–2 weeks.`,
    `Following an initial architecture review, ${cityPair} teams receive a scoped milestone estimate within 2–3 business days and begin sprint execution inside 10 business days.`
  ];

  const faqs: LocationData["faqs"] = [
    {
      q: `How do ${loc.name} teams coordinate daily sprints with your engineers?`,
      a: `We maintain ${loc.timezoneOverlap}. Engineers join live morning standups for ${cityPair} teams on Slack or Microsoft Teams, push pull requests directly into your repositories, and ship staging demos every two weeks.`
    },
    {
      q: `How do you address ${loc.statuteName} in ${loc.name} software builds?`,
      a: `We work directly with your ${loc.stateCode} security and compliance stakeholders on technical safeguards for ${loc.statuteName}. ${loc.statuteImpl}`
    },
    {
      q: `How do repository access and IP ownership work for ${loc.stateCode} clients?`,
      a: faq3Pool[seed % faq3Pool.length]
    },
    {
      q: `What ${loc.name} industries and tech stacks do you specialize in?`,
      a: `We regularly engineer software for ${loc.economicFocus} across ${topCities}, working in ${primaryMetro.techStack.slice(0, 4).join(", ")}, Next.js, TypeScript, Salesforce, and multi-cloud AWS/Azure/GCP.`
    },
    {
      q: `How fast can a scoped sprint start for our ${primaryMetro.name} team?`,
      a: faq5Pool[(seed + 1) % faq5Pool.length]
    }
  ];

  return {
    ...loc,
    metaTitle,
    metaDescription,
    h1,
    executiveSummary,
    disciplines,
    architectureBlueprint,
    deliveryFramework,
    faqs
  };
}
