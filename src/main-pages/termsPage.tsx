import { Metadata } from "next";
import Link from "next/link";
import { Check, ArrowRight, Code } from "lucide-react";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import FaqSection from "@/components/seo/FaqSection";
import { TERMS_FAQS } from "@/lib/faq-data";
import { FACTS } from "@/lib/site-metrics";
import { SITE_CONFIG, getBreadcrumbJsonLd, getWebPageJsonLd, buildMetadata } from "@/lib/seo-config";

const TERMS_LAST_UPDATED = "November 30, 2026";

export const metadata: Metadata = buildMetadata({
  title: "Terms of Service & Engagement",
  description: `Terms of Service for ${SITE_CONFIG.name} engineering engagements. Transparent sprint deliverables, code ownership, and mutual confidentiality.`,
  path: "/terms/"
});

export default function TermsPage() {
  const breadcrumbs = [{ label: "Terms of Service" }];
  const breadcrumbSchema = getBreadcrumbJsonLd([
    { name: "Home", url: "/" },
    { name: "Terms of Service", url: "/terms/" }
  ]);
  const pageSchema = getWebPageJsonLd({
    type: "WebPage",
    title: "Terms of Service & Engagement",
    description: `Terms of Service for ${SITE_CONFIG.name} software engineering engagements and 100% client source-code ownership.`,
    path: "/terms/"
  });

  return (
    <div className="py-8 bg-white text-[#0F172A] font-sans selection:bg-[#2563EB] selection:text-white">
      <JsonLd id="schema-breadcrumb-terms" data={breadcrumbSchema} />
      <JsonLd id="schema-webpage-terms" data={pageSchema} />
      <div className="w-full lg:max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={breadcrumbs} />

        {/* Header */}
        <div className="my-8 border-b border-[#E2E8F0] pb-6">
          <span className="text-xs font-mono uppercase tracking-wider text-[#2563EB] font-semibold block mb-2">
            Engagement Terms
          </span>
          <h1 className="text-3xl sm:text-4xl font-serif font-normal text-[#0F172A] tracking-tight">
            Terms of Service
          </h1>
          <p className="text-[#64748B] text-xs font-mono mt-2">
            Last Updated: {TERMS_LAST_UPDATED} · Governing all engineering statements of work
          </p>
        </div>

        {/* Content sections */}
        <div className="space-y-10 text-[#0F172A] text-xs sm:text-sm leading-relaxed">
          {/* 1. Acceptance */}
          <section className="space-y-3">
            <h2 className="font-serif text-xl text-[#0F172A]">
              1. Acceptance of Terms
            </h2>
            <p className="text-[#475569]">
              By accessing the website at <strong>{SITE_CONFIG.url}</strong>, submitting inquiries through our interactive tools, or entering into a Statement of Work (&ldquo;SOW&rdquo;) with <strong>{SITE_CONFIG.legalName}</strong>, you agree to be bound by these Terms of Service. If you are entering into this agreement on behalf of a company or other legal entity, you represent that you possess the authority to bind such entity.
            </p>
          </section>

          {/* 2. Client IP Ownership */}
          <section className="space-y-3">
            <h2 className="font-serif text-xl text-[#0F172A]">
              2. Repository Access &amp; Intellectual Property Ownership
            </h2>
            <div className="p-5 rounded-[8px] bg-white border border-[#E2E8F0] shadow-xs">
              <div className="flex items-center space-x-2 text-[#0F172A] font-semibold mb-2">
                <Code className="w-4 h-4 text-[#2563EB]" />
                <h3>Day 1 Repo Access, Full IP Transfer on Final Payment</h3>
              </div>
              <p className="text-xs text-[#475569] leading-relaxed">
                Source code is committed directly into your designated GitHub or GitLab repositories from Day 1 for full visibility. Upon final invoice settlement for deliverables defined in an executed Statement of Work, <strong>the Client retains 100% exclusive ownership of all bespoke source code, Figma UI design assets, database schemas, and documentation created specifically for the project.</strong> {SITE_CONFIG.name} retains no proprietary claim or runtime licensing restrictions over your custom deliverables.
              </p>
            </div>
          </section>

          {/* 3. Statements of Work */}
          <section className="space-y-3">
            <h2 className="font-serif text-xl text-[#0F172A]">
              3. Scope of Work &amp; Milestone Delivery
            </h2>
            <p className="text-[#475569]">
              All engineering services are executed under mutually agreed Statements of Work detailing:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-[#475569] text-xs">
              <li>Architecture specifications, repository access, and technology stack versions.</li>
              <li>Sprint milestone deliverables, written change-request process, and formal acceptance criteria.</li>
              <li>Timeline schedules, review cycles, and target deployment dates.</li>
              <li>Quality standards and Core Web Vitals performance benchmarks.</li>
            </ul>
          </section>

          {/* 4. Performance Standards */}
          <section className="space-y-3">
            <h2 className="font-serif text-xl text-[#0F172A]">
              4. Quality Standards &amp; {FACTS.warrantyDays}-Day Warranty
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-2">
              <div className="p-4 rounded-[8px] bg-white border border-[#E2E8F0] shadow-xs">
                <div className="flex items-center space-x-2 text-[#0F172A] font-semibold mb-1 text-xs">
                  <Check className="w-3.5 h-3.5 text-[#2563EB]" />
                  <h4>Core Web Vitals Baseline</h4>
                </div>
                <p className="text-xs text-[#475569]">
                  Bespoke web development deliverables are audited against Google Core Web Vitals thresholds on standard baseline environments before final sign-off.
                </p>
              </div>

              <div className="p-4 rounded-[8px] bg-white border border-[#E2E8F0] shadow-xs">
                <div className="flex items-center space-x-2 text-[#0F172A] font-semibold mb-1 text-xs">
                  <Check className="w-3.5 h-3.5 text-[#2563EB]" />
                  <h4>Post-Launch Warranty</h4>
                </div>
                <p className="text-xs text-[#475569]">
                  Every custom deployment includes {FACTS.warrantyDays} days of complimentary bug-fixing warranty covering any functional regressions from the approved specification.
                </p>
              </div>
            </div>
          </section>

          {/* 5. Payment, Liability & Governing Law */}
          <section className="space-y-3">
            <h2 className="font-serif text-xl text-[#0F172A]">
              5. Payment Terms, Limitation of Liability &amp; Governing Law
            </h2>
            <div className="space-y-2 text-xs text-[#475569] leading-relaxed">
              <p>
                <strong>Payment Terms:</strong> Engagements are billed against agreed SOW sprint milestones or monthly retainers, with invoices payable within 14 calendar days unless specified otherwise in an executed SOW.
              </p>
              <p>
                <strong>Limitation of Liability:</strong> To the maximum extent permitted by law, {SITE_CONFIG.legalName}&apos;s aggregate liability arising out of or related to any SOW shall not exceed the total fees paid by the Client under that SOW during the preceding three (3) months.
              </p>
              <p>
                <strong>Governing Law:</strong> Unless otherwise mutually agreed in a signed Master Services Agreement, these Terms are governed by the laws of India, with exclusive jurisdiction in the courts of Kolkata, West Bengal.
              </p>
            </div>
          </section>

          {/* 5. Contact */}
          <section className="p-6 rounded-[8px] bg-white border border-[#E2E8F0] shadow-xs space-y-3">
            <h3 className="font-serif text-lg font-medium text-[#0F172A]">
              Contractual Questions
            </h3>
            <p className="text-[#475569] text-xs">
              For questions regarding active statements of work or customized MSAs, contact:
            </p>
            <div className="text-xs text-[#0F172A] font-mono">
              Email: {SITE_CONFIG.contact.email} <br />
              Location: {SITE_CONFIG.contact.address}, {SITE_CONFIG.contact.city}, India
            </div>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                href="/contact/"
                className="text-xs text-[#2563EB] hover:underline inline-flex items-center space-x-1 font-semibold"
              >
                <span>Contact Engineering Team</span>
                <ArrowRight className="w-3 h-3 ml-0.5" />
              </Link>
              <Link href="/privacy/" className="text-xs text-[#2563EB] hover:underline font-medium">
                Read Privacy &amp; NDA Policy →
              </Link>
              <Link href="/services/" className="text-xs text-[#2563EB] hover:underline font-medium">
                Explore Engineering Services →
              </Link>
            </div>
          </section>
        </div>

        <div className="mt-12 border-t border-[#E2E8F0]">
          <FaqSection
            schemaId="schema-faq-terms"
            faqs={TERMS_FAQS}
            title="Engagement &amp; Terms FAQs"
          />
        </div>
      </div>
    </div>
  );
}
