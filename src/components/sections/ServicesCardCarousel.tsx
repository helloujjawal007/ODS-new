"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  ArrowRight, 
  ChevronLeft, 
  ChevronRight, 
  Check, 
  Code2, 
  ShoppingBag, 
  TrendingUp, 
  Smartphone, 
  Palette, 
  Puzzle,
  LucideIcon
} from "lucide-react";

const SERVICE_ICONS: Record<string, LucideIcon> = {
  "website-development": Code2,
  "shopify-bigcommerce-development": ShoppingBag,
  "seo": TrendingUp,
  "ios-app-development": Smartphone,
  "android-app-development": Smartphone,
  "cross-platform-app-development": Smartphone,
  "ui-ux-design": Palette,
  "plugins-extensions-development": Puzzle
};

export interface ServiceCarouselCardItem {
  slug: string;
  shortTitle?: string;
  title: string;
  tagline: string;
  category: string;
  heroImage: string;
  deliverables: { title: string }[];
  techStack: { name: string }[];
}

interface ServicesCardCarouselProps {
  services: ServiceCarouselCardItem[];
}

export default function ServicesCardCarousel({ services }: ServicesCardCarouselProps) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const categories = [
    "All",
    "Engineering",
    "E-Commerce",
    "Mobile",
    "SEO & Growth"
  ];

  const filteredServices = services.filter((s) => {
    if (selectedCategory === "All") return true;
    if (selectedCategory === "Engineering") return s.category === "Engineering" && !s.slug.includes("app");
    if (selectedCategory === "E-Commerce") return s.category === "E-Commerce";
    if (selectedCategory === "Mobile") return s.slug.includes("app");
    if (selectedCategory === "SEO & Growth") return s.category === "SEO & Performance" || s.slug === "seo";
    return true;
  });

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === "left" ? -400 : 400;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <section className="py-20 border-b border-[#E2E8F0] bg-white">
      <div className="w-full lg:max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div className="flex-1 min-w-0 w-full">
            <span className="text-xs font-mono uppercase tracking-wider text-[#2563EB] font-semibold block mb-2">
              Capabilities &amp; Disciplines
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-normal text-[#0F172A] tracking-tight">
              Services &amp; Technical Solutions
            </h2>
            <p className="w-full text-[#475569] text-sm mt-2 leading-relaxed">
              Every project is architected and shipped by senior software engineers. Fixed scopes, measurable milestones, and transparent proposals.
            </p>
          </div>

          <div className="flex items-center space-x-3">
            <Link
              href="/contact/"
              className="text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8] hover:underline inline-flex items-center space-x-1 mr-2"
            >
              <span>Tell us about your project</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>

            {/* The single, official carousel scroll navigation controls */}
            <div className="flex items-center space-x-1.5">
              <button
                type="button"
                onClick={() => scroll("left")}
                className="p-2 rounded-[6px] border border-[#CBD5E1] hover:border-[#2563EB] hover:bg-[#EFF6FF] text-[#0F172A] hover:text-[#2563EB] transition-colors focus:outline-none"
                aria-label="Scroll services left"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scroll("right")}
                className="p-2 rounded-[6px] border border-[#CBD5E1] hover:border-[#2563EB] hover:bg-[#EFF6FF] text-[#0F172A] hover:text-[#2563EB] transition-colors focus:outline-none"
                aria-label="Scroll services right"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                selectedCategory === cat
                  ? "bg-[#0F172A] text-white border border-[#0F172A] shadow-xs"
                  : "bg-white text-[#475569] hover:text-[#0F172A] border border-[#CBD5E1] hover:border-[#2563EB]/50 hover:bg-[#F8FAFC]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Horizontal Scrollable Carousel */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="hidden lg:block pointer-events-none absolute right-0 top-0 bottom-4 w-12 bg-gradient-to-l from-white/90 to-transparent z-10"
          />
          <div
            ref={scrollContainerRef}
            className="flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4 pt-1 -mx-4 sm:mx-0 px-4 sm:px-0"
            style={{ scrollbarWidth: "thin" }}
          >
            {filteredServices.map((s) => {
              const Icon = SERVICE_ICONS[s.slug] || Code2;
              return (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}/`}
                  aria-label={`Explore ${s.title} architecture & scope`}
                  className="service-carousel-card card-elevated w-[310px] sm:w-[350px] md:w-[370px] shrink-0 snap-start bg-white border border-[#E2E8F0] rounded-[10px] overflow-hidden flex flex-col justify-between shadow-sm hover:border-[#2563EB] cursor-pointer group"
                >
                  {/* Visual Top Preview */}
                  <div>
                    <div className="relative aspect-[16/10] bg-[#F1F5F9] overflow-hidden">
                      <Image
                        src={s.heroImage}
                        alt={`${s.title} engineering capability`}
                        width={740}
                        height={463}
                        sizes="(max-width: 768px) 310px, 370px"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />

                      <div className="absolute top-2.5 right-2.5 z-10 bg-[#0F172A]/85 backdrop-blur-xs text-white px-2 py-0.5 rounded-[4px] text-[10px] font-mono uppercase font-medium">
                        {s.category}
                      </div>

                      <div className="absolute bottom-3 right-3 p-2 rounded-[8px] bg-white/95 backdrop-blur-xs border border-[#E2E8F0] text-[#2563EB] shadow-xs group-hover:bg-[#2563EB] group-hover:text-white group-hover:border-[#2563EB] transition-colors">
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>

                  {/* Card Content */}
                  <div className="p-5">
                    <h3 className="font-serif text-lg font-medium text-[#0F172A] mb-2 leading-snug group-hover:text-[#2563EB] transition-colors">
                      {s.title}
                    </h3>
                    <p className="text-xs text-[#475569] leading-relaxed line-clamp-2 mb-4">
                      {s.tagline}
                    </p>

                    {/* Key Technical Deliverables */}
                    <div className="space-y-1.5 mb-4 text-xs text-[#475569]">
                      {s.deliverables.slice(0, 2).map((del, idx) => (
                        <div key={idx} className="flex items-start space-x-2">
                          <Check className="w-3.5 h-3.5 text-[#2563EB] shrink-0 mt-0.5" />
                          <span className="line-clamp-1">{del.title}</span>
                        </div>
                      ))}
                    </div>

                    {/* Tech Stack Chips */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {s.techStack.slice(0, 3).map((tech, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 rounded-[4px] bg-[#F1F5F9] text-[#0F172A] border border-[#E2E8F0] text-[10px] font-mono"
                        >
                          {tech.name}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Footer - Navigates directly to dedicated service discipline */}
                <div className="p-5 pt-0">
                  <span className="w-full py-2.5 px-4 rounded-[6px] bg-[#F8FAFC] border border-[#CBD5E1] text-[#0F172A] text-xs font-semibold flex items-center justify-between transition-all group-hover:bg-[#EFF6FF] group-hover:border-[#BFDBFE] group-hover:text-[#2563EB]">
                    <span>Explore Architecture &amp; Scope</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Bottom Summary Bar */}
      <div className="flex items-center justify-between mt-4 pt-3 border-t border-[#F1F5F9] text-xs text-[#64748B]">
        <div className="flex items-center space-x-2">
          <span className="w-2 h-2 rounded-full bg-[#2563EB]" />
          <span className="font-mono text-[11px]">
            Showing {filteredServices.length} {filteredServices.length === 1 ? "discipline" : "disciplines"}
          </span>
        </div>
      </div>
    </div>
  </section>
);
}
