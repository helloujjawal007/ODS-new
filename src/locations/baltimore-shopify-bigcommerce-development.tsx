import type { Metadata } from "next";
import CityServicePage from "@/components/locations/CityServicePage";
import { buildCityServiceMetadata } from "@/lib/city-services-data";

export const metadata: Metadata = buildCityServiceMetadata(
  "maryland",
  "baltimore",
  "shopify-bigcommerce-development"
);

export default function Page() {
  return (
    <CityServicePage
      stateSlug="maryland"
      citySlug="baltimore"
      serviceSlug="shopify-bigcommerce-development"
      extraSection={{
        eyebrow: "Mid-Atlantic B2B Wholesale & DTC Commerce",
        heading: "Baltimore BigCommerce & Shopify Storefronts Built for Speed",
        paragraphs: [
          "Baltimore manufacturers, specialty apparel brands, and regional distributors outgrow slow commercial themes and fragile WooCommerce installs when managing multi-warehouse inventory, B2B tiered pricing, and seasonal promotion spikes.",
          "Our commerce engineers build custom BigCommerce Multi-Storefront (MSF) and Shopify OS 2.0 themes engineered for sub-second mobile page loads, clean Theme App Extensions, and real-time NetSuite/ERP catalog synchronization."
        ],
        bullets: [
          {
            title: "BigCommerce MSF & B2B Buyer Portals",
            detail:
              "Custom Catalyst/Stencil storefronts supporting customer-group price lists, purchase orders, and ERP inventory feeds."
          },
          {
            title: "Shopify OS 2.0 & Checkout Extensibility",
            detail:
              "Bespoke Liquid sections and sandboxed Checkout UI extensions replacing bloated third-party storefront scripts."
          },
          {
            title: "Zero-Downtime Migrations & 301 SEO Safety",
            detail:
              "Full customer, order, and variant migration paired with verified 301 redirect maps so search equity transfers cleanly."
          }
        ]
      }}
      extraFaqs={[
        {
          question: "Do you build custom BigCommerce storefronts and ERP integrations for Baltimore B2B distributors?",
          answer:
            "Yes. We develop BigCommerce Stencil and headless storefronts with automated warehouse stock sync, customer-tier pricing, and ERP order webhooks."
        },
        {
          question: "How fast do custom Baltimore Shopify and BigCommerce storefronts load on mobile?",
          answer:
            "By removing unused theme scripts and optimizing critical assets, our builds target under 1.2s Largest Contentful Paint and < 0.05 Cumulative Layout Shift."
        }
      ]}
      extraLinks={[
        {
          label: "UX Design Agency in Baltimore",
          sublabel: "Product UI/UX & Figma token systems",
          href: "/locations/maryland/baltimore/ui-ux-design/"
        },
        {
          label: "Maryland IT Consulting & Cloud Hub",
          sublabel: "Baltimore, Gaithersburg & Construction IT",
          href: "/locations/maryland/"
        },
        {
          label: "Shopify Development Company in Phoenix",
          sublabel: "B2B Shopify & OS 2.0 storefronts",
          href: "/locations/arizona/phoenix/shopify-bigcommerce-development/"
        }
      ]}
      extraRelatedReading={[
        {
          slug: "shopify-vs-bigcommerce-b2b-ecommerce",
          anchor: "Evaluating Shopify vs. BigCommerce B2B TCO & Migration Risks"
        }
      ]}
    />
  );
}
