# TODO_REAL_DATA.md: Placeholders Requiring Verified Client & Team Data

This document tracks all anonymized placeholders, illustrative metrics, team bios, certifications, and photography in `cloudconsultancy.in` that should be replaced with verified real-world production assets once client permissions and team photographs are gathered.

---

## 1. Client Company Names & Case Studies
All case studies have been anonymized to protect client confidentiality and eliminate unverified brand claims.

| Current Anonymized Identifier | Route / File Reference | Proposed Production Client / Note |
|---|---|---|
| **Private Wealth Advisory (2024)** | `/portfolio/fintech-portfolio-dashboard/` | Replace with actual wealth management client name and logo if NDA permits. |
| **Cloud Infrastructure SaaS (2024)** | `/portfolio/saas-technical-seo-architecture/` | Replace with real B2B developer tool SaaS client name. |
| **Telehealth Clinic (2025)** | `/portfolio/telehealth-ios-consultation-app/` | Replace with real healthcare clinic or digital health company. |
| **Urban Mobility Operator (2024)** | `/portfolio/fleet-mobility-cross-platform-app/` | Replace with real fleet / vehicle dispatch company. |
| **B2B Hardware Distributor (2025)** | `/portfolio/b2b-salesforce-quoting-automation/` | Replaced legacy "Innotech" inconsistency; insert real US distribution client. |
| **Productivity SaaS (2025)** | `/portfolio/modular-analytics-design-system/` | Replaced legacy "Zenith" placeholder; insert verified B2B SaaS client. |
| **Specialty Apparel Brand (2024)** | `/portfolio/specialty-apparel-shopify-store/` | Replaced legacy "Aeterna" placeholder; insert verified Shopify Plus brand. |

---

## 2. Production Metrics & Retrospective Data
The following metrics have been toned down from exaggerated claims (e.g., "0 governor limit breaches", "100% on-time", "0.00 CLS", "perfect 100/100 CWV", "sub-15 minute P1 SLA") to realistic engineering benchmarks. Once audited analytics or APM logs are exported, update these figures in `src/lib/site-metrics.ts` and `src/lib/portfolio-data.ts`:

- **Page Speed Metrics**:
  - Largest Contentful Paint (LCP): `< 1.2s` (Target: verified RUM from Cloudflare / Google Search Console).
  - Average Page Load: `0.8s` (Wealth Dashboard).
  - First Input Delay / INP: `< 100ms`.
  - Cumulative Layout Shift: `< 0.05`.
- **Business Outcomes**:
  - `+44%` Inbound Qualified Inquiries (Wealth Portal).
  - `+160%` Organic Search Impressions (SaaS Technical SEO).
  - `-28%` Missed Patient Consultations (Telehealth iOS App).
  - `65%` Faster Quoting Cycle (Salesforce CPQ / LWC).
  - `+38%` Checkout Completion Rate (Shopify Plus).
- **Service SLAs**:
  - Production Uptime SLA: `99.9%` (unified site-wide; replaced contradictory claims of 99.98%, 99.9%, and 99.99%).
  - Test Suite Coverage: `85%–90%` (unified site-wide; replaced contradictory claims of 90%, 95%, and 100%).

---

## 3. Team Member Bios, Certifications & Photography
Author and leadership profiles have been balanced across 4 key technical disciplines. Replace placeholder portraits in `public/images/` with verified headshots and confirm professional accreditations.

| Name & Role | File Path | Assets to Provide | Status |
|---|---|---|---|
| **Vikash Kumar**<br>Founder & Principal Solutions Architect | `src/app/about/AboutPage.tsx`<br>`src/lib/blog-data.ts` | Verified high-res headshot (`/images/team_architect_vikash.jpg`), verified LinkedIn profile, verified Salesforce CTA or Architect certifications. | Placeholder image stripped of EXIF/metadata; needs real portrait. |
| **Priya Sharma**<br>Lead Cloud & Next.js Architect | `src/app/about/AboutPage.tsx`<br>`src/lib/blog-data.ts` | Verified high-res headshot (`/images/team_architect_priya.jpg`), verified LinkedIn profile, AWS/GCP Solutions Architect credential ID. | Placeholder image stripped of EXIF/metadata; needs real portrait. |
| **Rahul Sengupta**<br>Lead Mobile Engineer | `src/app/about/AboutPage.tsx`<br>`src/lib/blog-data.ts` | Real headshot (`/images/team_architect_rahul.jpg`), GitHub profile link, published App Store app links. | Profile created; needs portrait image. |
| **Anjali Das**<br>Technical SEO & Systems Strategist | `src/app/about/AboutPage.tsx`<br>`src/lib/blog-data.ts` | Real headshot (`/images/team_architect_anjali.jpg`), LinkedIn profile, verified Google Search Console / Screaming Frog case logs. | Profile created; needs portrait image. |

---

## 4. Retained Assets (Stock / Illustrative Images Needing Replacement)
All images currently retained in `/public/images/` have been processed to strip all EXIF, IPTC, and C2PA camera metadata. Replace them with real screenshots of code, Figma design files, and production dashboards when ready:

1. `/images/about_team_studio.jpg` — Replace with real Kolkata studio/office photo or remote team meeting screenshot.
2. `/images/cloud_team_office.jpg` — Replace with real development workspace photo.
3. `/images/cloud_workspace_hero.jpg` — Replace with actual dual-monitor engineer workstation.
4. `/images/project_wealth_dashboard.jpg` — Replace with actual sanitized client dashboard screenshot.
5. `/images/project_saas_seo.jpg` — Replace with actual sanitized Google Search Console performance graph.
6. `/images/project_telehealth_ios.jpg` — Replace with actual iOS simulator screenshot or Figma design frame.
7. `/images/project_mobility_fleet.jpg` — Replace with real Flutter fleet management map screen.
8. `/images/project_salesforce_quoting.jpg` — Replace with real Lightning Web Component quotation builder screenshot.
9. `/images/project_analytics_design.jpg` — Replace with real Figma design system component token board.
10. `/images/project_apparel_store.jpg` — Replace with real mobile Shopify product page screenshot.
