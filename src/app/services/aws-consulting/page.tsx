import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Cloud, Lock, Server, ShieldCheck } from "lucide-react";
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
  title: "AWS Consulting Services",
  description:
    "AWS consulting services for ECS, EKS, Terraform IaC, FinOps cost reduction, and SOC 2 security. Direct senior cloud architects. Free consultation.",
  path: "/services/aws-consulting/",
  image: "/images/cloud_workspace_hero.webp"
});

const AWS_FAQS = [
  {
    question: "What AWS consulting services do you deliver?",
    answer:
      "We design and operate production AWS environments including VPC networking, ECS Fargate and EKS Kubernetes clusters, RDS/Aurora databases, Terraform Infrastructure as Code, IAM least-privilege hardening, and automated GitHub Actions CI/CD pipelines."
  },
  {
    question: "How do you reduce monthly AWS cloud spend?",
    answer:
      "We audit idle EC2/RDS instances, right-size compute and NAT Gateway traffic, introduce Graviton ARM instances and Savings Plans, and configure autoscaling policies so capacity matches real production load."
  },
  {
    question: "Do we keep full ownership of our AWS account and Terraform code?",
    answer:
      "Yes. All work happens directly inside your AWS organization and GitHub/GitLab repositories from Day 1, with clean Terraform modules and runbooks handed over in full."
  }
];

export default function AwsConsultingPage() {
  const breadcrumbs = [
    { label: "Services", href: "/services/" },
    { label: "Cloud & DevOps", href: "/services/cloud-devops/" },
    { label: "AWS Consulting Services" }
  ];

  const breadcrumbSchema = getBreadcrumbJsonLd([
    { name: "Home", url: "/" },
    { name: "Services", url: "/services/" },
    { name: "Cloud & DevOps", url: "/services/cloud-devops/" },
    { name: "AWS Consulting Services", url: "/services/aws-consulting/" }
  ]);

  const serviceSchema = getServiceJsonLd({
    title: "AWS Consulting Services",
    tagline:
      "Production AWS architecture, EKS/ECS container orchestration, Terraform Infrastructure as Code, and FinOps cost optimization.",
    slug: "aws-consulting",
    heroImage: "/images/cloud_workspace_hero.webp"
  });

  const deliverables = [
    {
      title: "Modular Terraform & Multi-Account AWS Landing Zones",
      desc: "Version-controlled VPCs, private subnets, OIDC GitHub Actions roles, and isolated staging/production accounts with remote state locking."
    },
    {
      title: "ECS Fargate & Amazon EKS Orchestration",
      desc: "Zero-downtime blue/green container deployments, horizontal pod autoscaling, ALB ingress, and CloudWatch/OpenTelemetry observability."
    },
    {
      title: "AWS FinOps & Cost Optimization Audit",
      desc: "Eliminate idle NAT Gateways, oversized RDS instances, and unattached EBS volumes while migrating workloads to Graviton."
    },
    {
      title: "IAM Hardening & Compliance Readiness",
      desc: "Least-privilege IAM policies, KMS encryption at rest, AWS WAF rules, and Secrets Manager rotation aligned with SOC 2 controls."
    }
  ];

  return (
    <div className="py-8 bg-white text-[#0F172A] font-sans selection:bg-[#2563EB] selection:text-white">
      <JsonLd id="schema-breadcrumb-aws" data={breadcrumbSchema} />
      <JsonLd id="schema-service-aws" data={serviceSchema} />

      <div className="w-full lg:max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={breadcrumbs} />

        <section className="my-10 border-b border-[#E2E8F0] pb-12">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#EFF6FF] border border-[#BFDBFE] text-[#1D4ED8] text-xs font-mono font-medium mb-4">
            <Cloud className="w-3.5 h-3.5 text-[#2563EB]" />
            <span>AWS Architecture · Terraform IaC · FinOps</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-serif font-normal text-[#0F172A] tracking-tight leading-[1.15] max-w-4xl">
            AWS Consulting Services for Production Scale &amp; Lower Cloud Spend
          </h1>
          <p className="text-base sm:text-lg text-[#475569] leading-relaxed mt-5 max-w-3xl">
            Partner directly with senior AWS cloud architects to design resilient VPCs, automate Terraform deployments, run ECS or EKS clusters reliably, and cut wasted monthly AWS spend.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#consultation-form"
              className="px-5 py-2.5 rounded-[6px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold inline-flex items-center space-x-2 transition-colors"
            >
              <span>Request Free AWS Cost &amp; Architecture Review</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
            <Link
              href="/services/cloud-devops/"
              className="px-5 py-2.5 rounded-[6px] bg-[#F8FAFC] hover:bg-[#F1F5F9] border border-[#E2E8F0] text-[#0F172A] text-xs font-semibold inline-flex items-center space-x-2 transition-colors"
            >
              <span>Explore Cloud &amp; DevOps Practice</span>
            </Link>
          </div>
        </section>

        <section className="my-14">
          <h2 className="text-2xl sm:text-3xl font-serif font-normal text-[#0F172A] mb-6">
            Core AWS Engineering Deliverables
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {deliverables.map((item) => (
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
            Related Cloud &amp; Infrastructure Guides
          </h2>
          <div className="flex flex-wrap gap-4 text-xs font-medium">
            <Link href="/services/cloud-migration/" className="text-[#2563EB] hover:underline inline-flex items-center gap-1">
              <Server className="w-3.5 h-3.5" />
              <span>Cloud Migration Services</span>
            </Link>
            <Link href="/blog/terraform-modular-aws-ecs-infrastructure-ci-cd/" className="text-[#2563EB] hover:underline inline-flex items-center gap-1">
              <Lock className="w-3.5 h-3.5" />
              <span>Modular Terraform &amp; AWS ECS CI/CD Guide</span>
            </Link>
            <Link href="/locations/texas/" className="text-[#2563EB] hover:underline inline-flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Cloud Consulting Texas</span>
            </Link>
          </div>
        </section>

        <FaqSection faqs={AWS_FAQS} schemaId="schema-faq-aws" />

        <QuickConsultationForm
          heading="Get a free AWS consulting & cost review"
          subheading="Share your current AWS footprint or migration goals. A senior cloud architect replies within 1 business day."
          defaultService="Cloud Architecture & DevOps"
          submitLabel="Get a free consultation"
        />
      </div>
    </div>
  );
}
