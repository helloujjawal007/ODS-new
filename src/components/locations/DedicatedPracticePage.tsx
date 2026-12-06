import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Check,
  Clock,
  Code2,
  FileCode2,
  Globe2,
  MapPin,
  ShieldCheck,
  Terminal
} from "lucide-react";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import AuthorityReferences from "@/components/seo/AuthorityReferences";
import InlineLeadForm from "@/components/forms/InlineLeadForm";
import PublishedRelatedPosts, {
  type RelatedReadingItem
} from "@/components/blog/PublishedRelatedPosts";
import { getExternalLinksForService } from "@/lib/external-links";
import {
  getBreadcrumbJsonLd,
  getFaqJsonLd,
  SITE_CONFIG
} from "@/lib/seo-config";
import type { CaseStudy } from "@/lib/portfolio-data";

export interface DedicatedPracticeData {
  slug: string;
  canonicalPath: string;
  locationLabel: string;
  areaName: string;
  areaType: "City" | "State";
  areaWikiUrl: string;
  parentStateName?: string;
  parentStateSlug?: string;
  serviceCategoryLabel: string;
  serviceName: string;
  h1: string;
  heroImage: string;
  heroImageAlt: string;
  directAnswerParagraphs: string[];
  remoteOverlapBadges: string[];
  industriesHeading: string;
  industriesIntro: string;
  industries: { name: string; softwareNeed: string }[];
  timezoneHeading: string;
  timezoneName: string;
  timezoneRows: { window: string; clientTime: string; kolkataTime: string; focus: string }[];
  architectureSection: {
    eyebrow: string;
    heading: string;
    paragraphs: string[];
    pillars: { title: string; detail: string }[];
  };
  deliverablesHeading: string;
  deliverablesIntro: string;
  deliverables: { title: string; detail: string }[];
  techStack: string[];
  caseStudy: CaseStudy;
  faqs: { question: string; answer: string }[];
  outboundLinks: {
    primaryServiceUrl: string;
    primaryServiceLabel: string;
    contactUrl: string;
    blogUrl?: string;
    blogLabel?: string;
    authorityCategory: string;
  };
  inboundContextLinksHeading: string;
  relatedLinks: { label: string; sublabel: string; href: string }[];
  relatedReading?: RelatedReadingItem[];
  defaultFormProjectType: string;
}

