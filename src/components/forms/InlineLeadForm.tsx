"use client";

import { useState, FormEvent } from "react";
import { ArrowRight, CheckCircle2, Loader2, AlertCircle } from "lucide-react";
import { getPageSourceMetadata } from "@/lib/page-source";

interface InlineLeadFormProps {
  heading?: string;
  subheading?: string;
  cityLabel: string;
  defaultProjectType: string;
  projectOptions?: string[];
  sectionId?: string;
}

const DEFAULT_PROJECT_TYPES = [
  "Salesforce Consulting & Integrations",
  "Android App Development (Kotlin)",
  "iOS App Development (SwiftUI)",
  "UI/UX Design & Design Systems",
  "Shopify & BigCommerce Storefront",
  "Technical SEO & Core Web Vitals",
  "DevOps & Kubernetes Consulting",
  "Custom Software & Next.js Web App"
];

export default function InlineLeadForm({
  heading = "Get a Fixed-Scope Quote in 24 Hours",
  subheading = "Share your timeline and core stack. Senior engineers respond within 1 business day with milestone scoping.",
  cityLabel,
  defaultProjectType,
  projectOptions = DEFAULT_PROJECT_TYPES,
  sectionId = "quote-form"
}: InlineLeadFormProps) {
  const options = projectOptions.includes(defaultProjectType)
    ? projectOptions
    : [defaultProjectType, ...projectOptions];

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState(defaultProjectType);
  const [honeypot, setHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasTrackedStart, setHasTrackedStart] = useState(false);

  const trackFormStart = () => {
    if (hasTrackedStart) return;
    setHasTrackedStart(true);
    const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
    w.dataLayer = w.dataLayer || [];
    w.dataLayer.push({
      event: "form_start",
      form_name: "inline_city_quote",
      page_path: window.location.pathname,
      city: cityLabel,
      service: projectType
    });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (honeypot) return;
    setError(null);

    if (!name.trim() || !email.trim()) {
      setError("Please enter your name and work email.");
      return;
    }

    setSubmitting(true);
    try {
      const pageSource = getPageSourceMetadata();
      const res = await fetch("/api/contact/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          service: projectType,
          details: `Quick quote request from ${cityLabel} page (${projectType})`,
          ...pageSource,
          honeypot
        })
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        setError(data.error || "Unable to submit right now. Please try again.");
        setSubmitting(false);
        return;
      }

      const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
      w.dataLayer = w.dataLayer || [];
      w.dataLayer.push({
        event: "form_submit",
        form_name: "inline_city_quote",
        page_path: window.location.pathname,
        city: cityLabel,
        service: projectType
      });
      w.dataLayer.push({
        event: "form_submission_success",
        form_name: "inline_city_quote",
        page_path: window.location.pathname,
        city: cityLabel,
        service: projectType
      });
      // eslint-disable-next-line @next/next/no-location-assign-relative-destination
      window.location.assign("/contact/thank-you/");
    } catch {
      setError("Network error while sending request. Please try again.");
      setSubmitting(false);
    }
  };

  return (
    <section
      id={sectionId}
      className="my-12 bg-[#F8FAFC] border border-[#CBD5E1] rounded-[12px] p-6 sm:p-8 shadow-2xs scroll-mt-24"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-5 space-y-3">
          <div className="inline-flex items-center space-x-2 px-2.5 py-1 rounded-full bg-[#EFF6FF] border border-[#BFDBFE] text-[11px] font-mono font-semibold text-[#1D4ED8]">
            <span>Direct Senior Scoping · {cityLabel}</span>
          </div>
          <h2 className="text-2xl font-serif font-normal text-[#0F172A]">
            {heading}
          </h2>
          <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
            {subheading}
          </p>
          <div className="flex flex-wrap gap-3 pt-1 text-xs text-[#334155]">
            <span className="inline-flex items-center space-x-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#2563EB]" />
              <span>Reply within 1 business day</span>
            </span>
            <span className="inline-flex items-center space-x-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#2563EB]" />
              <span>Day 1 Repo Access</span>
            </span>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          onFocus={trackFormStart}
          onChange={trackFormStart}
          className="lg:col-span-7 bg-white border border-[#E2E8F0] rounded-[10px] p-5 sm:p-6 space-y-4 shadow-xs"
        >
          <div style={{ display: "none" }} aria-hidden="true">
            <input
              type="text"
              name="honeypot"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor={`${sectionId}-name`} className="block text-xs font-medium text-[#0F172A] mb-1">
                Name *
              </label>
              <input
                id={`${sectionId}-name`}
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full px-3 py-2 rounded-[6px] border border-[#CBD5E1] text-xs text-[#0F172A] focus:outline-none focus:border-[#2563EB]"
              />
            </div>

            <div>
              <label htmlFor={`${sectionId}-email`} className="block text-xs font-medium text-[#0F172A] mb-1">
                Work Email *
              </label>
              <input
                id={`${sectionId}-email`}
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="w-full px-3 py-2 rounded-[6px] border border-[#CBD5E1] text-xs text-[#0F172A] focus:outline-none focus:border-[#2563EB]"
              />
            </div>
          </div>

          <div>
            <label htmlFor={`${sectionId}-type`} className="block text-xs font-medium text-[#0F172A] mb-1">
              Project Type
            </label>
            <select
              id={`${sectionId}-type`}
              value={projectType}
              onChange={(e) => setProjectType(e.target.value)}
              className="w-full px-3 py-2 rounded-[6px] border border-[#CBD5E1] text-xs text-[#0F172A] bg-white focus:outline-none focus:border-[#2563EB]"
            >
              {options.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          {error && (
            <div className="flex items-center space-x-2 text-xs text-[#DC2626] bg-[#FEF2F2] border border-[#FECACA] rounded-[6px] px-3 py-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full sm:w-auto px-6 py-2.5 rounded-[6px] bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-60 text-white text-xs font-semibold inline-flex items-center justify-center space-x-2 transition-colors cursor-pointer"
          >
            {submitting ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Sending...</span>
              </>
            ) : (
              <>
                <span>Get Fixed-Scope Quote</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </>
            )}
          </button>
        </form>
      </div>
    </section>
  );
}
