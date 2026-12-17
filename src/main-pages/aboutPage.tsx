import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { 
  ShieldCheck, 
  Target, 
  Zap, 
  Compass, 
  Code2,
  ArrowRight,
  Lock
} from "lucide-react";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import CtaSection from "@/components/sections/CtaSection";
import JsonLd from "@/components/seo/JsonLd";
import AuthorityReferences from "@/components/seo/AuthorityReferences";
import FaqSection from "@/components/seo/FaqSection";
import { ABOUT_FAQS } from "@/lib/faq-data";
import { ENGINEERING_STANDARDS_REFERENCES } from "@/lib/external-links";
import { getBreadcrumbJsonLd, getWebPageJsonLd, getAboutLeadershipJsonLd, buildMetadata } from "@/lib/seo-config";

export const metadata: Metadata = buildMetadata({
  title: "About Us, Cloud Consultancy",
  skipBrandSuffix: true,
  description: "Partner directly with our boutique engineering firm. Cloud architecture, Next.js web platforms, and custom software with 100% code ownership. Free consultation.",
  path: "/about/",
  image: "/images/about_team_studio.webp"
});

export default function AboutPage() {
  const values = [
    {
      title: "Direct Engineer Access",
      desc: "No non-technical account managers or communication silos. You collaborate directly with the engineers writing and shipping your code.",
      icon: ShieldCheck
    },
    {
      title: "Core Web Vitals Discipline",
      desc: "Speed is an architectural standard, not an afterthought. We test every build against Google's real-world LCP, CLS, and INP thresholds.",
      icon: Zap
    },
    {
      title: "100% Code Ownership",
      desc: "You receive direct Day 1 access to your GitHub repositories, Figma master files, and deployment accounts, with full intellectual property transfer upon final payment.",
      icon: Target
    },
    {
      title: "Fixed Scope & Milestones",
      desc: "We define concrete deliverables and milestone payments before starting work so you never experience surprise invoices.",
      icon: Compass
    }
  ];

  const disciplines = [
    {
      role: "Solutions & Web Architecture",
      href: "/services/website-development/",
      focus: "Next.js 16, App Router, React 19, Headless CMS & Cloudflare Edge",
      desc: "Responsible for core structural performance, server-side caching, and reliable API endpoints."
    },
    {
      role: "Shopify & E-Commerce Engineering",
      href: "/services/shopify-bigcommerce-development/",
      focus: "Shopify Plus, Liquid OS 2.0, BigCommerce MSF, Klaviyo & Checkout Extensions",
      desc: "Building custom themes, responsive cart drawers, and reliable ERP inventory synchronizations."
    },
    {
      role: "Mobile Applications",
      href: "/services/cross-platform-app-development/",
      focus: "Swift 6 / SwiftUI for iOS, Kotlin for Android, and Flutter Cross-Platform",
      desc: "Engineering responsive mobile interfaces with offline sync and native device hardware integrations."
    },
    {
      role: "Technical SEO & Schema Architecture",
      href: "/services/seo/",
      focus: "Topic cluster modeling, JSON-LD structured data, Core Web Vitals remediation",
      desc: "Ensuring every deployed page is crawlable, fast, and primed for organic search rankings."
    }
  ];

  const milestones = [
    { year: "2021", title: "Engineering Studio Founded", desc: "Started as a dedicated web and technical SEO engineering team." },
    { year: "2023", title: "Shopify & Mobile Expansion", desc: "Added custom Shopify OS 2.0 and cross-platform mobile app practices." },
    { year: "2024", title: "Global Client Base", desc: "Partnered with founders across the US, UK, Europe, and Asia-Pacific." },
    { year: "2026", title: "Next.js Edge & App Standards", desc: "Deploying Next.js 16 App Router edge-native systems and schema validation." }
  ];

  const breadcrumbs = [{ label: "About" }];
  const breadcrumbSchema = getBreadcrumbJsonLd([
    { name: "Home", url: "/" },
    { name: "About", url: "/about/" }
  ]);
  const aboutPageSchema = getWebPageJsonLd({
    type: "AboutPage",
    title: "About Cloud Consultancy | Software Engineering & Cloud Consulting",
    description: "Partner directly with senior software engineers across Next.js platforms, Salesforce CRM, mobile apps, and technical SEO with 100% IP ownership.",
    path: "/about/",
    image: "/images/about_team_studio.webp"
  });
  const leadershipSchema = getAboutLeadershipJsonLd();

  return (
    <div className="py-8 bg-white text-[#0F172A] font-sans selection:bg-[#2563EB] selection:text-white">
      <JsonLd id="schema-breadcrumb-about" data={breadcrumbSchema} />
      <JsonLd id="schema-aboutpage" data={aboutPageSchema} />
      <JsonLd id="schema-leadership-about" data={leadershipSchema} />

      <div className="w-full lg:max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={breadcrumbs} />

        {/* 1. HERO SECTION (Screenshot Blueprint Standard) */}
        <section className="my-10 lg:my-14 border-b border-[#E2E8F0] pb-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center space-x-2">
                <span className="w-2 h-2 rounded-full bg-[#2563EB] animate-pulse" />
                <span className="text-xs font-mono uppercase tracking-wider text-[#2563EB] font-semibold block">
                  Engineering Studio · Hands-On Technical Partners
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-normal text-[#0F172A] tracking-tight leading-[1.15]">
                Boutique Software Engineering & Cloud Consulting Firm
              </h1>

              <p className="w-full text-[#475569] text-base sm:text-lg leading-relaxed">
                Founded by senior software engineers, <strong>Cloud Consultancy</strong> connects growing companies and enterprises directly with hands-on technical architects. Direct collaboration with experienced engineers, transparent sprint milestones, Day 1 repository access, and full intellectual property transfer upon final payment.
              </p>

              {/* Trust Badges */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-[4px] bg-[#F8FAFC] border border-[#CBD5E1] text-[11px] font-mono text-[#334155]">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#2563EB]" />
                  <span>Direct Senior Engineer Access</span>
                </span>
                <span className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-[4px] bg-[#F8FAFC] border border-[#CBD5E1] text-[11px] font-mono text-[#334155]">
                  <Target className="w-3.5 h-3.5 text-[#2563EB]" />
                  <span>Fixed Scope & Milestones</span>
                </span>
                <span className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-[4px] bg-[#F8FAFC] border border-[#CBD5E1] text-[11px] font-mono text-[#334155]">
                  <Lock className="w-3.5 h-3.5 text-[#2563EB]" />
                  <span>100% Code & Asset Ownership</span>
                </span>
              </div>

              {/* Metrics Row */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 py-2">
                <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-[6px] p-3 shadow-2xs">
                  <div className="text-xl sm:text-2xl font-mono font-bold text-[#0F172A]">Direct</div>
                  <div className="text-[11px] text-[#64748B] mt-0.5 line-clamp-2">Senior Engineer Collaboration</div>
                </div>
                <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-[6px] p-3 shadow-2xs">
                  <div className="text-xl sm:text-2xl font-mono font-bold text-[#0F172A]">24h</div>
                  <div className="text-[11px] text-[#64748B] mt-0.5 line-clamp-2">Direct Inquiry Response Time</div>
                </div>
                <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-[6px] p-3 shadow-2xs">
                  <div className="text-xl sm:text-2xl font-mono font-bold text-[#0F172A]">20+</div>
                  <div className="text-[11px] text-[#64748B] mt-0.5 line-clamp-2">Production Deployments Shipped</div>
                </div>
                <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-[6px] p-3 shadow-2xs">
                  <div className="text-xl sm:text-2xl font-mono font-bold text-[#0F172A]">0</div>
                  <div className="text-[11px] text-[#64748B] mt-0.5 line-clamp-2">Middleman Account Exec Markup</div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                <Link
                  href="/contact/"
                  className="w-full sm:w-auto px-6 py-3 rounded-[6px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-medium text-xs flex items-center justify-center space-x-1.5 transition-all shadow-sm"
                >
                  <span>Speak with an engineer</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </Link>

                <Link
                  href="/process/"
                  className="w-full sm:w-auto px-5 py-3 rounded-[6px] bg-white hover:bg-[#F8FAFC] text-[#0F172A] font-medium text-xs border border-[#CBD5E1] hover:border-[#94A3B8] transition-colors text-center"
                >
                  Explore engineering process
                </Link>
                <Link
                  href="/portfolio/"
                  className="text-xs font-semibold text-[#2563EB] hover:underline px-2 py-2"
                >
                  View Case Studies →
                </Link>
                <Link
                  href="/locations/"
                  className="text-xs font-semibold text-[#2563EB] hover:underline px-2 py-2"
                >
                  US Locations →
                </Link>
              </div>
            </div>

            {/* Right Hero Image Card */}
            <div className="lg:col-span-5">
              <div className="bg-white p-2.5 rounded-[8px] border border-[#E2E8F0] shadow-sm">
                <div className="relative aspect-[16/10] rounded-[6px] overflow-hidden bg-[#F1F5F9]">
                  <Image
                    src="/images/about_team_studio.webp"
                    alt="Cloud Consultancy engineering studio team collaborating"
                    width={800}
                    height={500}
                    priority
                    sizes="(max-width: 1024px) 100vw, 500px"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-2.5 left-2.5 bg-[#0F172A]/80 backdrop-blur-xs px-2 py-0.5 rounded-[3px] text-[10px] font-mono text-white tracking-wide border border-white/20">
                    Studio Engineering Lab
                  </div>
                </div>
                <div className="mt-2.5 pt-2 border-t border-[#F1F5F9] flex items-center justify-between text-[11px] font-mono text-[#64748B] px-1">
                  <span>HEADQUARTERS &amp; LAB</span>
                  <span className="text-[#2563EB] font-semibold bg-[#EFF6FF] px-2 py-0.5 rounded-[4px] border border-[#BFDBFE]">
                    Kolkata HQ · Global Delivery
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Core Principles */}
        <section className="my-16 border-b border-[#E2E8F0] pb-16">
          <div className="w-full mb-10">
            <span className="text-xs font-mono uppercase tracking-wider text-[#2563EB] font-semibold block mb-1">
              How We Work
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-normal text-[#0F172A]">
              Principles That Guide Our Development
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, idx) => {
              const Icon = v.icon;
              return (
                <div
                  key={idx}
                  className="bg-white border border-[#E2E8F0] rounded-[8px] p-5 shadow-xs"
                >
                  <div className="w-8 h-8 rounded-[6px] bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center mb-3 border border-[#BFDBFE]">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="font-serif text-base font-medium text-[#0F172A] mb-1.5">{v.title}</h3>
                  <p className="text-xs text-[#475569] leading-relaxed">{v.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Team Disciplines */}
        <section className="my-16 border-b border-[#E2E8F0] pb-16">
          <div className="w-full mb-10">
            <span className="text-xs font-mono uppercase tracking-wider text-[#2563EB] font-semibold block mb-1">
              Engineering Disciplines
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-normal text-[#0F172A]">
              Specialized Roles Across Every Sprint
            </h2>
            <p className="text-xs text-[#475569] mt-2">
              Every project is led by proven hands-on developers who write clean, tested code.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {disciplines.map((item, idx) => (
              <Link
                key={idx}
                href={item.href}
                className="group bg-white border border-[#E2E8F0] rounded-[8px] p-6 shadow-xs flex flex-col justify-between hover:border-[#2563EB] hover:shadow-md transition-all cursor-pointer"
              >
                <div>
                  <div className="flex items-center space-x-2 text-xs font-mono uppercase text-[#2563EB] font-semibold mb-1.5">
                    <Code2 className="w-3.5 h-3.5" />
                    <span>{item.role}</span>
                  </div>
                  <div className="text-xs font-mono text-[#0F172A] font-semibold mb-2">
                    {item.focus}
                  </div>
                  <p className="text-xs text-[#475569] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
                <div className="pt-4 mt-4 border-t border-[#F1F5F9]">
                  <span className="inline-flex items-center text-xs font-semibold text-[#2563EB] group-hover:text-[#1D4ED8] group-hover:underline">
                    <span>View {item.role} service capabilities</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Engineering Leadership & Partners */}
        <section className="my-16 border-b border-[#E2E8F0] pb-16">
          <div className="w-full mb-10">
            <span className="text-xs font-mono uppercase tracking-wider text-[#2563EB] font-semibold block mb-1">
              Engineering Leadership
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-normal text-[#0F172A]">
              Led by Proven Hands-On Architects
            </h2>
            <p className="text-xs sm:text-sm text-[#475569] mt-2 leading-relaxed">
              Every client engagement is directly architected, reviewed, and overseen by proven senior engineering partners with direct senior oversight.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
            <div className="bg-white border border-[#E2E8F0] rounded-[8px] p-6 shadow-xs flex flex-col sm:flex-row gap-5 items-center sm:items-start text-center sm:text-left">
              <div className="relative w-24 h-24 shrink-0 rounded-full overflow-hidden border-2 border-[#BFDBFE] bg-[#F1F5F9] shadow-xs">
                <Image
                  src="/images/team_architect_vikash.webp"
                  alt="Vikash Kumar - Founder and Principal Architect"
                  width={192}
                  height={192}
                  sizes="96px"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#2563EB] font-semibold block">
                  Founder &amp; Principal Architect
                </span>
                <h3 className="font-serif text-lg font-medium text-[#0F172A] mt-0.5">Vikash Kumar</h3>
                <p className="text-xs text-[#475569] mt-2 leading-relaxed">
                  12+ years specializing in scalable cloud platforms, Next.js App Router architectures, and enterprise Salesforce CRM integrations.
                </p>
                <div className="mt-3 flex flex-wrap gap-2 text-[11px]">
                  <Link
                    href="/salesforce/"
                    className="text-[#2563EB] hover:underline font-semibold"
                  >
                    Salesforce Practice →
                  </Link>
                  <span className="text-[#CBD5E1]">·</span>
                  <Link
                    href="/services/website-development/"
                    className="text-[#2563EB] hover:underline font-semibold"
                  >
                    Web Platforms →
                  </Link>
                </div>
              </div>
            </div>

            <div className="bg-white border border-[#E2E8F0] rounded-[8px] p-6 shadow-xs flex flex-col sm:flex-row gap-5 items-center sm:items-start text-center sm:text-left">
              <div className="relative w-24 h-24 shrink-0 rounded-full overflow-hidden border-2 border-[#BFDBFE] bg-[#F1F5F9] shadow-xs">
                <Image
                  src="/images/team_architect_priya.webp"
                  alt="Priya Sharma - Lead Cloud Architect"
                  width={192}
                  height={192}
                  sizes="96px"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#2563EB] font-semibold block">
                  Lead Cloud Architect
                </span>
                <h3 className="font-serif text-lg font-medium text-[#0F172A] mt-0.5">Priya Sharma</h3>
                <p className="text-xs text-[#475569] mt-2 leading-relaxed">
                  Cloud solutions architect specializing in AWS/GCP cloud platforms, Next.js partial prerendering, and multi-region edge caching.
                </p>
                <div className="mt-3 flex flex-wrap gap-2 text-[11px]">
                  <Link
                    href="/services/cloud-devops/"
                    className="text-[#2563EB] hover:underline font-semibold"
                  >
                    Cloud &amp; DevOps →
                  </Link>
                  <span className="text-[#CBD5E1]">·</span>
                  <Link
                    href="/blog/"
                    className="text-[#2563EB] hover:underline font-semibold"
                  >
                    Performance Notes →
                  </Link>
                </div>
              </div>
            </div>

            <div className="bg-white border border-[#E2E8F0] rounded-[8px] p-6 shadow-xs flex flex-col sm:flex-row gap-5 items-center sm:items-start text-center sm:text-left">
              <div className="relative w-24 h-24 shrink-0 rounded-full overflow-hidden border-2 border-[#BFDBFE] bg-[#EFF6FF] shadow-xs flex items-center justify-center text-xl font-bold font-mono text-[#2563EB]">
                RS
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#2563EB] font-semibold block">
                  Senior Mobile &amp; Systems Engineer
                </span>
                <h3 className="font-serif text-lg font-medium text-[#0F172A] mt-0.5">Rahul Sengupta</h3>
                <p className="text-xs text-[#475569] mt-2 leading-relaxed">
                  Mobile systems engineer specializing in Swift/SwiftUI, Kotlin, Flutter cross-platform architecture, and Chrome extensions.
                </p>
                <div className="mt-3 flex flex-wrap gap-2 text-[11px]">
                  <Link
                    href="/services/cross-platform-app-development/"
                    className="text-[#2563EB] hover:underline font-semibold"
                  >
                    Mobile Practice →
                  </Link>
                  <span className="text-[#CBD5E1]">·</span>
                  <Link
                    href="/services/plugins-extensions-development/"
                    className="text-[#2563EB] hover:underline font-semibold"
                  >
                    Extensions →
                  </Link>
                </div>
              </div>
            </div>

            <div className="bg-white border border-[#E2E8F0] rounded-[8px] p-6 shadow-xs flex flex-col sm:flex-row gap-5 items-center sm:items-start text-center sm:text-left">
              <div className="relative w-24 h-24 shrink-0 rounded-full overflow-hidden border-2 border-[#BFDBFE] bg-[#EFF6FF] shadow-xs">
                <Image
                  src="/images/team_architect_anjali.webp"
                  alt="Anjali - Senior Technical Architect and SEO Systems Engineer"
                  width={192}
                  height={192}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#2563EB] font-semibold block">
                  Senior Technical Architect &amp; SEO Systems Engineer
                </span>
                <h3 className="font-serif text-lg font-medium text-[#0F172A] mt-0.5">Anjali</h3>
                <p className="text-xs text-[#475569] mt-2 leading-relaxed">
                  Web systems architect focusing on technical SEO graph architecture, Shopify OS 2.0 liquid themes, and OWASP security hardening.
                </p>
                <div className="mt-3 flex flex-wrap gap-2 text-[11px]">
                  <Link
                    href="/services/seo/"
                    className="text-[#2563EB] hover:underline font-semibold"
                  >
                    Technical SEO →
                  </Link>
                  <span className="text-[#CBD5E1]">·</span>
                  <Link
                    href="/services/shopify-bigcommerce-development/"
                    className="text-[#2563EB] hover:underline font-semibold"
                  >
                    Shopify E-Commerce →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Milestones */}
        <section className="my-16">
          <div className="w-full mb-10">
            <span className="text-xs font-mono uppercase tracking-wider text-[#2563EB] font-semibold block mb-1">
              Timeline
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-normal text-[#0F172A]">
              Milestones & Growth
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {milestones.map((m, idx) => (
              <div
                key={idx}
                className="bg-white border border-[#E2E8F0] rounded-[6px] p-5 shadow-xs"
              >
                <div className="text-2xl font-serif font-medium text-[#2563EB] mb-1">
                  {m.year}
                </div>
                <h3 className="font-serif text-sm font-medium text-[#0F172A] mb-1">{m.title}</h3>
                <p className="text-xs text-[#475569] leading-relaxed">{m.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Open Standards & Engineering Benchmarks */}
        <AuthorityReferences
          compact
          title="Open Standards &amp; Engineering Benchmarks"
          subtitle="Core web, accessibility, search, and application security guidelines used across client projects."
          references={ENGINEERING_STANDARDS_REFERENCES}
        />

        {/* Frequently Asked Questions */}
        <FaqSection
          schemaId="schema-faq-about"
          faqs={ABOUT_FAQS}
          title="About Our Engineering Studio: FAQs"
          subtitle="How our senior engineering team collaborates with US and global clients."
        />

        {/* Closing CTA */}
        <CtaSection
          title="Have a project in mind? Send us the details and we’ll reply within a day."
          description="We engineer scalable cloud architecture, custom web platforms, and Salesforce CRM systems for growing companies and global enterprises."
          primaryCtaText="Tell us about your project"
          primaryCtaHref="/contact/"
        />
      </div>
    </div>
  );
}
