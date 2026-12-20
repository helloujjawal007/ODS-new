import Image from "next/image";
import Link from "next/link";
import { LocationData, LOCATIONS } from "@/lib/locations-data";
import { enrichLocationData } from "@/lib/state-localization";
import { FACTS } from "@/lib/site-metrics";
import { getCitiesByStateSlug } from "@/lib/cities";
import { CITY_SERVICE_LIST } from "@/lib/city-services-data";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import AuthorityReferences from "@/components/seo/AuthorityReferences";
import PublishedRelatedPosts, {
  type RelatedReadingItem
} from "@/components/blog/PublishedRelatedPosts";
import QuickConsultationForm from "@/components/forms/QuickConsultationForm";
import { ENGINEERING_STANDARDS_REFERENCES } from "@/lib/external-links";
import {
  getBreadcrumbJsonLd,
  getLocationJsonLd,
  getFaqJsonLd,
  buildMetadata
} from "@/lib/seo-config";
import { getLocationBySlug } from "@/lib/locations-data";
import type { Metadata } from "next";

export function buildLocationMetadata(slug: string): Metadata {
  const location = getLocationBySlug(slug);
  if (!location) {
    return { title: "Location Not Found" };
  }
  return buildMetadata({
    title: location.metaTitle,
    skipBrandSuffix: location.metaTitle.length > 40,
    description: location.metaDescription,
    path: `/locations/${location.slug}/`,
    image: {
      url: location.images.hero,
      width: 1200,
      height: 675,
      alt: `Software Engineering in ${location.name}`
    }
  });
}
import {
  MapPin,
  Clock,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Check,
  Building2,
  Users2,
  Lock,
  Sparkles,
  Server,
  Activity,
  Flame,
  Briefcase
} from "lucide-react";

export interface ExtraStateSection {
  eyebrow: string;
  heading: string;
  paragraphs: string[];
  pillars: { title: string; detail: string }[];
}

interface LocationDetailPageProps {
  location: LocationData;
  extraSection?: ExtraStateSection;
  extraFaqs?: { q: string; a: string }[];
  extraLinks?: { label: string; sublabel?: string; href: string }[];
  extraRelatedReading?: RelatedReadingItem[];
}

