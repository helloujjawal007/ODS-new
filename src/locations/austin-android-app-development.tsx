import type { Metadata } from "next";
import DedicatedPracticePage, {
  type DedicatedPracticeData
} from "@/components/locations/DedicatedPracticePage";
import { PORTFOLIO_PROJECTS } from "@/lib/portfolio-data";
import { buildMetadata } from "@/lib/seo-config";

export const metadata: Metadata = buildMetadata({
  title: "Android App Development in Austin, TX",
  description:
    "Remote senior Kotlin & Jetpack Compose Android developers for Austin, TX SaaS, IoT & field-ops teams. Daily CT overlap. Get a quote in 24 hours.",
  path: "/locations/texas/austin/android-app-development/"
});

const caseStudy =
  PORTFOLIO_PROJECTS.find(
    (p) => p.slug === "fleet-mobility-cross-platform-app"
  ) || PORTFOLIO_PROJECTS[0];

const PAGE_DATA: DedicatedPracticeData = {
  slug: "austin-android-app-development",
  canonicalPath: "/locations/texas/austin/android-app-development/",
  locationLabel: "Austin, TX",
  areaName: "Austin",
  areaType: "City",
  areaWikiUrl: "https://en.wikipedia.org/wiki/Austin,_Texas",
  parentStateName: "Texas",
  parentStateSlug: "texas",
  serviceCategoryLabel: "Mobile Engineering & Kotlin Systems",
  serviceName: "Android App Development",
  h1: "Android App Development in Austin, TX",
  heroImage: "/images/service_android_app.webp",
  heroImageAlt:
    "Native Kotlin and Jetpack Compose Android app development for Austin tech companies",
  directAnswerParagraphs: [
    "We engineer native Kotlin and Jetpack Compose Android apps for Austin SaaS platforms, IoT hardware startups, energy-sector field teams, and consumer brands. Rather than shipping fragile hybrid wrappers that stutter on mid-tier Android hardware, our senior mobile engineers deliver clean modular Kotlin codebases backed by Room offline persistence, Coroutines/Flow concurrency, and Baseline Profiles.",
    "Our engineering team is based in Kolkata, India and collaborates remotely with Austin engineering leads during Central Time (CT) morning overlap. Every pull request lands cleanly in your Git repository with Firebase App Distribution staging builds ready before your morning standup."
  ],
  remoteOverlapBadges: [
    "Central Time Overlap · Remote from Kolkata",
    "Native Kotlin, Jetpack Compose & BLE"
  ],
  industriesHeading: "Industries we serve in Austin",
  industriesIntro:
    "Central Texas Android builds range from rugged utility tablets across the Texas hill country to consumer apps for growing Austin brands. Local sector assumptions below are marked [VERIFY].",
  industries: [
    {
      name: "Connected Hardware, Sensors & IoT [VERIFY]",
      softwareNeed:
        "Austin hardware companies need resilient Android Bluetooth Low Energy (BLE) provisioning, local Wi-Fi Direct firmware sync, and deterministic state-machine recovery."
    },
    {
      name: "Energy, Solar & Texas Field Operations [VERIFY]",
      softwareNeed:
        "Solar installers, oilfield inspection crews, and regional utilities require offline-first Room databases, CameraX equipment capture, and reliable background WorkManager sync."
    },
    {
      name: "B2B SaaS Android Companion Apps [VERIFY]",
      softwareNeed:
        "Enterprise platforms headquartered in downtown Austin deploy native Android mobile companions featuring Work Profile MDM compliance, push triage, and SSO biometrics."
    },
    {
      name: "Health, Wellness & Consumer Subscriptions [VERIFY]",
      softwareNeed:
        "Health Connect integrations, smooth Jetpack Compose onboarding flows, and verified Google Play Billing subscriptions with clean server-side entitlement sync."
    }
  ],
  timezoneHeading: "Austin (CT) & Kolkata remote overlap",
  timezoneName: "Central Time (America/Chicago)",
  timezoneRows: [
    {
      window: "Austin Morning Mobile Standup",
      clientTime: "8:00 AM – 11:00 AM CT [PLACEHOLDER: confirm hours]",
      kolkataTime: "7:30 PM – 10:30 PM IST (CST) / 6:30 PM – 9:30 PM IST (CDT) [PLACEHOLDER: confirm hours]",
      focus: "API schema checks, Firebase Test Lab metrics, and Play Console rollout sign-offs"
    },
    {
      window: "Overnight Kotlin Feature Window",
      clientTime: "11:00 AM – 6:30 PM CT",
      kolkataTime: "Asynchronous build cycle",
      focus: "Jetpack Compose screens, Hilt wiring, and Room/WorkManager instrumentation tests"
    },
    {
      window: "Morning APK/AAB Staging Ready",
      clientTime: "7:30 AM CT Next Business Day",
      kolkataTime: "7:00 PM IST",
      focus: "Automated Macrobenchmark + Crashlytics-clean staging release awaiting Austin QA"
    }
  ],
  architectureSection: {
    eyebrow: "Austin Android Systems Architecture",
    heading: "Built for offline field durability, BLE reliability, and fast cold starts",
    paragraphs: [
      "Central Texas field crews routinely lose cell reception outside metro corridors, while hardware startups deal with OS-level Bluetooth scanning restrictions across Android 14–16. We eliminate flaky connectivity bugs by isolating Room persistence as your single source of truth and driving WorkManager sync policies strictly with exponential backoff.",
      "Every module is compiled with explicit Baseline Profiles and R8 shrinking rules verified inside CI, keeping APK sizes lean and Android Vitals ANR/crash thresholds cleanly green."
    ],
    pillars: [
      {
        title: "Offline-First Room & WorkManager",
        detail:
          "Capture inspections, GPS breadcrumbs, and signatures locally in encrypted SQLite/Room tables and reconcile seamlessly when LTE/5G returns."
      },
      {
        title: "Kotlin BLE & Hardware Bridges",
        detail:
          "Manage peripheral bonding queues, MTU negotiation, and foreground service lifecycle notifications without dropping BLE streams."
      },
      {
        title: "Compose Multi-Form Factor UI",
        detail:
          "Adopt Material 3 adaptive layouts so one Kotlin codebase cleanly renders on compact phones, Samsung tablets, and field terminals."
      },
      {
        title: "Play Integrity & MDM Readiness",
        detail:
          "Support enterprise Managed Configurations, BiometricPrompt authentication, and Google Play Integrity API attestation."
      }
    ]
  },
  deliverablesHeading: "Austin Android engineering deliverables",
  deliverablesIntro:
    "Clean Kotlin applications, Jetpack Compose upgrades, and automated Play Console pipelines.",
  deliverables: [
    {
      title: "Custom Kotlin & Jetpack Compose Apps",
      detail:
        "Modular MVVM/MVI codebases engineered cleanly from Figma handoff to production Play Store release."
    },
    {
      title: "BLE & Hardware Companion Apps",
      detail:
        "Deterministic Nordic/BLE characteristic communication, background keep-alive services, and OTA updates."
    },
    {
      title: "Legacy Java/XML Modernization",
      detail:
        "Systematic Kotlin conversion, Coroutines migration, and Compose interoperability without downtime."
    },
    {
      title: "Google Play Billing & Subscriptions",
      detail:
        "End-to-end subscription entitlements synced securely with your backend API."
    },
    {
      title: "Automated Testing & Macrobenchmarks",
      detail:
        "Unit tests, Compose UI assertions, and startup Baseline Profile generation on every PR."
    },
    {
      title: "Play Console Vitals Remediation",
      detail:
        "Diagnose ANRs, strict targetSdk 35/36 compliance updates, and background permission reviews."
    }
  ],
  techStack: [
    "Kotlin",
    "Jetpack Compose",
    "Coroutines & StateFlow",
    "Room & SQLCipher",
    "WorkManager",
    "Hilt / Koin",
    "Android BLE & CameraX",
    "Baseline Profiles",
    "Play Integrity API",
    "Fastlane & GitHub Actions"
  ],
  caseStudy,
  faqs: [
    {
      question: "Do you have local Android developers in Austin, or do you work remotely?",
      answer:
        "We work remotely from our engineering studio in Kolkata, India—we never claim a physical Texas office or US phone center. Our team maintains a dedicated Central Time morning overlap [PLACEHOLDER: confirm hours] for daily collaboration with Austin teams."
    },
    {
      question: "What does Android app development cost for an Austin company?",
      answer:
        "Investment depends on screen scope, offline sync, and Bluetooth/hardware integration depth. Fixed-scope Android discovery and MVP builds typically start around [PLACEHOLDER: insert starting Android range] under an agreed SOW."
    },
    {
      question: "Can you pair our Austin Android app with an existing iOS or web backend?",
      answer:
        "Yes. We consume your existing REST, GraphQL, or gRPC APIs, align JSON serialization contracts with your iOS Swift codebase, and keep push notification payloads synchronized."
    },
    {
      question: "Should we build native Kotlin for Android or choose a cross-platform framework?",
      answer:
        "Go native Kotlin when Bluetooth peripherals, rugged field tablets, background location, or Android Vitals tuning are central to your product. For shared UI consumer MVPs, we also offer Flutter and React Native engineering."
    },
    {
      question: "Can you fix Google Play targetSdk compliance warnings or permission rejections?",
      answer:
        "Yes. We audit foreground service type declarations, photo picker permissions, and Play Console data-safety forms so your updates stay compliant without surprise removals."
    },
    {
      question: "Who owns our Git repository and Play Console release keys?",
      answer:
        "Your company owns the source repository, Google Play Developer account, and Play App Signing keys from day one under full IP assignment terms."
    }
  ],
  outboundLinks: {
    primaryServiceUrl: "/services/android-app-development/",
    primaryServiceLabel: "Android App Development Practice",
    contactUrl: "/contact/?service=android",
    blogUrl: "/blog/flutter-vs-react-native-enterprise-comparison/",
    blogLabel: "Mobile Engineering & Native Benchmarks Guide",
    authorityCategory: "Android"
  },
  inboundContextLinksHeading: "Related Texas & mobile engineering hubs",
  relatedLinks: [
    {
      label: "Texas Software Engineering",
      sublabel: "Parent state hub covering Austin, Houston, and Dallas",
      href: "/locations/texas/"
    },
    {
      label: "Austin iOS App Development",
      sublabel: "Companion native Swift 6 & SwiftUI engineering in Austin",
      href: "/locations/texas/austin/ios-app-development/"
    },
    {
      label: "Austin DevOps & Kubernetes Consulting",
      sublabel: "Scalable AWS/GCP mobile API backends and CI/CD pipelines",
      href: "/locations/texas/austin/devops-consulting/"
    },
    {
      label: "Houston Android App Development",
      sublabel: "Enterprise Kotlin & rugged field-ops mobility across Texas",
      href: "/locations/texas/houston/android-app-development/"
    },
    {
      label: "Fleet Mobility Case Study",
      sublabel: "Review our 60 FPS mobile architecture delivered in 7 weeks",
      href: "/portfolio/fleet-mobility-cross-platform-app/"
    }
  ],
  defaultFormProjectType: "Android App (Kotlin / Compose)"
};

export default function AustinAndroidAppPage() {
  return <DedicatedPracticePage data={PAGE_DATA} />;
}
