import type { Metadata } from "next";
import CityServicePage from "@/components/locations/CityServicePage";
import { buildCityServiceMetadata } from "@/lib/city-services-data";

export const metadata: Metadata = buildCityServiceMetadata(
  "california",
  "san-diego",
  "android-app-development"
);

export default function Page() {
  return (
    <CityServicePage
      stateSlug="california"
      citySlug="san-diego"
      serviceSlug="android-app-development"
      extraSection={{
        eyebrow: "Torrey Pines Biotech, Defense & Consumer Mobile",
        heading: "San Diego Kotlin App Development & Hardware Telemetry",
        paragraphs: [
          "San Diego biotech devices, defense-adjacent field engineering teams, and wireless hardware innovators across Sorrento Valley and UTC require native Kotlin Android apps capable of deterministic Bluetooth Low Energy (BLE) pairing, offline SQLite persistence, and reliable background sync.",
          "We engineer Jetpack Compose interfaces backed by Kotlin Coroutines, Flow state management, Room WAL databases, and Android Keystore hardware encryption tuned for 120Hz responsiveness."
        ],
        bullets: [
          {
            title: "Native Kotlin & Jetpack Compose UI",
            detail:
              "Clean declarative Material You components with Hilt dependency injection and macrobenchmark startup profiles."
          },
          {
            title: "BLE Sensors & Offline Room Persistence",
            detail:
              "Resilient Bluetooth GATT pairing and WorkManager retry queues preserving field telemetry without cellular signal."
          },
          {
            title: "Pacific Time Morning Engineering Overlap",
            detail:
              "Live sprint demos, Play Internal Testing tracks, and Day 1 Git repository commits for San Diego product teams."
          }
        ]
      }}
      extraFaqs={[
        {
          question: "Do you specialize in native Kotlin app development for San Diego BLE and IoT devices?",
          answer:
            "Yes. Our Android engineers build native Kotlin apps integrating Android BluetoothGatt, foreground telemetry services, and Room SQLite offline queues."
        },
        {
          question: "How do you manage CCPA/CPRA privacy controls in San Diego Android applications?",
          answer:
            "We implement consent-gated analytics, encrypted Android Keystore token storage, and minimal permission scopes aligned with Google Play Data Safety requirements."
        }
      ]}
      extraLinks={[
        {
          label: "Android App Development in Los Angeles",
          sublabel: "Southern California Kotlin & Jetpack Compose",
          href: "/locations/california/los-angeles/android-app-development/"
        },
        {
          label: "Android App Development in Austin",
          sublabel: "Central Texas Kotlin mobile engineering",
          href: "/locations/texas/austin/android-app-development/"
        },
        {
          label: "Native Android Practice",
          sublabel: "Kotlin architecture & Play Store delivery",
          href: "/services/android-app-development/"
        }
      ]}
    />
  );
}