export default function LocationDetailPage({
  location: rawLocation,
  extraSection,
  extraFaqs = [],
  extraLinks = [],
  extraRelatedReading = []
}: LocationDetailPageProps) {
  const location = enrichLocationData(rawLocation);
  const breadcrumbItems = [
    { label: "Locations", href: "/locations/" },
    { label: location.name }
  ];

  const breadcrumbSchema = getBreadcrumbJsonLd([
    { name: "Home", url: "/" },
    { name: "Locations", url: "/locations/" },
    { name: location.name, url: `/locations/${location.slug}/` }
  ]);

  const locationFaqs = [
    ...location.faqs,
    {
      q: `How quickly can Cloud Consultancy start an engineering sprint for ${location.name} teams?`,
      a: `Most ${location.name} engagements kick off within 1 to 2 weeks after an initial technical discovery call, with ${location.deliveryFramework.sprintCadence.toLowerCase()}`
    },
    ...extraFaqs
  ];

  const locationSchema = getLocationJsonLd(location);
  const faqSchema = getFaqJsonLd(
    locationFaqs.map((faq) => ({ question: faq.q, answer: faq.a }))
  );

  const currentIdx = LOCATIONS.findIndex((l) => l.slug === location.slug);
  const rotatedLocations =
    currentIdx >= 0
      ? [...LOCATIONS.slice(currentIdx + 1), ...LOCATIONS.slice(0, currentIdx)]
      : LOCATIONS.filter((l) => l.slug !== location.slug);
  const regionalPeers = rotatedLocations.filter((l) => l.region === location.region);
  const otherLocations =
    regionalPeers.length >= 6
      ? regionalPeers.slice(0, 6)
      : [
          ...regionalPeers,
          ...rotatedLocations.filter((l) => l.region !== location.region)
        ].slice(0, 6);
  const stateCityHubs = getCitiesByStateSlug(location.slug);

  return (
    <div className="py-8 bg-white text-[#0F172A] font-sans selection:bg-[#2563EB] selection:text-white">
      {/* Structured Data */}
      <JsonLd id={`schema-breadcrumb-${location.slug}`} data={breadcrumbSchema} />
      <JsonLd id={`schema-service-${location.slug}`} data={locationSchema} />
      <JsonLd id={`schema-faq-${location.slug}`} data={faqSchema} />

      <div className="w-full lg:max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={breadcrumbItems} />

        {/* Hero */}
        <section className="my-8 lg:my-12 border-b border-[#E2E8F0] pb-12">
          <div className="w-full space-y-4">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#EFF6FF] border border-[#BFDBFE] text-[#1D4ED8] text-xs font-mono font-medium">
              <MapPin className="w-3.5 h-3.5 text-[#2563EB]" />
              <span>
                {location.stateCode} · {location.name} Regional Software Practice
              </span>
            </div>

            {/* Strict Single H1 Tag */}
            <h1 className="text-3xl sm:text-5xl font-serif font-normal text-[#0F172A] tracking-tight leading-tight">
              {location.h1}
            </h1>

            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              {location.heroTagline}
            </p>

            {/* Value Highlights Pill Bar */}
            <div className="flex flex-wrap items-center gap-3 pt-2 text-xs text-[#334155]">
              <div className="flex items-center space-x-1.5 bg-[#F8FAFC] px-3 py-1.5 rounded-[6px] border border-[#E2E8F0]">
                <Clock className="w-3.5 h-3.5 text-[#2563EB]" />
                <span>{location.timezone}</span>
              </div>
              <div className="flex items-center space-x-1.5 bg-[#F8FAFC] px-3 py-1.5 rounded-[6px] border border-[#E2E8F0]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#16A34A]" />
                <span>Day 1 Repo &amp; IP Transfer on Final Payment</span>
              </div>
              <div className="flex items-center space-x-1.5 bg-[#F8FAFC] px-3 py-1.5 rounded-[6px] border border-[#E2E8F0]">
                <Users2 className="w-3.5 h-3.5 text-[#2563EB]" />
                <span>Direct Senior Engineer Collaboration</span>
              </div>
            </div>

            {/* Quick Action Links */}
            <div className="pt-3 flex flex-wrap items-center gap-4">
              <Link
                href="/contact/"
                className="px-6 py-3 rounded-[6px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold flex items-center space-x-2 transition-all shadow-sm"
              >
                <span>Request Project Scope &amp; SOW</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/services/"
                className="px-6 py-3 rounded-[6px] bg-[#0F172A] hover:bg-[#1E293B] text-white text-xs font-semibold flex items-center space-x-2 transition-colors shadow-sm"
              >
                <span>Explore Services</span>
                <ArrowRight className="w-4 h-4 text-[#60A5FA]" />
              </Link>
            </div>
          </div>

          {/* HERO VISUAL IMAGE (1 of 3) */}
          <div className="mt-8 rounded-[12px] overflow-hidden border border-[#CBD5E1] shadow-sm bg-[#0A101D]">
            <Image
              src={location.images.hero}
              alt={`Software engineering command center in ${location.name}`}
              width={1200}
              height={675}
              priority
              sizes="(max-width: 1200px) 100vw, 1200px"
              className="w-full h-auto object-cover"
            />
          </div>
        </section>

        {/* Architecture Analysis & Metros */}
        <section className="my-14 space-y-8">
          <div className="w-full space-y-3">
            <div className="text-xs font-mono uppercase tracking-wider text-[#2563EB] font-semibold">
              Regional Ecosystem Analysis
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-normal text-[#0F172A]">
              Engineering Excellence Across {location.name}&apos;s Major Technology Corridors
            </h2>
            <div className="text-xs sm:text-sm text-[#475569] leading-relaxed space-y-3">
              {location.executiveSummary.split(/\n\n+/).map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </div>

          {/* Metros Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {location.metros.map((metro, idx) => (
              <div
                key={idx}
                className="bg-[#F8FAFC] border border-[#CBD5E1] rounded-[10px] p-6 shadow-2xs hover:border-[#2563EB] transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#2563EB] font-semibold">
                      Metro Focus 0{idx + 1}
                    </span>
                    <Building2 className="w-4 h-4 text-[#64748B]" />
                  </div>

                  <h3 className="font-serif text-base font-semibold text-[#0F172A] mb-1">
                    {metro.name}
                  </h3>

                  <div className="text-xs text-[#2563EB] font-medium mb-3">
                    {metro.role}
                  </div>

                  <p className="text-xs text-[#475569] leading-relaxed mb-4">
                    {metro.desc}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#E2E8F0]">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-[#94A3B8] font-semibold mb-1.5">
                    Primary Tech Stack
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {metro.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded-[4px] bg-white border border-[#CBD5E1] text-[10px] text-[#334155] font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Architecture Blueprint */}
        <section className="my-16 bg-[#F8FAFC] border border-[#CBD5E1] rounded-[12px] p-6 sm:p-10 shadow-2xs">
          <div className="w-full space-y-3 mb-8">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white border border-[#CBD5E1] text-xs font-mono font-medium text-[#2563EB]">
              <Server className="w-3.5 h-3.5" />
              <span>Decoupled Cloud Topology</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-normal text-[#0F172A]">
              Enterprise System Blueprint Optimized for {location.name} Organizations
            </h2>
            <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
              For {location.name} teams across {location.majorCities.slice(0, 3).join(", ")}, we decouple frontend edge presentation from core services and wire event-driven pipelines supporting {location.economicFocus.toLowerCase()}.
            </p>
          </div>

          {/* Architecture Blueprint Image */}
          <div className="mb-8 rounded-[10px] overflow-hidden border border-[#CBD5E1] shadow-2xs bg-[#080F1E]">
            <Image
              src={location.images.architecture}
              alt={`Cloud systems architecture blueprint for ${location.name}`}
              width={1200}
              height={675}
              sizes="(max-width: 1200px) 100vw, 1200px"
              className="w-full h-auto object-cover"
            />
          </div>

          {/* 4 Architecture Layers */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-[#E2E8F0] rounded-[8px] p-4 shadow-2xs">
              <div className="text-[11px] font-mono font-bold text-[#2563EB] mb-1">
                1. Edge &amp; Presentation
              </div>
              <p className="text-xs text-[#475569] leading-relaxed">
                {location.architectureBlueprint.presentation}
              </p>
            </div>

            <div className="bg-white border border-[#E2E8F0] rounded-[8px] p-4 shadow-2xs">
              <div className="text-[11px] font-mono font-bold text-[#A855F7] mb-1">
                2. Gateway &amp; Middleware
              </div>
              <p className="text-xs text-[#475569] leading-relaxed">
                {location.architectureBlueprint.gateway}
              </p>
            </div>

            <div className="bg-white border border-[#E2E8F0] rounded-[8px] p-4 shadow-2xs">
              <div className="text-[11px] font-mono font-bold text-[#3B82F6] mb-1">
                3. Salesforce CRM &amp; APIs
              </div>
              <p className="text-xs text-[#475569] leading-relaxed">
                {location.architectureBlueprint.crmSync}
              </p>
            </div>

            <div className="bg-white border border-[#E2E8F0] rounded-[8px] p-4 shadow-2xs">
              <div className="text-[11px] font-mono font-bold text-[#10B981] mb-1">
                4. Data Tier &amp; Storage
              </div>
              <p className="text-xs text-[#475569] leading-relaxed">
                {location.architectureBlueprint.database}
              </p>
            </div>
          </div>
        </section>

        {/* Regulatory Compliance */}
        <section className="my-16 border-t border-[#E2E8F0] pt-12">
          <div className="bg-white border border-[#CBD5E1] rounded-[12px] p-6 sm:p-10 shadow-2xs">
            <div className="w-full space-y-3 mb-6">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#EFF6FF] border border-[#BFDBFE] text-xs font-mono text-[#1D4ED8]">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Security &amp; Compliance Collaboration</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-serif font-normal text-[#0F172A]">
                Supporting {location.name} Teams on {location.statuteName}
              </h2>
              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                We work with your legal and compliance teams to implement technical safeguards relevant to {location.statuteName}. {location.statuteSummary}
              </p>
            </div>

            <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-[8px] p-5 space-y-3">
              <div className="text-xs font-semibold text-[#0F172A] flex items-center space-x-2">
                <Lock className="w-4 h-4 text-[#2563EB]" />
                <span>Our Architectural Implementation:</span>
              </div>
              <p className="text-xs text-[#475569] leading-relaxed">
                {location.statuteImpl}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2 text-[11px] text-[#334155] font-mono">
                <span className="flex items-center space-x-1 bg-white px-2.5 py-1 rounded-[4px] border border-[#CBD5E1]">
                  <Check className="w-3 h-3 text-[#10B981]" />
                  <span>AES-256 Storage Encryption</span>
                </span>
                <span className="flex items-center space-x-1 bg-white px-2.5 py-1 rounded-[4px] border border-[#CBD5E1]">
                  <Check className="w-3 h-3 text-[#10B981]" />
                  <span>Token-Based API RBAC</span>
                </span>
                <span className="flex items-center space-x-1 bg-white px-2.5 py-1 rounded-[4px] border border-[#CBD5E1]">
                  <Check className="w-3 h-3 text-[#10B981]" />
                  <span>Immutable Audit Logging</span>
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Technical Disciplines */}
        <section className="my-16 border-t border-[#E2E8F0] pt-12">
          <div className="w-full mb-8">
            <div className="text-xs font-mono uppercase tracking-wider text-[#2563EB] font-semibold mb-1">
              Core Technical Capabilities
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-normal text-[#0F172A]">
              Disciplines We Deliver to {location.name} Clients
            </h2>
            <p className="text-xs sm:text-sm text-[#475569] mt-2 leading-relaxed">
              Built for {location.name}&apos;s {location.economicFocus.toLowerCase()} workflows in TypeScript, automated-tested toward our {FACTS.testCoverageTarget} target, and committed into {location.stateCode} client repositories from Day 1 with full IP transfer upon final payment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {location.disciplines.map((disc, idx) => (
              <div
                key={idx}
                className="bg-white border border-[#E2E8F0] rounded-[10px] p-6 shadow-2xs hover:border-[#2563EB] transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#2563EB] font-semibold">
                      {disc.focus}
                    </span>
                    <Sparkles className="w-3.5 h-3.5 text-[#60A5FA]" />
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-[#0F172A] mb-2">
                    {disc.title}
                  </h3>
                  <p className="text-xs text-[#475569] leading-relaxed mb-4">
                    {disc.desc}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#F1F5F9] flex items-center justify-between">
                  <span className="text-[11px] font-mono text-[#10B981] font-semibold">
                    ✓ {disc.metrics}
                  </span>
                  <Link
                    href={
                      disc.title.toLowerCase().includes("salesforce")
                        ? "/salesforce/"
                        : disc.title.toLowerCase().includes("mobile") || disc.title.toLowerCase().includes("ios") || disc.title.toLowerCase().includes("android")
                        ? "/services/cross-platform-app-development/"
                        : disc.title.toLowerCase().includes("commerce") || disc.title.toLowerCase().includes("shopify")
                        ? "/services/shopify-bigcommerce-development/"
                        : disc.title.toLowerCase().includes("seo")
                        ? "/services/seo/"
                        : disc.title.toLowerCase().includes("ui") || disc.title.toLowerCase().includes("design")
                        ? "/services/ui-ux-design/"
                        : disc.title.toLowerCase().includes("cloud") || disc.title.toLowerCase().includes("devops")
                        ? "/services/cloud-devops/"
                        : disc.title.toLowerCase().includes("plugin") || disc.title.toLowerCase().includes("extension")
                        ? "/services/plugins-extensions-development/"
                        : "/services/website-development/"
                    }
                    className="text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8] inline-flex items-center space-x-1"
                  >
                    <span>Architecture Details</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-0.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Case Study Highlight */}
        <section className="my-16 bg-[#0F172A] text-white rounded-[12px] p-6 sm:p-10 shadow-md">
          <div className="w-full space-y-3 mb-6">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#1E293B] border border-[#334155] text-xs font-mono text-[#60A5FA]">
              <Briefcase className="w-3.5 h-3.5" />
              <span>Proven Production Impact</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-normal">
              Featured Case Study: {location.caseStudy.client}
            </h2>
            <div className="text-xs text-[#94A3B8] font-mono">
              Sector: {location.caseStudy.industry}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-[#334155]">
            <div className="space-y-1.5">
              <div className="text-xs font-mono uppercase tracking-wider text-[#EF4444] font-semibold">
                The Architectural Challenge
              </div>
              <p className="text-xs text-[#CBD5E1] leading-relaxed">
                {location.caseStudy.challenge}
              </p>
            </div>

            <div className="space-y-1.5">
              <div className="text-xs font-mono uppercase tracking-wider text-[#60A5FA] font-semibold">
                Engineering Solution
              </div>
              <p className="text-xs text-[#CBD5E1] leading-relaxed">
                {location.caseStudy.solution}
              </p>
            </div>

            <div className="space-y-1.5">
              <div className="text-xs font-mono uppercase tracking-wider text-[#10B981] font-semibold">
                Measurable Business Outcome
              </div>
              <p className="text-xs text-[#CBD5E1] leading-relaxed">
                {location.caseStudy.outcome}
              </p>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-[#334155] flex items-center justify-between">
            <span className="text-xs text-[#94A3B8]">
              Ready for a comparable transformation in your organization?
            </span>
            <Link
              href="/portfolio/"
              className="text-xs font-semibold text-[#60A5FA] hover:text-white inline-flex items-center"
            >
              Explore all case studies &rarr;
            </Link>
          </div>
        </section>

        {/* Timezone & Sprint Framework */}
        <section className="my-16 bg-[#F8FAFC] border border-[#CBD5E1] rounded-[12px] p-6 sm:p-10 shadow-2xs">
          <div className="w-full space-y-3 mb-8">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white border border-[#CBD5E1] text-xs font-mono font-medium text-[#10B981]">
              <Activity className="w-3.5 h-3.5" />
              <span>Agile Sprint Delivery Telemetry</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-normal text-[#0F172A]">
              Guaranteed {location.name} Timezone Collaboration &amp; Service Level Agreements
            </h2>
            <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
              {location.name} product teams in {location.majorCities.slice(0, 2).join(" and ")} collaborate directly with Kolkata senior engineers via {location.timezoneOverlap}, reviewing pull requests and sprint builds every two weeks.
            </p>
          </div>

          {/* Delivery Telemetry Image */}
          <div className="mb-8 rounded-[10px] overflow-hidden border border-[#CBD5E1] shadow-2xs bg-[#080F1E]">
            <Image
              src={location.images.delivery}
              alt={`Sprint telemetry dashboard for ${location.name}`}
              width={1200}
              height={675}
              sizes="(max-width: 1200px) 100vw, 1200px"
              className="w-full h-auto object-cover"
            />
          </div>

          {/* 4 Delivery Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-[#E2E8F0] rounded-[8px] p-4 shadow-2xs">
              <div className="text-[11px] font-mono text-[#64748B] uppercase tracking-wider mb-1 font-semibold">
                Sprint Cadence
              </div>
              <p className="text-xs text-[#334155] leading-relaxed">
                {location.deliveryFramework.sprintCadence}
              </p>
            </div>

            <div className="bg-white border border-[#E2E8F0] rounded-[8px] p-4 shadow-2xs">
              <div className="text-[11px] font-mono text-[#64748B] uppercase tracking-wider mb-1 font-semibold">
                Test Coverage Guarantee
              </div>
              <p className="text-xs text-[#334155] leading-relaxed">
                {location.deliveryFramework.testCoverage}
              </p>
            </div>

            <div className="bg-white border border-[#E2E8F0] rounded-[8px] p-4 shadow-2xs">
              <div className="text-[11px] font-mono text-[#64748B] uppercase tracking-wider mb-1 font-semibold">
                Repository &amp; IP Ownership
              </div>
              <p className="text-xs text-[#334155] leading-relaxed">
                Direct GitHub/GitLab repository access from Day 1, with full IP transfer upon final payment.
              </p>
            </div>

            <div className="bg-white border border-[#E2E8F0] rounded-[8px] p-4 shadow-2xs">
              <div className="text-[11px] font-mono text-[#64748B] uppercase tracking-wider mb-1 font-semibold">
                Incident Response SLA
              </div>
              <p className="text-xs text-[#334155] leading-relaxed">
                {location.deliveryFramework.incidentSla}
              </p>
            </div>
          </div>
        </section>

        {/* Additive Ranking-Query Section (when supplied) */}
        {extraSection && (
          <section className="my-14 bg-white border border-[#CBD5E1] rounded-[12px] p-6 sm:p-10 shadow-2xs">
            <div className="w-full space-y-3 mb-6">
              <div className="text-xs font-mono uppercase tracking-wider text-[#2563EB] font-semibold">
                {extraSection.eyebrow}
              </div>
              <h2 className="text-2xl sm:text-3xl font-serif font-normal text-[#0F172A]">
                {extraSection.heading}
              </h2>
              <div className="space-y-3 text-xs sm:text-sm text-[#475569] leading-relaxed">
                {extraSection.paragraphs.map((para, pIdx) => (
                  <p key={pIdx}>{para}</p>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-[#E2E8F0]">
              {extraSection.pillars.map((pillar, bIdx) => (
                <div
                  key={bIdx}
                  className="p-4 rounded-[8px] bg-[#F8FAFC] border border-[#E2E8F0] space-y-1.5"
                >
                  <h3 className="font-serif text-sm font-semibold text-[#0F172A]">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-[#475569] leading-relaxed">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* State FAQs */}
        <section className="my-16 border-t border-[#E2E8F0] pt-12">
          <div className="w-full mb-8">
            <div className="text-xs font-mono uppercase tracking-wider text-[#2563EB] font-semibold mb-1">
              Comprehensive Technical &amp; Operational Inquiries
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-normal text-[#0F172A]">
              Software Development Questions in {location.name}
            </h2>
          </div>

          <div className="space-y-4 w-full">
            {locationFaqs.map((faq, idx) => (
              <details
                key={idx}
                className="group bg-[#F8FAFC] border border-[#CBD5E1] rounded-[8px] p-5 transition-all open:bg-white open:border-[#2563EB]"
              >
                <summary className="font-serif text-sm sm:text-base font-semibold text-[#0F172A] cursor-pointer list-none flex items-center justify-between">
                  <span>{faq.q}</span>
                  <span className="text-[#2563EB] font-mono text-sm group-open:rotate-90 transition-transform">
                    &rarr;
                  </span>
                </summary>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed mt-3 pt-3 border-t border-[#E2E8F0]">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* Contact CTA */}
        <section className="my-16 bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#0F172A] rounded-[16px] p-8 sm:p-14 text-white shadow-xl relative overflow-hidden border border-[#334155]">
          <div className="w-full space-y-6 relative z-10">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#2563EB]/20 border border-[#3B82F6] text-xs font-mono text-[#93C5FD]">
              <Flame className="w-3.5 h-3.5 text-[#60A5FA]" />
              <span>{location.name} Direct Engineering Engagement</span>
            </div>

            <h2
              className="text-2xl sm:text-4xl font-serif font-normal tracking-tight text-white !text-white"
              style={{ color: "#FFFFFF" }}
            >
              Ready to Modernize Your {location.name} Software Infrastructure?
            </h2>

            <p className="w-full text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
              Planning a custom Next.js portal, Salesforce CRM overhaul, or cloud migration in {location.majorCities.slice(0, 3).join(", ")}? Our engineers collaborate on {location.timezone} overlap and respond {FACTS.inquiryResponseTime.toLowerCase()} with transparent SOW milestones for {location.economicFocus.toLowerCase()}.
            </p>

            {/* CRO Trust Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2 text-xs text-[#E2E8F0] font-sans">
              <div className="p-3 rounded-[8px] bg-white/5 border border-white/10 flex items-start space-x-2">
                <Check className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-white font-medium">{FACTS.replySlaBadge}</strong>
                  <span className="text-[11px] text-[#94A3B8]">Direct senior architect review</span>
                </div>
              </div>
              <div className="p-3 rounded-[8px] bg-white/5 border border-white/10 flex items-start space-x-2">
                <ShieldCheck className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-white font-medium">Strict Mutual NDA</strong>
                  <span className="text-[11px] text-[#94A3B8]">100% IP confidentiality</span>
                </div>
              </div>
              <div className="p-3 rounded-[8px] bg-white/5 border border-white/10 flex items-start space-x-2">
                <CheckCircle2 className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-white font-medium">Full Code Ownership</strong>
                  <span className="text-[11px] text-[#94A3B8]">No vendor lock-in</span>
                </div>
              </div>
              <div className="p-3 rounded-[8px] bg-white/5 border border-white/10 flex items-start space-x-2">
                <Clock className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-white font-medium">Fixed Sprint Billing</strong>
                  <span className="text-[11px] text-[#94A3B8]">Predictable milestones</span>
                </div>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                href="/contact/"
                className="px-8 py-3.5 rounded-[6px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold flex items-center space-x-2 transition-all shadow-md group"
              >
                <span>Go to Contact Page &amp; Request SOW</span>
                <ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/services/"
                className="px-6 py-3.5 rounded-[6px] bg-[#334155] hover:bg-[#475569] text-white text-xs font-semibold transition-colors flex items-center space-x-2"
              >
                <span>Explore All Engineering Practices</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </Link>
              <Link
                href="/blog/"
                className="px-5 py-3.5 rounded-[6px] bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors flex items-center space-x-1.5"
              >
                <span>Engineering Blog</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/process/"
                className="px-5 py-3.5 rounded-[6px] bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors flex items-center space-x-1.5"
              >
                <span>Sprint Process</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Authoritative Technical Citations */}
        <AuthorityReferences
          compact
          title="Engineering Standards &amp; Primary Documentation"
          subtitle={`Official framework and web standards referenced when building software systems for ${location.name} teams.`}
          references={ENGINEERING_STANDARDS_REFERENCES}
        />

        {/* City-Specific Engineering Directories */}
        {stateCityHubs.length > 0 && (
          <section className="my-16 border-t border-[#E2E8F0] pt-12">
            <div className="w-full mb-6">
              <div className="text-xs font-mono uppercase tracking-wider text-[#2563EB] font-semibold mb-1">
                City Practice Directories
              </div>
              <h2 className="text-2xl sm:text-3xl font-serif font-normal text-[#0F172A]">
                Dedicated Engineering Services by City in {location.name}
              </h2>
            </div>

            <div className="space-y-6">
              {stateCityHubs.map((city) => (
                <div
                  key={city.slug}
                  className="bg-[#F8FAFC] border border-[#CBD5E1] rounded-[10px] p-6"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 pb-3 border-b border-[#E2E8F0]">
                    <h3 className="font-serif text-lg font-semibold text-[#0F172A]">
                      {city.name}, {city.stateCode}
                    </h3>
                    <span className="text-xs font-mono text-[#64748B]">
                      {city.overlapWindow}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
                    {CITY_SERVICE_LIST.map((svc) => (
                      <Link
                        key={svc.slug}
                        href={`/locations/${city.stateSlug}/${city.slug}/${svc.slug}/`}
                        className="px-3 py-2 rounded-[6px] bg-white border border-[#E2E8F0] hover:border-[#2563EB] hover:bg-[#EFF6FF] text-xs font-medium text-[#0F172A] hover:text-[#2563EB] transition-colors flex items-center justify-between"
                      >
                        <span className="truncate">{svc.seoShortTitle}</span>
                        <ArrowRight className="w-3 h-3 shrink-0 ml-1" />
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            {extraLinks.length > 0 && (
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {extraLinks.map((lnk) => (
                  <Link
                    key={lnk.href}
                    href={lnk.href}
                    className="p-3.5 rounded-[8px] bg-white border border-[#E2E8F0] hover:border-[#2563EB] hover:bg-[#EFF6FF] transition-colors flex items-center justify-between group"
                  >
                    <div>
                      <div className="text-xs font-semibold text-[#0F172A] group-hover:text-[#2563EB]">
                        {lnk.label}
                      </div>
                      {lnk.sublabel && (
                        <div className="text-[11px] text-[#64748B]">{lnk.sublabel}</div>
                      )}
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-[#64748B] group-hover:text-[#2563EB]" />
                  </Link>
                ))}
              </div>
            )}
          </section>
        )}

        {/* Locations Navigation */}
        {extraRelatedReading.length > 0 && (
          <PublishedRelatedPosts items={extraRelatedReading} />
        )}

        <QuickConsultationForm
          heading={`Get a free IT & software consultation for ${location.name}`}
          subheading={`Work directly with senior engineers overlapping ${location.timezone}. Replies within 1 business day.`}
          defaultService="Custom Software & Website Development"
          submitLabel="Get a free consultation"
        />

        <section className="my-16 border-t border-[#E2E8F0] pt-12">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
            <div>
              <h3 className="font-serif text-lg font-semibold text-[#0F172A]">
                Explore Other Primary Engineering Hubs
              </h3>
              <p className="text-xs text-[#64748B] mt-0.5">
                We provide senior technical teams with direct US business hours overlap.
              </p>
            </div>
            <Link
              href="/locations/"
              className="text-xs font-semibold text-[#2563EB] hover:underline shrink-0"
            >
              View all engineering hubs &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {otherLocations.map((other) => (
              <Link
                key={other.slug}
                href={`/locations/${other.slug}/`}
                className="p-3 rounded-[6px] bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#2563EB] hover:bg-[#EFF6FF] transition-all text-center block group"
              >
                <div className="font-mono text-xs font-bold text-[#0F172A] group-hover:text-[#2563EB]">
                  {other.stateCode}
                </div>
                <div className="text-[11px] text-[#64748B] truncate mt-0.5">
                  {other.name}
                </div>
              </Link>
            ))}
          </div>
        </section>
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
