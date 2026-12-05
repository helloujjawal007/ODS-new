"use client";

import { useState, FormEvent } from "react";
import { ArrowRight, CheckCircle2, Loader2, AlertCircle } from "lucide-react";
import { getPageSourceMetadata } from "@/lib/page-source";

interface QuickConsultationFormProps {
  heading: string;
  subheading?: string;
  defaultService: string;
  serviceOptions?: string[];
  submitLabel?: string;
  sectionId?: string;
  stickyLabel?: string;
}

const DEFAULT_SERVICES = [
  "IT Consulting & Azure Cloud (Maryland)",
  "Cloud Architecture & DevOps",
  "Custom Software & Website Development",
  "Construction IT & Field Systems",
  "Technical SEO & Performance",
  "Salesforce CRM & Integrations",
  "Mobile App Development (iOS / Android)",
  "Website & App Maintenance / SLA Support"
];

export default function QuickConsultationForm({
  heading,
  subheading = "Share your goals and current stack. A senior engineer replies within 1 business day.",
  defaultService,
  serviceOptions = DEFAULT_SERVICES,
  submitLabel = "Get a free consultation",
  sectionId = "consultation-form",
  stickyLabel = "Get a free consultation"
}: QuickConsultationFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState(defaultService);
  const [message, setMessage] = useState("");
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
      form_name: "quick_consultation",
      page_path: window.location.pathname,
      city: sectionId,
      service
    });
  };

  const options = serviceOptions.includes(defaultService)
    ? serviceOptions
    : [defaultService, ...serviceOptions];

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
      const note = message.trim() || `Requesting consultation for ${service}`;
      const res = await fetch("/api/contact/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          service,
          details: note,
          message: note,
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
        form_name: "quick_consultation",
        page_path: window.location.pathname,
        city: sectionId,
        service,
        service_selected: service
      });
      w.dataLayer.push({
        event: "form_submission_success",
        form_name: "quick_consultation",
        page_path: window.location.pathname,
        city: sectionId,
        service,
        service_selected: service
      });
      // Full document navigation ensures GTM Page View triggers fire on /contact/thank-you/
      // eslint-disable-next-line @next/next/no-location-assign-relative-destination
      window.location.assign("/contact/thank-you/");
    } catch {
      setError("Network error while sending your request. Please try again.");
      setSubmitting(false);
    }
  };

  return (
    <>
      <section
        id={sectionId}
        className="my-14 bg-[#F8FAFC] border border-[#CBD5E1] rounded-[12px] p-6 sm:p-10 shadow-sm scroll-mt-24"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#EFF6FF] border border-[#BFDBFE] text-[#1D4ED8] text-xs font-mono font-medium">
              <span>Free Engineering Consultation</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-normal text-[#0F172A] leading-tight">
              {heading}
            </h2>
            <p className="text-sm text-[#475569] leading-relaxed">{subheading}</p>
            <ul className="space-y-2 text-xs text-[#334155] pt-2">
              <li className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0" />
                <span>Direct response from a senior engineer within 1 business day</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0" />
                <span>Practical architecture and security recommendations</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0" />
                <span>Mutual NDA available prior to technical discovery</span>
              </li>
            </ul>
          </div>

          <form onSubmit={handleSubmit} onFocus={trackFormStart} onChange={trackFormStart} className="lg:col-span-7 bg-white border border-[#E2E8F0] rounded-[10px] p-6 space-y-4 shadow-xs">
            <input
              type="text"
              name="honeypot"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor={`${sectionId}-name`} className="block text-xs font-medium text-[#0F172A] mb-1">
                  Your Name *
                </label>
                <input
                  id={`${sectionId}-name`}
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Morgan"
                  className="w-full px-3 py-2.5 rounded-[6px] border border-[#CBD5E1] text-sm text-[#0F172A] focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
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
                  placeholder="alex@company.com"
                  className="w-full px-3 py-2.5 rounded-[6px] border border-[#CBD5E1] text-sm text-[#0F172A] focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
                />
              </div>
            </div>

            <div>
              <label htmlFor={`${sectionId}-service`} className="block text-xs font-medium text-[#0F172A] mb-1">
                Service Needed
              </label>
              <select
                id={`${sectionId}-service`}
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full px-3 py-2.5 rounded-[6px] border border-[#CBD5E1] text-sm text-[#0F172A] bg-white focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
              >
                {options.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor={`${sectionId}-message`} className="block text-xs font-medium text-[#0F172A] mb-1">
                Project or IT Challenge
              </label>
              <textarea
                id={`${sectionId}-message`}
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us about your current systems, cloud environment, or software goals..."
                className="w-full px-3 py-2.5 rounded-[6px] border border-[#CBD5E1] text-sm text-[#0F172A] focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
              />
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
              className="w-full sm:w-auto px-6 py-3 rounded-[6px] bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-60 text-white text-xs font-semibold inline-flex items-center justify-center space-x-2 transition-colors cursor-pointer"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Sending request...</span>
                </>
              ) : (
                <>
                  <span>{submitLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        </div>
      </section>

      {/* Sticky Floating Consultation Button */}
      <a
        href={`#${sectionId}`}
        className="fixed bottom-5 right-5 z-40 px-4 py-3 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold shadow-lg hover:shadow-xl transition-all inline-flex items-center space-x-2 border border-[#1D4ED8]"
      >
        <span>{stickyLabel}</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </a>
    </>
  );
}
