import { Metadata } from "next";
import SalesforcePage from "./SalesforcePage";
import { buildMetadata } from "@/lib/seo-config";

export const metadata: Metadata = buildMetadata({
  title: "Salesforce Consulting & Architecture",
  description: "Certified Salesforce architects for Sales Cloud, Service Cloud, Apex, LWC, and MuleSoft integrations. Direct senior engineer delivery.",
  path: "/salesforce/",
  image: "/images/service_salesforce_support.jpg"
});

export default SalesforcePage;
