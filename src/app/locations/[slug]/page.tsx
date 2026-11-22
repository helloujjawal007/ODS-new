import { Metadata } from "next";
import { notFound } from "next/navigation";
import { LOCATIONS, getLocationBySlug, getAllSlugs } from "@/lib/locations-data";
import LocationDetailPage from "./LocationDetailPage";
import { SITE_CONFIG, buildMetadata } from "@/lib/seo-config";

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
  const location = getLocationBySlug(slug);

  if (!location) {
    return {
      title: "Location Not Found"
    };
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
  const location = getLocationBySlug(slug);

  if (!location) {
    notFound();
  }

  return <LocationDetailPage location={location} />;
}