export default function DedicatedPracticePage({ data }: { data: DedicatedPracticeData }) {
  const breadcrumbItems = data.parentStateSlug && data.parentStateName
    ? [
        { label: "Locations", href: "/locations/" },
        { label: data.parentStateName, href: `/locations/${data.parentStateSlug}/` },
        { label: data.locationLabel }
      ]
    : [
        { label: "Locations", href: "/locations/" },
        { label: data.areaName }
      ];

  const breadcrumbSchema = getBreadcrumbJsonLd(
    data.parentStateSlug && data.parentStateName
      ? [
          { name: "Home", url: "/" },
          { name: "Locations", url: "/locations/" },
          { name: data.parentStateName, url: `/locations/${data.parentStateSlug}/` },
          { name: data.locationLabel, url: data.canonicalPath }
        ]
      : [
          { name: "Home", url: "/" },
          { name: "Locations", url: "/locations/" },
          { name: data.areaName, url: data.canonicalPath }
        ]
  );

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_CONFIG.url}${data.canonicalPath}#service`,
    "name": data.h1,
    "serviceType": data.serviceName,
    "description": data.directAnswerParagraphs[0],
    "url": `${SITE_CONFIG.url}${data.canonicalPath}`,
    "provider": {
      "@type": "Organization",
      "@id": `${SITE_CONFIG.url}/#organization`,
      "name": SITE_CONFIG.name,
      "url": SITE_CONFIG.url
    },
    "areaServed": {
      "@type": data.areaType,
      "name": data.areaName,
      "sameAs": data.areaWikiUrl
    }
  };

  const faqSchema = getFaqJsonLd(data.faqs);

  return (
    <div className="py-8 pb-20 md:pb-8 bg-white text-[#0F172A] font-sans selection:bg-[#2563EB] selection:text-white">
      <JsonLd id={`schema-breadcrumb-${data.slug}`} data={breadcrumbSchema} />
      <JsonLd id={`schema-service-${data.slug}`} data={serviceJsonLd} />
      <JsonLd id={`schema-faq-${data.slug}`} data={faqSchema} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={breadcrumbItems} />

        {/* Hero & Direct Answer (First 150 Words) */}
        <section className="my-8 lg:my-12 border-b border-[#E2E8F0] pb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#EFF6FF] border border-[#BFDBFE] text-[#1D4ED8] text-xs font-mono font-medium">
                <MapPin className="w-3.5 h-3.5 text-[#2563EB]" />
                <span>{data.locationLabel} · {data.serviceCategoryLabel}</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-serif font-normal text-[#0F172A] tracking-tight leading-tight">
                {data.h1}
              </h1>

              <div className="space-y-3 text-sm sm:text-base text-[#475569] leading-relaxed">
                {data.directAnswerParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-1 text-xs text-[#334155]">
                {data.remoteOverlapBadges.map((badge, bIdx) => (
                  <div
                    key={bIdx}
                    className="flex items-center space-x-1.5 bg-[#F8FAFC] px-3 py-1.5 rounded-[6px] border border-[#E2E8F0]"
                  >
                    <Clock className="w-3.5 h-3.5 text-[#2563EB]" />
                    <span>{badge}</span>
                  </div>
                ))}
                <div className="flex items-center space-x-1.5 bg-[#F8FAFC] px-3 py-1.5 rounded-[6px] border border-[#E2E8F0]">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#16A34A]" />
                  <span>Day 1 Repo Access &amp; IP Transfer on Final Payment</span>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link
                  href={data.outboundLinks.contactUrl}
                  className="px-6 py-3 rounded-[6px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold flex items-center space-x-2 transition-colors shadow-sm"
                >
                  <span>Get a Fixed-Scope Quote in 24 Hours</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href={data.outboundLinks.primaryServiceUrl}
                  className="px-5 py-3 rounded-[6px] bg-[#F8FAFC] hover:bg-[#EFF6FF] border border-[#CBD5E1] text-[#0F172A] hover:text-[#2563EB] text-xs font-semibold flex items-center space-x-2 transition-colors"
                >
                  <span>{data.outboundLinks.primaryServiceLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-[12px] overflow-hidden border border-[#CBD5E1] shadow-sm bg-[#0F172A]">
                <Image
                  src={data.heroImage}
                  alt={data.heroImageAlt}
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

        {/* Industries We Serve */}
        <section className="my-12">
          <div className="max-w-3xl mb-6">
            <div className="text-xs font-mono uppercase tracking-wider text-[#2563EB] font-semibold mb-1">
              Local Sector Requirements
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-normal text-[#0F172A]">
              {data.industriesHeading}
            </h2>
            <p className="text-xs sm:text-sm text-[#475569] mt-2 leading-relaxed">
              {data.industriesIntro}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {data.industries.map((ind) => (
              <div
                key={ind.name}
                className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-[10px] p-5 space-y-2"
              >
                <div className="flex items-center space-x-2">
                  <Building2 className="w-4 h-4 text-[#2563EB] shrink-0" />
                  <h3 className="font-serif text-base font-semibold text-[#0F172A]">
                    {ind.name}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                  {ind.softwareNeed}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Timezone Overlap Table */}
        <section className="my-12 bg-white border border-[#CBD5E1] rounded-[12px] p-6 sm:p-8 shadow-2xs">
          <div className="max-w-3xl mb-5">
            <div className="text-xs font-mono uppercase tracking-wider text-[#2563EB] font-semibold mb-1">
              Remote Delivery Schedule · Kolkata, India ↔ {data.areaName}
            </div>
            <h2 className="text-2xl font-serif font-normal text-[#0F172A]">
              {data.timezoneHeading}
            </h2>
            <p className="text-xs sm:text-sm text-[#475569] mt-1 leading-relaxed">
              Our engineering studio in Kolkata, India works remotely with {data.areaName} teams on daily {data.timezoneName} business-hour overlap.
            </p>
          </div>

          <div className="overflow-x-auto rounded-[8px] border border-[#E2E8F0]">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead className="bg-[#F8FAFC] border-b border-[#E2E8F0]">
                <tr>
                  <th className="px-4 py-3 font-semibold text-[#0F172A]">Collaboration Block</th>
                  <th className="px-4 py-3 font-semibold text-[#0F172A]">{data.areaName} ({data.timezoneName})</th>
                  <th className="px-4 py-3 font-semibold text-[#0F172A]">Kolkata Studio (IST)</th>
                  <th className="px-4 py-3 font-semibold text-[#0F172A]">Engineering Activity</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0] bg-white">
                {data.timezoneRows.map((row) => (
                  <tr key={row.window}>
                    <td className="px-4 py-3 font-medium text-[#0F172A]">{row.window}</td>
                    <td className="px-4 py-3 font-mono text-xs text-[#2563EB]">{row.clientTime}</td>
                    <td className="px-4 py-3 font-mono text-xs text-[#475569]">{row.kolkataTime}</td>
                    <td className="px-4 py-3 text-[#475569]">{row.focus}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Deep-Dive Architecture Section */}
        <section className="my-12 bg-[#F8FAFC] border border-[#CBD5E1] rounded-[12px] p-6 sm:p-10">
          <div className="max-w-4xl space-y-4 mb-8">
            <div className="text-xs font-mono uppercase tracking-wider text-[#2563EB] font-semibold">
              {data.architectureSection.eyebrow}
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-normal text-[#0F172A]">
              {data.architectureSection.heading}
            </h2>
            <div className="space-y-3 text-xs sm:text-sm text-[#475569] leading-relaxed">
              {data.architectureSection.paragraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-[#E2E8F0]">
            {data.architectureSection.pillars.map((pillar) => (
              <div key={pillar.title} className="bg-white border border-[#E2E8F0] rounded-[8px] p-5 space-y-2">
                <h3 className="font-serif text-base font-semibold text-[#0F172A]">{pillar.title}</h3>
                <p className="text-xs text-[#475569] leading-relaxed">{pillar.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Deliverables + Stack + Real Case Study */}
        <section className="my-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-5">
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-[#2563EB] font-semibold mb-1">
                Technical Scope &amp; Deliverables
              </div>
              <h2 className="text-2xl font-serif font-normal text-[#0F172A]">
                {data.deliverablesHeading}
              </h2>
              <p className="text-xs sm:text-sm text-[#475569] mt-1 leading-relaxed">
                {data.deliverablesIntro}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {data.deliverables.map((item) => (
                <div key={item.title} className="bg-white border border-[#E2E8F0] rounded-[8px] p-4 space-y-1.5">
                  <div className="flex items-center space-x-2">
                    <Code2 className="w-4 h-4 text-[#2563EB] shrink-0" />
                    <h3 className="font-serif text-sm font-semibold text-[#0F172A]">{item.title}</h3>
                  </div>
                  <p className="text-xs text-[#475569] leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <div className="text-[11px] font-mono uppercase tracking-wider text-[#64748B] font-semibold mb-2.5 flex items-center space-x-1.5">
                <Terminal className="w-3.5 h-3.5 text-[#2563EB]" />
                <span>Core Technologies</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {data.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-[5px] bg-[#F8FAFC] border border-[#CBD5E1] text-xs font-mono text-[#0F172A]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <Link
              href={`/portfolio/${data.caseStudy.slug}/`}
              className="group block bg-[#0F172A] text-white rounded-[10px] p-6 space-y-4 border border-transparent hover:border-[#3B82F6] transition-all"
            >
              <div className="text-xs font-mono uppercase tracking-wider text-[#93C5FD]">
                Published Portfolio Proof ({data.caseStudy.client})
              </div>
              <h3 className="font-serif text-xl font-normal text-white !text-white group-hover:text-[#93C5FD] transition-colors">
                {data.caseStudy.title}
              </h3>
              <p className="text-xs text-[#CBD5E1] leading-relaxed">
                {data.caseStudy.summary}
              </p>
              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[#334155]">
                {data.caseStudy.impactMetrics.map((m) => (
                  <div key={m.label}>
                    <div className="text-sm font-mono font-semibold text-[#60A5FA]">{m.value}</div>
                    <div className="text-[11px] text-[#94A3B8] leading-tight">{m.label}</div>
                  </div>
                ))}
              </div>
              <span className="text-xs font-semibold text-[#93C5FD] group-hover:text-white inline-flex items-center space-x-1 pt-1">
                <span>View case study</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>

            {data.outboundLinks.blogUrl && data.outboundLinks.blogLabel && (
              <Link
                href={data.outboundLinks.blogUrl}
                className="group block bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#2563EB] rounded-[10px] p-5 space-y-2 transition-colors"
              >
                <div className="text-xs font-mono uppercase tracking-wider text-[#2563EB] font-semibold flex items-center space-x-1.5">
                  <FileCode2 className="w-3.5 h-3.5" />
                  <span>Related Engineering Breakdown</span>
                </div>
                <div className="font-serif text-base font-medium text-[#0F172A] group-hover:text-[#2563EB]">
                  {data.outboundLinks.blogLabel}
                </div>
                <span className="inline-flex items-center space-x-1 text-xs font-semibold text-[#2563EB]">
                  <span>Read guide</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            )}
          </div>
        </section>

        {/* Inline 3-Field Quick Quote Form */}
        <InlineLeadForm
          cityLabel={data.areaName}
          defaultProjectType={data.defaultFormProjectType}
        />

        {/* Official Documentation References (External Dofollow Links) */}
        <AuthorityReferences
          compact
          title={`${data.serviceName} Engineering References`}
          subtitle={`Primary vendor and standards documentation referenced by our engineers for ${data.areaName} builds.`}
          references={getExternalLinksForService(data.outboundLinks.authorityCategory)}
        />

        {/* FAQs */}
        <section className="my-12 border-t border-[#E2E8F0] pt-10">
          <div className="w-full mb-6">
            <div className="text-xs font-mono uppercase tracking-wider text-[#2563EB] font-semibold mb-1">
              Pricing, Compliance &amp; Engagement FAQs
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-normal text-[#0F172A]">
              Frequently Asked Questions in {data.areaName}
            </h2>
          </div>

          <div className="space-y-3 w-full">
            {data.faqs.map((faq, idx) => (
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

        {data.relatedReading && data.relatedReading.length > 0 && (
          <PublishedRelatedPosts items={data.relatedReading} />
        )}

        {/* Related Regional & Service Links */}
        <section className="my-12 border-t border-[#E2E8F0] pt-10">
          <h2 className="font-serif text-xl font-semibold text-[#0F172A] mb-4">
            {data.inboundContextLinksHeading}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {data.relatedLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="p-3.5 rounded-[8px] bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#2563EB] hover:bg-[#EFF6FF] transition-colors flex items-center justify-between group"
              >
                <div>
                  <div className="text-xs font-semibold text-[#0F172A] group-hover:text-[#2563EB]">
                    {item.label}
                  </div>
                  <div className="text-[11px] text-[#64748B]">{item.sublabel}</div>
                </div>
                <Globe2 className="w-3.5 h-3.5 text-[#64748B] group-hover:text-[#2563EB] shrink-0" />
              </Link>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="my-12 bg-[#0F172A] rounded-[16px] p-8 sm:p-12 text-white border border-[#334155]">
          <div className="max-w-3xl space-y-4">
            <h2
              className="text-2xl sm:text-3xl font-serif font-normal text-white !text-white"
              style={{ color: "#FFFFFF" }}
            >
              Get a Fixed-Scope Quote in 24 Hours for {data.areaName}
            </h2>
            <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
              Send your technical goals, integrations, and timeline. Our Kolkata engineering team responds within 1 business day with milestone scoping and clear pricing.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-[#E2E8F0]">
              <span className="inline-flex items-center space-x-1.5">
                <Check className="w-4 h-4 text-[#60A5FA]" />
                <span>30-Day Post-Launch Defect Warranty</span>
              </span>
              <span className="inline-flex items-center space-x-1.5">
                <Check className="w-4 h-4 text-[#60A5FA]" />
                <span>Day 1 Repository Access</span>
              </span>
            </div>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href={data.outboundLinks.contactUrl}
                className="px-6 py-3 rounded-[6px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold inline-flex items-center space-x-2 transition-colors"
              >
                <span>Get a Fixed-Scope Quote in 24 Hours</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href={data.outboundLinks.primaryServiceUrl}
                className="px-5 py-3 rounded-[6px] bg-[#1E293B] hover:bg-[#334155] border border-[#334155] text-white text-xs font-semibold inline-flex items-center space-x-2 transition-colors"
              >
                <span>{data.outboundLinks.primaryServiceLabel}</span>
              </Link>
            </div>
          </div>
        </section>
      </div>

      {/* Sticky Mobile CTA */}
      <div className="md:hidden fixed bottom-3 left-3 right-3 z-30">
        <Link
          href={data.outboundLinks.contactUrl}
          className="w-full py-3 px-4 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold shadow-lg flex items-center justify-center space-x-2 border border-[#1D4ED8]"
        >
          <span>Get a Fixed-Scope Quote in 24 Hours</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
