import type { FaqEntry } from "@/components/seo/FaqSection";
import type { BlogPost } from "@/lib/blog-data";
import { AUTHOR_DIRECTORY } from "@/lib/authors-data";
import type { CaseStudy } from "@/lib/portfolio-data";

export const HOME_FAQS: FaqEntry[] = [
  {
    question: "What engineering services does Cloud Consultancy specialize in?",
    answer:
      "We build custom Next.js web platforms, cloud DevOps infrastructure (AWS, Azure, GCP), Salesforce CRM integrations, Shopify Plus storefronts, native iOS/Android and cross-platform mobile apps, and technical SEO remediation."
  },
  {
    question: "Who works on my project once we start?",
    answer:
      "You work directly with the senior software engineers writing your code, never handed off to junior teams or non-technical middlemen, with daily overlap during US business hours."
  },
  {
    question: "Do we own 100% of the source code and cloud infrastructure?",
    answer:
      "Yes. All GitHub repositories, Figma design systems, Terraform modules, and cloud accounts stay in your organization's accounts with Day 1 repository access and full intellectual property transfer upon final payment."
  },
  {
    question: "How quickly can an engineering sprint start?",
    answer:
      "Most scoped sprints kick off within 1 to 2 weeks after an initial architecture review and milestone plan."
  },
  {
    question: "Do you provide ongoing maintenance and post-launch support?",
    answer:
      "Yes. Every launch includes a 30-day engineering warranty, and we offer SLA-backed maintenance retainers for 24/7 uptime monitoring, security patching, and continuous feature delivery."
  }
];

export const ABOUT_FAQS: FaqEntry[] = [
  {
    question: "Where is Cloud Consultancy based and how do you collaborate with US clients?",
    answer:
      "Our engineering studio operates from Kolkata, India, with 4 to 5 hours of daily overlap across US Eastern, Central, Mountain, and Pacific timezones for live standups, sprint demos, and Slack or Microsoft Teams coordination."
  },
  {
    question: "Do you work under mutual NDA?",
    answer:
      "Yes. Every inquiry, codebase audit, and architecture brief is covered under strict mutual NDA protection from the first call."
  },
  {
    question: "How is code quality enforced across sprints?",
    answer:
      "Every pull request requires strict TypeScript typing, automated unit/integration tests, Playwright end-to-end verification, and Core Web Vitals checks before merging."
  },
  {
    question: "Can we retain your engineers after the initial build launches?",
    answer:
      "Yes. Many clients transition into dedicated monthly retainers for roadmap expansion, security updates, and infrastructure monitoring without losing architectural context."
  },
  {
    question: "Do we retain full intellectual property and repository ownership?",
    answer:
      "Yes. Code is committed directly to your organization's GitHub or GitLab repositories from Day 1 and deployed into your own AWS, Azure, GCP, or Vercel accounts, with full IP transfer upon final payment."
  }
];

export const SERVICES_HUB_FAQS: FaqEntry[] = [
  {
    question: "What engagement models do you offer for software development consulting?",
    answer:
      "We offer fixed-scope milestone sprints for defined launches, dedicated engineering squads for ongoing roadmap velocity, and SLA-backed maintenance retainers for existing production systems."
  },
  {
    question: "Can you take over and modernize an existing codebase?",
    answer:
      "Yes. We regularly audit, stabilize, and migrate legacy WordPress, PHP, React, or Salesforce orgs into maintainable modern architectures without downtime."
  },
  {
    question: "How do you connect web platforms with Salesforce or ERP tools?",
    answer:
      "We build asynchronous webhook queues, bulkified Apex triggers, Change Data Capture streams, and REST/GraphQL API layers so CRM records stay synchronized reliably."
  },
  {
    question: "Are Core Web Vitals and technical SEO built into every web project?",
    answer:
      "Yes. Every Next.js and storefront build is engineered for fast LCP, low CLS, clean semantic HTML, and dynamic JSON-LD structured data out of the box."
  },
  {
    question: "What happens if we need changes to scope mid-project?",
    answer:
      "Our two-week sprint structure lets you reprioritize upcoming milestones between sprints with transparent effort and timeline visibility."
  }
];

