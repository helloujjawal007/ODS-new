import type { BlogPost } from "@/lib/blog-data";
import { AUTHOR_DIRECTORY } from "@/lib/authors-data";

const post: BlogPost = {
  "slug": "android-jetpack-compose-baseline-profiles-startup",
  "metaTitle": "Android Baseline Profiles Guide",
  "title": "Cutting Cold-Start Latency in Jetpack Compose Using Android Baseline Profiles",
  "excerpt": "Accelerating initial screen render times on Android devices by collecting Jetpack Macrobenchmark execution traces and bundling ART AOT Baseline Profiles with R8.",
  "category": "Mobile Engineering",
  "publishedAt": "December 3, 2026",
  "publishedAtIso": "2026-12-03T00:00:00+05:30",
  "publishedModifiedIso": "2026-12-12T23:50:00+05:30",
  "lastUpdatedLabel": "December 12, 2026",
  "featured": false,
  "coverImage": "/images/blog_dec03_android_baseline_profiles.webp",
  "pillar": "android-app-development",
  "toc": [
    {
      "id": "compose-jit-cold-start",
      "title": "Why Compose Cold Starts Lag on First Install"
    },
    {
      "id": "macrobenchmark-generation",
      "title": "Automating Baseline Profile Generation in CI"
    },
    {
      "id": "r8-startup-dex-layout",
      "title": "Startup DEX Layout & Measured Field Gains"
    }
  ],
  "content": "\n## Why Compose Cold Starts Lag on First Install\n\nBecause Jetpack Compose renders UI components as library Kotlin bytecode distributed inside your APK instead of precompiled OEM framework classes, fresh app installs interpret or JIT-compile core composable measure passes during the user's very first session. On mid-tier Android handsets, unoptimized startup JIT work commonly pushes Time to Initial Display past two seconds alongside visible frame jank on first scroll.\n\nAcross our [Native Android App Projects](/services/android-app-development/), bundling curated ART Baseline Profiles directs the Android runtime and Play Store Cloud Profiles to ahead-of-time compile critical UI initialization paths during app installation.\n\n## Automating Baseline Profile Generation in CI\n\nHand-maintaining class-name rule files breaks whenever composable signatures change. Use the official Gradle `androidx.baselineprofile` plugin alongside UI Automator user journeys covering launch, bottom-bar tab switches, and lazy-list fling physics:\n\n```kotlin\n@RunWith(AndroidJUnit4::class)\nclass StartupBaselineGenerator {\n  @get:Rule\n  val baselineRule = BaselineProfileRule()\n\n  @Test\n  fun generateStartupProfile() = baselineRule.collect(\n    packageName = \"in.cloudconsultancy.mobile\",\n    includeInStartupProfile = true\n  ) {\n    pressHome()\n    startActivityAndWait()\n    device.wait(Until.hasObject(By.res(\"home_feed_list\")), 5_000)\n  }\n}\n```\n\n## Startup DEX Layout & Measured Field Gains\n\nMarking `includeInStartupProfile = true` prioritizes critical launch classes into the primary `classes.dex` file under [Android Baseline Profiles Documentation](https://developer.android.com/topic/performance/baselineprofiles/overview) and [Jetpack Macrobenchmark Guidelines](https://developer.android.com/topic/performance/benchmarking/macrobenchmark-overview). Combine Baseline Profiles with R8 full-mode shrinking to cut median cold startup latency by 30% to 40% across mid-range production fleets.\n    ",
  "readingTime": "2 min read",
  "author": AUTHOR_DIRECTORY["Janki"]
};

export default post;
