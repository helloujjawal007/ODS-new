import type { Metadata } from "next";
import DedicatedPracticePage, {
  type DedicatedPracticeData
} from "@/components/locations/DedicatedPracticePage";
import { PORTFOLIO_PROJECTS } from "@/lib/portfolio-data";
import { buildMetadata } from "@/lib/seo-config";

export const metadata: Metadata = buildMetadata({
  title: "Android App Development in Houston, TX",
  description:
    "Remote Kotlin & Jetpack Compose Android engineers for Houston energy, medical & logistics teams. Offline sync & CT overlap. Request a quote.",
  path: "/locations/texas/houston/android-app-development/"
});

const caseStudy =
  PORTFOLIO_PROJECTS.find((p) => p.slug === "fleet-mobility-cross-platform-app") ||
  PORTFOLIO_PROJECTS[0];

const PAGE_DATA: DedicatedPracticeData = {
  slug: "houston-android-app-development",
  canonicalPath: "/locations/texas/houston/android-app-development/",
  locationLabel: "Houston, TX",
  areaName: "Houston",
  areaType: "City",
  areaWikiUrl: "https://en.wikipedia.org/wiki/Houston",
  parentStateName: "Texas",
  parentStateSlug: "texas",
  serviceCategoryLabel: "Mobile Engineering",
  serviceName: "Android App Development (Kotlin)",
  h1: "Android App Development in Houston, TX",
  heroImage: "/images/service_android_app.webp",
  heroImageAlt: "Native Kotlin Android app development for Houston enterprises",
  directAnswerParagraphs: [
    "We engineer native Kotlin and Jetpack Compose Android applications for Houston energy operators, healthcare groups, and Gulf Coast logistics fleets. From ruggedized field tablets running offline SQLite synchronization to consumer Android apps, our senior mobile team builds hardware-reliable software without battery drain or UI stutter.",
    "Operating remotely from Kolkata, India, our Android engineers collaborate with Greater Houston product owners during daily Central Time overlap hours, delivering testable APK/AAB builds every two weeks into your GitHub organization."
  ],
  remoteOverlapBadges: [
    "Central Time Overlap · Remote from Kolkata",
    "Kotlin, Jetpack Compose & Offline SQLite"
  ],
  industriesHeading: "Industries we serve in Houston",
  industriesIntro:
    "Greater Houston operators deploy Android across harsh industrial corridors, clinical campuses, and maritime freight terminals. Local market characteristics are marked [VERIFY].",
  industries: [
    {
      name: "Energy Corridor & Oilfield Services",
      softwareNeed:
        "Needs offline-first field inspection tablets with Room SQLite storage, GPS wellsite logging, and Bluetooth sensor diagnostics in dead-zone sites [VERIFY]."
    },
    {
      name: "Texas Medical Center Healthcare",
      softwareNeed:
        "Needs encrypted patient intake apps, biometric clinician sign-in via Android Keystore, and TDPSA/HIPAA-conscious audit controls [VERIFY]."
    },
    {
      name: "Port of Houston & Freight Logistics",
      softwareNeed:
        "Needs native barcode/Zebra scanner SDK integration, bill-of-lading photo capture, and real-time dispatch queue sync [VERIFY]."
    },
    {
      name: "Industrial Manufacturing & Distribution",
      softwareNeed:
        "Needs ruggedized warehouse Android inventory apps tied directly to ERP stock ledgers via resilient background sync [VERIFY]."
    }
  ],
  timezoneHeading: "Houston (CT) vs. Kolkata Studio Timezone Overlap",
  timezoneName: "Central Time",
  timezoneRows: [
    {
      window: "Live Sprint Sync & Device QA Review",
      clientTime: "[PLACEHOLDER: confirm hours] (Morning CT)",
      kolkataTime: "[PLACEHOLDER: confirm hours] (Evening IST)",
      focus: "Hardware testing feedback, Slack pairing & Google Play track demos"
    },
    {
      window: "Core Kotlin Feature Engineering",
      clientTime: "Overnight CT build cycle",
      kolkataTime: "[PLACEHOLDER: confirm hours] (Daytime IST)",
      focus: "Jetpack Compose screens, Room WAL migrations & WorkManager sync"
    }
  ],
  architectureSection: {
    eyebrow: "Offline-First Field & Enterprise Android Architecture",
    heading: "Built for Connectivity Drops, Rugged Hardware & Play Policy Compliance",
    paragraphs: [
      "Houston field crews working around offshore staging yards or Energy Corridor plants cannot rely on uninterrupted 5G connections. Apps built as thin online wrappers freeze or lose work the moment cellular signal drops.",
      "We structure Houston Android codebases around local-first Room SQLite persistence in Write-Ahead Logging (WAL) mode paired with Android WorkManager exponential backoff queues. Every inspection photo, digital signature, and BLE sensor packet commits locally first and reconciles cleanly when connectivity resumes.",
      "For distribution, we support both public Google Play Store releases (configured with Baseline Profiles for fast cold startup and strict Play Data Safety compliance) and private enterprise MDM / Managed Google Play deployments across Zebra, Samsung Knox, and Honeywell devices."
    ],
    pillars: [
      {
        title: "Room WAL Offline Persistence",
        detail:
          "Conflict-safe local mutations and queued WorkManager uploads so zero field data is lost in dead zones."
      },
      {
        title: "BLE & Scanner Hardware Bridges",
        detail:
          "Deterministic Android BluetoothGatt state machines and native Zebra/Honeywell hardware barcode scanner bindings."
      },
      {
        title: "TDPSA & Keystore Security",
        detail:
          "Hardware-backed Android Keystore encryption, certificate pinning, and Texas Data Privacy & Security Act consent controls."
      }
    ]
  },
  deliverablesHeading: "Houston Android Engineering Deliverables",
  deliverablesIntro:
    "Clean, testable Kotlin architectures shipped directly into your repository and Google Play Console.",
  deliverables: [
    {
      title: "Jetpack Compose UI & Material You",
      detail:
        "Smooth 60–120Hz declarative Kotlin interfaces responsive across phones, foldables, and rugged tablets."
    },
    {
      title: "Offline Sync & Conflict Engine",
      detail:
        "Room SQLite database, Kotlin Flow streams, and idempotent REST/GraphQL synchronization workers."
    },
    {
      title: "Automated Unit & UI Testing",
      detail:
        "JUnit, MockK, and Compose UI regression suites verified in CI before releasing Play Internal Testing builds."
    },
    {
      title: "Play Store & MDM Packaging",
      detail:
        "Signed App Bundles, Baseline Profiles, and Managed Google Play configuration under your company account."
    }
  ],
  techStack: [
    "Kotlin & Coroutines",
    "Jetpack Compose",
    "Room SQLite (WAL)",
    "WorkManager & Hilt DI",
    "Bluetooth Low Energy (BLE)",
    "Android Keystore & Biometrics",
    "Fastlane & Play Console CI"
  ],
  caseStudy,
  faqs: [
    {
      question: "How much does Android app development in Houston cost?",
      answer:
        "Pricing depends on offline sync complexity, Bluetooth/scanner hardware integrations, and backend APIs—[PLACEHOLDER: insert Houston Android engagement range] based on fixed sprint milestones."
    },
    {
      question: "Why work with a remote Kolkata Android team instead of a local Houston shop?",
      answer:
        "You work directly with senior Kotlin engineers writing your app—avoiding local agency overhead while keeping 4–5 hours of daily Central Time morning overlap and full code visibility from Day 1."
    },
    {
      question: "What is a typical timeline for shipping an enterprise Android MVP in Houston?",
      answer:
        "Focused v1 Android apps typically reach Google Play Internal Testing in 6 to 8 weeks across two-week sprint releases, with complex hardware integrations scoped clearly upfront."
    },
    {
      question: "Who retains ownership of the Android source code and Play Console account?",
      answer:
        "Your Houston company maintains Day 1 access to GitHub/GitLab repositories and publishes under your own Google Play Developer account, receiving full IP transfer upon final payment."
    },
    {
      question: "Do you handle annual Android SDK upgrades and post-launch maintenance?",
      answer:
        "Yes. Launches include a 30-day defect warranty, and ongoing retainers cover yearly Google Play targetSdkVersion bumps, library patches, and device compatibility testing."
    },
    {
      question: "How do you approach Texas TDPSA and healthcare data security on Android?",
      answer:
        "Working alongside your compliance leads, we implement Android Keystore encryption, TLS pinning, session auto-locks, and opt-out privacy controls matching Texas regulatory expectations."
    }
  ],
  outboundLinks: {
    primaryServiceUrl: "/services/android-app-development/",
    primaryServiceLabel: "View Full Android Practice",
    contactUrl: "/contact/?service=mobile",
    blogUrl: "/blog/offline-first-mobile-sync-crdts-sqlite-wal/",
    blogLabel: "Offline-First Mobile Sync: SQLite WAL & Conflict Resolution",
    authorityCategory: "android-app-development"
  },
  inboundContextLinksHeading: "Related Texas & Mobile Engineering Hubs",
  relatedLinks: [
    {
      label: "Texas Software & Cloud Directory",
      sublabel: "Parent state hub (Houston, Austin, Dallas)",
      href: "/locations/texas/"
    },
    {
      label: "Android App Development in Austin",
      sublabel: "Central Texas Kotlin & hardware engineering",
      href: "/locations/texas/austin/android-app-development/"
    },
    {
      label: "Android App Development in Los Angeles",
      sublabel: "West Coast Kotlin & media mobile apps",
      href: "/locations/california/los-angeles/android-app-development/"
    },
    {
      label: "San Diego Kotlin App Development",
      sublabel: "Biotech & BLE Android engineering",
      href: "/locations/california/san-diego/android-app-development/"
    },
    {
      label: "Houston Cross-Platform App Development",
      sublabel: "Flutter & React Native shared builds",
      href: "/locations/texas/houston/cross-platform-app-development/"
    },
    {
      label: "Houston Cloud & DevOps Consulting",
      sublabel: "AWS, Kubernetes & backend APIs",
      href: "/locations/texas/houston/devops-consulting/"
    }
  ],
  relatedReading: [
    {
      slug: "kotlin-vs-flutter-us-business-app",
      anchor: "Comparing Kotlin vs. Flutter for US Enterprise Mobile Builds"
    },
    {
      slug: "android-app-development-cost-2026",
      anchor: "What Drives Android App Development Costs in 2026"
    }
  ],
  defaultFormProjectType: "Android App Development (Kotlin)"
};

export default function Page() {
  return <DedicatedPracticePage data={PAGE_DATA} />;
}
