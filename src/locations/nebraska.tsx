import { notFound } from "next/navigation";
import { getLocationBySlug } from "@/lib/locations-data";
import LocationDetailPage, { buildLocationMetadata } from "@/components/locations/LocationDetailPage";

const SLUG = "nebraska";

export function generateMetadata() {
  return buildLocationMetadata(SLUG);
}

export default function Page() {
  const location = getLocationBySlug(SLUG);
  if (!location) notFound();
  return (
    <LocationDetailPage
      location={location}
      extraSection={{
        eyebrow: "Nebraska Consulting Engineering & Systems Modernization",
        heading: "Consulting Engineer in Columbus, NE & Silicon Prairie",
        paragraphs: [
          "Manufacturers, agribusinesses, and regional enterprises in Columbus, NE alongside Omaha and Lincoln partners often need direct consulting engineering support to modernize legacy ERP bridges, .NET/PHP portals, and Azure/AWS cloud infrastructure without hiring full-time local overhead.",
          "Our Kolkata senior engineers work remotely with Central Time morning overlap, delivering containerized deployments, automated testing, and technical safeguards aligned with the Nebraska Data Privacy Act (NDPA)."
        ],
        pillars: [
          {
            title: "Industrial & Manufacturing Software in Columbus, NE",
            detail:
              "Custom internal operations portals, inventory telemetry dashboards, and EDI/ERP API bridges engineered in TypeScript and Next.js."
          },
          {
            title: "Legacy .NET & Database Cloud Migrations",
            detail:
              "Zero-downtime containerization on Azure, AWS, or GCP using Terraform Infrastructure as Code and GitHub Actions CI/CD."
          },
          {
            title: "Central Time Engineering Collaboration",
            detail:
              "Direct morning CT standups, Slack/Teams communication, Day 1 Git repository access, and full IP transfer upon final payment."
          }
        ]
      }}
      extraFaqs={[
        {
          q: "Do you work remotely as a consulting engineer for Columbus, NE businesses?",
          a: "Yes. Operating remotely from Kolkata with 4 to 5 hours of daily Central Time morning overlap, our senior engineers partner directly with Columbus, Omaha, and Lincoln teams on web portals, CRM/ERP integration, and cloud modernization."
        },
        {
          q: "How do you modernize legacy manufacturing and logistics portals in Nebraska?",
          a: "We audit database bottlenecks and monolithic endpoints first, then incrementally strangle legacy routes into modular Next.js services, Redis caching, and automated CI/CD pipelines without halting plant or dispatch operations."
        }
      ]}
      extraLinks={[
        {
          label: "Cloud Architecture & DevOps Engineering",
          sublabel: "Terraform IaC, Azure, AWS & CI/CD",
          href: "/services/cloud-devops/"
        },
        {
          label: "Kansas City Software & AgTech Practice",
          sublabel: "Neighboring Midwest CT engineering hub",
          href: "/locations/missouri/kansas-city/website-development/"
        },
        {
          label: "Request a Fixed-Scope Nebraska Quote",
          sublabel: "Reply within 1 business day",
          href: "/contact/"
        }
      ]}
    />
  );
}
