import Link from "next/link";
import { ArrowRight, Check, CheckCircle2, Clock, Flame, ShieldCheck } from "lucide-react";
import { FACTS } from "@/lib/site-metrics";

interface CtaSectionProps {
  title?: string;
  description?: string;
  primaryCtaText?: string;
  primaryCtaHref?: string;
  badgeText?: string;
}

export default function CtaSection({
  title = "Have a project in mind? Send us the details and we’ll reply within 1 business day.",
  description = "We engineer scalable cloud architecture, custom web platforms, and Salesforce CRM systems for growing companies and global enterprises.",
  primaryCtaText = "Tell us about your project",
  primaryCtaHref = "/contact/",
  badgeText = "Direct Engineering Engagement"
}: CtaSectionProps) {
  return (
    <section className="py-12 w-full">
      <div className="bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#0F172A] rounded-[16px] p-8 sm:p-14 text-white shadow-xl relative overflow-hidden border border-[#334155]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,0.22),transparent_55%)]"
        />
        <div className="w-full space-y-6 relative z-10">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#2563EB]/20 border border-[#3B82F6] text-xs font-mono text-[#93C5FD]">
            <Flame className="w-3.5 h-3.5 text-[#60A5FA]" />
            <span>{badgeText}</span>
          </div>

          <h2
            className="w-full text-2xl sm:text-4xl font-serif font-normal tracking-tight text-white !text-white leading-snug"
            style={{ color: "#FFFFFF" }}
          >
            {title}
          </h2>

          <p className="w-full text-xs sm:text-sm text-[#CBD5E1] leading-relaxed font-sans">
            {description}
          </p>

          {/* Trust Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2 text-xs text-[#E2E8F0] font-sans">
            <div className="p-3.5 rounded-[8px] bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 transition-colors flex items-start space-x-2">
              <Check className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
              <div>
                <strong className="block text-white font-medium">{FACTS.replySlaBadge}</strong>
                <span className="text-[11px] text-[#94A3B8]">Direct senior architect review</span>
              </div>
            </div>
            <div className="p-3.5 rounded-[8px] bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 transition-colors flex items-start space-x-2">
              <ShieldCheck className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
              <div>
                <strong className="block text-white font-medium">Strict Mutual NDA</strong>
                <span className="text-[11px] text-[#94A3B8]">100% IP confidentiality</span>
              </div>
            </div>
            <div className="p-3.5 rounded-[8px] bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 transition-colors flex items-start space-x-2">
              <CheckCircle2 className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
              <div>
                <strong className="block text-white font-medium">Full Code Ownership</strong>
                <span className="text-[11px] text-[#94A3B8]">No vendor lock-in</span>
              </div>
            </div>
            <div className="p-3.5 rounded-[8px] bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 transition-colors flex items-start space-x-2">
              <Clock className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
              <div>
                <strong className="block text-white font-medium">Fixed Sprint Billing</strong>
                <span className="text-[11px] text-[#94A3B8]">Predictable milestones</span>
              </div>
            </div>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-4">
            <Link
              href={primaryCtaHref}
              className="px-8 py-3.5 rounded-[8px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold flex items-center space-x-2 transition-all shadow-lg shadow-[#2563EB]/25 hover:-translate-y-0.5 active:translate-y-0 group"
            >
              <span>{primaryCtaText}</span>
              <ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/services/"
              className="px-6 py-3.5 rounded-[6px] bg-[#334155] hover:bg-[#475569] text-white text-xs font-semibold transition-colors flex items-center space-x-2"
            >
              <span>Explore All Engineering Practices</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </Link>
            <Link
              href="/process/"
              className="px-5 py-3.5 rounded-[6px] bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors flex items-center space-x-1.5"
            >
              <span>Sprint Process</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
