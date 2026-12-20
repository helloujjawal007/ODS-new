import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  MapPin,
  ArrowRight,
  HardHat,
  Cloud,
  Code2,
  ShieldCheck,
  Building2,
  CheckCircle2,
  Clock,
  FileCheck
} from "lucide-react";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import QuickConsultationForm from "@/components/forms/QuickConsultationForm";
import PublishedRelatedPosts from "@/components/blog/PublishedRelatedPosts";
import {
  SITE_CONFIG,
  buildMetadata,
  getBreadcrumbJsonLd,
  getFaqJsonLd
} from "@/lib/seo-config";

export const metadata: Metadata = buildMetadata({
  title: "IT Consulting Maryland & Azure Cloud",
  description:
    "IT consulting Maryland businesses trust for construction IT, Azure cloud, and custom software in Baltimore & Gaithersburg. Book a free consultation.",
  path: "/locations/maryland/",
  image: "/images/locations/location_maryland_hero.webp"
});

const MARYLAND_FAQS = [
  {
    question: "What industries do your IT consulting Maryland services support?",
    answer:
      "We focus on commercial construction contractors, I-270 biotech and life sciences organizations, and regional logistics or professional service firms across Baltimore, Gaithersburg, Rockville, and Westminster."
  },
  {
    question: "How do you provide IT support for construction contractors in Maryland?",
    answer:
      "We configure field-to-office cloud file sharing, Azure Virtual Desktop for CAD and estimating software, Microsoft 365 conditional access, and reliable mobile workflows connecting job-site superintendents with accounting and ERP systems."
  },
  {
    question: "Do you handle Azure cloud services and custom software development in Gaithersburg and Rockville?",
    answer:
      "Yes. Our engineers design and migrate Azure workloads, automate CI/CD pipelines, and build custom Next.js portals and secure APIs tailored for Gaithersburg, Rockville, and Baltimore teams."
  },
  {
    question: "How do Maryland teams collaborate with your engineers during Eastern Time business hours?",
    answer:
      "We schedule daily Eastern Time overlap for live standups, sprint reviews, and Slack or Microsoft Teams collaboration, with Day 1 access to your GitHub or Azure DevOps repositories and full IP transfer upon final payment."
  },
  {
    question: "Do your Maryland software and cloud systems support MODPA privacy compliance?",
    answer:
      "Yes. We build data minimization, role-based access controls, encryption at rest and in transit, and consent workflows aligned with the Maryland Online Data Privacy Act (MODPA) and HIPAA where required."
  },
  {
    question: "What software and cloud stack do Maryland construction firms use to connect job sites?",
    answer:
      "We pair Microsoft Azure Virtual Desktop for remote estimating/CAD, Azure SQL + Power BI job-costing dashboards, and offline-capable Android/iOS inspection apps connected to your back-office ERP."
  },
  {
    question: "Can you run both AWS and Microsoft Azure environments for Maryland companies?",
    answer:
      "Yes. Our cloud architects manage Azure App Service, AKS, and Microsoft 365 alongside AWS workloads using versioned Terraform modules and automated GitHub Actions or Azure DevOps pipelines."
  },
  {
    question: "Do you handle UI/UX and e-commerce builds in Baltimore alongside IT consulting?",
    answer:
      "Yes. Our engineers deliver dedicated UX design in Baltimore and Shopify/BigCommerce storefronts alongside Azure infrastructure and custom web portals."
  }
];

const MARYLAND_CITIES = [
  {
    city: "Baltimore",
    corridor: "Inner Harbor, Port & Enterprise Services",
    summary:
      "Azure cloud migrations, legacy .NET and web application modernization, and secure partner portals for Baltimore logistics, healthcare, and commercial service firms.",
    focus: ["Azure Cloud Migration", "Enterprise Web Portals", "Microsoft 365 Security"]
  },
  {
    city: "Gaithersburg",
    corridor: "I-270 Life Sciences & Tech Corridor",
    summary:
      "Custom software development in Gaithersburg for growing SaaS companies, lab data teams, and multi-site operations needing fast TypeScript apps and clean API integrations.",
    focus: ["Custom Software Development", "API & ERP Integrations", "MODPA Data Controls"]
  },
  {
    city: "Rockville",
    corridor: "BioHealth, Legal & Regulated Workloads",
    summary:
      "HIPAA-ready web platforms, encrypted document workflows, and Azure identity hardening for Rockville clinical research teams and regulated professional practices.",
    focus: ["Encrypted Data Workflows", "Role-Based Access", "Azure Cloud Governance"]
  },
  {
    city: "Westminster",
    corridor: "Carroll County Construction & Field Operations",
    summary:
      "Dedicated IT support for construction contractors in Westminster and Central Maryland, unifying field tablets, estimating suites, and job-costing tools in the cloud.",
    focus: ["Construction Field IT", "Remote CAD Access", "Job-Site Sync & Backups"]
  }
];

