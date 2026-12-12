"use client";

import { useState, useMemo, useSyncExternalStore, useEffect } from "react";
import Link from "next/link";
import { getPageSourceMetadata } from "@/lib/page-source";
import {
  detectProjectDomain,
  getDomainLabel,
  getQuestionsForDomain,
  generateProjectBlueprint,
  formatBlueprintDetails,
  type ProjectDomain,
  type ProjectBlueprint
} from "@/lib/project-discovery";
import {
  Check,
  ArrowRight,
  ArrowLeft,
  Loader2,
  AlertCircle,
  Sparkles,
  FileText
} from "lucide-react";

const emptySubscribe = () => () => {};

function pushDataLayer(payload: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push(payload);
}

interface QuickTopic {
  id: string;
  label: string;
  serviceValue: string;
  domain: ProjectDomain;
  prompt: string;
}

const QUICK_TOPICS: QuickTopic[] = [
  {
    id: "web",
    label: "Website Development",
    serviceValue: "High-Performance Website (Next.js)",
    domain: "web",
    prompt: "I need website development with fast performance, clean SEO, and modern UI."
  },
  {
    id: "ecommerce",
    label: "E-Commerce Store",
    serviceValue: "Shopify & BigCommerce Storefront",
    domain: "ecommerce",
    prompt: "I want to build an e-commerce website with online checkout and inventory tracking."
  },
  {
    id: "mobile",
    label: "Mobile App",
    serviceValue: "Mobile App Development (iOS & Android)",
    domain: "mobile",
    prompt: "I need a mobile application for iOS and Android."
  },
  {
    id: "cloud",
    label: "Cloud Architecture & DevOps",
    serviceValue: "Cloud Architecture & DevOps",
    domain: "cloud",
    prompt: "I want to migrate or harden my cloud infrastructure on AWS / GCP with CI/CD."
  },
  {
    id: "crm",
    label: "Salesforce / Custom CRM",
    serviceValue: "Salesforce CRM Engineering & Sync",
    domain: "crm",
    prompt: "I need a custom CRM system or Salesforce integration."
  },
  {
    id: "ai",
    label: "AI / Automation",
    serviceValue: "High-Performance Website (Next.js)",
    domain: "ai",
    prompt: "I need an AI assistant or workflow automation for my business."
  },
  {
    id: "maintenance",
    label: "Website & App Maintenance / SLA Support",
    serviceValue: "Website & App Maintenance / SLA Support",
    domain: "web",
    prompt: "I need ongoing Website & App Maintenance / SLA Support and Core Web Vitals tuning."
  }
];

