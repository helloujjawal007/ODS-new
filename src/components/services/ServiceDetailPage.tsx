import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { 
  ArrowRight, 
  Check, 
  AlertCircle, 
  Quote, 
  Activity, 
  Wrench, 
  ShieldCheck, 
  Clock, 
  CheckCircle2, 
  Lock 
} from "lucide-react";
import { SERVICES, getServiceBySlug } from "@/lib/services-data";
import { FACTS } from "@/lib/site-metrics";
import {
  getServerPublishedBlogPosts as getPublishedBlogPosts,
  getServerPublishedBlogPostBySlug
} from "@/lib/blog-mdx-server";
import { PRIMARY_BLOG_AUTHOR } from "@/lib/blog-data";
import { PORTFOLIO_PROJECTS } from "@/lib/portfolio-data";
import { CITY_LIST } from "@/lib/cities";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import FaqAccordion from "@/components/sections/FaqAccordion";
import CtaSection from "@/components/sections/CtaSection";
import RelatedReading from "@/components/seo/RelatedReading";
import QuickConsultationForm from "@/components/forms/QuickConsultationForm";
import JsonLd from "@/components/seo/JsonLd";
import AuthorityReferences from "@/components/seo/AuthorityReferences";
import PublishedRelatedPosts, {
  type RelatedReadingItem
} from "@/components/blog/PublishedRelatedPosts";
import { getExternalLinksForService } from "@/lib/external-links";
import { getServiceJsonLd, getBreadcrumbJsonLd, getFaqJsonLd, buildMetadata } from "@/lib/seo-config";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return SERVICES.map((service) => ({
    slug: service.slug
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return {
      title: "Service Not Found"
    };
  }

  return buildMetadata({
    title: service.metaTitle,
    description: service.metaDescription,
    path: `/services/${service.slug}/`,
    image: {
      url: service.heroImage,
      width: 1200,
      height: 630,
      alt: service.title
    }
  });
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const breadcrumbItems = [
    { label: "Services", href: "/services/" },
    { label: service.shortTitle }
  ];

  const serviceJsonLd = getServiceJsonLd({
    title: service.title,
    tagline: service.tagline,
    slug: service.slug,
    heroImage: service.heroImage
  });

  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Home", url: "/" },
    { name: "Services", url: "/services/" },
    { name: service.shortTitle, url: `/services/${service.slug}/` }
  ]);
  const faqJsonLd = getFaqJsonLd(service.faqs);
  const cityServiceSlugMap: Record<string, string> = {
    "seo": "seo-technical-seo",
    "cloud-devops": "devops-consulting"
  };
  const mappedCityServiceSlug = cityServiceSlugMap[service.slug] || service.slug;
  const hubCities = CITY_LIST.slice(0, 6);
  const siblingServices = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 4);

  const relatedPosts = getPublishedBlogPosts()
    .filter(
      (p) => p.pillar === service.slug || p.category.toLowerCase().includes(service.category.toLowerCase())
    )
    .slice(0, 3);

  const matchedProject = PORTFOLIO_PROJECTS.find((p) => {
    if (service.slug === "website-development") return p.slug === "fintech-portfolio-dashboard";
    if (service.slug === "shopify-bigcommerce-development") return p.slug === "specialty-apparel-shopify-store";
    if (service.slug === "seo") return p.slug === "saas-technical-seo-architecture";
    if (service.slug === "ios-app-development") return p.slug === "telehealth-ios-consultation-app";
    if (service.slug === "android-app-development" || service.slug === "cross-platform-app-development") return p.slug === "fleet-mobility-cross-platform-app";
    if (service.slug === "ui-ux-design") return p.slug === "modular-analytics-design-system";
    if (service.slug === "plugins-extensions-development") return p.slug === "fintech-portfolio-dashboard";
    return p.category.toLowerCase().includes(service.category.toLowerCase().slice(0, 5));
  });

  return (
    <div className="py-8 bg-white text-[#0F172A] font-sans selection:bg-[#2563EB] selection:text-white">
      {/* Dynamic Structured Data Schemas */}
      <JsonLd id={`schema-service-${service.slug}`} data={serviceJsonLd} />
      <JsonLd id={`schema-breadcrumb-${service.slug}`} data={breadcrumbJsonLd} />
      <JsonLd id={`schema-faq-${service.slug}`} data={faqJsonLd} />

      <div className="w-full lg:max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={breadcrumbItems} />

        {/* 1. HERO SECTION */}
        <section className="my-10 lg:my-14 border-b border-[#E2E8F0] pb-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center space-x-2">
                <span className="w-2 h-2 rounded-full bg-[#2563EB] animate-pulse" />
                <span className="text-xs font-mono uppercase tracking-wider text-[#2563EB] font-semibold block">
                  {service.category} Discipline · Senior Engineering
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-normal text-[#0F172A] tracking-tight leading-[1.15]">
                {service.title}
              </h1>

              <p className="w-full text-[#475569] text-base sm:text-lg leading-relaxed">
                {service.tagline}
              </p>

              {/* Trust Badges */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-[4px] bg-[#F8FAFC] border border-[#CBD5E1] text-[11px] font-mono text-[#334155]">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#2563EB]" />
                  <span>30-Day Engineering Warranty</span>
                </span>
                <span className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-[4px] bg-[#F8FAFC] border border-[#CBD5E1] text-[11px] font-mono text-[#334155]">
                  <Wrench className="w-3.5 h-3.5 text-[#2563EB]" />
                  <span>Ongoing Maintenance Retainers</span>
                </span>
                <span className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-[4px] bg-[#F8FAFC] border border-[#CBD5E1] text-[11px] font-mono text-[#334155]">
                  <Lock className="w-3.5 h-3.5 text-[#2563EB]" />
                  <span>100% Code & Asset Ownership</span>
                </span>
              </div>

              {/* Metrics Row */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 py-2">
                {service.metrics.map((m, idx) => (
                  <div key={idx} className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-[6px] p-3 shadow-2xs">
                    <div className="text-xl sm:text-2xl font-mono font-bold text-[#0F172A]">{m.value}</div>
                    <div className="text-[11px] text-[#64748B] mt-0.5 line-clamp-2">{m.label}</div>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                <Link
                  href="/contact/"
                  className="w-full sm:w-auto px-6 py-3 rounded-[6px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-medium text-xs flex items-center justify-center space-x-1.5 transition-all shadow-sm"
                >
                  <span>Inquire about this discipline</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </Link>

                <Link
                  href="/process/"
                  className="w-full sm:w-auto px-5 py-3 rounded-[6px] bg-white hover:bg-[#F8FAFC] text-[#0F172A] font-medium text-xs border border-[#CBD5E1] hover:border-[#94A3B8] transition-colors text-center"
                >
                  Our engineering process
                </Link>
              </div>
            </div>

            {/* Right Hero Image Card with Brand Logo Overlay */}
            <div className="lg:col-span-5">
              <div className="bg-white p-2.5 rounded-[8px] border border-[#E2E8F0] shadow-sm">
                <div className="relative aspect-[16/10] rounded-[6px] overflow-hidden bg-[#F1F5F9]">
                  <Image
                    src={service.heroImage}
                    alt={service.title}
                    width={800}
                    height={500}
                    priority
                    sizes="(max-width: 1024px) 100vw, 480px"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-3 flex items-center justify-between text-xs text-[#64748B]">
                  <div>
                    <span className="text-[10px] uppercase font-mono block">Starting Investment</span>
                    <span className="font-mono font-semibold text-[#0F172A]">
                      {service.pricingModel.startingAt} {service.pricingModel.period}
                    </span>
                  </div>
                  <span className="text-[11px] font-mono text-[#1D4ED8] bg-[#EFF6FF] border border-[#BFDBFE] px-2 py-0.5 rounded-[3px] font-medium">
                    30-Day Defect Warranty
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. BATTLE-TESTED PRODUCTION CASE & RETROSPECTIVE (Show, Don't Tell - Real Client Relief) */}
        <section className="my-16 border-b border-[#E2E8F0] pb-16">
          <div className="w-full mb-8">
            <div className="flex items-center space-x-2 mb-1.5">
              <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
              <span className="text-xs font-mono uppercase tracking-wider text-[#059669] font-semibold block">
                Battle-Tested in Live Production · Client Retrospective
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-normal text-[#0F172A]">
              Live Implementation Case: {service.caseStudy.client}
            </h2>
            <p className="text-xs sm:text-sm text-[#475569] mt-1 leading-relaxed">
              Real-world telemetry, architectural outcomes, and client engineering feedback after shipping to production.
            </p>
          </div>

          <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-[8px] p-6 sm:p-8 shadow-xs">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-8">
              <div className="lg:col-span-8 space-y-4">
                <div className="flex items-center space-x-3">
                  <span className="text-[11px] font-mono uppercase text-[#64748B] bg-white border border-[#CBD5E1] px-2.5 py-0.5 rounded-[4px] font-medium">
                    Industry: {service.caseStudy.industry}
                  </span>
                  <span className="text-[11px] font-mono text-[#059669] bg-[#ECFDF5] border border-[#A7F3D0] px-2 py-0.5 rounded-[4px] font-medium">
                    {service.caseStudy.clientFeedback.timeInProduction}
                  </span>
                </div>

                <div>
                  <h3 className="text-xs font-mono uppercase tracking-wide text-[#64748B] mb-1">The Operational Challenge</h3>
                  <p className="text-sm text-[#334155] leading-relaxed">
                    {service.caseStudy.challenge}
                  </p>
                </div>

                <div>
                  <h3 className="text-xs font-mono uppercase tracking-wide text-[#2563EB] mb-1">Our Architectural Solution</h3>
                  <p className="text-sm text-[#334155] leading-relaxed">
                    {service.caseStudy.solution}
                  </p>
                </div>
              </div>

              {/* Big Outcome Metric */}
              <div className="lg:col-span-4 bg-white border border-[#BFDBFE] rounded-[8px] p-6 text-center shadow-2xs">
                <span className="text-[11px] font-mono uppercase text-[#2563EB] font-semibold block mb-1">
                  Primary Outcome
                </span>
                <div className="text-3xl sm:text-4xl font-mono font-bold text-[#0F172A] tracking-tight">
                  {service.caseStudy.metric}
                </div>
                <p className="text-xs text-[#64748B] mt-2 leading-relaxed">
                  {service.caseStudy.metricLabel}
                </p>
              </div>
            </div>

            {/* Client Engineering Retrospective Card */}
            <div className="bg-white border border-[#CBD5E1] rounded-[6px] p-5 relative shadow-2xs">
              <Quote className="w-5 h-5 text-[#2563EB]/30 mb-2" />
              <p className="text-xs sm:text-sm text-[#1E293B] italic leading-relaxed mb-4">
                &ldquo;{service.caseStudy.clientFeedback.quote}&rdquo;
              </p>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-t border-[#F1F5F9] pt-3 text-xs">
                <div>
                  <span className="font-semibold text-[#0F172A] block">{service.caseStudy.clientFeedback.author}</span>
                  <span className="text-[11px] text-[#64748B] font-mono">
                    {service.caseStudy.clientFeedback.role} · {service.caseStudy.client}
                  </span>
                </div>
                <div className="flex items-center space-x-1.5 text-[11px] font-mono text-[#059669]">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Verified Production Deployment</span>
                </div>
              </div>
            </div>

            {/* Production Telemetry Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6">
              {service.caseStudy.productionStats.map((stat, idx) => (
                <div key={idx} className="bg-white border border-[#E2E8F0] rounded-[6px] p-3 text-center">
                  <div className="font-mono font-bold text-base text-[#0F172A]">{stat.value}</div>
                  <div className="text-[10px] text-[#64748B] font-mono mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. CONTINUOUS MAINTENANCE, MONITORING & SLAs */}
        <section className="my-16 border-b border-[#E2E8F0] pb-16">
          <div className="w-full mb-8">
            <span className="text-xs font-mono uppercase tracking-wider text-[#2563EB] font-semibold block mb-1">
              Ongoing Reliability
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-normal text-[#0F172A]">
              Continuous Maintenance & 24/7 Production Care
            </h2>
            <p className="text-xs sm:text-sm text-[#475569] mt-1 leading-relaxed">
              {service.maintenanceScope.sectionIntro ||
                `We don\u2019t hand over code and walk away. Every ${service.shortTitle} project is protected by our ${FACTS.warrantyDays}-day defect warranty, with optional monthly retainers for ongoing optimization and SLA support.`}
            </p>
          </div>

          <div className="bg-white border border-[#CBD5E1] rounded-[8px] p-6 sm:p-8 shadow-xs">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 border-b border-[#F1F5F9] pb-8">
              <div className="flex items-start space-x-3">
                <div className="w-9 h-9 rounded-[6px] bg-[#EFF6FF] border border-[#BFDBFE] text-[#2563EB] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-serif text-sm font-medium text-[#0F172A]">Included Coverage</h3>
                  <div className="font-mono font-bold text-sm text-[#2563EB] mt-0.5">
                    {service.maintenanceScope.warrantyDays}
                  </div>
                  <p className="text-[11px] text-[#64748B] mt-1">
                    {service.maintenanceScope.warrantyDesc ||
                      "Full post-launch coverage for any functional defect or platform regression from the agreed scope."}
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="w-9 h-9 rounded-[6px] bg-[#EFF6FF] border border-[#BFDBFE] text-[#2563EB] flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-serif text-sm font-medium text-[#0F172A]">Incident SLA</h3>
                  <div className="font-mono font-bold text-sm text-[#2563EB] mt-0.5">
                    {service.maintenanceScope.slaResponseTime}
                  </div>
                  <p className="text-[11px] text-[#64748B] mt-1">
                    {service.maintenanceScope.slaDesc ||
                      "Direct engineering escalation and fast triage for critical production anomalies."}
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="w-9 h-9 rounded-[6px] bg-[#EFF6FF] border border-[#BFDBFE] text-[#2563EB] flex items-center justify-center shrink-0">
                  <Activity className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-serif text-sm font-medium text-[#0F172A]">Health Telemetry</h3>
                  <div className="font-mono font-bold text-sm text-[#2563EB] mt-0.5">
                    {service.maintenanceScope.monitoringFrequency}
                  </div>
                  <p className="text-[11px] text-[#64748B] mt-1">
                    {service.maintenanceScope.monitoringDesc ||
                      "Scheduled availability checks and error monitoring to catch regressions early."}
                  </p>
                </div>
              </div>
            </div>

            {/* Maintenance Deliverables Checklist */}
            <div className="space-y-3 mb-8">
              <h3 className="text-xs font-mono uppercase tracking-wider text-[#0F172A] font-semibold">
                What Our Continuous {service.shortTitle} Maintenance Covers:
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {service.maintenanceScope.features.map((feature, fIdx) => (
                  <div key={fIdx} className="flex items-start space-x-2 text-xs text-[#334155]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#2563EB] mt-0.5 shrink-0" />
                    <span className="leading-snug">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#F8FAFC] border border-[#E2E8F0] rounded-[6px] p-4">
              <div className="text-xs text-[#475569]">
                <span className="font-semibold text-[#0F172A] block">Need an ongoing support retainer or site maintenance?</span>
                <span>We provide predictable monthly engineering blocks with no vendor lock-in.</span>
              </div>
              <Link
                href="/contact/"
                className="w-full sm:w-auto px-4 py-2 rounded-[6px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-medium text-xs flex items-center justify-center space-x-1.5 shrink-0 shadow-2xs"
              >
                <span>Request Maintenance Details</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </section>

        {/* 4. COMMON CHALLENGES */}
        <section className="my-16 border-b border-[#E2E8F0] pb-16">
          <div className="w-full mb-8">
            <span className="text-xs font-mono uppercase tracking-wider text-[#2563EB] font-semibold block mb-1">
              Common Challenges
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-normal text-[#0F172A]">
              Why projects in this category encounter delays
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {service.problemPoints.map((point, idx) => (
              <div
                key={idx}
                className="bg-white border border-[#E2E8F0] rounded-[8px] p-5 shadow-xs"
              >
                <div className="w-8 h-8 rounded-[6px] bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center mb-3 border border-[#BFDBFE]">
                  <AlertCircle className="w-4 h-4" />
                </div>
                <h3 className="font-serif text-base font-medium text-[#0F172A] mb-1.5">{point.title}</h3>
                <p className="text-xs text-[#475569] leading-relaxed">{point.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 5. DELIVERABLES */}
        <section className="my-16 border-b border-[#E2E8F0] pb-16">
          <div className="w-full mb-8">
            <span className="text-xs font-mono uppercase tracking-wider text-[#2563EB] font-semibold block mb-1">
              Deliverables
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-normal text-[#0F172A]">
              What We Build & Ship
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {service.deliverables.map((item, idx) => (
              <div
                key={idx}
                className="bg-white border border-[#E2E8F0] rounded-[8px] p-6 shadow-xs"
              >
                <div className="w-8 h-8 rounded-[6px] bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center mb-3 border border-[#BFDBFE]">
                  <Check className="w-4 h-4" />
                </div>
                <h3 className="font-serif text-lg font-medium text-[#0F172A] mb-1.5">
                  {item.title}
                </h3>
                <p className="text-xs text-[#475569] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 6. TECH STACK */}
        <section className="my-16 bg-[#F8FAFC] border border-[#E2E8F0] rounded-[8px] p-6 sm:p-10 shadow-xs">
          <div className="w-full mb-8">
            <span className="text-xs font-mono uppercase tracking-wider text-[#2563EB] font-semibold block mb-1">
              Stack & Frameworks
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-normal text-[#0F172A]">
              Modern Technologies We Rely On
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {service.techStack.map((tech, idx) => (
              <div
                key={idx}
                className="bg-white border border-[#E2E8F0] rounded-[6px] p-3 flex flex-col justify-between shadow-2xs"
              >
                <div>
                  <span className="text-[10px] text-[#64748B] uppercase font-mono block">
                    {tech.category}
                  </span>
                  <div className="font-medium text-xs text-[#0F172A] mt-0.5">{tech.name}</div>
                </div>
                <span className="text-[10px] font-mono text-[#2563EB] mt-2 inline-block font-medium">
                  {tech.badge}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* 7. PROCESS ROADMAP */}
        <section className="my-16 border-b border-[#E2E8F0] pb-16">
          <div className="w-full mb-8">
            <span className="text-xs font-mono uppercase tracking-wider text-[#2563EB] font-semibold block mb-1">
              Methodology
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-normal text-[#0F172A]">
              Our Step-by-Step Delivery Process
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
            {service.process.map((step, idx) => (
              <div
                key={idx}
                className="bg-white border border-[#E2E8F0] rounded-[6px] p-4 shadow-2xs"
              >
                <div className="text-xl font-bold text-[#2563EB]/40 font-mono mb-1">
                  {step.step}
                </div>
                <h3 className="font-serif text-sm font-medium text-[#0F172A] mb-1">{step.title}</h3>
                <p className="text-[11px] text-[#475569] leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-[#F8FAFC] border border-[#CBD5E1] rounded-[6px] text-xs">
            <span className="text-[#475569]">
              Every {service.shortTitle} project is executed in milestone-driven 2-week sprints with {FACTS.ipTerms.toLowerCase()}.
            </span>
            <Link
              href="/process/"
              className="text-[#2563EB] hover:text-[#1D4ED8] font-semibold inline-flex items-center space-x-1 shrink-0 hover:underline"
            >
              <span>Explore our 5-stage sprint methodology</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </Link>
          </div>
        </section>

        {/* 7B. FEATURED PRODUCTION CASE STUDY (Direct Internal Linking to Portfolio) */}
        {matchedProject && (
          <section className="my-16 border-b border-[#E2E8F0] pb-16">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-2">
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-[#2563EB] font-semibold block mb-1">
                  Case Study
                </span>
                <h2 className="text-2xl sm:text-3xl font-serif font-normal text-[#0F172A]">
                  Featured Production Outcome
                </h2>
              </div>
              <Link
                href="/portfolio/"
                className="text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8] hover:underline inline-flex items-center space-x-1"
              >
                <span>All case studies</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </Link>
            </div>

            <Link
              href={`/portfolio/${matchedProject.slug}/`}
              className="group bg-white border border-[#E2E8F0] rounded-[8px] overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-12 hover:border-[#2563EB] hover:shadow-md transition-all cursor-pointer"
            >
              <div className="lg:col-span-5 relative aspect-[16/10] lg:aspect-auto min-h-[240px] bg-[#F1F5F9]">
                <Image
                  src={matchedProject.image}
                  alt={`${matchedProject.client}: ${matchedProject.title}`}
                  width={800}
                  height={500}
                  sizes="(max-width: 1024px) 100vw, 450px"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-xs border border-[#E2E8F0] px-2.5 py-0.5 rounded-[4px] text-[10px] font-mono uppercase font-medium text-[#0F172A] shadow-2xs">
                  {matchedProject.industry}
                </div>
              </div>

              <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center space-x-2 text-xs font-mono text-[#64748B] mb-2">
                    <span className="text-[#2563EB] font-semibold">Client: {matchedProject.client}</span>
                    <span>·</span>
                    <span>{matchedProject.category}</span>
                  </div>

                  <h3 className="font-serif text-xl sm:text-2xl font-normal text-[#0F172A] mb-3 leading-snug">
                    {matchedProject.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#475569] leading-relaxed mb-6">
                    {matchedProject.summary}
                  </p>

                  <div className="grid grid-cols-3 gap-3 py-3 border-t border-b border-[#F1F5F9] mb-6">
                    {matchedProject.impactMetrics.map((metric, mIdx) => (
                      <div key={mIdx}>
                        <div className="text-lg sm:text-xl font-serif text-[#0F172A]">{metric.value}</div>
                        <div className="text-[10px] font-mono text-[#64748B]">{metric.label}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <div className="flex flex-wrap gap-1">
                    {matchedProject.tags.slice(0, 3).map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2 py-0.5 rounded-[4px] bg-[#F1F5F9] text-[#475569] text-[10px] font-mono"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <span className="text-xs font-semibold text-[#2563EB] group-hover:text-[#1D4ED8] group-hover:underline inline-flex items-center space-x-1">
                    <span>Read full case study</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1" />
                  </span>
                </div>
              </div>
            </Link>
          </section>
        )}

        {/* 8. COMPREHENSIVE FAQ ACCORDION (7 Questions + Dynamic Schema) */}
        <FaqAccordion
          faqs={service.faqs}
          title={`${service.shortTitle}: Frequently Asked Questions`}
          subtitle={`Transparent answers regarding ${service.shortTitle} deliverables, code quality, site maintenance, SLAs, and ownership.`}
        />

        {/* 9. RELATED BLOG ARTICLES */}
        {relatedPosts.length > 0 && (
          <section className="my-16 border-t border-[#E2E8F0] pt-16">
            <div className="flex items-center justify-between mb-6">
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-[#2563EB] font-semibold block mb-1">
                  Engineering Notes
                </span>
                <h2 className="text-xl sm:text-2xl font-serif font-normal text-[#0F172A]">
                  Related Guides & Performance Notes
                </h2>
              </div>
              <Link
                href="/blog/"
                className="text-xs font-semibold text-[#2563EB] hover:underline flex items-center"
              >
                <span>All Articles</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedPosts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}/`}
                  className="group bg-white border border-[#E2E8F0] rounded-[8px] overflow-hidden flex flex-col justify-between shadow-xs hover:border-[#2563EB] hover:shadow-md transition-all"
                >
                  <div>
                    <div className="relative aspect-[16/10] bg-[#F1F5F9] overflow-hidden">
                      <Image
                        src={post.coverImage}
                        alt={post.title}
                        width={760}
                        height={475}
                        sizes="(max-width: 768px) 100vw, 550px"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute top-2.5 left-2.5 bg-white/95 backdrop-blur-xs border border-[#E2E8F0] px-2 py-0.5 rounded-[4px] text-[10px] font-mono uppercase font-semibold text-[#0F172A] shadow-2xs">
                        {post.category}
                      </div>
                    </div>

                    <div className="p-5">
                      <div className="flex items-center space-x-2 text-[11px] font-mono text-[#64748B] mb-2">
                        <span className="text-[#0F172A] font-medium">By {post.author?.name || PRIMARY_BLOG_AUTHOR.name}</span>
                        <span>·</span>
                        <span>{post.readingTime}</span>
                      </div>

                      <h3 className="font-serif text-lg font-medium text-[#0F172A] mb-2 leading-snug group-hover:text-[#2563EB] transition-colors line-clamp-2">
                        {post.title}
                      </h3>

                      <p className="text-xs text-[#475569] leading-relaxed line-clamp-2">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 pb-4 pt-2 border-t border-[#F1F5F9] flex items-center justify-between text-[11px]">
                    <span className="font-mono text-[#64748B]">{post.publishedAt}</span>
                    <span className="font-semibold text-[#2563EB] group-hover:underline inline-flex items-center">
                      <span>Read guide</span>
                      <ArrowRight className="w-3 h-3 ml-1" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* 10. AUTHORITATIVE DOCUMENTATION REFERENCES */}
        <AuthorityReferences
          compact
          title={`${service.shortTitle} Standards & Official Documentation`}
          subtitle="Official vendor specifications and web standards that guide our implementation."
          references={getExternalLinksForService(service.slug)}
        />

        {(() => {
          const serviceReadingMap: Record<string, RelatedReadingItem[]> = {
            seo: [
              {
                slug: "google-december-2026-core-update-checklist-engineering-teams",
                anchor: "December 2026 Core Update Pre-Update Checklist"
              },
              {
                slug: "search-console-ai-performance-report-guide",
                anchor: "Reading Search Console's AI Performance Report"
              },
              {
                slug: "structure-pages-for-long-conversational-searches",
                anchor: "Structuring Pages for Conversational Search Queries"
              },
              {
                slug: "nextjs-16-technical-seo-audit-checklist",
                anchor: "Next.js 16 Technical SEO & Canonical Audit Checklist"
              },
              {
                slug: "ai-overviews-ai-mode-spam-policy-manipulation",
                anchor: "AI Overviews, AI Mode & Google Spam Policy Boundaries"
              },
              {
                slug: "internal-linking-architecture-topic-clusters",
                anchor: "Internal Linking Architecture & Topic Clusters"
              },
              {
                slug: "log-file-analysis-nextjs-crawl-budget",
                anchor: "Log File Analysis for Next.js Crawl Budget"
              },
              {
                slug: "technical-seo-audit-cost-scope-2026",
                anchor: "Technical SEO Audit Cost & Scope Guide"
              },
              {
                slug: "programmatic-seo-nextjs-quality-gates",
                anchor: "Programmatic SEO in Next.js: Architecture & Quality Gates"
              }
            ],
            "android-app-development": [
              {
                slug: "kotlin-vs-flutter-us-business-app",
                anchor: "Native Android (Kotlin) vs. Flutter Decision Guide"
              },
              {
                slug: "android-app-development-cost-2026",
                anchor: "Android App Development Cost Drivers in 2026"
              }
            ],
            "shopify-bigcommerce-development": [
              {
                slug: "shopify-vs-bigcommerce-b2b-ecommerce",
                anchor: "Shopify vs. BigCommerce for B2B E-Commerce"
              },
              {
                slug: "shopify-core-web-vitals-liquid-speed",
                anchor: "Shopify Core Web Vitals & Liquid Speed Optimization"
              },
              {
                slug: "shopify-plus-migration-checklist-seo",
                anchor: "Shopify Plus Migration SEO & Redirect Checklist"
              },
              {
                slug: "headless-commerce-readiness-checklist",
                anchor: "Headless Commerce Readiness Checklist"
              }
            ],
            "cloud-devops": [
              {
                slug: "eks-vs-gke-managed-kubernetes-startups",
                anchor: "EKS vs. GKE for Startups in 2026"
              },
              {
                slug: "aws-vs-gcp-vs-azure-saas-startups-2026",
                anchor: "AWS vs GCP vs Azure for SaaS Startups: TCO Guide"
              },
              {
                slug: "github-actions-oidc-zero-secret-cicd",
                anchor: "Secretless CI/CD: GitHub Actions OIDC & AWS IAM"
              },
              {
                slug: "free-iac-security-scanning-tools-opentofu-trivy",
                anchor: "Free IaC & Container Security: OpenTofu, Trivy & Checkov"
              },
              {
                slug: "free-edge-caching-waf-observability-cloudflare-grafana",
                anchor: "Free-Tier Edge Caching, WAF & OpenTelemetry Stack"
              },
              {
                slug: "free-database-migration-load-testing-tools-k6-pgbench",
                anchor: "Free Load Testing & DB Tuning: k6 & pgbench"
              }
            ],
            "ui-ux-design": [
              {
                slug: "ux-audit-checklist-web-apps",
                anchor: "UX Audit Checklist for Web Apps (25 Checks)"
              },
              {
                slug: "ui-ux-design-cost-us-agency-vs-freelancer-vs-studio",
                anchor: "UI/UX Design Cost: Agency vs. Freelancer vs. Studio"
              },
              {
                slug: "figma-design-system-tailwind-tokens-handoff",
                anchor: "Figma Design System & Tailwind Tokens Handoff"
              },
              {
                slug: "free-ui-ux-accessibility-design-token-tools-2026",
                anchor: "Free UI/UX Accessibility & Design Token Tools"
              },
              {
                slug: "free-usability-testing-keyboard-audit-checklist-2027",
                anchor: "Free Usability & Keyboard Accessibility Audit Stack"
              }
            ],
            "website-development": [
              {
                slug: "nextjs-16-technical-seo-audit-checklist",
                anchor: "Next.js 16 Technical SEO & Routing Audit Checklist"
              },
              {
                slug: "custom-software-vs-off-the-shelf-saas",
                anchor: "Custom Software vs. Off-the-Shelf SaaS Framework"
              },
              {
                slug: "free-core-web-vitals-profiling-tools-nextjs-2026",
                anchor: "Free Core Web Vitals Profiling Tools for Next.js"
              },
              {
                slug: "free-javascript-bundle-analysis-tree-shaking-guide",
                anchor: "Free Bundle Analysis & Tree-Shaking for React & Next.js"
              },
              {
                slug: "free-image-font-compression-tools-lcp-optimization",
                anchor: "Free Image & Font Optimization Tools for Faster LCP"
              },
              {
                slug: "inp-optimization-react-19-hydration",
                anchor: "INP Optimization & React 19 Hydration Patterns"
              }
            ],
            "plugins-extensions-development": [
              {
                slug: "chrome-extension-manifest-v3-migration-guide",
                anchor: "Chrome Extension Manifest V3 Migration Guide"
              },
              {
                slug: "custom-chrome-extension-development-cost-roi",
                anchor: "Custom Chrome Extension Development Cost & ROI"
              },
              {
                slug: "free-chrome-extension-testing-manifest-v3-tools",
                anchor: "Free Tools to Build, Lint & Test Manifest V3 Extensions"
              },
              {
                slug: "cross-browser-extension-packaging-free-ci-pipeline",
                anchor: "Cross-Browser Extension Packaging with Free CI & Web-Ext"
              }
            ],
            "cross-platform-app-development": [
              {
                slug: "kotlin-vs-flutter-us-business-app",
                anchor: "Native Android (Kotlin) vs. Flutter Architecture Guide"
              }
            ]
          };
          const items = (serviceReadingMap[service.slug] || [])
            .map((item) => {
              const post = getServerPublishedBlogPostBySlug(item.slug);
              return post ? { ...item, resolvedTitle: post.title } : null;
            })
            .filter((x): x is NonNullable<typeof x> => x !== null);
          return items.length > 0 ? <PublishedRelatedPosts items={items} /> : null;
        })()}

        {/* 11. REGIONAL DELIVERY HUBS & RELATED PRACTICES (Internal Links) */}
        <section className="my-12 border-t border-[#E2E8F0] pt-10 space-y-6">
          <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-[10px] p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 pb-3 border-b border-[#E2E8F0]">
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-[#2563EB] font-semibold block">
                  US Regional Corridors
                </span>
                <h2 className="font-serif text-lg font-medium text-[#0F172A]">
                  Dedicated {service.shortTitle} Hubs by US Metro
                </h2>
              </div>
              <Link href="/locations/" className="text-xs font-semibold text-[#2563EB] hover:underline">
                Explore all US locations →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {hubCities.map((city) => (
                <Link
                  key={city.slug}
                  href={`/locations/${city.stateSlug}/${city.slug}/${mappedCityServiceSlug}/`}
                  className="px-3.5 py-2.5 rounded-[6px] bg-white border border-[#E2E8F0] hover:border-[#2563EB] hover:bg-[#EFF6FF] text-xs font-medium text-[#0F172A] hover:text-[#2563EB] transition-colors flex items-center justify-between"
                >
                  <span className="truncate">{service.shortTitle} in {city.name}, {city.stateCode}</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0 ml-2" />
                </Link>
              ))}
            </div>
            <div className="mt-4 pt-3 border-t border-[#E2E8F0] flex flex-wrap items-center gap-3 text-xs">
              <span className="font-mono text-[11px] uppercase text-[#64748B] font-semibold">Complementary Practices:</span>
              {siblingServices.map((sib) => (
                <Link key={sib.slug} href={`/services/${sib.slug}/`} className="text-[#2563EB] hover:underline font-medium">
                  {sib.shortTitle}
                </Link>
              ))}
              <Link href="/salesforce/" className="text-[#0284C7] hover:underline font-semibold">
                Salesforce Practice
              </Link>
              <Link href="/process/" className="text-[#2563EB] hover:underline font-medium">
                Sprint Process
              </Link>
              {service.slug === "plugins-extensions-development" && (
                <>
                  <Link href="/blog/chrome-extension-manifest-v3-migration-guide/" className="text-[#2563EB] hover:underline font-semibold">
                    Manifest V3 Migration Guide →
                  </Link>
                  <Link href="/locations/texas/austin/plugins-extensions-development/" className="text-[#2563EB] hover:underline font-medium">
                    Austin Extensions
                  </Link>
                  <Link href="/locations/massachusetts/boston/plugins-extensions-development/" className="text-[#2563EB] hover:underline font-medium">
                    Boston Extensions
                  </Link>
                </>
              )}
            </div>
          </div>
        </section>

        <RelatedReading pagePath={`/services/${service.slug}/`} />

        <QuickConsultationForm
          heading={`Get a free ${service.shortTitle} consultation`}
          subheading="Share your timeline, stack, or bottleneck. A senior engineer replies within 1 business day."
          defaultService={service.title}
          serviceOptions={[
            service.title,
            "Cloud Architecture & DevOps",
            "Custom Software & Website Development",
            "Technical SEO & Performance",
            "Salesforce CRM & Integrations",
            "Mobile App Development (iOS / Android)",
            "Website & App Maintenance / SLA Support"
          ]}
          submitLabel="Get a free consultation"
        />

        {/* 12. CLOSING CTA BANNER */}
        <CtaSection
          title={`Have a ${service.shortTitle} project or need maintenance?`}
          description="Send us the details and we'll reply within 1 business day with an architectural review, fixed-cost proposal, or maintenance retainer plan."
          primaryCtaHref="/contact/"
        />
      </div>

      {/* Sticky Mobile Quote Bar */}
      <div className="md:hidden fixed bottom-3 left-3 right-3 z-30">
        <Link
          href="/contact/"
          className="w-full py-3 px-4 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold shadow-lg flex items-center justify-center space-x-2 border border-[#1D4ED8]"
        >
          <span>Get a Fixed-Scope Quote</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
