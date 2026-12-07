import { ExternalLink as ExternalLinkIcon, BookOpen } from "lucide-react";
import ExternalLink from "@/components/seo/ExternalLink";
import type { ExternalReference } from "@/lib/external-links";

interface AuthorityReferencesProps {
  title?: string;
  subtitle?: string;
  references: ExternalReference[];
  compact?: boolean;
}

export default function AuthorityReferences({
  title = "Official Standards & Primary Documentation",
  subtitle = "Primary technical specifications and documentation referenced by our engineering teams.",
  references,
  compact = false
}: AuthorityReferencesProps) {
  if (!references || references.length === 0) return null;

  return (
    <section
      className={
        compact
          ? "my-10 bg-[#F8FAFC] border border-[#E2E8F0] rounded-[10px] p-5 sm:p-6"
          : "py-14 border-t border-[#E2E8F0] bg-[#F8FAFC]"
      }
    >
      <div className={compact ? "" : "w-full lg:max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"}>
        <div className="mb-6">
          <div className="inline-flex items-center space-x-1.5 text-xs font-mono uppercase tracking-wider text-[#2563EB] font-semibold mb-1.5">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Technical Citations</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-serif font-normal text-[#0F172A]">
            {title}
          </h2>
          {subtitle && (
            <p className="w-full text-xs sm:text-sm text-[#475569] mt-1 leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>

        <div
          className={`grid grid-cols-1 gap-4 ${
            references.length === 2
              ? "md:grid-cols-2"
              : references.length >= 3
              ? "md:grid-cols-3"
              : ""
          }`}
        >
          {references.map((refItem) => (
            <ExternalLink
              key={refItem.href}
              href={refItem.href}
              policy="dofollow"
              className="group bg-white border border-[#E2E8F0] hover:border-[#2563EB] rounded-[8px] p-4 shadow-2xs transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#64748B]">
                    {refItem.source}
                  </span>
                  <ExternalLinkIcon className="w-3.5 h-3.5 text-[#94A3B8] group-hover:text-[#2563EB] shrink-0" />
                </div>
                <h3 className="font-serif text-sm font-medium text-[#0F172A] group-hover:text-[#2563EB] transition-colors">
                  {refItem.label}
                </h3>
                <p className="text-xs text-[#475569] mt-1 leading-relaxed">
                  {refItem.description}
                </p>
              </div>
              <span className="mt-3 pt-2 border-t border-[#F1F5F9] text-[11px] font-mono text-[#2563EB] truncate block">
                {refItem.href.replace(/^https?:\/\//, "")}
              </span>
            </ExternalLink>
          ))}
        </div>
      </div>
    </section>
  );
}
