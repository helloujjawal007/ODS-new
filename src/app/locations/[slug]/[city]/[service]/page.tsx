import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CityServicePage from "@/components/locations/CityServicePage";
import {
  buildCityServiceMetadata,
  getAllCityServicePairs
} from "@/lib/city-services-data";
import type { CitySlug } from "@/lib/cities";
import type { CityServiceSlug } from "@/lib/city-services-data";
import { CUSTOM_CITY_SERVICE_PAGES } from "@/locations";

interface PageProps {
  params: Promise<{
    slug: string;
    city: string;
    service: string;
  }>;
}

export async function generateStaticParams() {
  return getAllCityServicePairs().map(({ stateSlug, citySlug, serviceSlug }) => ({
    slug: stateSlug,
    city: citySlug,
    service: serviceSlug
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug: stateSlug, city: citySlug, service: serviceSlug } = await params;
  const key = `${stateSlug}/${citySlug}/${serviceSlug}`;
  const custom = CUSTOM_CITY_SERVICE_PAGES[key];
  if (custom?.metadata) {
    return custom.metadata;
  }
  if (custom?.generateMetadata) {
    return custom.generateMetadata();
  }

  return buildCityServiceMetadata(
    stateSlug,
    citySlug as CitySlug,
    serviceSlug as CityServiceSlug
  );
}

export default async function CityServiceRoutePage({ params }: PageProps) {
  const { slug: stateSlug, city: citySlug, service: serviceSlug } = await params;
  const key = `${stateSlug}/${citySlug}/${serviceSlug}`;
  const custom = CUSTOM_CITY_SERVICE_PAGES[key];
  if (custom) {
    const CustomComponent = custom.default;
    return <CustomComponent />;
  }

  const isValid = getAllCityServicePairs().some(
    (p) =>
      p.stateSlug === stateSlug &&
      p.citySlug === citySlug &&
      p.serviceSlug === serviceSlug
  );
  if (!isValid) {
    notFound();
  }

  return (
    <CityServicePage
      stateSlug={stateSlug}
      citySlug={citySlug as CitySlug}
      serviceSlug={serviceSlug as CityServiceSlug}
    />
  );
}
