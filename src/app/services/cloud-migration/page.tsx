import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Cloud, Database, RefreshCw, ShieldCheck } from "lucide-react";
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
  title: "Cloud Migration Services",
  description:
    "Zero-downtime cloud migration services to AWS, Azure, or GCP. Database cutovers, legacy app modernization, and Terraform IaC. Free consultation.",
  path: "/services/cloud-migration/",
  image: "/images/cloud_workspace_hero.webp"
});

const MIGRATION_FAQS = [
  {
    question: "How do you prevent downtime during a cloud migration?",
    answer:
      "We run dual-write or logical replication cutovers for PostgreSQL/MySQL databases, validate staging parity with automated smoke tests, and shift production DNS gradually using weighted routing and instant rollback checkpoints."
  },
  {
    question: "Which cloud platforms do your cloud migration services cover?",
    answer:
      "We migrate on-premise servers, Heroku, DigitalOcean, and legacy VMs into AWS, Microsoft Azure, or Google Cloud Platform (GCP) using reproducible Terraform Infrastructure as Code."
  },
  {
    question: "Do you refactor legacy apps or lift-and-shift?",
    answer:
      "We match the strategy to your risk and timeline: containerized re-platforming (Docker/ECS/App Service) for fast exit from legacy hosting, paired with incremental modernization of bottlenecks."
  }
];

export default function CloudMigrationPage() {
  const breadcrumbs = [
    { label: "Services", href: "/services/" },
    { label: "Cloud & DevOps", href: "/services/cloud-devops/" },
    { label: "Cloud Migration Services" }
  ];

  const breadcrumbSchema = getBreadcrumbJsonLd([
    { name: "Home", url: "/" },
    { name: "Services", url: "/services/" },
    { name: "Cloud & DevOps", url: "/services/cloud-devops/" },
    { name: "Cloud Migration Services", url: "/services/cloud-migration/" }
  ]);

  const serviceSchema = getServiceJsonLd({
    title: "Cloud Migration Services",
    tagline:
      "Zero-downtime workload, database, and legacy infrastructure migrations to AWS, Azure, and GCP with Terraform IaC.",
    slug: "cloud-migration",
    heroImage: "/images/cloud_workspace_hero.webp"
  });

  const phases = [
    {
      title: "1. Dependency & Cost Discovery",
      desc: "Map active services, database IOPS, egress patterns, and compliance boundaries before writing a single line of infrastructure code."
    },
    {
      title: "2. Terraform Target Environment",
      desc: "Provision reproducible VPCs, private subnets, IAM roles, and managed databases in AWS, Azure, or GCP with full CI/CD."
    },
    {
      title: "3. Rehearsed Data & Traffic Cutover",
      desc: "Execute zero-downtime database replication, expand-contract schema checks, and canary DNS cutovers with verified rollback plans."
    },
    {
      title: "4. Post-Migration FinOps & Handover",
      desc: "Right-size instances after 14 days of live telemetry, configure alerting, and deliver complete architecture runbooks."
    }
  ];

  return (
    <div className="py-8 bg-white text-[#0F172A] font-sans selection:bg-[#2563EB] selection:text-white">
      <JsonLd id="schema-breadcrumb-migration" data={breadcrumbSchema} />
      <JsonLd id="schema-service-migration" data={serviceSchema} />

      <div className="w-full lg:max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={breadcrumbs} />

        <section className="my-10 border-b border-[#E2E8F0] pb-12">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#EFF6FF] border border-[#BFDBFE] text-[#1D4ED8] text-xs font-mono font-medium mb-4">
            <RefreshCw className="w-3.5 h-3.5 text-[#2563EB]" />
            <span>AWS · Azure · GCP · Zero-Downtime Cutovers</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-serif font-normal text-[#0F172A] tracking-tight leading-[1.15] max-w-4xl">
            Cloud Migration Services Built for Zero-Downtime Cutovers
          </h1>
          <p className="text-base sm:text-lg text-[#475569] leading-relaxed mt-5 max-w-3xl">
            Move legacy VMs, Heroku apps, or on-premise databases to AWS, Azure, or GCP safely. Every migration is backed by Terraform IaC, rehearsed cutover runbooks, and Day 1 repo ownership.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#consultation-form"
              className="px-5 py-2.5 rounded-[6px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold inline-flex items-center space-x-2 transition-colors"
            >
              <span>Plan Your Cloud Migration</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
            <Link
              href="/services/aws-consulting/"
              className="px-5 py-2.5 rounded-[6px] bg-[#F8FAFC] hover:bg-[#F1F5F9] border border-[#E2E8F0] text-[#0F172A] text-xs font-semibold inline-flex items-center space-x-2 transition-colors"
            >
              <span>AWS Consulting Services</span>
            </Link>
          </div>
        </section>

        <section className="my-14">
          <h2 className="text-2xl sm:text-3xl font-serif font-normal text-[#0F172A] mb-6">
            4-Phase Cloud Migration Methodology
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {phases.map((item) => (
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
            Related Cloud &amp; Database Engineering
          </h2>
          <div className="flex flex-wrap gap-4 text-xs font-medium">
            <Link href="/services/cloud-devops/" className="text-[#2563EB] hover:underline inline-flex items-center gap-1">
              <Cloud className="w-3.5 h-3.5" />
              <span>Cloud DevOps Consulting Services</span>
            </Link>
            <Link href="/blog/online-database-schema-migrations-expand-contract/" className="text-[#2563EB] hover:underline inline-flex items-center gap-1">
              <Database className="w-3.5 h-3.5" />
              <span>Zero-Downtime Expand-Contract DB Migrations</span>
            </Link>
            <Link href="/locations/maryland/" className="text-[#2563EB] hover:underline inline-flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Azure Cloud &amp; IT Consulting Maryland</span>
            </Link>
          </div>
        </section>

        <FaqSection faqs={MIGRATION_FAQS} schemaId="schema-faq-migration" />

        <QuickConsultationForm
          heading="Get a free cloud migration assessment"
          subheading="Tell us what you are migrating from and your target cloud. A senior architect replies within 1 business day."
          defaultService="Cloud Architecture & DevOps"
          submitLabel="Get a free consultation"
        />
      </div>
    </div>
  );
}