export const PORTFOLIO_HUB_FAQS: FaqEntry[] = [
  {
    question: "Are the case studies built for real production environments?",
    answer:
      "Yes. Every case study reflects real architectural challenges, including Core Web Vitals remediation, HIPAA/MODPA security workflows, Salesforce governor-limit engineering, and high-throughput e-commerce."
  },
  {
    question: "Can we request a technical walkthrough of a similar architecture?",
    answer:
      "Yes. Reach out through our contact form and an architect who led a comparable build will walk through stack choices, trade-offs, and sprint milestones."
  },
  {
    question: "Do you provide post-launch support after case study delivery?",
    answer:
      "All production deliveries include a 30-day warranty period plus optional ongoing monitoring, security patching, and feature iteration retainers."
  },
  {
    question: "What tech stacks are most commonly used across your shipped projects?",
    answer:
      "Our production stack centers on Next.js, TypeScript, React, Node.js, PostgreSQL, Salesforce Apex/LWC, Shopify Plus, Swift, Kotlin, Flutter, and AWS/Azure/GCP."
  },
  {
    question: "How do you measure success on client engineering engagements?",
    answer:
      "We track concrete engineering and business telemetry—such as Lighthouse Core Web Vitals, API latency, automated test coverage, conversion lift, and incident-free uptime."
  }
];

export const CONTACT_FAQS: FaqEntry[] = [
  {
    question: "How fast will an engineer reply to my inquiry?",
    answer:
      "A senior software architect reviews every submission and responds within 1 business day with concrete technical questions or proposed next steps."
  },
  {
    question: "What details help make the initial scoping call productive?",
    answer:
      "Sharing your current tech stack, primary integration goals, target launch timeline, and whether you are building greenfield or modernizing an existing platform helps us prepare relevant architecture recommendations."
  },
  {
    question: "Is there any cost or obligation for the first consultation?",
    answer:
      "No. The initial discovery review and architecture feedback session are complimentary."
  },
  {
    question: "Can we sign a mutual NDA before sharing repository or business details?",
    answer:
      "Yes. We gladly execute a standard mutual NDA prior to reviewing existing codebases, cloud environments, or product roadmaps."
  },
  {
    question: "Do you work with both startups and established enterprises?",
    answer:
      "Yes. We partner with funded startups launching v1 platforms as well as mid-market and enterprise teams modernizing legacy systems and CRM pipelines."
  }
];

export const PROCESS_FAQS: FaqEntry[] = [
  {
    question: "How long is each delivery sprint?",
    answer:
      "We run focused two-week sprints with continuous staging previews, async Loom walkthroughs, and live sprint reviews at the end of every cycle."
  },
  {
    question: "What automated testing is included before release?",
    answer:
      "Every milestone includes TypeScript type verification, unit and integration tests, Playwright browser checks, security header validation, and Lighthouse Core Web Vitals checks."
  },
  {
    question: "How is IP transferred at the end of an engagement?",
    answer:
      "Repositories live in your GitHub or GitLab organization from day one, and all production credentials, DNS, and documentation are handed over cleanly with full client ownership."
  },
  {
    question: "How do you handle staging environments and code reviews?",
    answer:
      "Every pull request triggers automated CI checks and deploys to an isolated staging preview URL so your team can test features before production release."
  },
  {
    question: "What happens during the post-launch warranty window?",
    answer:
      "For 30 days after launch, we monitor production logs, resolve any functional regressions at no extra cost, and tune performance based on real traffic."
  }
];

export const LOCATIONS_HUB_FAQS: FaqEntry[] = [
  {
    question: "Which US regions and states do you support?",
    answer:
      "We serve businesses across major US states and metro hubs (including California, New York, Texas, Maryland, Florida, Illinois, Washington, and Massachusetts) with daily timezone overlap."
  },
  {
    question: "Do you support state-specific privacy regulations like CCPA or MODPA?",
    answer:
      "Yes. Our web and cloud implementations bake in data minimization, consent controls, strict Content Security Policies, and encrypted storage aligned with state and federal privacy rules."
  },
  {
    question: "Can we start with a focused audit before committing to a multi-month build?",
    answer:
      "Yes. Many US teams begin with a targeted codebase, cloud cost, or technical SEO audit before moving into sprint delivery."
  },
  {
    question: "How do daily standups and demos work with US business hours?",
    answer:
      "Our engineers maintain a dedicated 4-to-5-hour overlap window with EST, CST, MST, and PST teams for live standups, Slack/Teams threads, and sprint reviews."
  },
  {
    question: "Do US clients own 100% of the code and cloud accounts?",
    answer:
      "Yes. All source code, design tokens, and cloud infrastructure stay under your company's direct ownership and billing from day one."
  }
];

