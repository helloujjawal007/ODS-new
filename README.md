# Cloud Consultancy — Engineering Website

Official Next.js 16 (App Router) + TypeScript website for **Cloud Consultancy** (`https://cloudconsultancy.in/`), covering custom web engineering, Cloud & DevOps, Salesforce CRM integrations, e-commerce, native/cross-platform mobile apps, technical SEO, US state & city-service hubs, and scheduled engineering notes.

---

## 1. Tech Stack

- **Framework:** Next.js `16.4.6` (App Router) + React `19.3.0` + TypeScript `5`
- **Styling:** Tailwind CSS v4 (`Newsreader`, `Public Sans`, `IBM Plex Mono` via `next/font/google`)
- **Icons:** `lucide-react`
- **Email / Forms:** `nodemailer` via `/api/contact/` and `/api/newsletter/` with honeypot anti-spam, CRLF sanitization, duplicate-submission prevention, and `/thank-you/` redirect
- **Security Headers:** Strict CSP, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, HSTS, and `poweredByHeader: false` in `next.config.ts`

---

## 2. Route Architecture (Per-Page Files & Dynamic Rendering)

Every page has its own dedicated `page.tsx` file under `src/app/`:

- **Core Pages:**
  - `/` (`src/app/page.tsx` -> `HomePage.tsx`) — `force-dynamic`
  - `/about/` (`src/app/about/page.tsx` -> `AboutPage.tsx`)
  - `/contact/` (`src/app/contact/page.tsx` -> `ContactPage.tsx`)
  - `/process/` (`src/app/process/page.tsx` -> `ProcessPage.tsx`)
  - `/salesforce/` (`src/app/salesforce/page.tsx` -> `SalesforcePage.tsx`)
  - `/thank-you/`, `/privacy/`, `/terms/`
- **Services (`/services/` + 9 Service Pages):**
  - `src/app/services/<slug>/page.tsx` for `website-development`, `seo`, `android-app-development`, `ios-app-development`, `cross-platform-app-development`, `ui-ux-design`, `shopify-bigcommerce-development`, `plugins-extensions-development`, `cloud-devops`
- **Portfolio (`/portfolio/` + 7 Case Studies):**
  - `src/app/portfolio/<slug>/page.tsx` for all 7 production case studies (`src/lib/portfolio-data.ts`)
- **US Locations (`/locations/`, 32 State Pages, 150 City-Service Hubs):**
  - Dedicated `src/app/locations/maryland/page.tsx` (with construction IT, Azure cloud, Baltimore/Gaithersburg/Rockville/Westminster coverage, and `QuickConsultationForm`)
  - Dedicated `src/app/locations/<state>/page.tsx` for all remaining 31 US states (`src/lib/locations-data.ts`)
  - Dedicated `src/app/locations/<state>/<city>/<service>/page.tsx` for all 150 city × discipline hubs (`src/lib/cities.ts`, `src/lib/city-services-data.ts`)
- **Engineering Blog (`/blog/` + 32 Articles):**
  - `src/app/blog/<slug>/page.tsx` (`force-dynamic`) backed by `src/lib/blog-data.ts` and `src/lib/scheduled-blog-posts.ts`
  - Automatic daily IST (`+05:30`) midnight publish scheduling (Nov 20 – Dec 5, 2026); future posts return HTTP `404` and stay excluded from `/blog/`, `/`, `/sitemap.xml`, and `/llms.txt` until their scheduled timestamp arrives
  - All blog posts standardize author attribution to `Anjali Das` and display the newest published article at the top of `/blog/`
- **Feeds & Discovery:**
  - `/sitemap.xml` (`src/app/sitemap.ts`), `/robots.txt` (`src/app/robots.ts`), `/llms.txt` (`src/app/llms.txt/route.ts`), `/.well-known/security.txt`

---

## 3. Dynamic SEO & Schema.org Architecture

- **Root `<head>` (`src/app/layout.tsx`):** Emits `Organization` / `ProfessionalService` (`#organization`), `WebSite` (`#website`), `<meta http-equiv="Content-Type" content="text/html; charset=utf-8" />`, and `<link rel="alternate" type="text/plain" href="/llms.txt" />`.
- **Per-Page Dynamic JSON-LD:**
  - **Service Pages:** `BreadcrumbList` + `Service` + `FAQPage`
  - **Location & City-Service Pages:** `BreadcrumbList` + `ProfessionalService` / `Service` + `FAQPage`
  - **Portfolio Case Studies:** `BreadcrumbList` + `CreativeWork` + `FAQPage`
  - **Blog Posts:** `BreadcrumbList` + `BlogPosting` + dynamic `FAQPage` (`buildBlogFaqs`)
  - **Core Hub Pages (`/`, `/about/`, `/services/`, `/portfolio/`, `/contact/`, `/process/`, `/locations/`, `/blog/`):** `BreadcrumbList` + page-type schema + `FAQPage` via `src/components/seo/FaqSection.tsx` and `src/lib/faq-data.ts`

---

## 4. Development & Verification Scripts

```bash
# Development server (hot reload)
npm run dev

# Type generation, TypeScript check, and ESLint
npx next typegen && npx tsc --noEmit && npm run lint

# Internal link audit & AI-fingerprint scan
node scripts/check-links.mjs
node scripts/scan-fingerprints.mjs

# Production build & server
npm run build   # or: npx next build --webpack
npm run start

# Full live HTTP, form, schedule, security header, alt-text & Schema.org QA suite
node scripts/qa-runner.mjs
```

---

## 5. Environment Variables (`.env.local`)

Configure SMTP credentials for `/api/contact/` and `/api/newsletter/` (when omitted locally, form validation still executes cleanly and logs delivery status safely):

- `SMTP_HOST`
- `SMTP_PORT`
- `SMTP_USER`
- `SMTP_PASS`
- `NEXT_PUBLIC_SITE_URL` (defaults to `https://cloudconsultancy.in`)
