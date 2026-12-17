import type { Metadata, Viewport } from "next";
import dynamic from "next/dynamic";
import Script from "next/script";
import { Newsreader, Public_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_CONFIG, getOrganizationJsonLd, getWebSiteJsonLd } from "@/lib/seo-config";

const CookieConsent = dynamic(() => import("@/components/layout/CookieConsent"));
const LandingPageTracker = dynamic(() => import("@/components/analytics/LandingPageTracker"));
const ConversionTracker = dynamic(() => import("@/components/analytics/ConversionTracker"));

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap"
});

const publicSans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin"],
  display: "swap"
});

const ibmPlexMono = IBM_Plex_Mono({
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  display: "swap"
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
    { media: "(prefers-color-scheme: dark)", color: "#0F172A" }
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: `Cloud Architecture & Web Engineering | ${SITE_CONFIG.name}`,
    template: `%s | ${SITE_CONFIG.name}`
  },
  description: SITE_CONFIG.description,
  creator: SITE_CONFIG.name,
  publisher: SITE_CONFIG.name,
  formatDetection: {
    email: false,
    address: false,
    telephone: false
  },
  alternates: {
    canonical: "/"
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_CONFIG.url,
    title: "Cloud Consultancy | Cloud Architecture, Web & App Engineering",
    description: SITE_CONFIG.description,
    siteName: SITE_CONFIG.name,
    images: [
      {
        url: "/images/og_preview_banner.webp",
        width: 1200,
        height: 630,
        alt: `${SITE_CONFIG.name}: Cloud Architecture, Web & App Engineering`
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Cloud Consultancy | Cloud Architecture, Web & App Engineering",
    description: SITE_CONFIG.description,
    images: ["/images/og_preview_banner.webp"],
    creator: "@cloudconsultin"
  },
  icons: {
    icon: "/brand/cloud-consultancy-icon.png",
    apple: "/brand/cloud-consultancy-icon.png"
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1
    }
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  const orgSchema = getOrganizationJsonLd();
  const websiteSchema = getWebSiteJsonLd();

  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${newsreader.variable} ${publicSans.variable} ${ibmPlexMono.variable} h-full antialiased`}
    >
      <head>
        <meta httpEquiv="Content-Type" content="text/html; charset=utf-8" />
        <link rel="alternate" type="text/plain" title="LLM Site Directory" href="/llms.txt" />
        <JsonLd id="schema-org" data={orgSchema} />
        <JsonLd id="schema-website" data={websiteSchema} />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-white text-[#0F172A] selection:bg-[#2563EB] selection:text-white"
      >
        <Script id="gtm-datalayer" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            window.gtag = function gtag(){window.dataLayer.push(arguments);};
            var savedConsent = null;
            try {
              savedConsent = window.localStorage.getItem('cc_cookie_consent');
            } catch (e) {}
            var isNecessaryOnly = savedConsent === 'necessary';
            window.gtag('set', 'url_passthrough', true);
            window.gtag('set', 'ads_data_redaction', isNecessaryOnly);
            window.gtag('consent', 'default', {
              ad_storage: isNecessaryOnly ? 'denied' : 'granted',
              ad_user_data: isNecessaryOnly ? 'denied' : 'granted',
              ad_personalization: isNecessaryOnly ? 'denied' : 'granted',
              analytics_storage: isNecessaryOnly ? 'denied' : 'granted',
              functionality_storage: 'granted',
              personalization_storage: isNecessaryOnly ? 'denied' : 'granted',
              security_storage: 'granted',
              wait_for_update: 500
            });
            window.gtag('js', new Date());
          `}
        </Script>
        <Script
          id="gtm-script"
          src="https://www.googletagmanager.com/gtm.js?id=GTM-KCCXQ8TC"
          strategy="afterInteractive"
        />
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-KCCXQ8TC"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
        </noscript>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-[#2563EB] focus:text-white focus:font-semibold focus:rounded focus:outline-none"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1 pt-20">
          {children}
        </main>
        <Footer />
        <CookieConsent />
        <LandingPageTracker />
        <ConversionTracker />
      </body>
    </html>
  );
}
