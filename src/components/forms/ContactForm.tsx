"use client";

import { useState, useMemo, useSyncExternalStore, useEffect } from "react";
import { getPageSourceMetadata } from "@/lib/page-source";
import {
  Check,
  ArrowRight,
  ArrowLeft,
  Send,
  Clock,
  Loader2,
  AlertCircle,
  Cpu,
  Layers
} from "lucide-react";

interface ServiceOption {
  id: string;
  name: string;
  desc: string;
}

const SERVICE_OPTIONS: ServiceOption[] = [
  { id: "web", name: "High-Performance Website (Next.js)", desc: "Custom App Router architecture, headless CMS & sub-second page loads" },
  { id: "salesforce", name: "Salesforce CRM Engineering & Sync", desc: "Apex, LWC, CDC streaming, and governor-limit-proof API integrations" },
  { id: "ecommerce", name: "Shopify & BigCommerce Storefront", desc: "Modern OS 2.0 Liquid themes, custom Hydrogen & Checkout Extensibility" },
  { id: "mobile", name: "Mobile App Development (iOS & Android)", desc: "Native Swift/Kotlin and cross-platform apps with reliable offline sync" },
  { id: "cross", name: "Cross-Platform App (Flutter / React Native)", desc: "Shared single-codebase engineering with native 60fps performance" },
  { id: "cloud", name: "Cloud Architecture & DevOps", desc: "AWS, GCP, Terraform IaC, Docker containers, and CI/CD automation" },
  { id: "seo", name: "Technical SEO & Speed Optimization", desc: "Structured data, Core Web Vitals remediation, and crawl budget engineering" },
  { id: "uiux", name: "UI/UX Design System & Tokens", desc: "Production-ready Figma component systems, interactive prototypes & design tokens" },
  { id: "plugins", name: "Custom Plugins & Browser Extensions", desc: "Manifest V3 extensions, custom webhooks, and third-party SaaS integrations" },
  { id: "maintenance", name: "Website & App Maintenance / SLA Support", desc: "Ongoing Core Web Vitals tuning, security patches, dependency updates & SLA care" }
];

const TECH_STACK_OPTIONS = [
  "Next.js / React",
  "Node.js / TypeScript",
  "Python / FastAPI",
  "Salesforce (Apex / LWC)",
  "Shopify / OS 2.0 / Hydrogen",
  "React Native",
  "Flutter",
  "iOS (Swift / SwiftUI)",
  "Android (Kotlin)",
  "Tailwind CSS",
  "PostgreSQL / Supabase",
  "AWS / Cloudflare",
  "GraphQL / REST APIs",
  "Docker / Kubernetes"
];

const ARCHITECTURE_FOCUS_OPTIONS = [
  { id: "cwv", label: "Core Web Vitals & Performance", desc: "Optimize LCP, INP, CLS, and edge caching" },
  { id: "integrations", label: "API, CRM & Webhook Integrations", desc: "Connect storefronts, databases, and ERP/CRM workflows" },
  { id: "security", label: "Security & Privacy Hardening", desc: "CSP headers, OAuth/Passkeys, and state compliance" },
  { id: "migration", label: "Platform Upgrade & Migration", desc: "Move legacy apps to modern TypeScript, Next.js, or cloud" },
  { id: "mobile_sync", label: "Mobile App & Offline Sync", desc: "iOS, Android, or cross-platform client builds" },
  { id: "a11y_seo", label: "Technical SEO & Accessibility", desc: "Structured data, clean routing, and WCAG 2.2 AA" }
];

const TIMELINES = [
  "Immediate (1-2 Weeks)",
  "Within 1 Month",
  "1 - 3 Months",
  "Planning / Flexible"
];

const PLATFORMS = [
  "Brand New / Greenfield Build",
  "Next.js / React Web App",
  "Salesforce Org (Existing / Migration)",
  "Shopify / Shopify Plus",
  "WordPress / Legacy PHP",
  "Other / Custom Infrastructure"
];

