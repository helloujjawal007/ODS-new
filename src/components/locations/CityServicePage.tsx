import Image from "next/image";
import Link from "next/link";
import RelatedReading from "@/components/seo/RelatedReading";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Building2,
  Check,
  Clock,
  Code2,
  FileCode2,
  Globe2,
  Layers,
  MapPin,
  ShieldCheck,
  Terminal
} from "lucide-react";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import ExternalLink from "@/components/seo/ExternalLink";
import AuthorityReferences from "@/components/seo/AuthorityReferences";
import PublishedRelatedPosts, {
  type RelatedReadingItem
} from "@/components/blog/PublishedRelatedPosts";
import { getExternalLinksForService } from "@/lib/external-links";
import { getBreadcrumbJsonLd, getFaqJsonLd } from "@/lib/seo-config";
import { SITE_METRICS } from "@/lib/site-metrics";
import { CitySlug } from "@/lib/cities";
import {
  CityServiceSlug,
  getCityServiceJsonLd,
  getResolvedCityServiceData,
  getSameCityOtherServices,
  getSiblingCityLinks
} from "@/lib/city-services-data";

export interface ExtraCitySection {
  eyebrow: string;
  heading: string;
  paragraphs: string[];
  bullets: { title: string; detail: string }[];
}

interface CityServicePageProps {
  stateSlug: string;
  citySlug: CitySlug;
  serviceSlug: CityServiceSlug;
  extraSection?: ExtraCitySection;
  extraFaqs?: { question: string; answer: string }[];
  extraLinks?: { label: string; sublabel?: string; href: string }[];
  extraRelatedReading?: RelatedReadingItem[];
}

