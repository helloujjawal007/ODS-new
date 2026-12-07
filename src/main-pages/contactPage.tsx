import { Metadata } from "next";
import Link from "next/link";
import { 
  Mail, 
  Phone, 
  MapPin, 
  MessageSquare, 
  Clock, 
  ShieldCheck,
  Check,
  CreditCard,
  FileCheck,
  Zap,
  ArrowRight
} from "lucide-react";
import ContactForm from "@/components/forms/ContactForm";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import AchievementsAndCaseStudies from "@/components/sections/AchievementsAndCaseStudies";
import FaqSection from "@/components/seo/FaqSection";
import { CONTACT_FAQS } from "@/lib/faq-data";
import { FACTS } from "@/lib/site-metrics";
import { SITE_CONFIG, getBreadcrumbJsonLd, getWebPageJsonLd, buildMetadata } from "@/lib/seo-config";

export const metadata: Metadata = buildMetadata({
  title: "Contact Our Senior Engineering Team",
  description: "Share your project requirements. Our senior engineering team reviews every inquiry and replies within 1 business day with transparent scoping.",
  path: "/contact/"
});

export default function ContactPage() {
  const breadcrumbs = [{ label: "Contact" }];
  const breadcrumbSchema = getBreadcrumbJsonLd([
    { name: "Home", url: "/" },
    { name: "Contact", url: "/contact/" }
  ]);
  const contactPageSchema = getWebPageJsonLd({
    type: "ContactPage",
    title: "Contact Our Senior Engineering Team",
    description: "Share your project requirements and technical stack. Senior architects review every inquiry within 1 business day.",
    path: "/contact/"
  });

  return (
    <div className="py-8 bg-white text-[#0F172A] font-sans selection:bg-[#2563EB] selection:text-white">
      <JsonLd id="schema-breadcrumb-contact" data={breadcrumbSchema} />
      <JsonLd id="schema-contactpage" data={contactPageSchema} />

      <div className="w-full lg:max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={breadcrumbs} />

        {/* Header */}
        <div className="w-full my-10">
          <div className="flex items-center space-x-2 mb-2">
            <span className="w-2 h-2 rounded-full bg-[#2563EB] animate-pulse" />
            <span className="text-xs font-mono uppercase tracking-wider text-[#2563EB] font-semibold block">
              Technical Scoping &amp; Direct Senior Architect Access
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-normal text-[#0F172A] tracking-tight leading-[1.15]">
            Discuss Your Tech Stack With Senior Software Engineers
          </h1>

          <p className="w-full text-[#475569] text-base sm:text-lg mt-3 leading-relaxed">
            Share your architecture requirements, preferred tech stack, and timeline below or message us directly via WhatsApp or email. A senior engineer on our team reviews every inquiry {FACTS.inquiryResponseTime.toLowerCase()}.
          </p>

          <div className="flex flex-wrap items-center gap-2 pt-4">
            <span className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-[4px] bg-[#F8FAFC] border border-[#CBD5E1] text-[11px] font-mono text-[#334155]">
              <Clock className="w-3.5 h-3.5 text-[#2563EB]" />
              <span>{FACTS.replySlaBadge}</span>
            </span>
            <span className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-[4px] bg-[#F8FAFC] border border-[#CBD5E1] text-[11px] font-mono text-[#334155]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#2563EB]" />
              <span>Strict Mutual NDA Protection</span>
            </span>
            <span className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-[4px] bg-[#F8FAFC] border border-[#CBD5E1] text-[11px] font-mono text-[#334155]">
              <FileCheck className="w-3.5 h-3.5 text-[#2563EB]" />
              <span>Tech Stack &amp; Architecture Roadmap</span>
            </span>
          </div>
        </div>

        {/* Split Grid: Left Form, Right Contact Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 my-10 items-start">
          {/* Left Column: Interactive Multi-Step Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          {/* Right Column: Direct Channels & Guarantee */}
          <div className="lg:col-span-5 space-y-5">
            {/* Direct Channels Card */}
            <div className="bg-white border border-[#E2E8F0] rounded-[8px] p-6 sm:p-7 shadow-sm">
              <div className="flex items-center space-x-2 text-xs font-mono uppercase text-[#2563EB] font-semibold mb-2">
                <Clock className="w-3.5 h-3.5" />
                <span>Response Time</span>
              </div>
              <h3 className="text-lg font-serif font-medium text-[#0F172A] mb-1">
                Direct Reply Within One Business Day
              </h3>
              <p className="text-xs text-[#475569] leading-relaxed mb-5">
                Every brief is reviewed directly by an engineer. We come prepared with concrete architectural and scoping recommendations.
              </p>

              {/* Direct Channels */}
              <div className="space-y-2.5 text-xs">
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="flex items-center space-x-2.5 text-[#0F172A] hover:text-[#2563EB] transition-colors p-3 rounded-[6px] bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#CBD5E1]"
                >
                  <Mail className="w-4 h-4 text-[#2563EB] shrink-0" />
                  <span className="truncate">{SITE_CONFIG.contact.email}</span>
                </a>

                <a
                  href={`tel:${SITE_CONFIG.contact.phone.replace(/[^0-9+]/g, "")}`}
                  className="flex items-center space-x-2.5 text-[#0F172A] hover:text-[#2563EB] transition-colors p-3 rounded-[6px] bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#CBD5E1]"
                >
                  <Phone className="w-4 h-4 text-[#2563EB] shrink-0" />
                  <span>{SITE_CONFIG.contact.phoneDisplay}</span>
                </a>

                <a
                  href={`https://wa.me/${SITE_CONFIG.contact.whatsapp}?text=Hello%20Cloud%20Consultancy%2C%20I%27d%20like%20to%20discuss%20a%20project.`}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="flex items-center space-x-2.5 text-[#0F172A] hover:text-[#2563EB] transition-colors p-3 rounded-[6px] bg-[#EFF6FF] border border-[#BFDBFE]"
                >
                  <MessageSquare className="w-4 h-4 text-[#2563EB] shrink-0" />
                  <span className="font-medium text-[#1D4ED8]">WhatsApp: +91 91425 90800</span>
                </a>
              </div>
            </div>

            {/* Office Coordinates */}
            <div className="bg-white border border-[#E2E8F0] rounded-[8px] p-6 shadow-sm">
              <div className="flex items-center space-x-2 text-xs font-mono uppercase text-[#64748B] mb-2">
                <MapPin className="w-3.5 h-3.5 text-[#2563EB]" />
                <span>Office Location</span>
              </div>
              <h4 className="font-serif text-base font-medium text-[#0F172A] mb-1">
                Registered Engineering Studio
              </h4>
              <p className="text-xs text-[#475569] leading-relaxed">
                {SITE_CONFIG.contact.address} <br />
                {SITE_CONFIG.contact.city}, West Bengal {SITE_CONFIG.contact.zip}, India <br />
                <span className="text-[#0F172A] font-medium">Working with clients across US, UK, and worldwide.</span>
              </p>
            </div>

            {/* Privacy & NDA Note */}
            <div className="p-4 rounded-[6px] bg-[#F8FAFC] border border-[#E2E8F0] flex items-start space-x-2.5 text-xs text-[#475569]">
              <ShieldCheck className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
              <span>
                All inquiries and project details are held strictly confidential under mutual NDA by default.
              </span>
            </div>

            {/* Pre-Call Engineering Links */}
            <div className="bg-white border border-[#E2E8F0] rounded-[8px] p-5 shadow-sm">
              <div className="text-[11px] font-mono uppercase tracking-wider text-[#64748B] font-semibold mb-3">
                Before Your Scoping Call
              </div>
              <ul className="space-y-2 text-xs font-medium">
                <li>
                  <Link href="/services/" className="text-[#2563EB] hover:underline inline-flex items-center space-x-1">
                    <span>Services &amp; Capabilities Directory</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </li>
                <li>
                  <Link href="/salesforce/" className="text-[#2563EB] hover:underline inline-flex items-center space-x-1">
                    <span>Salesforce Architecture Practice</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </li>
                <li>
                  <Link href="/process/" className="text-[#2563EB] hover:underline inline-flex items-center space-x-1">
                    <span>5-Stage Sprint Engineering Process</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </li>
                <li>
                  <Link href="/portfolio/" className="text-[#2563EB] hover:underline inline-flex items-center space-x-1">
                    <span>Production Case Studies</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </li>
                <li>
                  <Link href="/locations/" className="text-[#2563EB] hover:underline inline-flex items-center space-x-1">
                    <span>US Regional Timezone Hubs</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </li>
                <li>
                  <Link href="/blog/" className="text-[#2563EB] hover:underline inline-flex items-center space-x-1">
                    <span>Architecture Field Notes</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Proven Achievements & Case Studies Section */}
        <AchievementsAndCaseStudies
          badge="Verified Delivery Track Record"
          title="Our Achievements & Real-World Case Studies"
          subtitle="Explore measurable speed, uptime, and ROI outcomes achieved across recent production deployments."
          pageContext="contact"
          maxCaseStudies={3}
        />

        {/* Frequently Asked Questions */}
        <FaqSection
          schemaId="schema-faq-contact"
          faqs={CONTACT_FAQS}
          title="Project Scoping &amp; Contact FAQs"
          subtitle="What to expect after submitting your brief."
        />

        {/* EXTENSIVE PRICING & INVESTMENT INFORMATION SECTION */}
        <section className="my-16 pt-12 border-t border-[#E2E8F0]">
          <div className="mb-8">
            <span className="text-xs font-mono uppercase tracking-wider text-[#2563EB] font-semibold block mb-1">
              Pricing Transparency & Guidelines
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-normal text-[#0F172A]">
              How We Scope, Price & Deliver Projects
            </h2>
            <p className="w-full text-xs sm:text-sm text-[#475569] mt-2 leading-relaxed">
              We operate exclusively on transparent, milestone-driven pricing frameworks. Below are our standard engagement tiers, payment milestones, and client protections.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {/* Model 1: Fixed Sprints */}
            <div className="bg-white border border-[#E2E8F0] rounded-[8px] p-6 shadow-sm">
              <div className="flex items-center space-x-2 text-xs font-mono uppercase text-[#2563EB] font-semibold mb-2">
                <FileCheck className="w-4 h-4" />
                <span>Fixed-Price Sprints</span>
              </div>
              <div className="text-2xl font-serif font-medium text-[#0F172A] mb-1">
                From $3,500
              </div>
              <p className="text-xs text-[#475569] leading-relaxed mb-4">
                Ideal for new websites, Shopify stores, and focused feature redesigns. Fixed SOW with transparent pricing and no surprises.
              </p>
              <ul className="space-y-1.5 text-xs text-[#475569] border-t border-[#E2E8F0] pt-3">
                <li className="flex items-center space-x-1.5">
                  <Check className="w-3.5 h-3.5 text-[#2563EB] shrink-0" />
                  <span>2–4 Week Fixed Timeline</span>
                </li>
                <li className="flex items-center space-x-1.5">
                  <Check className="w-3.5 h-3.5 text-[#2563EB] shrink-0" />
                  <span>Sub-1s Mobile Speed Target</span>
                </li>
                <li className="flex items-center space-x-1.5">
                  <Check className="w-3.5 h-3.5 text-[#2563EB] shrink-0" />
                  <span>30-Day Post-Launch Warranty</span>
                </li>
              </ul>
            </div>

            {/* Model 2: Dedicated Squad */}
            <div className="bg-white border-2 border-[#2563EB] rounded-[8px] p-6 shadow-md relative">
              <div className="absolute top-3 right-3 text-[10px] font-mono uppercase bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE] px-2 py-0.5 rounded-[4px] font-medium">
                High Velocity
              </div>
              <div className="flex items-center space-x-2 text-xs font-mono uppercase text-[#2563EB] font-semibold mb-2">
                <Zap className="w-4 h-4" />
                <span>Dedicated Squad</span>
              </div>
              <div className="text-2xl font-serif font-medium text-[#0F172A] mb-1">
                $6,000 <span className="text-xs font-mono text-[#64748B]">/ month</span>
              </div>
              <p className="text-xs text-[#475569] leading-relaxed mb-4">
                For scale-ups and ongoing app velocity. Lead Architect + Full-Stack Engineer + QA in bi-weekly sprints.
              </p>
              <ul className="space-y-1.5 text-xs text-[#475569] border-t border-[#E2E8F0] pt-3">
                <li className="flex items-center space-x-1.5">
                  <Check className="w-3.5 h-3.5 text-[#2563EB] shrink-0" />
                  <span>Web, iOS & Android Velocity</span>
                </li>
                <li className="flex items-center space-x-1.5">
                  <Check className="w-3.5 h-3.5 text-[#2563EB] shrink-0" />
                  <span>Direct Slack / WhatsApp Channel</span>
                </li>
                <li className="flex items-center space-x-1.5">
                  <Check className="w-3.5 h-3.5 text-[#2563EB] shrink-0" />
                  <span>Cancel anytime with 2 weeks notice</span>
                </li>
              </ul>
            </div>

            {/* Model 3: Technical Retainer */}
            <div className="bg-white border border-[#E2E8F0] rounded-[8px] p-6 shadow-sm">
              <div className="flex items-center space-x-2 text-xs font-mono uppercase text-[#2563EB] font-semibold mb-2">
                <CreditCard className="w-4 h-4" />
                <span>Technical Retainer</span>
              </div>
              <div className="text-2xl font-serif font-medium text-[#0F172A] mb-1">
                $2,000 <span className="text-xs font-mono text-[#64748B]">/ month</span>
              </div>
              <p className="text-xs text-[#475569] leading-relaxed mb-4">
                Ongoing Core Web Vitals maintenance, schema markup expansion, CRM APIs, and priority bug fixes.
              </p>
              <ul className="space-y-1.5 text-xs text-[#475569] border-t border-[#E2E8F0] pt-3">
                <li className="flex items-center space-x-1.5">
                  <Check className="w-3.5 h-3.5 text-[#2563EB] shrink-0" />
                  <span>24/7 Uptime & Performance Audits</span>
                </li>
                <li className="flex items-center space-x-1.5">
                  <Check className="w-3.5 h-3.5 text-[#2563EB] shrink-0" />
                  <span>Salesforce & API Sync Health</span>
                </li>
                <li className="flex items-center space-x-1.5">
                  <Check className="w-3.5 h-3.5 text-[#2563EB] shrink-0" />
                  <span>Monthly Strategy & Roadmap Call</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Transparent Milestone Payment Terms & Client Protections */}
          <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-[8px] p-6 sm:p-8">
            <h3 className="font-serif text-lg font-medium text-[#0F172A] mb-4">
              Standard Milestone Schedule & Client Ownership Guarantees
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-[#475569]">
              <div>
                <div className="font-mono font-bold text-sm text-[#0F172A] mb-1">40% Kickoff Deposit</div>
                <p className="leading-relaxed">
                  Secures dedicated senior engineering time, architecture blueprint, user flows, and environment setup.
                </p>
              </div>
              <div>
                <div className="font-mono font-bold text-sm text-[#0F172A] mb-1">30% Staging Approval</div>
                <p className="leading-relaxed">
                  Billed only after you test and approve interactive preview builds on our staging deployment environment.
                </p>
              </div>
              <div>
                <div className="font-mono font-bold text-sm text-[#0F172A] mb-1">30% Production Handover</div>
                <p className="leading-relaxed">
                  Final milestone invoice at production launch, with {FACTS.ipTerms.toLowerCase()} for repositories, Figma files, and keys.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
