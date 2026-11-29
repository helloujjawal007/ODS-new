import { Metadata } from "next";
import ThankYouPage from "./ThankYouPage";
import { buildMetadata } from "@/lib/seo-config";

export const metadata: Metadata = {
  ...buildMetadata({
    title: "Thank You for Contacting Us",
    description: "Thank you for reaching out to Cloud Consultancy. Your inquiry has been received and our senior engineering team will respond within 1 business day.",
    path: "/thank-you/"
  }),
  robots: {
    index: false,
    follow: true
  }
};

export default function Page() {
  return <ThankYouPage />;
}