export default function CityServicePage({
  stateSlug,
  citySlug,
  serviceSlug,
  extraSection,
  extraFaqs = [],
  extraLinks = [],
  extraRelatedReading = []
}: CityServicePageProps) {
  const data = getResolvedCityServiceData(stateSlug, citySlug, serviceSlug);

  if (!data) {
    notFound();
  }

  const {
    city,
    stateData,
    config,
    matchedCaseStudy,
    matchedBlog,
    heroLead,
    problemSectionTitle,
    deliverablesIntro,
    processIntro,
    bottomCtaTitle,
    bottomCtaBody,
    problemPoints,
    deliverables,
    techStack,
    processSteps,
    regionalDeepDive,
    localizedFaqs
  } = data;

  const canonicalPath = `/locations/${stateSlug}/${citySlug}/${serviceSlug}/`;
  const otherServicesInCity = getSameCityOtherServices(city, serviceSlug);
  const siblingCitiesForService = getSiblingCityLinks(city, serviceSlug);

  const breadcrumbItems = [
    { label: "Locations", href: "/locations/" },
    { label: stateData.name, href: `/locations/${stateSlug}/` },
    { label: `${city.shortName}: ${config.seoShortTitle}` }
  ];

  const breadcrumbSchema = getBreadcrumbJsonLd([
    { name: "Home", url: "/" },
    { name: "Locations", url: "/locations/" },
    { name: stateData.name, url: `/locations/${stateSlug}/` },
    {
      name: `${config.seoShortTitle} in ${city.shortName}`,
      url: canonicalPath
    }
  ]);

  const combinedFaqs = [...localizedFaqs, ...extraFaqs];
  const serviceSchema = getCityServiceJsonLd(city, config, canonicalPath);
  const faqSchema = getFaqJsonLd(combinedFaqs);

  return (
    <div className="py-8 bg-white text-[#0F172A] font-sans selection:bg-[#2563EB] selection:text-white">
      <JsonLd
        id={`schema-breadcrumb-${citySlug}-${serviceSlug}`}
        data={breadcrumbSchema}
      />
      <JsonLd
        id={`schema-service-${citySlug}-${serviceSlug}`}
        data={serviceSchema}
      />
      <JsonLd
        id={`schema-faq-${citySlug}-${serviceSlug}`}
        data={faqSchema}
      />

      <div className="w-full lg:max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={breadcrumbItems} />

        {/* Hero Section */}
        <section className="my-8 lg:my-12 border-b border-[#E2E8F0] pb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#EFF6FF] border border-[#BFDBFE] text-[#1D4ED8] text-xs font-mono font-medium">
                <MapPin className="w-3.5 h-3.5 text-[#2563EB]" />
                <span>
                  {city.name}, {city.stateCode} · {config.categoryLabel}
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-serif font-normal text-[#0F172A] tracking-tight leading-tight">
                {config.displayTitle} in {city.name}, {city.stateCode}
              </h1>

              <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                {heroLead}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1 text-xs text-[#334155]">
                <div className="flex items-center space-x-1.5 bg-[#F8FAFC] px-3 py-1.5 rounded-[6px] border border-[#E2E8F0]">
                  <Clock className="w-3.5 h-3.5 text-[#2563EB]" />
                  <span>{city.overlapWindow}</span>
                </div>
                <div className="flex items-center space-x-1.5 bg-[#F8FAFC] px-3 py-1.5 rounded-[6px] border border-[#E2E8F0]">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#16A34A]" />
                  <span>Day 1 Repo Access &amp; Full IP on Final Payment</span>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link
                  href="/contact/"
                  className="px-6 py-3 rounded-[6px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold flex items-center space-x-2 transition-colors shadow-sm"
                >
                  <span>Request a {city.shortName} Project Scope</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href={config.parentServiceUrl}
                  className="px-5 py-3 rounded-[6px] bg-[#F8FAFC] hover:bg-[#EFF6FF] border border-[#CBD5E1] text-[#0F172A] hover:text-[#2563EB] text-xs font-semibold flex items-center space-x-2 transition-colors"
                >
                  <span>View {config.parentServiceLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-[12px] overflow-hidden border border-[#CBD5E1] shadow-sm bg-[#0F172A]">
                <Image
                  src={config.heroImage}
                  alt={`${config.displayTitle} workstation for ${city.name} teams`}
                  width={1200}
                  height={675}
                  priority
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Local Corridors & Sector Fit */}
        <section className="my-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-[10px] p-6 space-y-5">
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-[#2563EB] font-semibold mb-1">
                {city.shortName} Operating Context
              </div>
              <h2 className="text-xl font-serif font-medium text-[#0F172A]">
                Serving Teams Across {city.name}
              </h2>
            </div>

            <div>
              <div className="text-[11px] font-mono uppercase tracking-wider text-[#64748B] font-semibold mb-2">
                Primary Business Districts
              </div>
              <div className="flex flex-wrap gap-2">
                {city.corridors.map((corridor) => (
                  <span
                    key={corridor}
                    className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-[4px] bg-white border border-[#CBD5E1] text-xs text-[#334155]"
                  >
                    <Building2 className="w-3 h-3 text-[#2563EB]" />
                    <span>{corridor}</span>
                  </span>
                ))}
              </div>
            </div>

            <div>
              <div className="text-[11px] font-mono uppercase tracking-wider text-[#64748B] font-semibold mb-2">
                Key Regional Industries
              </div>
              <div className="flex flex-wrap gap-2">
                {city.sectors.map((sector) => (
                  <span
                    key={sector}
                    className="px-2.5 py-1 rounded-[4px] bg-[#EFF6FF] border border-[#BFDBFE] text-xs text-[#1D4ED8]"
                  >
                    {sector}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-[#E2E8F0] text-xs text-[#475569] space-y-2 leading-relaxed">
              <p>
                <strong className="text-[#0F172A]">Kolkata Studio Overlap:</strong>{" "}
                {city.deliveryNotes}
              </p>
              <p>
                <strong className="text-[#0F172A]">{city.stateCode} Compliance:</strong>{" "}
                {city.regulatoryContext}
              </p>
              <p className="pt-1">
                Regional reference:{" "}
                <ExternalLink
                  href={city.wikiUrl}
                  policy="dofollow"
                  className="text-[#2563EB] hover:underline font-medium"
                >
                  {city.name}, {city.stateCode} overview (Wikipedia)
                </ExternalLink>
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-[#2563EB] font-semibold mb-1">
                Common Bottlenecks Solved
              </div>
              <h2 className="text-2xl font-serif font-normal text-[#0F172A]">
                {problemSectionTitle}
              </h2>
            </div>

            <div className="space-y-4">
              {problemPoints.map((point, idx) => (
                <div
                  key={idx}
                  className="bg-white border border-[#E2E8F0] rounded-[8px] p-5 shadow-2xs"
                >
                  <h3 className="font-serif text-base font-semibold text-[#0F172A] mb-1.5">
                    {point.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                    {point.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Regional Architecture & Sector Deep-Dive */}
        <section className="my-12 bg-white border border-[#CBD5E1] rounded-[12px] p-6 sm:p-10 shadow-2xs">
          <div className="w-full space-y-3 mb-6">
            <div className="text-xs font-mono uppercase tracking-wider text-[#2563EB] font-semibold">
              {regionalDeepDive.eyebrow}
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-normal text-[#0F172A]">
              {regionalDeepDive.heading}
            </h2>
            <div className="space-y-3 text-xs sm:text-sm text-[#475569] leading-relaxed">
              {regionalDeepDive.paragraphs.map((para, pIdx) => (
                <p key={pIdx}>{para}</p>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-[#E2E8F0]">
            {regionalDeepDive.bullets.map((bullet, bIdx) => (
              <div
                key={bIdx}
                className="p-4 rounded-[8px] bg-[#F8FAFC] border border-[#E2E8F0] space-y-1.5"
              >
                <h3 className="font-serif text-sm font-semibold text-[#0F172A]">
                  {bullet.title}
                </h3>
                <p className="text-xs text-[#475569] leading-relaxed">
                  {bullet.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Deliverables & Tech Stack */}
        <section className="my-14 bg-[#F8FAFC] border border-[#E2E8F0] rounded-[12px] p-6 sm:p-10">
          <div className="w-full mb-8">
            <div className="text-xs font-mono uppercase tracking-wider text-[#2563EB] font-semibold mb-1">
              Engineering Deliverables
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-normal text-[#0F172A]">
              What We Build for {city.name} Organizations
            </h2>
            <p className="text-xs sm:text-sm text-[#475569] mt-2 leading-relaxed">
              {deliverablesIntro}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
            {deliverables.map((item, idx) => (
              <div
                key={idx}
                className="bg-white border border-[#E2E8F0] rounded-[8px] p-5 flex items-start space-x-3"
              >
                <Code2 className="w-5 h-5 text-[#2563EB] shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-serif text-base font-semibold text-[#0F172A] mb-1">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#475569] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-[#E2E8F0] pt-6">
            <div className="text-[11px] font-mono uppercase tracking-wider text-[#64748B] font-semibold mb-3 flex items-center space-x-1.5">
              <Terminal className="w-3.5 h-3.5 text-[#2563EB]" />
              <span>Production Stack</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {techStack.map((tech) => (
                <span
                  key={tech.name}
                  className="px-3 py-1.5 rounded-[6px] bg-white border border-[#CBD5E1] text-xs font-mono text-[#0F172A]"
                >
                  {tech.name}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Sprint Workflow & Related Proof */}
        <section className="my-14 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-5">
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-[#2563EB] font-semibold mb-1">
                Delivery Process
              </div>
              <h2 className="text-2xl font-serif font-normal text-[#0F172A]">
                {city.shortName} Two-Week Sprint Cadence
              </h2>
              <p className="text-xs sm:text-sm text-[#475569] mt-1 leading-relaxed">
                {processIntro}
              </p>
            </div>

            <div className="space-y-3">
              {processSteps.map((step) => (
                <div
                  key={step.step}
                  className="bg-white border border-[#E2E8F0] rounded-[8px] p-4 flex items-start space-x-4"
                >
                  <span className="font-mono text-xs font-bold text-[#2563EB] bg-[#EFF6FF] border border-[#BFDBFE] px-2.5 py-1 rounded-[4px] shrink-0">
                    {step.step}
                  </span>
                  <div>
                    <h3 className="font-serif text-base font-semibold text-[#0F172A]">
                      {step.title}
                    </h3>
                    <p className="text-xs text-[#475569] mt-1 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <Link
              href={`/portfolio/${matchedCaseStudy.slug}/`}
              className="group block bg-[#0F172A] text-white rounded-[10px] p-6 space-y-4 border border-transparent hover:border-[#3B82F6] transition-all cursor-pointer"
            >
              <div className="text-xs font-mono uppercase tracking-wider text-[#93C5FD]">
                Relevant Case Study
              </div>
              <h3 className="font-serif text-xl font-normal text-white !text-white group-hover:text-[#93C5FD] transition-colors">
                {matchedCaseStudy.title}
              </h3>
              <p className="text-xs text-[#CBD5E1] leading-relaxed">
                {matchedCaseStudy.summary}
              </p>
              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[#334155]">
                {matchedCaseStudy.impactMetrics.map((m) => (
                  <div key={m.label}>
                    <div className="text-sm font-mono font-semibold text-[#60A5FA]">
                      {m.value}
                    </div>
                    <div className="text-[11px] text-[#94A3B8] leading-tight">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>
              <div className="pt-2">
                <span className="text-xs font-semibold text-[#93C5FD] group-hover:text-white inline-flex items-center space-x-1">
                  <span>Read case study: {matchedCaseStudy.title}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>

            <Link
              href={`/blog/${matchedBlog.slug}/`}
              className="group block bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#2563EB] hover:bg-white rounded-[10px] p-6 space-y-3 transition-all cursor-pointer"
            >
              <div className="text-xs font-mono uppercase tracking-wider text-[#2563EB] font-semibold flex items-center space-x-1.5">
                <FileCode2 className="w-3.5 h-3.5" />
                <span>Technical Reference</span>
              </div>
              <h3 className="font-serif text-base font-semibold text-[#0F172A] group-hover:text-[#2563EB] transition-colors">
                {matchedBlog.title}
              </h3>
              <p className="text-xs text-[#475569] leading-relaxed">
                {matchedBlog.excerpt}
              </p>
              <span className="inline-flex items-center space-x-1 text-xs font-semibold text-[#2563EB] group-hover:underline">
                <span>Read engineering breakdown</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          </div>
        </section>

        {/* Additive Ranking-Query Section (when supplied) */}
        {extraSection && (
          <section className="my-12 bg-white border border-[#CBD5E1] rounded-[12px] p-6 sm:p-10 shadow-2xs">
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
              {extraSection.bullets.map((bullet, bIdx) => (
                <div
                  key={bIdx}
                  className="p-4 rounded-[8px] bg-[#F8FAFC] border border-[#E2E8F0] space-y-1.5"
                >
                  <h3 className="font-serif text-sm font-semibold text-[#0F172A]">
                    {bullet.title}
                  </h3>
                  <p className="text-xs text-[#475569] leading-relaxed">
                    {bullet.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Official Technical Documentation Citations */}
        <AuthorityReferences
          compact
          title={`${config.seoShortTitle} Standards & Primary Docs`}
          subtitle={`Official engineering documentation followed when building ${config.seoShortTitle.toLowerCase()} systems for ${city.name} organizations.`}
          references={getExternalLinksForService(serviceSlug)}
        />

        {/* Visible FAQs */}
        <section className="my-14 border-t border-[#E2E8F0] pt-12">
          <div className="w-full mb-6">
            <div className="text-xs font-mono uppercase tracking-wider text-[#2563EB] font-semibold mb-1">
              Project Scoping &amp; Logistics
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-normal text-[#0F172A]">
              Common Questions for {city.shortName} {config.seoShortTitle}
            </h2>
          </div>

          <div className="space-y-3 w-full">
            {combinedFaqs.map((faq, idx) => (
              <details
                key={idx}
                className="group bg-[#F8FAFC] border border-[#CBD5E1] rounded-[8px] p-5 open:bg-white open:border-[#2563EB] transition-colors"
              >
                <summary className="font-serif text-sm sm:text-base font-semibold text-[#0F172A] cursor-pointer list-none flex items-center justify-between gap-4">
                  <span>{faq.question}</span>
                  <span className="text-[#2563EB] font-mono text-sm group-open:rotate-90 transition-transform shrink-0">
                    &rarr;
                  </span>
                </summary>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed mt-3 pt-3 border-t border-[#E2E8F0]">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* Internal Cross-Linking: Same City Services & Nearby Cities */}
        <section className="my-14 border-t border-[#E2E8F0] pt-12 space-y-10">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <h2 className="font-serif text-xl font-semibold text-[#0F172A]">
                Other Engineering Services in {city.name}
              </h2>
              <Link
                href={`/locations/${stateSlug}/`}
                className="text-xs font-semibold text-[#2563EB] hover:underline"
              >
                Explore {stateData.name} overview &rarr;
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {otherServicesInCity.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="p-3.5 rounded-[8px] bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#2563EB] hover:bg-[#EFF6FF] transition-colors flex items-center justify-between group"
                >
                  <div>
                    <div className="text-xs font-semibold text-[#0F172A] group-hover:text-[#2563EB]">
                      {item.label}
                    </div>
                    <div className="text-[11px] text-[#64748B]">
                      {city.shortName}, {city.stateCode} · {item.category}
                    </div>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-[#64748B] group-hover:text-[#2563EB]" />
                </Link>
              ))}
            </div>
          </div>

          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <h2 className="font-serif text-xl font-semibold text-[#0F172A]">
                {config.seoShortTitle} in Other US Tech Hubs
              </h2>
              <Link
                href="/locations/"
                className="text-xs font-semibold text-[#2563EB] hover:underline"
              >
                View all US locations &rarr;
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {siblingCitiesForService.map((target) => (
                <Link
                  key={target.href}
                  href={target.href}
                  className="p-3 rounded-[8px] bg-white border border-[#E2E8F0] hover:border-[#2563EB] hover:bg-[#EFF6FF] transition-colors flex items-center justify-between group"
                >
                  <span className="text-xs font-medium text-[#0F172A] group-hover:text-[#2563EB]">
                    {target.name}, {target.stateCode}
                  </span>
                  <Globe2 className="w-3.5 h-3.5 text-[#64748B] group-hover:text-[#2563EB]" />
                </Link>
              ))}
            </div>
            {extraLinks.length > 0 && (
              <div className="mt-6 pt-6 border-t border-[#E2E8F0]">
                <h3 className="font-serif text-base font-semibold text-[#0F172A] mb-3">
                  Related Practice &amp; Technical Resources
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {extraLinks.map((lnk) => (
                    <Link
                      key={lnk.href}
                      href={lnk.href}
                      className="p-3 rounded-[8px] bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#2563EB] hover:bg-[#EFF6FF] transition-colors flex items-center justify-between group"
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
              </div>
            )}
          </div>
        </section>

        {/* Bottom CTA Section */}
        {extraRelatedReading.length > 0 && (
          <PublishedRelatedPosts items={extraRelatedReading} />
        )}

        <section className="my-14 bg-[#0F172A] rounded-[16px] p-8 sm:p-12 text-white border border-[#334155]">
          <div className="w-full space-y-4">
            <h2
              className="text-2xl sm:text-3xl font-serif font-normal text-white !text-white"
              style={{ color: "#FFFFFF" }}
            >
              {bottomCtaTitle}
            </h2>
            <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
              {bottomCtaBody}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-[#E2E8F0]">
              <span className="flex items-center space-x-1.5">
                <Check className="w-4 h-4 text-[#60A5FA]" />
                <span>{city.overlapWindow.split("(")[0].trim()}</span>
              </span>
              <span className="flex items-center space-x-1.5">
                <Layers className="w-4 h-4 text-[#60A5FA]" />
                <span>{SITE_METRICS.warrantyPeriod}</span>
              </span>
            </div>
            <div className="pt-3 flex flex-wrap gap-3">
              <Link
                href="/contact/"
                className="px-6 py-3 rounded-[6px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold inline-flex items-center space-x-2 transition-colors"
              >
                <span>Tell us about your project</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/services/"
                className="px-6 py-3 rounded-[6px] bg-[#1E293B] hover:bg-[#334155] border border-[#334155] text-white text-xs font-semibold inline-flex items-center space-x-2 transition-colors"
              >
                <span>Explore all services</span>
              </Link>
              <Link
                href="/process/"
                className="px-5 py-3 rounded-[6px] bg-[#1E293B] hover:bg-[#334155] border border-[#334155] text-white text-xs font-semibold inline-flex items-center space-x-2 transition-colors"
              >
                <span>Sprint Process</span>
              </Link>
              <Link
                href="/portfolio/"
                className="px-5 py-3 rounded-[6px] bg-[#1E293B] hover:bg-[#334155] border border-[#334155] text-white text-xs font-semibold inline-flex items-center space-x-2 transition-colors"
              >
                <span>All Case Studies</span>
              </Link>
            </div>
          </div>
        </section>

        <RelatedReading pagePath={`/locations/${stateSlug}/${citySlug}/${serviceSlug}/`} />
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
