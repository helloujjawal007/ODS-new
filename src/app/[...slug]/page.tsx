import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ComponentType } from "react";
import AboutPage, { metadata as aboutMetadata } from "@/main-pages/aboutPage";
import AuthorsPage, { metadata as authorsMetadata } from "@/main-pages/authorsPage";
import ContactPage, { metadata as contactMetadata } from "@/main-pages/contactPage";
import ContactThankYouPage, {
  metadata as contactThankYouMetadata
} from "@/main-pages/contactThankYouPage";
import LocationsPage, { metadata as locationsMetadata } from "@/main-pages/locationPage";
import PortfolioPage, { metadata as portfolioMetadata } from "@/main-pages/portfolioPage";
import PrivacyPage, { metadata as privacyMetadata } from "@/main-pages/privacyPage";
import ProcessPage, { metadata as processMetadata } from "@/main-pages/processPage";
import SalesforcePage, { metadata as salesforceMetadata } from "@/main-pages/salesforcePage";
import ServicesHubPage, { metadata as servicesMetadata } from "@/main-pages/servicesPage";
import TermsPage, { metadata as termsMetadata } from "@/main-pages/termsPage";
import ThankYouPage, { metadata as thankYouMetadata } from "@/main-pages/thankYouPage";

interface RouteEntry {
  Component: ComponentType;
  metadata: Metadata;
}

const MAIN_ROUTES: Record<string, RouteEntry> = {
  "about": { Component: AboutPage, metadata: aboutMetadata },
  "authors": { Component: AuthorsPage, metadata: authorsMetadata },
  "contact": { Component: ContactPage, metadata: contactMetadata },
  "contact/thank-you": { Component: ContactThankYouPage, metadata: contactThankYouMetadata },
  "locations": { Component: LocationsPage, metadata: locationsMetadata },
  "portfolio": { Component: PortfolioPage, metadata: portfolioMetadata },
  "privacy": { Component: PrivacyPage, metadata: privacyMetadata },
  "process": { Component: ProcessPage, metadata: processMetadata },
  "salesforce": { Component: SalesforcePage, metadata: salesforceMetadata },
  "services": { Component: ServicesHubPage, metadata: servicesMetadata },
  "terms": { Component: TermsPage, metadata: termsMetadata },
  "thank-you": { Component: ThankYouPage, metadata: thankYouMetadata }
};

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(MAIN_ROUTES).map((key) => ({
    slug: key.split("/")
  }));
}

interface PageProps {
  params: Promise<{ slug: string[] }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const key = slug.join("/");
  const route = MAIN_ROUTES[key];
  return route ? route.metadata : {};
}

export default async function MainCatchAllRoutePage({ params }: PageProps) {
  const { slug } = await params;
  const key = slug.join("/");
  const route = MAIN_ROUTES[key];

  if (!route) {
    notFound();
  }

  const { Component } = route;
  return <Component />;
}
