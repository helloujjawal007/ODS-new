import type { FaqEntry } from "@/components/seo/FaqSection";
import type { BlogPost } from "@/lib/blog-data";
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
      "Yes. All GitHub repositories, Figma design systems, Terraform modules, and cloud accounts stay under your organization's full ownership from day one."
  },
  {
    question: "How quickly can an engineering sprint start?",
    answer:
      "Most scoped sprints kick off within 1 to 2 weeks after an initial architecture review and milestone plan."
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
  }
];

export const LOCATIONS_HUB_FAQS: FaqEntry[] = [
  {
    question: "Which US regions and states do you support?",
    answer:
      "We serve businesses across 32 US states and 15 major metro hubs (including California, New York, Texas, Maryland, Florida, Illinois, Washington, and Massachusetts) with daily timezone overlap."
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
  }
];

export function buildBlogFaqs(post: BlogPost): FaqEntry[] {
  const firstHeading = post.toc?.[0]?.title || post.title;
  const secondHeading = post.toc?.[1]?.title || `${post.category} implementation details`;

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
      question: `Can your team help implement this ${post.category} architecture for our stack?`,
      answer: `Yes. Our senior engineers apply these exact patterns in production client engagements. Book a free technical consultation via our Contact page to review your architecture.`
    }
  ];
}

export function buildPortfolioFaqs(project: CaseStudy): FaqEntry[] {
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
      answer: `${project.summary} Verified production metrics: ${project.impactMetrics.slice(0, 3).join(", ")}.`
    }
  ];
}
