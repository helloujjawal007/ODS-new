import JsonLd from "@/components/seo/JsonLd";
import FaqAccordion from "@/components/sections/FaqAccordion";
import { getFaqJsonLd } from "@/lib/seo-config";

export interface FaqEntry {
  question: string;
  answer: string;
}

interface FaqSectionProps {
  schemaId: string;
  faqs: FaqEntry[];
  title?: string;
  subtitle?: string;
}

export default function FaqSection({
  schemaId,
  faqs,
  title = "Frequently Asked Questions",
  subtitle
}: FaqSectionProps) {
  if (!faqs || faqs.length === 0) return null;

  return (
    <>
      <JsonLd id={schemaId} data={getFaqJsonLd(faqs)} />
      <FaqAccordion faqs={faqs} title={title} subtitle={subtitle} />
    </>
  );
}
