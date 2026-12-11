import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calendar, CheckCircle2, Clock, ShieldCheck } from "lucide-react";
import { buildMetadata } from "@/lib/seo-config";
import Breadcrumbs from "@/components/seo/Breadcrumbs";

export const metadata: Metadata = {
  ...buildMetadata({
    title: "Inquiry Received",
    description:
      "Your project scope has been received by Cloud Consultancy. Our senior architects reply within 1 business day.",
    path: "/contact/thank-you/"
  }),
  robots: {
    index: false,
    follow: true
  }
};

export default function ContactThankYouPage() {
  return (
    <div className="py-10 bg-white text-[#0F172A] font-sans">
      <div className="w-full lg:max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Contact", href: "/contact/" },
            { label: "Thank You" }
          ]}
        />

        <section className="my-10 bg-[#F8FAFC] border border-[#CBD5E1] rounded-[12px] p-8 sm:p-12 text-center space-y-5 shadow-xs">
          <div className="w-14 h-14 rounded-full bg-[#EFF6FF] border border-[#BFDBFE] text-[#2563EB] flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white border border-[#BFDBFE] text-xs font-mono text-[#1D4ED8] font-medium">
            <Clock className="w-3.5 h-3.5" />
            <span>Inquiry Confirmed</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-serif font-normal text-[#0F172A]">
            Thank You — Your Scope Is With Our Senior Architects
          </h1>

          <p className="w-full text-sm sm:text-base text-[#475569] leading-relaxed">
            We&apos;ll reply within 1 business day with initial architecture notes, timeline estimates, and suggested next steps.
          </p>

          <div className="p-5 rounded-[8px] bg-white border border-[#E2E8F0] w-full space-y-2 text-xs text-[#475569]">
            <div className="flex items-center justify-center space-x-1.5 font-semibold text-[#0F172A]">
              <Calendar className="w-4 h-4 text-[#2563EB]" />
              <span>Direct Architecture Review Scheduling</span>
            </div>
            <p>Our senior architect will include direct calendar slots in your 1-business-day email reply.</p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2 text-xs text-[#334155]">
            <span className="inline-flex items-center space-x-1.5">
              <ShieldCheck className="w-4 h-4 text-[#2563EB]" />
              <span>Protected under mutual NDA</span>
            </span>
          </div>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/portfolio/"
              className="px-5 py-2.5 rounded-[6px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold inline-flex items-center space-x-1.5"
            >
              <span>Browse Case Studies</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/services/"
              className="px-5 py-2.5 rounded-[6px] bg-white border border-[#CBD5E1] hover:border-[#2563EB] text-[#0F172A] text-xs font-semibold"
            >
              Explore Services
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
