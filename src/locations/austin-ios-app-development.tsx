import type { Metadata } from "next";
import DedicatedPracticePage, {
  type DedicatedPracticeData
} from "@/components/locations/DedicatedPracticePage";
import { PORTFOLIO_PROJECTS } from "@/lib/portfolio-data";
import { buildMetadata } from "@/lib/seo-config";

export const metadata: Metadata = buildMetadata({
  title: "iOS App Development in Austin, TX",
  description:
    "Remote senior Swift & SwiftUI iOS app engineers for Austin, TX healthtech, IoT & SaaS teams. Daily CT overlap. Get a quote in 24 hours.",
  path: "/locations/texas/austin/ios-app-development/"
});

const caseStudy =
  PORTFOLIO_PROJECTS.find(
    (p) => p.slug === "telehealth-ios-consultation-app"
  ) || PORTFOLIO_PROJECTS[0];

const PAGE_DATA: DedicatedPracticeData = {
  slug: "austin-ios-app-development",
  canonicalPath: "/locations/texas/austin/ios-app-development/",
  locationLabel: "Austin, TX",
  areaName: "Austin",
  areaType: "City",
  areaWikiUrl: "https://en.wikipedia.org/wiki/Austin,_Texas",
  parentStateName: "Texas",
  parentStateSlug: "texas",
  serviceCategoryLabel: "Apple Platforms & Swift Engineering",
  serviceName: "iOS App Development",
  h1: "iOS App Development in Austin, TX",
  heroImage: "/images/service_ios_app.webp",
  heroImageAlt:
    "Native Swift 6 and SwiftUI iOS engineering for Austin startups and enterprises",
  directAnswerParagraphs: [
    "We design and ship native Swift 6, SwiftUI, and Apple-ecosystem applications for Austin healthtech platforms, connected hardware makers, consumer subscriptions, and B2B field teams. From encrypted HealthKit workflows and CoreBluetooth device pairing to App Store Connect compliance and StoreKit 2 billing, our senior engineers deliver clean, zero-retained-cycle iOS codebases.",
    "Our engineering team is headquartered in Kolkata, India and partners remotely with Austin product founders during Central Time (CT) morning overlap. We deploy daily TestFlight builds directly to your stakeholders while operating honestly as a remote Kolkata partner—never claiming an Austin storefront or US phone line."
  ],
  remoteOverlapBadges: [
    "Central Time Overlap · Remote from Kolkata",
    "Native Swift 6, SwiftUI & StoreKit 2"
  ],
  industriesHeading: "Industries we serve in Austin",
  industriesIntro:
    "Austin's mobile market blends digital health startups, hardware-connected wearables, and consumer lifestyle apps. Local sector notes below are marked [VERIFY].",
  industries: [
    {
      name: "Digital Health & Telehealth Clinics [VERIFY]",
      softwareNeed:
        "Austin healthcare startups need HIPAA-aligned encrypted storage, CareKit/HealthKit vital tracking, low-latency WebRTC video consultations, and biometric Face ID authentication."
    },
    {
      name: "Connected IoT & Wearable Companion Apps [VERIFY]",
      softwareNeed:
        "Local hardware and fitness startups require reliable CoreBluetooth GATT pairing, background BLE state restoration, over-the-air firmware transfers, and Apple Watch extensions."
    },
    {
      name: "Consumer Subscriptions & Austin Lifestyle [VERIFY]",
      softwareNeed:
        "Native StoreKit 2 paywalls, SwiftUI micro-interactions, deep-linked Universal Links, and clean CoreData / SwiftData offline caching for zero-lag launches."
    },
    {
      name: "B2B Field Service & Real Estate Tech [VERIFY]",
      softwareNeed:
        "iPadOS multi-column inspection workspaces, MapKit clustering, offline photo markup, and background synchronization into Salesforce or cloud REST APIs."
    }
  ],
  timezoneHeading: "Austin (CT) & Kolkata remote overlap",
  timezoneName: "Central Time (America/Chicago)",
  timezoneRows: [
    {
      window: "Austin Morning iOS Review",
      clientTime: "8:00 AM – 11:00 AM CT [PLACEHOLDER: confirm hours]",
      kolkataTime: "7:30 PM – 10:30 PM IST (CST) / 6:30 PM – 9:30 PM IST (CDT) [PLACEHOLDER: confirm hours]",
      focus: "TestFlight build walkthroughs, Xcode Cloud triage, and App Store review prep"
    },
    {
      window: "Overnight Swift Build Sprint",
      clientTime: "11:00 AM – 6:30 PM CT",
      kolkataTime: "Asynchronous engineering cycle",
      focus: "Swift concurrency refactoring, XCTest/Swift Testing suites, and Instruments profiling"
    },
    {
      window: "Fresh TestFlight Build Ready",
      clientTime: "7:30 AM CT Next Business Day",
      kolkataTime: "7:00 PM IST",
      focus: "Signed TestFlight build awaiting Austin iPhone/iPad testing"
    }
  ],
  architectureSection: {
    eyebrow: "Austin Apple Platform Engineering",
    heading: "Built with Swift Concurrency, StoreKit 2, and clean modular packages",
    paragraphs: [
      "Legacy iOS apps often stall when UIKit ViewControllers tangle business logic with main-thread network callbacks, causing memory leaks and App Store rejections around privacy manifests. We organize Austin iOS apps using Swift Package Manager feature modules, strict Swift 6 actor isolation, and SwiftUI views backed by automated snapshot and unit tests.",
      "Every release passes Apple Privacy Manifest validation (`PrivacyInfo.xcprivacy`), Instruments Allocations leak profiling, and Xcode Cloud / Fastlane signing before touching external TestFlight testers."
    ],
    pillars: [
      {
        title: "SwiftUI & UIKit Interoperability",
        detail:
          "Ship crisp native SwiftUI screens for new user journeys while cleanly hosting specialized UIKit PDF, camera, or WebRTC controllers where required."
      },
      {
        title: "CoreBluetooth & HealthKit Reliability",
        detail:
          "Handle background Bluetooth packet reassembly, connection dropouts, and HealthKit authorization edge cases across iOS OS upgrades."
      },
      {
        title: "StoreKit 2 & App Store Compliance",
        detail:
          "Implement verified server-side App Store Server Notifications v2, subscription grace periods, and zero-surprise review submissions."
      },
      {
        title: "Offline SwiftData & Keychain Security",
        detail:
          "Store sensitive user tokens in hardware-backed Secure Enclave Keychain and queue field payloads cleanly in SwiftData or SQLite."
      }
    ]
  },
  deliverablesHeading: "Austin iOS engineering deliverables",
  deliverablesIntro:
    "Full-cycle Swift iOS/iPadOS applications, legacy Objective-C/UIKit rescues, and TestFlight release pipelines.",
  deliverables: [
    {
      title: "Greenfield Swift & SwiftUI MVPs",
      detail:
        "Complete iOS architecture from Figma design tokens through App Store Connect approval."
    },
    {
      title: "UIKit / Objective-C Modernization",
      detail:
        "Gradual Swift Concurrency upgrades and SwiftUI screen replacements without halting production updates."
    },
    {
      title: "HealthKit & CoreBluetooth SDKs",
      detail:
        "Wearable telemetry ingestion, GATT characteristic bridges, and resilient offline device sync."
    },
    {
      title: "StoreKit 2 Subscription Flows",
      detail:
        "Clean paywall UI, Family Sharing entitlement checks, and server-side webhook verification."
    },
    {
      title: "iPadOS Productivity & Split Views",
      detail:
        "Apple Pencil annotations, multi-window scenes, and field-ready offline forms."
    },
    {
      title: "Xcode Cloud & Fastlane CI/CD",
      detail:
        "Automated provisioning profile sync, unit testing, and one-click TestFlight deployment."
    }
  ],
  techStack: [
    "Swift 6 & Swift Concurrency",
    "SwiftUI & UIKit",
    "SwiftData / CoreData",
    "StoreKit 2",
    "HealthKit & CareKit",
    "CoreBluetooth (BLE)",
    "Keychain & CryptoKit",
    "Swift Package Manager",
    "Xcode Cloud & Fastlane",
    "TestFlight & App Store Connect"
  ],
  caseStudy,
  faqs: [
    {
      question: "Are your iOS developers based locally in Austin, Texas?",
      answer:
        "No. Our engineering studio operates in Kolkata, India and collaborates remotely with Austin founders during a dedicated Central Time morning overlap [PLACEHOLDER: confirm hours]. We never claim a physical US address or phone line."
    },
    {
      question: "How much does it cost to build a native iOS app for an Austin startup?",
      answer:
        "Pricing depends on API complexity, hardware/HealthKit integration, and backend scope. Fixed-scope iOS discovery and MVP engagements typically start around [PLACEHOLDER: insert starting iOS pricing range] under written milestones."
    },
    {
      question: "Should we build native iOS (Swift) or cross-platform Flutter / React Native?",
      answer:
        "Native Swift is strongly preferred when you rely deeply on CoreBluetooth wearables, HealthKit, StoreKit 2, Apple Watch companions, or strict medical UI polish. If a shared mobile codebase meets your roadmap better, we engineer Flutter and React Native apps too."
    },
    {
      question: "Can you rescue an older UIKit or Objective-C iOS app before iOS SDK deadlines?",
      answer:
        "Yes. We audit deprecated APIs, wire missing Apple Privacy Manifests, fix ARC memory leaks via Xcode Instruments, and migrate screens incrementally to SwiftUI."
    },
    {
      question: "Do you handle Apple App Store submission and review rejections?",
      answer:
        "Yes. We prepare metadata, App Privacy Nutrition Labels, demo reviewer credentials, and resolve Guideline 2.1/5.1 questions directly in App Store Connect under your organization account."
    },
    {
      question: "Who holds the Apple Developer account and Swift source code?",
      answer:
        "Your company owns the Apple Developer Program account, certificates, and GitHub repository from sprint one, with full IP assigned per contract."
    }
  ],
  outboundLinks: {
    primaryServiceUrl: "/services/ios-app-development/",
    primaryServiceLabel: "iOS App Development Practice",
    contactUrl: "/contact/?service=ios",
    blogUrl: "/blog/flutter-vs-react-native-enterprise-comparison/",
    blogLabel: "Native vs. Cross-Platform Mobile Engineering Guide",
    authorityCategory: "iOS"
  },
  inboundContextLinksHeading: "Related Austin & mobile engineering hubs",
  relatedLinks: [
    {
      label: "Texas Software Engineering",
      sublabel: "Parent state hub across Austin, Houston, and Dallas",
      href: "/locations/texas/"
    },
    {
      label: "Austin Android App Development",
      sublabel: "Companion native Kotlin & Jetpack Compose engineering in Austin",
      href: "/locations/texas/austin/android-app-development/"
    },
    {
      label: "Austin DevOps & Kubernetes Consulting",
      sublabel: "Scalable EKS/GKE mobile backends and CI/CD pipelines",
      href: "/locations/texas/austin/devops-consulting/"
    },
    {
      label: "Los Angeles Android Development",
      sublabel: "Native Kotlin media and consumer app engineering on PT overlap",
      href: "/locations/california/los-angeles/android-app-development/"
    },
    {
      label: "Houston Field Android Engineering",
      sublabel: "Ruggedized offline Kotlin & logistics apps in Texas",
      href: "/locations/texas/houston/android-app-development/"
    },
    {
      label: "Telehealth iOS Case Study",
      sublabel: "Review our 6-week native Swift consultation platform build",
      href: "/portfolio/telehealth-ios-consultation-app/"
    }
  ],
  defaultFormProjectType: "iOS App (Swift / SwiftUI)"
};

export default function AustinIosAppPage() {
  return <DedicatedPracticePage data={PAGE_DATA} />;
}
