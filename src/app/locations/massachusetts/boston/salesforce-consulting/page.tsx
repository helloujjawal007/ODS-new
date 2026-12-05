import type { Metadata } from "next";
import CityServicePage from "@/components/locations/CityServicePage";
import { buildCityServiceMetadata } from "@/lib/city-services-data";

export const metadata: Metadata = buildCityServiceMetadata(
  "massachusetts",
  "boston",
  "salesforce-consulting"
);

export default function Page() {
  return (
    <CityServicePage
      stateSlug="massachusetts"
      citySlug="boston"
      serviceSlug="salesforce-consulting"
      extraSection={{
        eyebrow: "Back Bay, Cambridge & Route 128 CRM Engineering",
        heading: "Salesforce Consultants in Boston for SaaS & Biotech",
        paragraphs: [
          "Greater Boston life sciences firms, B2B SaaS startups, and institutional finance teams rely on complex Salesforce Sales Cloud, Service Cloud, and Health Cloud orgs that frequently slow down under unbulkified Apex triggers and legacy Visualforce screens.",
          "Our senior Salesforce engineers rebuild quoting flows into reactive Lightning Web Components (LWC), eliminate SOQL 101 governor limit exceptions, and stream CRM changes reliably to external warehouses and ERPs via Change Data Capture and Apache Kafka."
        ],
        bullets: [
          {
            title: "Governor-Safe Apex & LWC Refactoring",
            detail:
              "Eliminating CPU timeouts and replacing slow Visualforce layouts with modular Lightning Web Components."
          },
          {
            title: "CDC & Pub/Sub API Event Pipelines",
            detail:
              "Decoupled Change Data Capture and Kafka streaming patterns that keep Boston ERPs and customer portals in sync."
          },
          {
            title: "Eastern Time Sprint Delivery",
            detail:
              "Daily morning ET collaboration, sandbox SFDX Git workflows, and automated Apex test suites."
          }
        ]
      }}
      extraFaqs={[
        {
          question: "How do your Salesforce consultants in Boston handle Change Data Capture and Kafka integrations?",
          answer:
            "We subscribe to Salesforce CDC channels via the Pub/Sub API, persist Replay ID checkpoints in Redis or PostgreSQL for 72-hour outage recovery, and publish ordered RecordId events to Kafka without exhausting REST API caps."
        },
        {
          question: "Can you audit slow CPQ quoting and governor limit failures in an existing Boston org?",
          answer:
            "Yes. We profile Apex CPU time, SOQL query counts, and Flow recursion inside sandboxes before refactoring bottlenecks into bulkified services."
        }
      ]}
      extraLinks={[
        {
          label: "Salesforce CDC & Kafka Architecture Guide",
          sublabel: "Event-driven CRM engineering deep dive",
          href: "/blog/salesforce-platform-events-change-data-capture-kafka/"
        },
        {
          label: "Boston Plugins & MV3 Extensions",
          sublabel: "Browser extensions & webhook workflows",
          href: "/locations/massachusetts/boston/plugins-extensions-development/"
        },
        {
          label: "Salesforce Consultants in Nashville",
          sublabel: "Southeast healthcare & logistics CRM hub",
          href: "/locations/tennessee/nashville/salesforce-consulting/"
        }
      ]}
    />
  );
}
