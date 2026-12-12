"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
export interface PortfolioCardSummary {
  id: string;
  slug: string;
  title: string;
  client: string;
  industry: string;
  category: string;
  summary: string;
  impactMetrics: { value: string; label: string }[];
  tags: string[];
  image: string;
}

interface PortfolioFilterListProps {
  projects: PortfolioCardSummary[];
}

export default function PortfolioFilterList({ projects }: PortfolioFilterListProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = [
    "All",
    "E-Commerce",
    "Web & SaaS",
    "Mobile Apps",
    "SEO & Growth",
    "CRM & Enterprise"
  ];

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <>
      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 mb-10 font-sans" role="group" aria-label="Filter case studies by category">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            aria-pressed={selectedCategory === cat}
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

      {/* Portfolio Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16 font-sans">
        {filteredProjects.map((project) => (
          <Link
            key={project.id}
            href={`/portfolio/${project.slug}/`}
            className="group card-elevated bg-white border border-[#E2E8F0] rounded-[10px] overflow-hidden flex flex-col justify-between shadow-sm hover:border-[#2563EB] cursor-pointer"
          >
            <div className="relative aspect-[16/10] bg-[#F1F5F9] overflow-hidden">
              <Image
                src={project.image}
                alt={`${project.client}: ${project.title}`}
                width={760}
                height={475}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 380px"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-xs border border-[#E2E8F0] px-2.5 py-0.5 rounded-[4px] text-[10px] font-mono uppercase font-medium text-[#0F172A] shadow-2xs">
                {project.industry}
              </div>
            </div>

            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <div className="text-[11px] font-mono text-[#64748B] mb-1">
                  {project.client} · {project.category}
                </div>
                <h2 className="font-serif text-lg font-medium text-[#0F172A] mb-2 leading-snug">
                  {project.title}
                </h2>
                <p className="text-xs text-[#475569] leading-relaxed mb-4">
                  {project.summary}
                </p>

                {/* Metrics */}
                <div className="grid grid-cols-2 gap-2 mb-4">
                  {project.impactMetrics.slice(0, 2).map((metric, idx) => (
                    <div key={idx} className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-[6px] p-2.5">
                      <div className="text-sm font-mono font-bold text-[#0F172A]">
                        {metric.value}
                      </div>
                      <div className="text-[10px] text-[#64748B] line-clamp-1">
                        {metric.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] font-mono px-2 py-0.5 rounded-[4px] bg-[#F1F5F9] text-[#0F172A] border border-[#E2E8F0]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <span className="w-full py-2.5 rounded-[6px] bg-[#F8FAFC] group-hover:bg-[#EFF6FF] text-[#0F172A] group-hover:text-[#2563EB] text-xs font-semibold border border-[#CBD5E1] group-hover:border-[#BFDBFE] flex items-center justify-center space-x-1.5 transition-all text-center">
                <span>Read case study</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