export const BLOG_HUB_FAQS: FaqEntry[] = [
  {
    question: "Who writes the engineering notes and field guides?",
    answer:
      "All technical articles are authored and reviewed by our senior engineering and technical SEO team based on real production benchmarks and architecture audits."
  },
  {
    question: "How often are new technical articles published?",
    answer:
      "We publish regularly on Next.js App Router, React 19, cloud DevOps, database migrations, mobile engineering, Salesforce CRM, and technical SEO."
  },
  {
    question: "Can we use the code patterns shown in the guides?",
    answer:
      "Yes. Code snippets are written to demonstrate production-safe TypeScript, SQL, Terraform, and Swift/Kotlin patterns you can adapt or discuss with our team."
  },
  {
    question: "Are the benchmarks and postmortems based on real deployments?",
    answer:
      "Yes. Every postmortem and performance benchmark reflects production telemetry, real debugging workflows, and verified Core Web Vitals or API metrics."
  },
  {
    question: "Can we book an engineering review for a topic covered on the blog?",
    answer:
      "Yes. Use our contact form to request an architecture review on any Next.js, Salesforce, DevOps, or SEO topic discussed in our field notes."
  }
];

export const PRIVACY_FAQS: FaqEntry[] = [
  {
    question: "What information does Cloud Consultancy collect from website visitors?",
    answer:
      "We collect only the contact and project details you voluntarily submit in our inquiry or newsletter forms, along with minimal technical diagnostics needed to keep the site fast and secure."
  },
  {
    question: "Do you sell or share client inquiry data with third-party marketers?",
    answer:
      "No. We never sell, rent, or trade your personal or project information to third-party advertisers or data brokers."
  },
  {
    question: "How are client repositories and credentials protected during an engagement?",
    answer:
      "All active client engagements operate under mutual NDA with least-privilege access, encrypted secret management, and direct commits to your organization's repositories."
  },
  {
    question: "How can I request deletion or export of my submitted inquiry data?",
    answer:
      "Email cloudconsultancy.ad@gmail.com at any time to request access, correction, or complete deletion of your contact records."
  },
  {
    question: "Do you comply with regional privacy standards such as GDPR, CCPA, and MODPA?",
    answer:
      "Yes. Our data-handling practices follow strict data minimization, explicit consent, and purpose-limitation standards aligned with GDPR, CCPA, and MODPA."
  }
];

export const TERMS_FAQS: FaqEntry[] = [
  {
    question: "Who owns the source code and intellectual property built during a project?",
    answer:
      "Upon final invoice settlement for a Statement of Work, the client retains 100% exclusive ownership of all bespoke source code, design assets, and documentation."
  },
  {
    question: "How are project scopes, milestones, and timelines formalized?",
    answer:
      "Every engagement is governed by a mutually signed Statement of Work specifying deliverables, acceptance criteria, sprint cadence, and target launch dates."
  },
  {
    question: "Do you include a post-launch warranty on custom software builds?",
    answer:
      "Yes. Custom production deployments include a 30-to-60-day bug-fixing warranty covering functional regressions against the agreed specification."
  },
  {
    question: "Are there any recurring licensing fees or vendor lock-in?",
    answer:
      "No. We build on open, standard frameworks and deploy directly into your own cloud and repository accounts with zero proprietary runtime fees."
  },
  {
    question: "How are scope changes or additional features handled?",
    answer:
      "Any new requirements outside the active Statement of Work are scoped transparently as an addendum or prioritized into an upcoming sprint before work begins."
  }
];