const ENGAGEMENT_MODELS = [
  { id: "sprint", title: "Focused Delivery Sprint", subtitle: "Defined deliverables with two-week sprint demos" },
  { id: "squad", title: "Dedicated Engineering Squad", subtitle: "Continuous weekly sprint velocity paired with your team" },
  { id: "retainer", title: "Maintenance & Uptime Support", subtitle: "Dedicated architecture, security patches & monitoring" },
  { id: "advisory", title: "Architecture & Code Audit", subtitle: "Deep-dive technical review and refactoring roadmap" }
];

const STEP_TITLES: Record<number, string> = {
  1: "Service Scope",
  2: "Tech Stack & Platform",
  3: "Timeline & Architecture Priorities",
  4: "Contact Details & Next Steps"
};

function InnerContactForm({
  title = "Project Inquiry & Technical Scoper",
  subtitle = "Tell us what you are building. Select your target stack, architecture priorities, and timeline, and our senior engineers will reply within 1 business day."
}: {
  title?: string;
  subtitle?: string;
}) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    // Step 1: Service
    service: SERVICE_OPTIONS[0].name,
    customServiceNotes: "",

    // Step 2: Tech Stack & Platform
    techStack: ["Next.js / React", "Tailwind CSS"],
    customTechStack: "",
    url: "",
    platform: "Brand New / Greenfield Build",

    // Step 3: Timeline & Architecture Priorities
    timeline: "Within 1 Month",
    architectureFocus: ["Core Web Vitals & Performance"],
    details: "",
    customComplianceNotes: "",

    // Step 4: Contact Details & Model
    name: "",
    email: "",
    company: "",
    phone: "",
    engagementModel: "Focused Delivery Sprint",
    customCommunicationNotes: ""
  });

  const [honeypot, setHoneypot] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [hasTrackedStart, setHasTrackedStart] = useState(false);

  useEffect(() => {
    let rafId: number | undefined;
    try {
      const params = new URLSearchParams(window.location.search);
      const svcParam = (params.get("service") || "").trim().toLowerCase();
      if (!svcParam) return;
      const match = SERVICE_OPTIONS.find(
        (opt) =>
          opt.id.toLowerCase() === svcParam ||
          opt.name.toLowerCase().includes(svcParam) ||
          svcParam.includes(opt.id.toLowerCase())
      );
      if (match) {
        rafId = window.requestAnimationFrame(() => {
          setFormData((prev) =>
            prev.service === match.name ? prev : { ...prev, service: match.name }
          );
        });
      }
    } catch {
      // Ignore query parsing issues
    }
    return () => {
      if (rafId !== undefined) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const trackFormStart = () => {
    if (hasTrackedStart) return;
    setHasTrackedStart(true);
    const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
    w.dataLayer = w.dataLayer || [];
    w.dataLayer.push({
      event: "form_start",
      form_name: "contact_scoper",
      page_path: window.location.pathname,
      city: "",
      service: formData.service
    });
  };

  const toggleTechStack = (tech: string) => {
    if (formData.techStack.includes(tech)) {
      setFormData({
        ...formData,
        techStack: formData.techStack.filter((t) => t !== tech)
      });
    } else {
      setFormData({
        ...formData,
        techStack: [...formData.techStack, tech]
      });
    }
  };

  const toggleArchitectureFocus = (label: string) => {
    if (formData.architectureFocus.includes(label)) {
      setFormData({
        ...formData,
        architectureFocus: formData.architectureFocus.filter((item) => item !== label)
      });
    } else {
      setFormData({
        ...formData,
        architectureFocus: [...formData.architectureFocus, label]
      });
    }
  };

  const handleNext = () => {
    setStep((prev) => Math.min(prev + 1, 4));
  };

  const handleBack = () => {
    setStep((prev) => Math.max(prev - 1, 1));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot) return;
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const pageSource = getPageSourceMetadata();
      const res = await fetch("/api/contact/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          ...pageSource,
          honeypot
        })
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Unable to send inquiry. Please reach out to cloudconsultancy.ad@gmail.com directly.");
      }

      setIsSubmitted(true);
      const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
      w.dataLayer = w.dataLayer || [];
      w.dataLayer.push({
        event: "form_submit",
        form_name: "contact_scoper",
        page_path: window.location.pathname,
        city: "",
        service: formData.service,
        service_selected: formData.service
      });
      w.dataLayer.push({
        event: "form_submission_success",
        form_name: "contact_scoper",
        page_path: window.location.pathname,
        city: "",
        service: formData.service,
        service_selected: formData.service
      });
      // Full document navigation ensures GTM Page View triggers fire on /contact/thank-you/
      // eslint-disable-next-line @next/next/no-location-assign-relative-destination
      window.location.assign("/contact/thank-you/");
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Unable to transmit brief. You can still email us directly.";
      setSubmitError(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const emailBriefHref = useMemo(() => {
    const subject = `Project Inquiry: ${formData.service} - ${formData.name || "Client"}`;
    const body = `Hi Cloud Consultancy Engineering Team,\n\nI would like to discuss a technical project:\n- Primary Service: ${formData.service}\n- Tech Stack: ${formData.techStack.join(", ")}${formData.customTechStack ? ` (${formData.customTechStack})` : ""}\n- Architecture Focus: ${formData.architectureFocus.join(", ") || "General Architecture"}\n- Timeline: ${formData.timeline}\n- Current Platform: ${formData.platform}\n- Existing URL: ${formData.url || "N/A"}\n\nProject Overview:\n${formData.details || "Details to be discussed."}\n\nMy Contact Info:\n- Name: ${formData.name}\n- Company: ${formData.company}\n- Phone: ${formData.phone}\n`;
    return `mailto:cloudconsultancy.ad@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }, [formData]);

  if (isSubmitted) {
    return (
      <div className="bg-[#F0FDF4] border border-[#86EFAC] rounded-[10px] p-8 text-center my-6">
        <div className="w-12 h-12 bg-[#16A34A] text-white rounded-full flex items-center justify-center mx-auto mb-4">
          <Check className="w-6 h-6 stroke-[3]" />
        </div>
        <h3 className="text-xl font-serif font-normal text-[#14532D]">
          Project Brief Received Successfully
        </h3>
        <p className="text-[#166534] text-xs sm:text-sm mt-3 max-w-lg mx-auto leading-relaxed">
          Our senior engineering team will review your tech stack and architecture requirements. We will get back to you within 24 hours with a technical breakdown and next steps.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white border border-[#E2E8F0] rounded-[10px] p-6 sm:p-10 shadow-sm relative font-sans">
      {/* Top Header */}
      <div className="mb-6 pb-6 border-b border-[#E2E8F0]">
        <div className="text-xs font-mono uppercase tracking-wider text-[#2563EB] font-semibold mb-1">
          Technical Scoping &amp; Architecture Review
        </div>
        <h3 className="text-xl sm:text-2xl font-serif font-medium text-[#0F172A]">{title}</h3>
        <p className="text-xs sm:text-sm text-[#475569] mt-1">{subtitle}</p>
      </div>

      {/* Step Indicator */}
      <div
        className="mb-8"
        aria-live="polite"
        aria-label={`Step ${step} of 4: ${STEP_TITLES[step]}`}
      >
        <div className="flex items-center justify-between text-xs font-mono uppercase tracking-wider text-[#64748B] mb-2.5">
          <span className="font-semibold text-[#0F172A]">Step {step} of 4</span>
          <span className="text-[#2563EB] font-semibold">
            {" "}· {STEP_TITLES[step]}
          </span>
        </div>
        <div className="grid grid-cols-4 gap-2" role="progressbar" aria-valuenow={step} aria-valuemin={1} aria-valuemax={4}>
          {[1, 2, 3, 4].map((s) => (
            <div
              key={s}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                s <= step ? "bg-[#2563EB]" : "bg-[#E2E8F0]"
              }`}
            />
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} onFocus={trackFormStart} onChange={trackFormStart}>
        {/* Step 1: Service Selection */}
        {step === 1 && (
          <div className="space-y-6">
            <div>
              <h4 className="font-serif text-lg font-medium text-[#0F172A] mb-1">
                Select Your Primary Service Scope
              </h4>
              <p className="text-xs text-[#64748B] mb-3">
                Choose the discipline that best reflects your project&apos;s primary focus.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {SERVICE_OPTIONS.map((item) => {
                  const isSelected = formData.service === item.name;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setFormData({ ...formData, service: item.name })}
                      className={`p-3.5 rounded-[6px] text-left border text-xs font-medium transition-all ${
                        isSelected
                          ? "bg-[#EFF6FF] border-[#2563EB] text-[#1D4ED8] shadow-xs ring-1 ring-[#2563EB]/20"
                          : "bg-white border-[#E2E8F0] text-[#475569] hover:border-[#94A3B8] hover:text-[#0F172A]"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-sm text-[#0F172A]">{item.name}</span>
                        {isSelected && <Check className="w-3.5 h-3.5 text-[#2563EB]" />}
                      </div>
                      <span className="text-[11px] text-[#64748B] block mt-1.5 leading-snug">
                        {item.desc}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 border-t border-[#E2E8F0]">
              <label
                htmlFor="customServiceNotes"
                className="text-xs font-mono uppercase tracking-wider text-[#0F172A] font-semibold mb-1.5 block"
              >
                Specific Technical Goal or Scope Notes (Optional)
              </label>
              <input
                id="customServiceNotes"
                type="text"
                value={formData.customServiceNotes}
                onChange={(e) => setFormData({ ...formData, customServiceNotes: e.target.value })}
                placeholder="e.g. Build customer portal, integrate Salesforce with Shopify, upgrade to Next.js App Router..."
                className="w-full bg-[#F8FAFC] border border-[#CBD5E1] rounded-[6px] px-3.5 py-2.5 text-xs text-[#0F172A] placeholder-[#94A3B8] focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
              />
            </div>
          </div>
        )}

        {/* Step 2: Tech Stack & Platform */}
        {step === 2 && (
          <div className="space-y-6">
            <div>
              <div className="flex items-center space-x-2 mb-1">
                <Cpu className="w-4 h-4 text-[#2563EB]" />
                <h4 className="font-serif text-lg font-medium text-[#0F172A]">
                  What tech stack are you using or planning to adopt?
                </h4>
              </div>
              <p className="text-xs text-[#64748B] mb-3">
                Select all languages, frameworks, platforms, or cloud providers involved in your project:
              </p>

              <div className="flex flex-wrap gap-2">
                {TECH_STACK_OPTIONS.map((tech) => {
                  const isSelected = formData.techStack.includes(tech);
                  return (
                    <button
                      key={tech}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => toggleTechStack(tech)}
                      className={`px-3 py-1.5 rounded-[6px] text-xs font-medium border transition-all flex items-center space-x-1.5 ${
                        isSelected
                          ? "bg-[#2563EB] text-white border-[#2563EB] shadow-xs"
                          : "bg-[#F8FAFC] text-[#334155] border-[#CBD5E1] hover:border-[#94A3B8]"
                      }`}
                    >
                      {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                      <span>{tech}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="customTechStack"
                className="text-xs font-mono uppercase tracking-wider text-[#0F172A] font-semibold mb-1.5 block"
              >
                Other Frameworks, Databases, APIs, or Tools (Optional)
              </label>
              <input
                id="customTechStack"
                type="text"
                value={formData.customTechStack}
                onChange={(e) => setFormData({ ...formData, customTechStack: e.target.value })}
                placeholder="e.g. Supabase, Sanity CMS, Kafka, MuleSoft, Redis, GitHub Actions..."
                className="w-full bg-[#F8FAFC] border border-[#CBD5E1] rounded-[6px] px-3.5 py-2.5 text-xs text-[#0F172A] placeholder-[#94A3B8] focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
              />
            </div>

            <div className="pt-4 border-t border-[#E2E8F0] grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contactPlatform"
                  className="text-xs font-mono uppercase tracking-wider text-[#0F172A] font-semibold mb-1.5 block"
                >
                  Current Infrastructure State
                </label>
                <select
                  id="contactPlatform"
                  value={formData.platform}
                  onChange={(e) => setFormData({ ...formData, platform: e.target.value })}
                  className="w-full bg-[#F8FAFC] border border-[#CBD5E1] rounded-[6px] px-3.5 py-2.5 text-xs text-[#0F172A] focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
                >
                  {PLATFORMS.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="contactUrl"
                  className="text-xs font-mono uppercase tracking-wider text-[#0F172A] font-semibold mb-1.5 block"
                >
                  Website, App, or Repo Reference URL (Optional)
                </label>
                <input
                  id="contactUrl"
                  type="url"
                  value={formData.url}
                  onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                  placeholder="https://yourcompany.com or reference app"
                  className="w-full bg-[#F8FAFC] border border-[#CBD5E1] rounded-[6px] px-3.5 py-2.5 text-xs text-[#0F172A] placeholder-[#94A3B8] focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Timeline & Architecture Priorities */}
        {step === 3 && (
          <div className="space-y-6">
            <div>
              <div className="flex items-center space-x-2 mb-1">
                <Layers className="w-4 h-4 text-[#2563EB]" />
                <h4 className="font-serif text-lg font-medium text-[#0F172A]">
                  Key Engineering &amp; Architecture Priorities
                </h4>
              </div>
              <p className="text-xs text-[#64748B] mb-3">
                Highlight the technical areas that matter most for this release:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {ARCHITECTURE_FOCUS_OPTIONS.map((item) => {
                  const isSelected = formData.architectureFocus.includes(item.label);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => toggleArchitectureFocus(item.label)}
                      className={`p-3.5 rounded-[6px] text-left border transition-all ${
                        isSelected
                          ? "bg-[#EFF6FF] border-[#2563EB] text-[#0F172A] ring-1 ring-[#2563EB]/25"
                          : "bg-[#F8FAFC] border-[#E2E8F0] text-[#475569] hover:border-[#94A3B8]"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-xs sm:text-sm text-[#0F172A]">{item.label}</span>
                        {isSelected && <Check className="w-4 h-4 text-[#2563EB]" />}
                      </div>
                      <div className="text-[11px] text-[#64748B] mt-1 leading-snug">{item.desc}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-2">
              <label className="text-xs font-mono uppercase tracking-wider text-[#0F172A] font-semibold mb-2 block">
                Target Launch Horizon / Timeline
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {TIMELINES.map((t) => (
                  <button
                    key={t}
                    type="button"
                    aria-pressed={formData.timeline === t}
                    onClick={() => setFormData({ ...formData, timeline: t })}
                    className={`p-2.5 rounded-[6px] text-center border text-xs transition-all ${
                      formData.timeline === t
                        ? "bg-[#EFF6FF] border-[#2563EB] text-[#1D4ED8] font-semibold shadow-xs"
                        : "bg-white border-[#E2E8F0] text-[#475569] hover:border-[#94A3B8]"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-[#E2E8F0] space-y-4">
              <div>
                <label
                  htmlFor="contactDetails"
                  className="text-xs font-mono uppercase tracking-wider text-[#0F172A] font-semibold mb-1.5 block"
                >
                  Architecture Requirements &amp; Technical Context (Optional)
                </label>
                <textarea
                  id="contactDetails"
                  rows={3}
                  value={formData.details}
                  onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                  placeholder="Describe your integrations, user workflows, performance constraints, or migration goals..."
                  className="w-full bg-[#F8FAFC] border border-[#CBD5E1] rounded-[6px] p-3 text-xs text-[#0F172A] placeholder-[#94A3B8] focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] resize-y"
                />
              </div>

              <div>
                <label
                  htmlFor="customComplianceNotes"
                  className="text-xs font-mono uppercase tracking-wider text-[#0F172A] font-semibold mb-1.5 block"
                >
                  Security, Privacy, or Hosting Constraints (Optional)
                </label>
                <input
                  id="customComplianceNotes"
                  type="text"
                  value={formData.customComplianceNotes}
                  onChange={(e) => setFormData({ ...formData, customComplianceNotes: e.target.value })}
                  placeholder="e.g. AWS VPC deployment, GitHub Actions CI/CD, CCPA/GDPR consent handling..."
                  className="w-full bg-[#F8FAFC] border border-[#CBD5E1] rounded-[6px] px-3.5 py-2.5 text-xs text-[#0F172A] placeholder-[#94A3B8] focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Contact */}
        {step === 4 && (
          <div className="space-y-6">
            <div>
              <label className="text-xs font-mono uppercase tracking-wider text-[#0F172A] font-semibold mb-2 block">
                Preferred Collaboration Model
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {ENGAGEMENT_MODELS.map((m) => {
                  const isSelected = formData.engagementModel === m.title;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setFormData({ ...formData, engagementModel: m.title })}
                      className={`p-3 rounded-[6px] text-left border text-xs transition-all ${
                        isSelected
                          ? "bg-[#EFF6FF] border-[#2563EB] text-[#0F172A] ring-1 ring-[#2563EB]/25"
                          : "bg-[#F8FAFC] border-[#E2E8F0] text-[#475569] hover:border-[#94A3B8]"
                      }`}
                    >
                      <div className="font-semibold text-[#0F172A]">{m.title}</div>
                      <div className="text-[11px] text-[#64748B] mt-0.5">{m.subtitle}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <h4 className="font-serif text-base font-medium text-[#0F172A] mb-3">
                Where should we send your architectural breakdown?
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="contactName" className="text-xs font-mono uppercase text-[#64748B] mb-1 block">
                    Your Name *
                  </label>
                  <input
                    id="contactName"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Alex Morgan"
                    className="w-full bg-[#F8FAFC] border border-[#CBD5E1] rounded-[6px] px-3 py-2 text-xs text-[#0F172A] placeholder-[#94A3B8] focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
                  />
                </div>

                <div>
                  <label htmlFor="contactEmail" className="text-xs font-mono uppercase text-[#64748B] mb-1 block">
                    Work Email *
                  </label>
                  <input
                    id="contactEmail"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="alex@company.com"
                    className="w-full bg-[#F8FAFC] border border-[#CBD5E1] rounded-[6px] px-3 py-2 text-xs text-[#0F172A] placeholder-[#94A3B8] focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
                  />
                </div>

                <div>
                  <label htmlFor="contactCompany" className="text-xs font-mono uppercase text-[#64748B] mb-1 block">
                    Company / Organization (Optional)
                  </label>
                  <input
                    id="contactCompany"
                    type="text"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="Acme Labs Inc."
                    className="w-full bg-[#F8FAFC] border border-[#CBD5E1] rounded-[6px] px-3 py-2 text-xs text-[#0F172A] placeholder-[#94A3B8] focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
                  />
                </div>

                <div>
                  <label htmlFor="contactPhone" className="text-xs font-mono uppercase text-[#64748B] mb-1 block">
                    Phone / WhatsApp (Optional)
                  </label>
                  <input
                    id="contactPhone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+1 (555) 000-0000"
                    className="w-full bg-[#F8FAFC] border border-[#CBD5E1] rounded-[6px] px-3 py-2 text-xs text-[#0F172A] placeholder-[#94A3B8] focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
                  />
                </div>
              </div>
            </div>

            <div className="p-4 rounded-[8px] bg-[#EFF6FF] border border-[#BFDBFE] flex items-start space-x-3 text-xs text-[#1E3A8A]">
              <Clock className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
              <div>
                <strong className="block font-semibold text-[#0F172A] mb-0.5">
                  Next Step: Direct Senior Engineer Review
                </strong>
                <span className="text-[#334155] leading-relaxed">
                  Our engineering leads personally review your tech stack, architecture focus, and timeline requirements and reply within <strong>24 business hours</strong> with next steps.
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Anti-spam honeypot */}
        <div className="sr-only" aria-hidden="true" style={{ display: "none" }}>
          <label htmlFor="formHoneypot" className="sr-only">Security token</label>
          <input
            id="formHoneypot"
            name="honeypot"
            type="text"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        {/* Error Notification */}
        {submitError && (
          <div className="mt-4 p-3.5 bg-[#FEF2F2] border border-[#FECACA] rounded-[6px] text-xs text-[#991B1B] flex items-start space-x-2">
            <AlertCircle className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="font-medium">{submitError}</p>
              <p className="mt-1 text-[11px] text-[#B91C1C]">
                You can also email your brief directly to{" "}
                <a href={emailBriefHref} className="underline font-semibold hover:text-[#7F1D1D]">
                  cloudconsultancy.ad@gmail.com
                </a>{" "}
                or reach us on WhatsApp.
              </p>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="pt-6 mt-6 border-t border-[#E2E8F0] flex items-center justify-between">
          {step > 1 ? (
            <button
              type="button"
              onClick={handleBack}
              disabled={isSubmitting}
              className="px-4 py-2 text-xs font-semibold text-[#475569] hover:text-[#0F172A] border border-[#CBD5E1] rounded-[6px] flex items-center space-x-1.5 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Previous Step</span>
            </button>
          ) : (
            <div />
          )}

          {step < 4 ? (
            <button
              type="button"
              onClick={handleNext}
              className="px-5 py-2.5 text-xs font-semibold bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-[6px] flex items-center space-x-1.5 shadow-xs transition-colors"
            >
              <span>Continue to {step === 1 ? "Tech Stack" : step === 2 ? "Timeline & Architecture" : "Contact Details"}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-2.5 text-xs font-semibold bg-[#2563EB] hover:bg-[#1D4ED8] disabled:bg-[#93C5FD] text-white rounded-[6px] flex items-center space-x-2 shadow-xs transition-all"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Submitting Technical Scope...</span>
                </>
              ) : (
                <>
                  <span>Submit Technical Scope</span>
                  <Send className="w-3.5 h-3.5 ml-1" />
                </>
              )}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

function ServerFallbackForm({
  title = "Project Inquiry & Technical Scoper",
  subtitle = "Tell us what you are building. Share your preferred tech stack, integrations, and timeline, and our senior engineers will review within 1 business day."
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <div className="bg-white border border-[#E2E8F0] rounded-[10px] p-6 sm:p-10 shadow-sm relative font-sans">
      <div className="mb-6 pb-6 border-b border-[#E2E8F0]">
        <div className="text-xs font-mono uppercase tracking-wider text-[#2563EB] font-semibold mb-1">
          Technical Scoping &amp; Architecture Review
        </div>
        <h3 className="text-xl sm:text-2xl font-serif font-medium text-[#0F172A]">{title}</h3>
        <p className="text-xs sm:text-sm text-[#475569] mt-1">{subtitle}</p>
      </div>

      <form action="/api/contact" method="POST" className="space-y-4">
        <div>
          <label htmlFor="fallback-name" className="block text-xs font-medium text-[#0F172A] mb-1">
            Your Name *
          </label>
          <input
            id="fallback-name"
            name="name"
            type="text"
            required
            className="w-full px-3.5 py-2.5 rounded-[6px] border border-[#CBD5E1] text-xs text-[#0F172A] focus:outline-none focus:border-[#2563EB]"
            placeholder="e.g. Sarah Jenkins"
          />
        </div>

        <div>
          <label htmlFor="fallback-email" className="block text-xs font-medium text-[#0F172A] mb-1">
            Work Email *
          </label>
          <input
            id="fallback-email"
            name="email"
            type="email"
            required
            className="w-full px-3.5 py-2.5 rounded-[6px] border border-[#CBD5E1] text-xs text-[#0F172A] focus:outline-none focus:border-[#2563EB]"
            placeholder="sarah@company.com"
          />
        </div>

        <div>
          <label htmlFor="fallback-tech-stack" className="block text-xs font-medium text-[#0F172A] mb-1">
            Primary Tech Stack / Platform
          </label>
          <select
            id="fallback-tech-stack"
            name="techStack"
            defaultValue="Next.js / React"
            className="w-full px-3.5 py-2.5 rounded-[6px] border border-[#CBD5E1] text-xs text-[#0F172A] bg-white focus:outline-none focus:border-[#2563EB]"
          >
            <option value="Next.js / React">Next.js / React / TypeScript</option>
            <option value="Shopify / OS 2.0 / Hydrogen">Shopify / BigCommerce Storefront</option>
            <option value="Salesforce (Apex / LWC)">Salesforce CRM (Apex / LWC / MuleSoft)</option>
            <option value="Flutter / React Native / Native Mobile">Mobile Apps (Swift / Kotlin / Flutter / React Native)</option>
            <option value="AWS / GCP / Terraform">Cloud Architecture &amp; DevOps (AWS / Azure / GCP / Terraform)</option>
            <option value="Technical SEO & Core Web Vitals">Technical SEO &amp; Core Web Vitals</option>
            <option value="Website & App Maintenance / SLA Support">Website &amp; App Maintenance / SLA Support</option>
            <option value="Custom Stack">Other / Custom Stack</option>
          </select>
        </div>

        <div>
          <label htmlFor="fallback-timeline" className="block text-xs font-medium text-[#0F172A] mb-1">
            Target Timeline
          </label>
          <select
            id="fallback-timeline"
            name="timeline"
            defaultValue="Within 1 Month"
            className="w-full px-3.5 py-2.5 rounded-[6px] border border-[#CBD5E1] text-xs text-[#0F172A] bg-white focus:outline-none focus:border-[#2563EB]"
          >
            <option value="Immediate (1-2 Weeks)">Immediate (1-2 Weeks)</option>
            <option value="Within 1 Month">Within 1 Month</option>
            <option value="1 - 3 Months">1 - 3 Months</option>
            <option value="Planning / Flexible">Planning / Flexible</option>
          </select>
        </div>

        <div>
          <label htmlFor="fallback-details" className="block text-xs font-medium text-[#0F172A] mb-1">
            Tech Stack, Integrations &amp; Project Overview *
          </label>
          <textarea
            id="fallback-details"
            name="details"
            rows={4}
            required
            className="w-full px-3.5 py-2.5 rounded-[6px] border border-[#CBD5E1] text-xs text-[#0F172A] focus:outline-none focus:border-[#2563EB]"
            placeholder="Describe your tech stack, APIs, architecture goals, and target timeline..."
          />
        </div>

        {/* Anti-spam honeypot */}
        <div style={{ display: "none" }} aria-hidden="true">
          <input type="text" name="honeypot" tabIndex={-1} autoComplete="off" />
        </div>

        <button
          type="submit"
          className="w-full px-6 py-3.5 rounded-[6px] bg-[#2563EB] text-white font-semibold text-xs hover:bg-[#1D4ED8] transition-all shadow-sm"
        >
          Submit Technical Brief
        </button>
      </form>

      <noscript>
        <div className="mt-4 p-3 rounded-[6px] bg-[#EFF6FF] border border-[#BFDBFE] text-xs text-[#1E3A8A]">
          JavaScript is disabled. You can submit the form above directly, or reach our engineering team at{" "}
          <a href="mailto:cloudconsultancy.ad@gmail.com" className="underline font-semibold">
            cloudconsultancy.ad@gmail.com
          </a>{" "}
          or{" "}
          <a href="https://wa.me/919142590800" className="underline font-semibold">
            WhatsApp (+91 91425 90800)
          </a>.
        </div>
      </noscript>
    </div>
  );
}

const emptySubscribe = () => () => {};

export default function ContactForm({
  title,
  subtitle
}: {
  title?: string;
  subtitle?: string;
}) {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  if (!mounted) {
    return <ServerFallbackForm title={title} subtitle={subtitle} />;
  }

  return <InnerContactForm title={title} subtitle={subtitle} />;
}
