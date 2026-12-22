# PharmaCode — Agent Engineering Rules

Permanent engineering guidelines for agents working on the PharmaCode repository (Next.js 14 web platform and Flutter mobile application).

---

## 1. Architecture Consistency
- **Single Source of Truth**: All B.Pharm syllabus data (semesters, subjects, units, course codes, hours, and credits) must reside strictly in `lib/syllabus.ts` matching `lib/types.ts`. Never hardcode course structures in UI components.
- **Next.js 14 App Router**: Follow modern App Router conventions. Server components by default; use `"use client"` only when interactivity (hooks, state, browser events) is required.
- **Flutter Architecture**: Maintain clean separation in `pharmacode_app/lib` across `core/`, `data/`, `models/`, `screens/`, `services/`, and `widgets/`. Manage cross-cutting state with Riverpod providers.
- **Reference**: Detailed architectural patterns live in the `pharmacode-architecture` skill.

---

## 2. Clean & Maintainable Code
- Write self-documenting code with explicit variable and function names.
- Avoid large monolithic files. Extract reusable presentation widgets into `components/` and business logic into `lib/` or `services/`.
- Remove dead code, console logs, and temporary debug snippets before declaring tasks complete.

---

## 3. Professional UI/UX & Brand Standards
- **Brand Tokens**: Adhere strictly to brand colors in `tailwind.config.ts`:
  - Navy `#1A2B6B`, Secondary Blue `#4C6EF5`, Surface `#F0F4FF`, Card `#FFFFFF`, Muted `#6B7FA3`.
  - Semester colors (Sem 1 to 8): `#4C6EF5`, `#10B981`, `#F59E0B`, `#EC4899`, `#8B5CF6`, `#06B6D4`, `#F97316`, `#BE185D`.
- **Typography**: Display: `Nunito` (`font-display`), Body: `DM Sans` (`font-sans`), Codes: `JetBrains Mono` (`font-mono`).
- **Touch & Mobile Ergonomics**: Minimum touch target `44x44px` with `8px` spacing. Never allow unintended horizontal scrolling on mobile.
- **Reference**: Follow the `pharmacode-ui-ux` and `ui-ux-pro-max` skills for layout and token architecture.

---

## 4. Secure Backend & Database Operations
- **Secret Management**: Never commit hardcoded API keys, tokens, or plaintext passwords in repository files. Use environment variables (`process.env.*`) and `.env.local`.
- **Admin Endpoints**: All `/api/admin/*` routes must enforce session validation before executing data operations or queries.
- **Error Handling**: Sanitize API responses. Never leak database schemas, environment variables, or internal stack traces in HTTP responses.
- **Reference**: Perform vulnerability audits using the `security-audit` skill.

---

## 5. Type Safety & API Validation
- **Strict TypeScript**: Do not use `any`. Always use explicit types defined in `lib/types.ts` (Web) or Dart models (Mobile).
- **Standardized API Contracts**: Structure JSON responses consistently:
  ```json
  { "ok": true, "data": { ... } }
  { "ok": false, "error": "Descriptive message" }
  ```
- **Client Compatibility**: Always maintain backward compatibility for existing Flutter app releases (`v1.0.38+` to `v1.0.40+`) when modifying backend API endpoints.
- **Reference**: Follow the `api-and-interface-design` skill for contract engineering.

---

## 6. Performance & Optimization
- Leverage Next.js static page generation for syllabus and blog content (`trailingSlash: true`).
- Optimize Core Web Vitals (LCP < 2.5s, CLS < 0.1, INP < 200ms).
- Avoid data waterfalls: fetch independent data in parallel using `Promise.all()`.
- Use Next.js `<Image />` or optimized WebP/SVG for visual assets with defined dimensions.
- **Reference**: Follow `react-best-practices` and `debug-optimize-lcp` skills.

---

## 7. Accessibility (A11y)
- Target WCAG 2.1 AA compliance across all web views.
- Ensure minimum contrast ratio of `4.5:1` for normal body text and `3:1` for large headings.
- Always provide descriptive `aria-label` for icon-only buttons (such as search, bookmark, and download triggers).
- Preserve visible focus indicators on all interactive elements for keyboard navigability.
- **Reference**: Follow the `a11y-debugging` skill.

---

