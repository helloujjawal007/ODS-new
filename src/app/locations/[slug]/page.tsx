import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLocationBySlug, getAllSlugs } from "@/lib/locations-data";
import LocationDetailPage from "@/components/locations/LocationDetailPage";
import { buildMetadata } from "@/lib/seo-config";
import { CUSTOM_STATE_PAGES } from "@/locations";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({
    slug
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const custom = CUSTOM_STATE_PAGES[slug];
  if (custom?.metadata) {
    return custom.metadata;
  }
  if (custom?.generateMetadata) {
    return custom.generateMetadata();
  }

  const location = getLocationBySlug(slug);
  if (!location) {
    return { title: "Location Not Found" };
  }

  return buildMetadata({
    title: location.metaTitle,
    description: location.metaDescription,
    path: `/locations/${location.slug}/`,
    image: {
      url: location.images.hero,
      width: 1200,
      height: 675,
      alt: `Software Engineering in ${location.name}`
    }
  });
}

export default async function LocationPage({ params }: PageProps) {
  const { slug } = await params;
  const custom = CUSTOM_STATE_PAGES[slug];
  if (custom) {
    const CustomComponent = custom.default;
    return <CustomComponent />;
  }

  const location = getLocationBySlug(slug);
  if (!location) {
    notFound();
  }

  return <LocationDetailPage location={location} />;
}
