import type { Metadata } from "next";
import DedicatedPracticePage, {
  type DedicatedPracticeData
} from "@/components/locations/DedicatedPracticePage";
import { PORTFOLIO_PROJECTS } from "@/lib/portfolio-data";
import { buildMetadata } from "@/lib/seo-config";

export const metadata: Metadata = buildMetadata({
  title: "Los Angeles Android App Development | Cloud Consultancy",
  skipBrandSuffix: true,
  description:
    "Remote senior Kotlin & Jetpack Compose Android app engineers for Los Angeles media, Silicon Beach & logistics teams. Get a quote in 24 hours.",
  path: "/locations/california/los-angeles/android-app-development/"
});

const caseStudy =
  PORTFOLIO_PROJECTS.find(
    (p) => p.slug === "fleet-mobility-cross-platform-app"
  ) || PORTFOLIO_PROJECTS[0];

const PAGE_DATA: DedicatedPracticeData = {
  slug: "los-angeles-android-app-development",
  canonicalPath: "/locations/california/los-angeles/android-app-development/",
  locationLabel: "Los Angeles, CA",
  areaName: "Los Angeles",
  areaType: "City",
  areaWikiUrl: "https://en.wikipedia.org/wiki/Los_Angeles",
  parentStateName: "California",
  parentStateSlug: "california",
  serviceCategoryLabel: "Mobile Engineering & Kotlin Systems",
  serviceName: "Android App Development",
  h1: "Android App Development in Los Angeles, CA",
  heroImage: "/images/service_android_app.webp",
  heroImageAlt:
    "Native Kotlin and Jetpack Compose Android engineering for Los Angeles companies",
  directAnswerParagraphs: [
    "We architect native Kotlin and Jetpack Compose Android applications for Silicon Beach startups, Los Angeles media studios, consumer brands, and Southern California logistics operators. Every app is engineered with clean MVVM/MVI boundaries, Room offline persistence, Baseline Profiles for snappy cold starts, and Play Integrity security hardening.",
    "Our engineering team works remotely from Kolkata, India with Pacific Time (PT) overlap—joining Playa Vista, Santa Monica, and Downtown LA engineering syncs via Slack and video, opening reviewable GitHub pull requests daily, and shipping signed Play Console release tracks under clear fixed-scope agreements."
  ],
  remoteOverlapBadges: [
    "Pacific Time Overlap · Remote from Kolkata",
    "Native Kotlin, Jetpack Compose & Media3"
  ],
  industriesHeading: "Industries we serve in Los Angeles",
  industriesIntro:
    "Greater Los Angeles mobile demand spans low-latency video streaming, creator consumer apps, and port-to-warehouse freight tooling. Local LA market details below are marked [VERIFY].",
  industries: [
    {
      name: "Media, OTT Video & Creator Platforms [VERIFY]",
      softwareNeed:
        "Burbank, Hollywood, and Culver City content platforms require Media3 / ExoPlayer adaptive HLS/DASH playback, Widevine DRM licensing, Chromecast casting, and offline episodic downloads."
    },
    {
      name: "Silicon Beach Consumer & Fitness Apps [VERIFY]",
      softwareNeed:
        "Santa Monica and Venice startups need 60/120fps Jetpack Compose feeds, Health Connect integration, Wear OS companions, and frictionless Google Play Billing subscription flows."
    },
    {
      name: "Port Freight, Last-Mile & Mobility Ops [VERIFY]",
      softwareNeed:
        "San Pedro Bay logistics and regional courier networks depend on ruggedized Android scanner integration, background location tracking with strict battery budgets, and offline Proof-of-Delivery sync."
    },
    {
      name: "Fashion, Beauty & Live-Shopping Apps [VERIFY]",
      softwareNeed:
        "DTLA and Westside DTC brands deploy Android shopping companions featuring low-latency live video commerce, Google Pay one-tap checkout, and personalized push deep links."
    }
  ],
  timezoneHeading: "Los Angeles (PT) & Kolkata remote overlap",
  timezoneName: "Pacific Time (America/Los_Angeles)",
  timezoneRows: [
    {
      window: "LA Morning Sprint Sync",
      clientTime: "8:00 AM – 10:30 AM PT",
      kolkataTime: "8:30 PM – 11:00 PM IST (PST) / 9:30 PM IST (PDT)",
      focus: "Play Console internal track triage, API contract reviews, and Figma QA"
    },
    {
      window: "Overnight Deep Engineering",
      clientTime: "10:30 AM – 6:30 PM PT",
      kolkataTime: "Asynchronous build cycle",
      focus: "Kotlin Coroutines/Flow features, Compose UI tests, and APK size optimization"
    },
    {
      window: "Next-Day Firebase App Distribution",
      clientTime: "7:30 AM PT Next Business Day",
      kolkataTime: "8:00 PM IST",
      focus: "Signed staging APK/AAB ready for PM and QA testing in Los Angeles"
    }
  ],
  architectureSection: {
    eyebrow: "Los Angeles Android Engineering",
    heading: "Engineered for fragmented Android hardware across consumer & enterprise fleets",
    paragraphs: [
      "Shipping an Android release in Los Angeles means supporting flagship Pixels alongside budget carrier devices, foldables, tablets, and warehouse Zebra terminals. We use Macrobenchmark and Baseline Profiles to lock down frame pacing across devices before your users experience jank or ANRs.",
      "Operating remotely from Kolkata gives Southern California product directors an asynchronous build rhythm: specs locked during your morning sync are implemented, unit-tested, and delivered to Firebase App Distribution before your next morning standup."
    ],
    pillars: [
      {
        title: "Jetpack Compose & Material 3",
        detail:
          "Build declarative, responsive interfaces that adapt gracefully across phones, foldables, and tablets while cutting UI boilerplate by half compared to legacy XML."
      },
      {
        title: "ExoPlayer / Media3 Streaming",
        detail:
          "Engineer reliable adaptive bitrate playback, picture-in-picture controls, background audio services, and DRM protection for entertainment apps."
      },
      {
        title: "Offline-First Room & WorkManager",
        detail:
          "Queue field updates, photos, and telemetry safely inside encrypted SQLite/Room tables with exponential backoff synchronization."
      },
      {
        title: "Android Vitals & ANR Prevention",
        detail:
          "Keep main-thread execution clean using Kotlin Coroutines dispatchers, StrictMode checks in CI, and Firebase Crashlytics symbolication."
      }
    ]
  },
  deliverablesHeading: "Los Angeles Android engineering deliverables",
  deliverablesIntro:
    "Production Kotlin apps, Compose modernization sprints, and automated Google Play release pipelines.",
  deliverables: [
    {
      title: "Greenfield Kotlin & Compose Apps",
      detail:
        "Complete architecture from Figma handoff through internal, closed, and phased Google Play rollouts."
    },
    {
      title: "Legacy XML to Compose Migration",
      detail:
        "Incremental interoperability migrations using ComposeView without halting feature releases."
    },
    {
      title: "Media3 Video & Audio Players",
      detail:
        "Custom player skins, ad-stitching hooks, offline caching, and foreground playback notifications."
    },
    {
      title: "Google Play Billing & Subscriptions",
      detail:
        "Play Billing Library integration with server-side Real-Time Developer Notifications and receipt validation."
    },
    {
      title: "SDK & Hardware Integration",
      detail:
        "BLE wearables, CameraX barcode scanning, NFC passes, and ruggedized enterprise terminal support."
    },
    {
      title: "CI/CD Release Automation",
      detail:
        "Fastlane and GitHub Actions workflows automating lint, Espresso/Compose tests, and Play Console uploads."
    }
  ],
  techStack: [
    "Kotlin",
    "Jetpack Compose",
    "Kotlin Coroutines & Flow",
    "Hilt Dependency Injection",
    "Room Database",
    "WorkManager",
    "Jetpack Media3 / ExoPlayer",
    "CameraX & BLE",
    "Baseline Profiles",
    "Google Play Console"
  ],
  caseStudy,
  faqs: [
    {
      question: "Are your Android engineers physically located in Los Angeles?",
      answer:
        "No—our engineering studio is based in Kolkata, India, and we never claim a California office or US phone number. We collaborate remotely with Los Angeles teams using dedicated Pacific Time morning overlap."
    },
    {
      question: "How much does an Android app build cost for a Los Angeles startup?",
      answer:
        "Total cost varies with screen count, backend APIs, media streaming, or hardware integrations. Fixed-scope Android discovery and MVP builds typically start at fixed-scope milestone proposals based on screen scope, offline sync, and hardware integrations, delivered within 24 hours after discovery under documented milestones."
    },
    {
      question: "Should we build native Kotlin for Android or use React Native / Flutter?",
      answer:
        "Choose native Kotlin when your Los Angeles app relies heavily on low-latency video playback, Bluetooth peripherals, background tracking, or strict Android Vitals performance. We also engineer React Native and Flutter apps when cross-platform code sharing fits the roadmap."
    },
    {
      question: "Can you fix high crash or ANR rates on an existing Google Play app?",
      answer:
        "Yes. We audit Google Play Console vitals traces, eliminate blocking disk/network calls on the main looper, upgrade deprecated libraries, and bring ANR rates safely below Google Play bad-behavior thresholds."
    },
    {
      question: "How do you test Android apps across Samsung, Pixel, and Motorola devices?",
      answer:
        "Every build goes through automated Compose UI tests, physical Android test devices in our Kolkata lab, and Firebase Test Lab virtual/physical device matrices before staging distribution."
    },
    {
      question: "Who owns the Kotlin source code and Google Play signing keys?",
      answer:
        "You retain 100% ownership of the private Git repository, signing keystores managed via Play App Signing, and release artifacts under your agreement."
    }
  ],
  outboundLinks: {
    primaryServiceUrl: "/services/android-app-development/",
    primaryServiceLabel: "Android App Development Practice",
    contactUrl: "/contact/?service=android",
    blogUrl: "/blog/flutter-vs-react-native-enterprise-comparison/",
    blogLabel: "Mobile Engineering Benchmarks & Native Comparison",
    authorityCategory: "Android"
  },
  inboundContextLinksHeading: "Related California & mobile engineering hubs",
  relatedLinks: [
    {
      label: "California Software Engineering",
      sublabel: "Parent state hub covering LA, San Francisco, and San Diego",
      href: "/locations/california/"
    },
    {
      label: "San Diego Android Engineering",
      sublabel: "Hardware telemetry & BLE Kotlin app engineering in SoCal",
      href: "/locations/california/san-diego/android-app-development/"
    },
    {
      label: "Austin Android App Development",
      sublabel: "Native Kotlin & Jetpack Compose engineering in Central Texas",
      href: "/locations/texas/austin/android-app-development/"
    },
    {
      label: "Austin iOS App Development",
      sublabel: "Companion native SwiftUI & HealthKit mobile architecture",
      href: "/locations/texas/austin/ios-app-development/"
    },
    {
      label: "Telehealth iOS Case Study",
      sublabel: "See our 6-week mobile shipping cadence in production",
      href: "/portfolio/telehealth-ios-consultation-app/"
    }
  ],
  relatedReading: [
    {
      slug: "kotlin-vs-flutter-us-business-app",
      anchor: "When US Product Teams Pick Native Kotlin Over Flutter"
    },
    {
      slug: "android-app-development-cost-2026",
      anchor: "Android App Budgeting & Cost Drivers in 2026"
    }
  ],
  defaultFormProjectType: "Android App (Kotlin / Compose)"
};

export default function LosAngelesAndroidAppPage() {
  return <DedicatedPracticePage data={PAGE_DATA} />;
}