## 8. Testing & Verification Before Completion
- **Evidence Over Assertions**: Never claim code works without running verification commands and observing clean outputs.
- **Mandatory Pre-Commit Gates**:
  1. `npx tsc --noEmit` (0 errors)
  2. `npm run lint` (0 errors, 0 warnings)
  3. `npm run build` (successful production build)
- **TDD Workflow**: For new features and bugfixes, write test cases first, observe failure, then implement minimal code to pass.
- **Reference**: Follow `test-driven-development`, `systematic-debugging`, and `verification-before-completion` skills.

---

## 9. Pharmaceutical & Academic Accuracy
- **PCI NEP 2020 Compliance**: Syllabus entries must follow official Pharmacy Council of India guidelines. Every theory subject has exactly 5 units (`I` to `V`).
- **Course Codes**: Enforce canonical code pattern `BP[Sem][Num][Type]` (e.g., `BP101T`, `BP107P`).
- **Zero Medical Advice / Zero Hallucination**: PharmaCode is an academic study companion. Never provide medical diagnosis, drug dosing prescriptions, or unverified claims.
- **Reference**: Follow the `pharmacode-content-accuracy` skill.

---

## 10. Specialized Skill Triggers
When working on specific workflows, invoke and adhere to the corresponding specialized skill:
- **Prompt Optimization & Casual Inputs**: `prompt-architect` (Auto-expand brief/casual prompts into full 5-vector engineering specs)
- **TDD & Fixes**: `test-driven-development`, `systematic-debugging`
- **Code Reviews**: `code-review`
- **Design Systems**: `ui-ux-pro-max`, `pharmacode-ui-ux`
- **Security Audits**: `security-audit`
- **API Contracts**: `api-and-interface-design`
- **Testing & E2E**: `pharmacode-quality-assurance`, `playwright-cli`
- **SEO & Google Search Audits**: `seo` (Agentic SEO Skill — use for all technical SEO, sitemap, schema, metadata, Core Web Vitals, E-E-A-T, and Search Console tasks)
- **Pharma Syllabus**: `pharmacode-content-accuracy`, `pharmacode-architecture`

---

## 11. SEO, GEO & AEO Standards (Mandatory for All New Pages & Blogs)
Every new page, blog post, or content update on `pharmacode.in` must satisfy all three pillars out of the box:
- **SEO (Technical & On-Page)**:
  - Export Next.js `Metadata` with `alternates: { canonical: absUrl("/...") }` (trailing slash) and `buildSocialMetadata(...)`.
  - Register the new route in [app/sitemap.ts](file:///h:/PharmaCode/app/sitemap.ts) and, if it is a major guide/hub, in [app/llms.txt/route.ts](file:///h:/PharmaCode/app/llms.txt/route.ts) and [app/llms-full.txt/route.ts](file:///h:/PharmaCode/app/llms-full.txt/route.ts).
  - Register unique, content-value images (diagrams, study notes previews, blog feature/kit previews) in [app/image-sitemap.xml/route.ts](file:///h:/PharmaCode/app/image-sitemap.xml/route.ts) under their canonical page `<url>` with descriptive `<image:title>` and `<image:caption>`. Never rename already-indexed image URLs; never list repeated UI assets (`logo.png`, `favicon.*`, `og-image.png`, `qr-payment.jpeg`) across multiple `<url>` entries.
  - Always set explicit `sizes` on `<Image />` components, use keyword-rich hyphenated filenames for **new** images, and keep heading hierarchy strict (`<h1>` → `<h2>` → `<h3>`).
- **AEO (Answer Engine Optimization)**:
  - Include question-phrased `<h2>`/`<h3>` headings (e.g., `"What is ...?"`) followed immediately by a concise **40–55 word** direct-answer `<p>` (`.answer-block` or `.article-summary`) — never hide primary FAQ questions inside `<span>` tags.
  - Use `<ol>`/`<ul>` lists (5–9 items) or a `<table>` (≤4 columns) for comparisons/steps.
  - Emit `articleSchema(...)` (for blogs, includes `speakable`) and `breadcrumbSchema(...)` via `<JsonLd />` from `lib/schema.ts`.
- **GEO (Generative Engine Optimization & E-E-A-T)**:
  - Render content via Server Components (SSR) so AI crawlers see full text without JS execution.
  - Cite authoritative primary sources (`pci.nic.in`, `cdsco.gov.in`, `who.int`, `ich.org`) using `<cite>` and `rel="noopener noreferrer"`.
  - Display visible `datePublished` / `dateModified` and editorial/academic review attribution.
