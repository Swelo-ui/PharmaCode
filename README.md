# PharmaCode — [pharmacode.in](https://pharmacode.in)

> **Code • Cure • Care** — Complete PCI B.Pharm NEP 2020 Study Companion, Unit-Wise Notes, Career Kits, and AI Pharmacy Tutor across Web & Android.

PharmaCode is a dual-platform educational ecosystem consisting of a **Next.js 14 (App Router)** SEO/GEO/AEO web platform + API backend and a **Flutter** Android application (`com.pharmacode.bpharm`).

---

## Architecture Overview

| Platform | Tech Stack | Root |
|---|---|---|
| **Web & API Backend** | Next.js 14 (App Router), TypeScript, Tailwind CSS, Vercel (`bom1`) | `./` |
| **Android Mobile App** | Flutter (Dart 3.12+), Riverpod, Firebase Auth/FCM, Google Play Billing, AdMob | `./pharmacode_app/` |

---

## Key Features

- **PCI NEP 2020 Syllabus (Semesters 1–8):** Single-source-of-truth curriculum data in `lib/syllabus.ts` and `pharmacode_app/assets/data/syllabus.json` covering all semesters, subjects, course codes (`BP[Sem][Num][Type]`), credits, and 5-unit breakdowns.
- **Unit-Wise Notes & Career Kits:** Free Semester 1 PDFs, CRO Operations Manual, and specialized industry guides (Pharmacovigilance, Regulatory Affairs, Pharma Interview Prep, Clinical Data Management, QA & QMS Mastery).
- **Secure Offline PDF Vault (Android):** Encrypted in-app sandbox storage (`OfflineStorageService`) with background isolate processing and `FLAG_SECURE` screenshot protection (`SecurePdfReaderScreen`).
- **PharmaHelper AI Tutor:** Multi-provider AI tutor with syllabus RAG context and live pharmaceutical web grounding (`pharmacode_app/lib/services/ai/`).
- **SEO, AEO & GEO Ready:** Canonical trailing-slash URLs, dynamic `app/sitemap.ts`, `app/robots.ts`, `app/llms.txt`, `app/llms-full.txt`, and Schema.org JSON-LD (`lib/schema.ts`).

---

## Repository Structure

```text
├── app/                          # Next.js 14 App Router pages & API routes
│   ├── api/
│   │   ├── admin/                # Admin analytics, config, notifications, PDFs, auth
│   │   ├── notifications/        # Mobile & web notification broadcast feed
│   │   ├── pdfs/                 # PDF catalog & tracked download proxy
│   │   ├── purchase/             # Google Play IAP verification & entitlements
│   │   └── website/              # Public website runtime configuration
│   ├── blog/                     # Career & technical pharmacy guides
│   ├── notes/                    # Notes & study materials hub
│   ├── syllabus/                 # Dynamic semester & subject pages
│   ├── sitemap.ts                # Dynamic XML sitemap
│   ├── llms.txt/                 # AI crawler index
│   └── llms-full.txt/            # Extended AI crawler reference
├── components/                   # Reusable Next.js UI components
├── lib/                          # Syllabus data, types, schema, admin store
├── public/                       # Static assets, app-ads.txt, guide previews
└── pharmacode_app/               # Flutter Android application (v1.0.55+58)
    ├── android/                  # Gradle, ProGuard/R8 rules, AndroidManifest
    ├── assets/                   # Bundled syllabus JSON & WebP/PNG assets
    └── lib/
        ├── core/                 # ApiConstants, theme, ads, billing, security, animations
        ├── data/                 # Built-in notes, blogs, FAQs, ticker data
        ├── features/             # Riverpod auth, bookmarks, career, notifications, syllabus
        ├── models/               # Dart data models
        ├── screens/              # App screens (Home, Syllabus, Notes, AI, Profile, PDF)
        ├── services/             # PDF sync, Auth, AI rotation & web search services
        └── widgets/              # Markdown renderer & shared UI widgets
```

---

## Getting Started

### 1. Web Platform & API Backend

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

#### Verification & Production Build

```bash
npx tsc --noEmit
npm run lint
npm run build
npm start
```

#### Environment Variables (`.env.local`)

```bash
NEXT_PUBLIC_SITE_URL=https://pharmacode.in
SITE_URL=https://pharmacode.in
```

> Never commit `.env.local`, API keys, or signing secrets.

---

### 2. Flutter Android App (`pharmacode_app/`)

```bash
cd pharmacode_app
flutter pub get
flutter analyze --no-pub
```

#### Release APK & Play Store AAB Build

Ensure `pharmacode_app/android/key.properties` and `upload-keystore.jks` are configured locally (ignored by `.gitignore`):

```bash
flutter build apk --release --no-pub
flutter build appbundle --release --no-pub
```

Outputs:
- **APK:** `pharmacode_app/build/app/outputs/flutter-apk/app-release.apk`
- **AAB:** `pharmacode_app/build/app/outputs/bundle/release/app-release.aab`

---

## License

Academic curriculum structure follows Pharmacy Council of India (PCI) B.Pharm NEP 2020 guidelines. Copyright © PharmaCode.
