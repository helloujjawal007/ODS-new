import { Metadata } from "next";
import SalesforcePage from "@/components/salesforce/SalesforceClientPage";
import RelatedReading from "@/components/seo/RelatedReading";
import { buildMetadata } from "@/lib/seo-config";

export const metadata: Metadata = buildMetadata({
  title: "Salesforce Consulting & Fixed-Scope CRM",
  description:
    "Get a fixed-scope Salesforce proposal within 1 business day. Senior architects deliver custom LWC, Apex, and MuleSoft integrations on schedule.",
  path: "/salesforce/",
  image: "/images/service_salesforce_support.webp"
});

export default function SalesforceRoutePage() {
  return (
    <>
      <SalesforcePage />
      <div className="w-full lg:max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <RelatedReading pagePath="/salesforce/" />
      </div>
    </>
  );
}