export function buildBlogFaqs(post: BlogPost): FaqEntry[] {
  if (post.slug === "salesforce-platform-events-change-data-capture-kafka") {
    return [
      {
        question: "What are the Salesforce CDC limits?",
        answer:
          "Salesforce Change Data Capture enforces entity selection limits (typically up to 5 standard/custom objects without the CDC add-on) plus 24-hour event delivery entitlements (such as 25,000–50,000 delivered events by edition, scaling higher with the High-Volume add-on) and 72-hour event bus retention. Batching consumers and persisting Replay IDs prevents missed events or allocation exhaustion."
      },
      {
        question: "Does the Salesforce platform support event-driven architecture with Kafka?",
        answer:
          "Yes. Salesforce supports event-driven architecture with Apache Kafka via the gRPC-based Pub/Sub API and Change Data Capture or Platform Events. A resilient Node.js or Java consumer subscribes to Salesforce channels, checkpoints Replay IDs in Redis/PostgreSQL, and partitions Kafka topics by RecordId."
      },
      {
        question: "How long does Salesforce retain Change Data Capture and Platform Events?",
        answer:
          "Salesforce retains published Change Data Capture and High-Volume Platform Events on the event bus for up to 72 hours, allowing disconnected Kafka bridge workers to resume streaming from their last saved Replay ID."
      },
      {
        question: "Should we choose Change Data Capture (CDC) or High-Volume Platform Events?",
        answer:
          "Use Change Data Capture when downstream databases or warehouses need automatic delta payloads for Salesforce sObject changes (Lead, Account, Opportunity), and use Platform Events for custom domain workflows or cross-system notifications without polluting database tables."
      },
      {
        question: "How do you guarantee idempotent processing between Salesforce and Kafka?",
        answer:
          "Because pub/sub streaming provides at-least-once delivery, downstream consumers compute a deterministic idempotency key from RecordId, CommitTimestamp, and ChangeType before writing updates, routing malformed payloads to a Dead Letter Queue (DLQ)."
      }
    ];
  }

  if (post.slug === "chrome-extension-manifest-v3-migration-guide") {
    return [
      {
        question: "Why do Manifest V2 Chrome extensions fail or get disabled?",
        answer:
          "Google Chrome and Microsoft Edge have phased out Manifest V2 in favor of Manifest V3, blocking MV2 updates and progressively disabling legacy extensions that rely on persistent background pages or broad blocking webRequest scripts."
      },
      {
        question: "How do ephemeral MV3 service workers keep state without timing out?",
        answer:
          "Because Chromium suspends idle MV3 service workers after roughly 30 seconds, state must move out of global memory into chrome.storage.local or chrome.storage.session, with periodic tasks scheduled through chrome.alarms."
      },
      {
        question: "What replaces chrome.webRequest in Manifest V3?",
        answer:
          "Network header rewriting, redirects, and blocking move to declarativeNetRequest static and session JSON rulesets evaluated natively by the browser without waking a JavaScript thread on each request."
      },
      {
        question: "Can a Chrome extension parse DOM or use eval() under Manifest V3?",
        answer:
          "Manifest V3 prohibits eval(), new Function(), and remotely hosted scripts. DOM-dependent operations must move into a content script or a dedicated chrome.offscreen document rather than the service worker."
      },
      {
        question: "How do we avoid Chrome Web Store review rejections during MV3 migration?",
        answer:
          "Minimize permissions (preferring activeTab over <all_urls>), move URL patterns into host_permissions, attach a transparent privacy policy, and include clear reviewer testing instructions."
      },
      {
        question: "Can Cloud Consultancy migrate our extension and maintain store compliance ongoing?",
        answer:
          "Yes. Our engineers migrate legacy MV2 extensions to strict Manifest V3 TypeScript architectures, manage Chrome Web Store and Edge Add-ons submissions, and offer ongoing maintenance retainers."
      }
    ];
  }

  const firstHeading = post.toc?.[0]?.title || post.title;
  const secondHeading = post.toc?.[1]?.title || `${post.category} implementation details`;
  const authorName = post.author?.name || AUTHOR_DIRECTORY.Anjali.name;

  return [
    {
      question: `What is the key engineering takeaway from "${post.title}"?`,
      answer: post.excerpt
    },
    {
      question: `Which production topics are covered in this ${post.category} guide?`,
      answer: `This guide walks through ${firstHeading} and ${secondHeading}, along with architecture trade-offs, security safeguards, and deployment patterns.`
    },
    {
      question: `Who authored and reviewed this ${post.category} article?`,
      answer: `This technical breakdown was written by ${authorName} (${post.author?.role || "Senior Software Architect"}) and verified against production engineering standards.`
    },
    {
      question: `How long does it take to read and apply these patterns?`,
      answer: `The article is a ${post.readingTime} read designed for engineering leads who want actionable, production-tested patterns without fluff.`
    },
    {
      question: `Can your team help implement this ${post.category} architecture for our stack?`,
      answer: `Yes. Our senior engineers apply these exact patterns in production client engagements. Book a free technical consultation via our Contact page to review your architecture.`
    }
  ];
}

export function buildPortfolioFaqs(project: CaseStudy): FaqEntry[] {
  const metricsSummary = project.impactMetrics
    .slice(0, 3)
    .map((m) => `${m.label}: ${m.value}`)
    .join(", ");

  return [
    {
      question: `What problem did ${project.client} need solved?`,
      answer: project.challenge
    },
    {
      question: `How did the engineering team architect the ${project.category} solution?`,
      answer: project.solution
    },
    {
      question: `What measurable impact did this ${project.industry} engagement achieve?`,
      answer: `${project.summary} Verified production metrics: ${metricsSummary}.`
    },
    {
      question: `Which core technologies were used in the ${project.client} build?`,
      answer: `The production architecture leveraged ${project.tags.join(", ")} with automated CI/CD verification and full client repository ownership.`
    },
    {
      question: `Can Cloud Consultancy build a similar ${project.category} system for our team?`,
      answer: `Yes. Reach out through our Contact page to schedule a technical walkthrough and sprint scoping session with our senior architects.`
    }
  ];
}
