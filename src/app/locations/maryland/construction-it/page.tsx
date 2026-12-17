import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Cloud, HardHat, ShieldCheck, Smartphone } from "lucide-react";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import FaqSection from "@/components/seo/FaqSection";
import QuickConsultationForm from "@/components/forms/QuickConsultationForm";
import {
  buildMetadata,
  getBreadcrumbJsonLd,
  getServiceJsonLd
} from "@/lib/seo-config";

export const metadata: Metadata = buildMetadata({
  title: "Construction IT Services Maryland",
  description:
    "IT services for construction companies in Maryland. Field-to-office Azure cloud, Microsoft 365 security, and job-site apps. Free consultation.",
  path: "/locations/maryland/construction-it/",
  image: "/images/locations/location_maryland_hero.webp"
});

const CONSTRUCTION_FAQS = [
  {
    question: "What IT services do construction companies in Maryland need most?",
    answer:
      "General contractors and specialty trades across Baltimore, Gaithersburg, Rockville, and Westminster rely on reliable field-to-office cloud file sharing, Azure Virtual Desktop for CAD/estimating tools, Microsoft 365 MFA and device security, and offline-capable job-site mobile workflows."
  },
  {
    question: "Can you integrate field inspection or timecard apps with our ERP?",
    answer:
      "Yes. We build custom APIs and middleware connecting job-site mobile forms, Procore or Sage workflows, and accounting/ERP systems so superintendents and back-office teams work from one source of truth."
  },
  {
    question: "Do you work with Maryland contractors during Eastern Time hours?",
    answer:
      "Yes. Our senior engineers schedule daily Eastern Time overlap for project check-ins, rollouts, and support, with direct GitHub/Azure access and transparent milestone pricing."
  }
];

export default function MarylandConstructionItPage() {
  const breadcrumbs = [
    { label: "Locations", href: "/locations/" },
    { label: "Maryland", href: "/locations/maryland/" },
    { label: "Construction IT Services" }
  ];

  const breadcrumbSchema = getBreadcrumbJsonLd([
    { name: "Home", url: "/" },
    { name: "Locations", url: "/locations/" },
    { name: "Maryland", url: "/locations/maryland/" },
    { name: "Construction IT Services", url: "/locations/maryland/construction-it/" }
  ]);

  const serviceSchema = getServiceJsonLd({
    title: "IT Services for Construction Companies in Maryland",
    tagline:
      "Field-to-office Azure cloud, Microsoft 365 security, CAD remote desktops, and offline job-site software for Maryland contractors.",
    slug: "maryland-construction-it",
    heroImage: "/images/locations/location_maryland_hero.webp"
  });

  const capabilities = [
    {
      title: "Azure Virtual Desktop for CAD & Estimating",
      desc: "Run AutoCAD, Bluebeam, and heavy estimating suites smoothly from job-site trailers and remote offices without shipping high-end workstations to every trailer."
    },
    {
      title: "Microsoft 365 & Job-Site Device Security",
      desc: "Enforce conditional access, MFA, BitLocker, and Intune device policies across field tablets and laptops to stop ransomware and phishing."
    },
    {
      title: "Offline-First Field Apps & ERP Sync",
      desc: "Custom daily log, safety inspection, and material-tracking apps that work offline in dead zones and sync cleanly back to Procore, Sage, or QuickBooks."
    },
    {
      title: "Subcontractor & Owner Portal Engineering",
      desc: "Secure Next.js portals for RFIs, change orders, lien waivers, and drawing revisions across Baltimore, Gaithersburg, and DC-metro projects."
    }
  ];

  return (
    <div className="py-8 bg-white text-[#0F172A] font-sans selection:bg-[#2563EB] selection:text-white">
      <JsonLd id="schema-breadcrumb-md-construction" data={breadcrumbSchema} />
      <JsonLd id="schema-service-md-construction" data={serviceSchema} />

      <div className="w-full lg:max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={breadcrumbs} />

        <section className="my-10 border-b border-[#E2E8F0] pb-12">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#EFF6FF] border border-[#BFDBFE] text-[#1D4ED8] text-xs font-mono font-medium mb-4">
            <HardHat className="w-3.5 h-3.5 text-[#2563EB]" />
            <span>Maryland Construction IT · Baltimore · Gaithersburg · Rockville</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-serif font-normal text-[#0F172A] tracking-tight leading-[1.15] max-w-4xl">
            IT Services for Construction Companies in Maryland
          </h1>
          <p className="text-base sm:text-lg text-[#475569] leading-relaxed mt-5 max-w-3xl">
            Connect job-site trailers, field superintendents, and back-office estimators across Maryland with secure Azure cloud infrastructure, Microsoft 365 hardening, and custom field-to-ERP software.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#consultation-form"
              className="px-5 py-2.5 rounded-[6px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold inline-flex items-center space-x-2 transition-colors"
            >
              <span>Request Free Construction IT Assessment</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
            <Link
              href="/locations/maryland/"
              className="px-5 py-2.5 rounded-[6px] bg-[#F8FAFC] hover:bg-[#F1F5F9] border border-[#E2E8F0] text-[#0F172A] text-xs font-semibold inline-flex items-center space-x-2 transition-colors"
            >
              <span>IT Consulting Maryland Hub</span>
            </Link>
          </div>
        </section>

        <section className="my-14">
          <h2 className="text-2xl sm:text-3xl font-serif font-normal text-[#0F172A] mb-6">
            Built for Maryland General Contractors &amp; Specialty Trades
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {capabilities.map((item) => (
              <div
                key={item.title}
                className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-[8px] p-6"
              >
                <CheckCircle2 className="w-5 h-5 text-[#2563EB] mb-3" />
                <h3 className="font-serif text-lg font-medium text-[#0F172A] mb-2">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="my-12 bg-[#F8FAFC] border border-[#E2E8F0] rounded-[10px] p-6">
          <h2 className="font-serif text-lg font-medium text-[#0F172A] mb-3">
            Related Maryland &amp; Field Engineering Resources
          </h2>
          <div className="flex flex-wrap gap-4 text-xs font-medium">
            <Link href="/locations/maryland/" className="text-[#2563EB] hover:underline inline-flex items-center gap-1">
              <Cloud className="w-3.5 h-3.5" />
              <span>IT Consulting Maryland</span>
            </Link>
            <Link href="/blog/offline-first-mobile-sync-crdts-sqlite-wal/" className="text-[#2563EB] hover:underline inline-flex items-center gap-1">
              <Smartphone className="w-3.5 h-3.5" />
              <span>Offline-First Field Mobile Sync Architecture</span>
            </Link>
            <Link href="/services/cloud-devops/" className="text-[#2563EB] hover:underline inline-flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Cloud DevOps Consulting Services</span>
            </Link>
          </div>
        </section>

        <FaqSection faqs={CONSTRUCTION_FAQS} schemaId="schema-faq-md-construction" />

        <QuickConsultationForm
          heading="Get a free IT assessment for your Maryland construction firm"
          subheading="Tell us about your job-site systems, Azure/M365 setup, or custom portal needs. Replies within 1 business day."
          defaultService="Construction IT & Field Systems"
          submitLabel="Get a free consultation"
        />
      </div>
    </div>
  );
}