export default function MarylandLocationPage() {
  const breadcrumbItems = [
    { label: "Locations", href: "/locations/" },
    { label: "Maryland" }
  ];

  const breadcrumbSchema = getBreadcrumbJsonLd([
    { name: "Home", url: "/" },
    { name: "Locations", url: "/locations/" },
    { name: "Maryland", url: "/locations/maryland/" }
  ]);

  const marylandServiceSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": "IT Consulting Maryland: Cloud Consultancy",
    "url": `${SITE_CONFIG.url}/locations/maryland/`,
    "description":
      "IT consulting Maryland businesses trust for construction IT support, Azure cloud services, and custom software development across Baltimore, Gaithersburg, Rockville, and Westminster.",
    "image": `${SITE_CONFIG.url}/images/locations/location_maryland_hero.webp`,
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
    "areaServed": {
      "@type": "AdministrativeArea",
      "name": "Maryland",
      "sameAs": "https://en.wikipedia.org/wiki/Maryland"
    },
    "parentOrganization": {
      "@id": `${SITE_CONFIG.url}/#organization`
    }
  };

  const faqSchema = getFaqJsonLd(MARYLAND_FAQS);

  return (
    <div className="py-8 bg-white text-[#0F172A] font-sans selection:bg-[#2563EB] selection:text-white">
      <JsonLd id="schema-breadcrumb-maryland" data={breadcrumbSchema} />
      <JsonLd id="schema-service-maryland" data={marylandServiceSchema} />
      <JsonLd id="schema-faq-maryland" data={faqSchema} />

      <div className="w-full lg:max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={breadcrumbItems} />

        {/* Hero Section */}
        <section className="my-8 lg:my-12 border-b border-[#E2E8F0] pb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#EFF6FF] border border-[#BFDBFE] text-[#1D4ED8] text-xs font-mono font-medium">
                <MapPin className="w-3.5 h-3.5 text-[#2563EB]" />
                <span>Maryland · Baltimore, Gaithersburg, Rockville &amp; Westminster</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-serif font-normal text-[#0F172A] tracking-tight leading-tight">
                IT Consulting Maryland Teams Trust for Cloud &amp; Construction Systems
              </h1>

              <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                Our <strong>IT consulting Maryland</strong> practice helps regional businesses modernize aging infrastructure, secure field operations, and ship reliable software. From Azure cloud services in Maryland and construction IT consulting for general contractors to custom software development in Gaithersburg, you work directly with senior engineers on Eastern Time overlap.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#maryland-consultation"
                  className="px-6 py-3 rounded-[6px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold inline-flex items-center space-x-2 shadow-sm transition-colors"
                >
                  <span>Request a Free Maryland IT Assessment</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
                <Link
                  href="/services/cloud-devops/"
                  className="px-5 py-3 rounded-[6px] bg-[#F8FAFC] hover:bg-[#EFF6FF] border border-[#CBD5E1] text-[#0F172A] text-xs font-semibold inline-flex items-center space-x-1.5 transition-colors"
                >
                  <span>Cloud &amp; Azure DevOps</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#2563EB]" />
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2 text-xs text-[#334155]">
                <div className="flex items-center space-x-1.5 bg-[#F8FAFC] px-3 py-1.5 rounded-[6px] border border-[#E2E8F0]">
                  <Clock className="w-3.5 h-3.5 text-[#2563EB]" />
                  <span>Eastern Time Business Overlap</span>
                </div>
                <div className="flex items-center space-x-1.5 bg-[#F8FAFC] px-3 py-1.5 rounded-[6px] border border-[#E2E8F0]">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#16A34A]" />
                  <span>Day 1 Repo Access &amp; Full IP on Final Payment</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[16/10] rounded-[12px] overflow-hidden border border-[#E2E8F0] shadow-sm bg-[#F1F5F9]">
                <Image
                  src="/images/locations/location_maryland_hero.webp"
                  alt="IT consulting Maryland team infrastructure and engineering operations"
                  width={800}
                  height={500}
                  priority
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Construction IT Section */}
        <section className="my-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center space-x-2 text-xs font-mono uppercase tracking-wider text-[#2563EB] font-semibold">
                <HardHat className="w-4 h-4" />
                <span>Specialized Industry Focus</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-serif font-normal text-[#0F172A]">
                IT for Construction Contractors Across Maryland
              </h2>
              <p className="text-sm text-[#475569] leading-relaxed">
                General contractors, specialty trades, and civil engineering firms cannot afford disconnected spreadsheets or job-site downtime. Our <strong>construction IT consulting Maryland</strong> engineers connect trailers, field tablets, and back-office accounting with resilient cloud infrastructure.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-[8px] bg-[#F8FAFC] border border-[#E2E8F0]">
                  <h3 className="text-sm font-semibold text-[#0F172A] mb-1">
                    Field-to-Office Cloud Sync
                  </h3>
                  <p className="text-xs text-[#475569] leading-relaxed">
                    Reliable Azure Files, SharePoint permissions, and offline-capable mobile tools so blueprints and daily logs sync smoothly from job sites.
                  </p>
                </div>
                <div className="p-4 rounded-[8px] bg-[#F8FAFC] border border-[#E2E8F0]">
                  <h3 className="text-sm font-semibold text-[#0F172A] mb-1">
                    Remote CAD &amp; Estimating Access
                  </h3>
                  <p className="text-xs text-[#475569] leading-relaxed">
                    Azure Virtual Desktop environments giving project managers fast, secure access to estimating, BIM, and job-costing tools from anywhere.
                  </p>
                </div>
                <div className="p-4 rounded-[8px] bg-[#F8FAFC] border border-[#E2E8F0]">
                  <h3 className="text-sm font-semibold text-[#0F172A] mb-1">
                    Subcontractor &amp; ERP Integrations
                  </h3>
                  <p className="text-xs text-[#475569] leading-relaxed">
                    Automated API bridges connecting bid portals, field timecards, and accounting software to remove manual re-entry.
                  </p>
                </div>
                <div className="p-4 rounded-[8px] bg-[#F8FAFC] border border-[#E2E8F0]">
                  <h3 className="text-sm font-semibold text-[#0F172A] mb-1">
                    Endpoint &amp; Conditional Access Security
                  </h3>
                  <p className="text-xs text-[#475569] leading-relaxed">
                    MFA, conditional access policies, and automated cloud backups protecting ruggedized laptops and tablets across active sites.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-[12px] p-6 space-y-4">
              <div className="relative aspect-[16/10] rounded-[8px] overflow-hidden border border-[#E2E8F0]">
                <Image
                  src="/images/locations/location_maryland_architecture.webp"
                  alt="Azure cloud architecture and IT support for construction contractors in Maryland"
                  width={800}
                  height={500}
                  sizes="(max-width: 1024px) 100vw, 420px"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-base font-serif font-medium text-[#0F172A]">
                IT Support for Construction Contractors in Maryland
              </h3>
              <p className="text-xs text-[#475569] leading-relaxed">
                Whether you manage commercial buildouts in Baltimore or civil projects out of Westminster, we stabilize Microsoft 365, Azure infrastructure, and custom field apps without locking you into bloated multi-year MSP contracts.
              </p>
              <Link
                href="/locations/maryland/construction-it/"
                className="inline-flex items-center space-x-1.5 text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8] hover:underline pt-1"
              >
                <span>Explore Maryland Construction IT Services</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </section>

        {/* Azure Cloud Services & Core Capabilities */}
        <section className="my-14 py-10 border-y border-[#E2E8F0]">
          <div className="w-full mb-8">
            <span className="text-xs font-mono uppercase tracking-wider text-[#2563EB] font-semibold block mb-1">
              Cloud &amp; Software Engineering
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-normal text-[#0F172A]">
              Azure Cloud Services Maryland &amp; Custom Software Delivery
            </h2>
            <p className="text-sm text-[#475569] mt-2 leading-relaxed">
              Our <strong>Maryland IT consulting</strong> team pairs practical cloud infrastructure with full-stack application engineering, giving growing organizations one accountable partner.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link
              href="/services/cloud-devops/"
              className="group p-6 rounded-[10px] bg-white border border-[#E2E8F0] hover:border-[#2563EB] hover:shadow-md shadow-2xs flex flex-col justify-between space-y-4 transition-all cursor-pointer"
            >
              <div className="space-y-3">
                <div className="w-9 h-9 rounded-[8px] bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center border border-[#BFDBFE]">
                  <Cloud className="w-4 h-4" />
                </div>
                <h3 className="text-lg font-serif font-medium text-[#0F172A] group-hover:text-[#2563EB] transition-colors">
                  Azure Cloud Services &amp; DevOps Automation
                </h3>
                <p className="text-xs text-[#475569] leading-relaxed">
                  Server-to-cloud migrations, Azure App Service and AKS container orchestration, Terraform Infrastructure as Code, cost right-sizing, and automated backup verification.
                </p>
              </div>
              <span className="text-xs font-semibold text-[#2563EB] group-hover:underline inline-flex items-center space-x-1">
                <span>Explore Cloud &amp; DevOps Services</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>

            <Link
              href="/services/website-development/"
              className="group p-6 rounded-[10px] bg-white border border-[#E2E8F0] hover:border-[#2563EB] hover:shadow-md shadow-2xs flex flex-col justify-between space-y-4 transition-all cursor-pointer"
            >
              <div className="space-y-3">
                <div className="w-9 h-9 rounded-[8px] bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center border border-[#BFDBFE]">
                  <Code2 className="w-4 h-4" />
                </div>
                <h3 className="text-lg font-serif font-medium text-[#0F172A] group-hover:text-[#2563EB] transition-colors">
                  Custom Software &amp; Web Platform Engineering
                </h3>
                <p className="text-xs text-[#475569] leading-relaxed">
                  Type-safe Next.js customer portals, internal operations dashboards, headless CMS workflows, and MODPA-aligned database architectures with full source ownership.
                </p>
              </div>
              <span className="text-xs font-semibold text-[#2563EB] group-hover:underline inline-flex items-center space-x-1">
                <span>Explore Website &amp; Web App Development</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          </div>
        </section>

        {/* Task 2 Additive H2: Software and Cloud for Construction Firms in Maryland */}
        <section className="my-14 bg-[#F8FAFC] border border-[#CBD5E1] rounded-[12px] p-6 sm:p-10 space-y-6">
          <div className="w-full space-y-2">
            <span className="text-xs font-mono uppercase tracking-wider text-[#2563EB] font-semibold block">
              Construction Cloud &amp; Field Modernization
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-normal text-[#0F172A]">
              Software and Cloud for Construction Firms in Maryland
            </h2>
            <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
              General contractors, electrical/mechanical trades, and civil engineering teams across Maryland rely on multi-cloud Azure and AWS infrastructure that keeps job-site superintendents, estimators, and accounting synchronized without VPN bottlenecks.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-[8px] bg-white border border-[#E2E8F0] space-y-1.5">
              <h3 className="text-sm font-semibold text-[#0F172A]">Azure Virtual Desktop &amp; M365 Hardening</h3>
              <p className="text-xs text-[#475569] leading-relaxed">
                Conditional access policies, Intune device compliance, and GPU-backed cloud desktops for estimating, BIM, and takeoff suites.
              </p>
            </div>
            <div className="p-4 rounded-[8px] bg-white border border-[#E2E8F0] space-y-1.5">
              <h3 className="text-sm font-semibold text-[#0F172A]">Field-to-ERP Telemetry &amp; Dashboards</h3>
              <p className="text-xs text-[#475569] leading-relaxed">
                Automated API connectors syncing daily field logs, subcontractor RFIs, and cost codes into Azure SQL, Power BI, and Next.js portals.
              </p>
            </div>
            <div className="p-4 rounded-[8px] bg-white border border-[#E2E8F0] space-y-1.5">
              <h3 className="text-sm font-semibold text-[#0F172A]">Baltimore &amp; Regional Digital Channels</h3>
              <p className="text-xs text-[#475569] leading-relaxed">
                Explore our{" "}
                <Link href="/locations/maryland/baltimore/ui-ux-design/" className="text-[#2563EB] hover:underline font-medium">
                  UX design agency in Baltimore
                </Link>
                {" "}and{" "}
                <Link href="/locations/maryland/baltimore/shopify-bigcommerce-development/" className="text-[#2563EB] hover:underline font-medium">
                  Baltimore BigCommerce &amp; Shopify practice
                </Link>
                .
              </p>
            </div>
          </div>
        </section>

        {/* City Blocks: Baltimore, Gaithersburg, Rockville, Westminster */}
        <section className="my-14">
          <div className="mb-8">
            <span className="text-xs font-mono uppercase tracking-wider text-[#2563EB] font-semibold block mb-1">
              Regional Coverage
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-normal text-[#0F172A]">
              Maryland IT Consulting Across Baltimore, Gaithersburg, Rockville &amp; Westminster
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {MARYLAND_CITIES.map((item) => (
              <article
                key={item.city}
                className="p-6 rounded-[10px] bg-[#F8FAFC] border border-[#E2E8F0] space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Building2 className="w-4 h-4 text-[#2563EB]" />
                    <h3 className="text-lg font-serif font-medium text-[#0F172A]">
                      {item.city}, MD
                    </h3>
                  </div>
                  <span className="text-[11px] font-mono text-[#64748B]">
                    {item.corridor}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                  {item.summary}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {item.focus.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-[4px] bg-white border border-[#E2E8F0] text-[11px] font-mono text-[#334155]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Maryland Production Outcomes */}
        <section className="my-14 bg-[#0F172A] text-white rounded-[12px] p-6 sm:p-10 border border-[#334155]">
          <div className="w-full space-y-4">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#2563EB]/20 border border-[#3B82F6] text-xs font-mono text-[#93C5FD]">
              <FileCheck className="w-3.5 h-3.5 text-[#60A5FA]" />
              <span>Proven Engineering Outcomes</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-normal text-white">
              Representative Azure, Field Systems &amp; Platform Case Studies
            </h2>
            <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
              We apply the same Terraform IaC automation, offline-first field synchronization, and Next.js Core Web Vitals engineering from our published case studies to Maryland construction, biotech, and commercial teams across Baltimore, Gaithersburg, Rockville, and Westminster.
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                href="/portfolio/fleet-mobility-cross-platform-app/"
                className="text-xs font-semibold text-[#93C5FD] hover:underline inline-flex items-center space-x-1"
              >
                <span>Field &amp; Fleet Dispatch App Case Study</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/portfolio/fintech-portfolio-dashboard/"
                className="text-xs font-semibold text-[#93C5FD] hover:underline inline-flex items-center space-x-1"
              >
                <span>Web Portal Modernization Case Study</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/portfolio/"
                className="text-xs font-semibold text-[#93C5FD] hover:underline inline-flex items-center space-x-1"
              >
                <span>All Case Studies</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="my-14">
          <h2 className="text-2xl sm:text-3xl font-serif font-normal text-[#0F172A] mb-6">
            Maryland IT Consulting Questions &amp; Answers
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {MARYLAND_FAQS.map((faq) => (
              <div
                key={faq.question}
                className="p-5 rounded-[8px] bg-[#F8FAFC] border border-[#E2E8F0] space-y-2"
              >
                <h3 className="text-sm font-semibold text-[#0F172A] flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                  <span>{faq.question}</span>
                </h3>
                <p className="text-xs text-[#475569] leading-relaxed pl-6">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Lead Form */}
        <PublishedRelatedPosts
          items={[
            {
              slug: "custom-software-vs-off-the-shelf-saas",
              anchor: "When Maryland Teams Build Custom Software vs. Off-the-Shelf SaaS"
            }
          ]}
        />

        <QuickConsultationForm
          sectionId="maryland-consultation"
          heading="Free IT assessment for Maryland businesses"
          subheading="Tell us about your Azure environment, construction field tools, or software roadmap in Baltimore, Gaithersburg, Rockville, or Westminster. We reply within 1 business day."
          defaultService="IT Consulting & Azure Cloud (Maryland)"
          submitLabel="Get a free consultation"
          stickyLabel="Get a free consultation"
        />

        {/* Back to All Locations */}
        <div className="pt-4 pb-8 border-t border-[#E2E8F0] flex items-center justify-between text-xs">
          <Link
            href="/locations/"
            className="text-[#2563EB] hover:underline font-semibold inline-flex items-center space-x-1"
          >
            <span>Browse all US IT consulting locations</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <span className="font-mono text-[#64748B]">Maryland (MD) · Eastern Time</span>
        </div>
      </div>
    </div>
  );
}