function InnerContactForm({
  title = "Tell Us What You Need",
  subtitle = "Start with what you are building. Answer a few tailored questions, then submit to get a custom project recommendation."
}: {
  title?: string;
  subtitle?: string;
}) {
  const [step, setStep] = useState<1 | 2>(1);
  const [selectedTopicId, setSelectedTopicId] = useState<string>("web");
  const [requirementInput, setRequirementInput] = useState<string>(QUICK_TOPICS[0].prompt);
  const [inputError, setInputError] = useState<string | null>(null);

  const [domain, setDomain] = useState<ProjectDomain>("web");
  const [answers, setAnswers] = useState<Record<string, string>>(() => {
    const initialQs = getQuestionsForDomain("web");
    return Object.fromEntries(initialQs.map((q) => [q.id, q.options[0]]));
  });
  const [extraNotes, setExtraNotes] = useState("");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedBlueprint, setSubmittedBlueprint] = useState<ProjectBlueprint | null>(null);
  const [hasTrackedStart, setHasTrackedStart] = useState(false);

  const questions = useMemo(() => getQuestionsForDomain(domain), [domain]);
  const selectedTopic = useMemo(
    () => QUICK_TOPICS.find((t) => t.id === selectedTopicId) || QUICK_TOPICS[0],
    [selectedTopicId]
  );

  // Respect ?service= prefill from service/blog links
  useEffect(() => {
    let rafId: number | undefined;
    try {
      const params = new URLSearchParams(window.location.search);
      const svcParam = (params.get("service") || "").trim().toLowerCase();
      if (!svcParam) return;
      const match = QUICK_TOPICS.find(
        (t) =>
          t.id.toLowerCase() === svcParam ||
          t.label.toLowerCase().includes(svcParam) ||
          t.serviceValue.toLowerCase().includes(svcParam)
      );
      if (match) {
        rafId = window.requestAnimationFrame(() => {
          setSelectedTopicId(match.id);
          setRequirementInput(match.prompt);
          setDomain(match.domain);
          const qs = getQuestionsForDomain(match.domain);
          setAnswers(Object.fromEntries(qs.map((q) => [q.id, q.options[0]])));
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
    pushDataLayer({
      event: "form_start",
      form_name: "contact_discovery_2step",
      page_path: window.location.pathname,
      city: "",
      service: selectedTopic.serviceValue
    });
  };

  const handleSelectTopic = (topic: QuickTopic) => {
    trackFormStart();
    setSelectedTopicId(topic.id);
    setRequirementInput(topic.prompt);
    setInputError(null);
  };

  const handleContinueToStep2 = () => {
    trackFormStart();
    const cleaned = requirementInput.trim();
    if (cleaned.length < 5) {
      setInputError("Please select an option or briefly describe what you need.");
      return;
    }
    setInputError(null);
    const detected =
      cleaned === selectedTopic.prompt
        ? selectedTopic.domain
        : detectProjectDomain(cleaned);
    const nextQs = getQuestionsForDomain(detected);
    setDomain(detected);
    setAnswers((prev) => {
      const next: Record<string, string> = {};
      for (const q of nextQs) {
        next[q.id] = prev[q.id] && q.options.includes(prev[q.id]) ? prev[q.id] : q.options[0];
      }
      return next;
    });
    setStep(2);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot) return;
    setIsSubmitting(true);
    setSubmitError(null);

    const blueprint = generateProjectBlueprint(requirementInput, domain, answers, extraNotes);
    const details = formatBlueprintDetails(
      requirementInput,
      blueprint,
      questions,
      answers,
      extraNotes
    );

    try {
      const pageSource = getPageSourceMetadata();
      const res = await fetch("/api/contact/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          company: company.trim() || undefined,
          phone: phone.trim() || undefined,
          service: blueprint.mappedService,
          techStack: blueprint.formTechTags,
          architectureFocus: blueprint.architecturePriorities,
          platform: blueprint.platformLabel,
          timeline: blueprint.preliminaryTimeline.replace(" (Preliminary)", ""),
          details,
          engagementModel: "Focused Delivery Sprint",
          ...pageSource,
          honeypot
        })
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(
          data.error ||
            "Unable to send inquiry right now. Please email cloudconsultancy.ad@gmail.com directly."
        );
      }

      setSubmittedBlueprint(blueprint);
      pushDataLayer({
        event: "form_submit",
        form_name: "contact_discovery_2step",
        page_path: window.location.pathname,
        city: "",
        service: blueprint.mappedService,
        service_selected: blueprint.mappedService
      });
      pushDataLayer({
        event: "form_submission_success",
        form_name: "contact_discovery_2step",
        page_path: window.location.pathname,
        city: "",
        service: blueprint.mappedService,
        service_selected: blueprint.mappedService
      });
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : "Unable to transmit brief. You can still email us directly.";
      setSubmitError(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const emailBriefHref = useMemo(() => {
    const subject = `Project Inquiry: ${selectedTopic.serviceValue} - ${name || "Client"}`;
    const body = `Hi Cloud Consultancy Team,\n\nRequirement:\n${requirementInput}\n\nName: ${name}\nCompany: ${company}\nPhone: ${phone}\n`;
    return `mailto:cloudconsultancy.ad@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }, [selectedTopic, requirementInput, name, company, phone]);

  const handleReset = () => {
    setSubmittedBlueprint(null);
    setStep(1);
    setExtraNotes("");
    setSubmitError(null);
  };

  // =========================================================================
  // POST-SUBMIT SCREEN: PERSONALIZED CONFIRMATION + TAILORED BLUEPRINT
  // =========================================================================
  if (submittedBlueprint) {
    return (
      <div className="bg-white border border-[#86EFAC] rounded-[12px] p-6 sm:p-8 shadow-sm font-sans space-y-6">
        <div className="bg-[#F0FDF4] border border-[#BBF7D0] rounded-[10px] p-5 flex items-start space-x-3.5">
          <div className="w-10 h-10 rounded-full bg-[#16A34A] text-white flex items-center justify-center shrink-0">
            <Check className="w-5 h-5 stroke-[3]" />
          </div>
          <div>
            <h3 className="text-lg sm:text-xl font-serif font-medium text-[#14532D]">
              Thank you, {name || "there"} — your project brief is with our senior team!
            </h3>
            <p className="text-xs sm:text-sm text-[#166534] mt-1 leading-relaxed">
              We&apos;ve sent your requirements to our architects and will reply to{" "}
              <strong className="font-semibold">{email}</strong> within 1 business day. Here is a preliminary recommendation based on your answers:
            </p>
          </div>
        </div>

        <div className="bg-[#F8FAFC] border border-[#CBD5E1] rounded-[10px] p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3">
            <div>
              <div className="inline-flex items-center space-x-1.5 text-[11px] font-mono uppercase tracking-wider text-[#2563EB] font-semibold">
                <FileText className="w-3.5 h-3.5" />
                <span>Preliminary Recommendation</span>
              </div>
              <h4 className="font-serif text-lg sm:text-xl font-medium text-[#0F172A] mt-0.5">
                {submittedBlueprint.projectTitle}
              </h4>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="px-2.5 py-1 rounded-[4px] bg-white border border-[#CBD5E1] text-[11px] font-mono text-[#0F172A]">
                Complexity: {submittedBlueprint.estimatedComplexity}
              </span>
              <span className="px-2.5 py-1 rounded-[4px] bg-[#EFF6FF] border border-[#BFDBFE] text-[11px] font-mono text-[#1D4ED8] font-medium">
                {submittedBlueprint.preliminaryTimeline}
              </span>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-[#334155] leading-relaxed">
            {submittedBlueprint.recommendedSolution}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
            <div className="p-3 rounded-[6px] bg-white border border-[#E2E8F0]">
              <span className="text-[10px] font-mono text-[#64748B] uppercase block">Frontend</span>
              <span className="font-medium text-[#0F172A]">{submittedBlueprint.techStack.frontend}</span>
            </div>
            <div className="p-3 rounded-[6px] bg-white border border-[#E2E8F0]">
              <span className="text-[10px] font-mono text-[#64748B] uppercase block">Backend</span>
              <span className="font-medium text-[#0F172A]">{submittedBlueprint.techStack.backend}</span>
            </div>
            <div className="p-3 rounded-[6px] bg-white border border-[#E2E8F0]">
              <span className="text-[10px] font-mono text-[#64748B] uppercase block">Database</span>
              <span className="font-medium text-[#0F172A]">{submittedBlueprint.techStack.database}</span>
            </div>
            <div className="p-3 rounded-[6px] bg-white border border-[#E2E8F0]">
              <span className="text-[10px] font-mono text-[#64748B] uppercase block">Infrastructure</span>
              <span className="font-medium text-[#0F172A]">{submittedBlueprint.techStack.infrastructure}</span>
            </div>
          </div>

          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#0F172A] font-semibold block mb-2">
              Suggested Key Modules
            </span>
            <div className="flex flex-wrap gap-1.5">
              {submittedBlueprint.keyModules.map((mod) => (
                <span
                  key={mod}
                  className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full bg-white border border-[#CBD5E1] text-[11px] text-[#334155]"
                >
                  <Check className="w-3 h-3 text-[#2563EB]" />
                  <span>{mod}</span>
                </span>
              ))}
            </div>
          </div>

          <p className="text-[11px] text-[#64748B] pt-2 border-t border-[#E2E8F0]">
            {submittedBlueprint.disclaimer}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleReset}
            className="text-xs font-medium text-[#475569] hover:text-[#0F172A] underline cursor-pointer"
          >
            Submit another project inquiry
          </button>
          <Link
            href="/portfolio/"
            className="px-4 py-2 rounded-[6px] bg-[#0F172A] hover:bg-[#1E293B] text-white text-xs font-semibold inline-flex items-center space-x-1.5 transition-colors"
          >
            <span>Explore Case Studies</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    );
  }

  // =========================================================================
  // SIMPLE 2-STEP ADAPTIVE CONTACT FORM
  // =========================================================================
  return (
    <div className="bg-white border border-[#E2E8F0] rounded-[12px] p-6 sm:p-8 shadow-sm relative font-sans">
      {/* Header */}
      <div className="mb-6 pb-5 border-b border-[#E2E8F0]">
        <div className="inline-flex items-center space-x-1.5 text-[11px] font-mono uppercase tracking-wider text-[#2563EB] font-semibold mb-1.5">
          <Sparkles className="w-3.5 h-3.5" />
          <span>2-Step Guided Scoping</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-serif font-medium text-[#0F172A]">{title}</h3>
        <p className="text-xs sm:text-sm text-[#475569] mt-1 leading-relaxed">{subtitle}</p>
      </div>

      {/* Simple 2-Step Indicator */}
      <div className="mb-7" aria-live="polite">
        <div className="flex items-center justify-between text-xs font-mono uppercase tracking-wider text-[#64748B] mb-2">
          <span className="font-semibold text-[#0F172A]">Step {step} of 2</span>
          <span className="text-[#2563EB] font-semibold">
            · {step === 1 ? "What You Need" : `${getDomainLabel(domain)} Details & Contact`}
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2" role="progressbar" aria-valuenow={step} aria-valuemin={1} aria-valuemax={2}>
          <div className="h-1.5 rounded-full bg-[#2563EB]" />
          <div className={`h-1.5 rounded-full transition-all duration-300 ${step === 2 ? "bg-[#2563EB]" : "bg-[#E2E8F0]"}`} />
        </div>
      </div>

      {/* STEP 1: SIMPLE REQUIREMENT INPUT */}
      {step === 1 && (
        <div className="space-y-5">
          <div>
            <span className="text-xs font-medium text-[#0F172A] block mb-2">
              1. Pick a starting area or type your requirement below:
            </span>
            <div className="flex flex-wrap gap-2 mb-4">
              {QUICK_TOPICS.map((topic) => {
                const active = selectedTopicId === topic.id;
                return (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => handleSelectTopic(topic)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                      active
                        ? "bg-[#0F172A] text-white border border-[#0F172A] shadow-xs"
                        : "bg-[#F8FAFC] text-[#475569] border border-[#CBD5E1] hover:border-[#2563EB]/60 hover:text-[#0F172A]"
                    }`}
                  >
                    {topic.label}
                  </button>
                );
              })}
            </div>

            <label htmlFor="simple-requirement-input" className="block text-xs font-medium text-[#0F172A] mb-1.5">
              What would you like to build or improve? *
            </label>
            <textarea
              id="simple-requirement-input"
              rows={3}
              value={requirementInput}
              onFocus={trackFormStart}
              onChange={(e) => {
                setRequirementInput(e.target.value);
                if (inputError) setInputError(null);
              }}
              placeholder="e.g. I want to build a fast website for my business, or migrate to AWS..."
              className="w-full px-3.5 py-3 rounded-[8px] border border-[#CBD5E1] bg-white text-xs sm:text-sm text-[#0F172A] placeholder-[#94A3B8] focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] leading-relaxed"
            />
            {inputError && (
              <div className="mt-2 flex items-center space-x-1.5 text-xs text-[#DC2626]">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{inputError}</span>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between pt-2">
            <span className="text-[11px] text-[#64748B]">
              Next step adapts to your selection automatically.
            </span>
            <button
              type="button"
              onClick={handleContinueToStep2}
              className="cursor-pointer px-6 py-3 rounded-[8px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold inline-flex items-center space-x-2 shadow-sm shadow-[#2563EB]/20 hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 transition-all"
            >
              <span>Continue</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 2: TAILORED QUESTIONS BASED ON STEP 1 + CONTACT DETAILS + SUBMIT */}
      {step === 2 && (
        <form onSubmit={handleSubmit} onFocus={trackFormStart} className="space-y-6">
          <div className="p-3 rounded-[8px] bg-[#EFF6FF] border border-[#BFDBFE] flex items-center justify-between text-xs">
            <span className="text-[#1E3A8A]">
              Tailored for: <strong className="font-semibold">{getDomainLabel(domain)}</strong>
            </span>
            <button
              type="button"
              onClick={() => setStep(1)}
              className="text-[#2563EB] font-semibold hover:underline cursor-pointer"
            >
              Change
            </button>
          </div>

          {/* Adaptive Questions */}
          <div className="space-y-4">
            {questions.map((q, idx) => (
              <div key={q.id} className="p-4 rounded-[8px] bg-[#F8FAFC] border border-[#E2E8F0] space-y-2.5">
                <div className="text-xs sm:text-sm font-semibold text-[#0F172A]">
                  {idx + 1}. {q.question}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {q.options.map((opt) => {
                    const selected = answers[q.id] === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt }))}
                        className={`px-3 py-2 rounded-[6px] text-left text-xs border transition-all flex items-center justify-between cursor-pointer ${
                          selected
                            ? "bg-white border-[#2563EB] text-[#1D4ED8] font-semibold shadow-2xs ring-1 ring-[#2563EB]/20"
                            : "bg-white border-[#CBD5E1] text-[#475569] hover:border-[#94A3B8] hover:text-[#0F172A]"
                        }`}
                      >
                        <span>{opt}</span>
                        {selected && <Check className="w-3.5 h-3.5 text-[#2563EB] shrink-0 ml-2" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}

            <div>
              <label htmlFor="simple-extra-notes" className="block text-xs font-medium text-[#0F172A] mb-1">
                Additional Notes or Website URL (Optional)
              </label>
              <input
                id="simple-extra-notes"
                type="text"
                value={extraNotes}
                onChange={(e) => setExtraNotes(e.target.value)}
                placeholder="e.g. Existing URL, timeline, or integrations"
                className="w-full px-3.5 py-2.5 rounded-[6px] border border-[#CBD5E1] text-xs text-[#0F172A] focus:outline-none focus:border-[#2563EB]"
              />
            </div>
          </div>

          {/* Simple Contact Fields */}
          <div className="pt-5 border-t border-[#E2E8F0] space-y-3.5">
            <div className="text-xs font-mono uppercase tracking-wider text-[#0F172A] font-semibold">
              Where should we send your custom recommendation?
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label htmlFor="simple-lead-name" className="block text-xs font-medium text-[#0F172A] mb-1">
                  Full Name *
                </label>
                <input
                  id="simple-lead-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Sarah Jenkins"
                  className="w-full px-3.5 py-2.5 rounded-[6px] border border-[#CBD5E1] text-xs text-[#0F172A] focus:outline-none focus:border-[#2563EB]"
                />
              </div>
              <div>
                <label htmlFor="simple-lead-email" className="block text-xs font-medium text-[#0F172A] mb-1">
                  Business Email *
                </label>
                <input
                  id="simple-lead-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="sarah@company.com"
                  className="w-full px-3.5 py-2.5 rounded-[6px] border border-[#CBD5E1] text-xs text-[#0F172A] focus:outline-none focus:border-[#2563EB]"
                />
              </div>
              <div>
                <label htmlFor="simple-lead-company" className="block text-xs font-medium text-[#0F172A] mb-1">
                  Company Name (Optional)
                </label>
                <input
                  id="simple-lead-company"
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="e.g. Acme Corp"
                  className="w-full px-3.5 py-2.5 rounded-[6px] border border-[#CBD5E1] text-xs text-[#0F172A] focus:outline-none focus:border-[#2563EB]"
                />
              </div>
              <div>
                <label htmlFor="simple-lead-phone" className="block text-xs font-medium text-[#0F172A] mb-1">
                  Phone Number (Optional)
                </label>
                <input
                  id="simple-lead-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 (555) 000-0000"
                  className="w-full px-3.5 py-2.5 rounded-[6px] border border-[#CBD5E1] text-xs text-[#0F172A] focus:outline-none focus:border-[#2563EB]"
                />
              </div>
            </div>
          </div>

          {/* Anti-spam honeypot */}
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

          {submitError && (
            <div className="p-3 rounded-[6px] bg-[#FEF2F2] border border-[#FECACA] text-xs text-[#991B1B] flex items-start space-x-2">
              <AlertCircle className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" />
              <div className="flex-1">
                <p>{submitError}</p>
                <a href={emailBriefHref} className="inline-block mt-1 font-semibold text-[#2563EB] underline">
                  Send brief directly via email →
                </a>
              </div>
            </div>
          )}

          <div className="pt-4 border-t border-[#E2E8F0] flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="cursor-pointer px-4 py-2.5 text-xs font-medium text-[#475569] hover:text-[#0F172A] border border-[#CBD5E1] rounded-[6px] flex items-center space-x-1.5 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back</span>
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              className="cursor-pointer px-6 py-3 rounded-[8px] bg-[#2563EB] hover:bg-[#1D4ED8] disabled:bg-[#93C5FD] text-white text-xs font-semibold inline-flex items-center space-x-2 shadow-sm shadow-[#2563EB]/20 hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 transition-all"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Submitting...</span>
                </>
              ) : (
                <>
                  <span>Submit &amp; Get Recommendation</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

function ServerFallbackForm({
  title = "Tell Us What You Need",
  subtitle = "Start with what you are building, share your contact details, and our senior engineers will reply within 1 business day."
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <div className="bg-white border border-[#E2E8F0] rounded-[12px] p-6 sm:p-8 shadow-sm relative font-sans">
      <div className="mb-6 pb-6 border-b border-[#E2E8F0]">
        <div className="text-xs font-mono uppercase tracking-wider text-[#2563EB] font-semibold mb-1">
          2-Step Guided Scoping
        </div>
        <h3 className="text-xl sm:text-2xl font-serif font-medium text-[#0F172A]">{title}</h3>
        <p className="text-xs sm:text-sm text-[#475569] mt-1">{subtitle}</p>
      </div>

      <form action="/api/contact" method="POST" className="space-y-4">
        <div>
          <label htmlFor="fallback-name" className="block text-xs font-medium text-[#0F172A] mb-1">
            Full Name *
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
            Business Email *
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
            Primary Area
          </label>
          <select
            id="fallback-tech-stack"
            name="techStack"
            defaultValue="Next.js / React"
            className="w-full px-3.5 py-2.5 rounded-[6px] border border-[#CBD5E1] text-xs text-[#0F172A] bg-white focus:outline-none focus:border-[#2563EB]"
          >
            <option value="Next.js / React">Website Development (Next.js / React)</option>
            <option value="Shopify / OS 2.0 / Hydrogen">Shopify / BigCommerce Storefront</option>
            <option value="Salesforce (Apex / LWC)">Salesforce CRM / Custom CRM</option>
            <option value="Flutter / React Native / Native Mobile">Mobile Apps (iOS / Android)</option>
            <option value="AWS / GCP / Terraform">Cloud Architecture &amp; DevOps</option>
            <option value="Website & App Maintenance / SLA Support">Website &amp; App Maintenance / SLA Support</option>
          </select>
        </div>

        <div>
          <label htmlFor="fallback-details" className="block text-xs font-medium text-[#0F172A] mb-1">
            Project Requirements *
          </label>
          <textarea
            id="fallback-details"
            name="details"
            rows={4}
            required
            className="w-full px-3.5 py-2.5 rounded-[6px] border border-[#CBD5E1] text-xs text-[#0F172A] focus:outline-none focus:border-[#2563EB]"
            placeholder="Describe what you want to build or improve..."
          />
        </div>

        <div style={{ display: "none" }} aria-hidden="true">
          <input type="text" name="honeypot" tabIndex={-1} autoComplete="off" />
        </div>

        <button
          type="submit"
          className="cursor-pointer w-full px-6 py-3.5 rounded-[8px] bg-[#2563EB] text-white font-semibold text-xs hover:bg-[#1D4ED8] transition-all shadow-sm shadow-[#2563EB]/20 hover:shadow-md hover:-translate-y-0.5 active:translate-y-0"
        >
          Submit &amp; Get Recommendation
        </button>
      </form>
    </div>
  );
}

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
