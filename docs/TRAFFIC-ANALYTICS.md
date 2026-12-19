# PharmaCode — Weekly Traffic & Growth Report (Web + Android App)

> **Last Updated:** `2026-12-19` (IST)  
> **Data Sources:** **Vercel Web Analytics & Usage** (`pharmacode.in` + `pharmacode.vercel.app`) • **Google Play Console** (`NexPharmaTech` / `com.pharmacode.bpharm`)  
> **Update Cadence:** Weekly (every Saturday/Sunday — append a row to the [Weekly Update Log](#weekly-update-log) below and refresh charts).

---

## Executive Snapshot

| Platform & Metric | Latest Period | Growth vs Prior | Key Context |
| :--- | :---: | :---: | :--- |
| **Web — Unique Visitors (30d)** | **`1,994`** | **`+70%`** | Prev 30d: `1,169` (`838` in last 7d, `+29%`) |
| **Web — Page Views (30d)** | **`5,947`** | **`+33%`** | Prev 30d: `4,460` (`2,412` in last 7d, `+45%`) |
| **Web — Bounce Rate** | **`54%` (7d)** / `56%` (30d) | **`-2pp` (7d)** | Avg depth: `2.98` pages/visitor |
| **Web — AI / GEO Referrals (30d)** | **`31` vis / `45` pv** | Emerging | ChatGPT `21`, Gemini `5`, Perplexity `3`, Claude `2` |
| **App — Device Acquisitions (28d)** | **`492`** | **`+154%`** | Peak: `66` installs on `Dec 17` |
| **App — Monthly Active Devices (28d)** | **`346`** | **`+105%`** | Daily MAU curve hit `476*` (prelim `Dec 16`) |
| **App — Device First Opens (28d)** | **`314`** | **`+118%`** | `63.8%` open rate from acquisitions |
| **App — Installed Audience** | **`132 → 392`** | **`+197%`** | Install base: `131 → 413` (`+215%`) |
| **App — Store Conversion Rate** | **`52.6%`** | Default listing | `724` visitors (active CVR: `64.93%`) |
| **App — Rating & Android Vitals** | **`5.00★` \| `0.00%` Crash** | `0.00%` ANR | Slow cold start: `6.67%` (optimization opportunity) |
| **App — Revenue (28d)** | **`₹58.3`** | **`+19%`** | 7-day retention: `16` devices (`+433%`) |

---

## 1. Synchronized Ecosystem Surge (Web + Android App)

![Synchronized Dual-Platform Growth Surge](./traffic-report/07_web_vs_app_synced_surge.png)

- **Shared Breakout Date (`Dec 6, 2026`):** Both the website and the Android app accelerated sharply on the exact same day:
  - **Web:** jumped from `37.5` → **`101.5` visitors/day** (`+171%` run-rate)
  - **App Acquisitions:** jumped from `~5` → **`33+` installs/day** (peak `66` on `Dec 17`)
  - **App DAU:** jumped from `~14` → **`92*` daily active users** (`Dec 16` prelim)
- **Net App Growth (`Nov 21 – Dec 17`):** **`492`** acquisitions minus **`206`** losses = **`+286` net devices added** in 27 days.

---

## 2. Google Play Store Funnel & Android Vitals Scorecard

![Play Store Funnel and Android Vitals Rings](./traffic-report/08_playstore_funnel_and_vitals_rings.png)

- **Impressions → Installs Funnel (Last 28d):** `3,590` impressions (`-38%`) → `724` store listing visitors → **`492`** acquisitions (**`52.6%`** listing CVR, **`64.93%`** active CVR) → **`314`** first opens (`+118%`).
- **Stability & Quality:** **`0.00%` user-perceived crash rate**, **`0.00%` ANR rate**, **`5.00★`** rating (`3/3` five-star reviews from India on `Dec 8, 2026`), **`3.72%`** user loss rate (`-1.01%` better).
- **Action Item (Flutter Startup):** `6.67%` slow cold start (`+6.42%` vs peers median) — defer non-critical initialization after first frame.

---

## 3. App Retention Base, OS Stack & Acquisition Sources

![App Growth, OS Stack and Traffic Sources](./traffic-report/09_playstore_growth_and_stack_matrix.png)

- **Installed Base Mix (`413` devices, `Dec 17`):**
  - **Countries:** India **`398` (`96.37%`)**, Yemen `2` (`0.48%`), Canada `1` (`0.24%`), Germany `1` (`0.24%`).
  - **App Versions:** `v1.0.57 (60)`: **`193` (`46.73%`)**, `v1.0.60 (63)`: **`92` (`22.28%`)**, `v1.0.53 (56)`: `54` (`13.08%`), `v1.0.18 (20)`: `23` (`5.57%`).
  - **Android Versions:** **Android 16: `161` (`38.98%`)**, Android 15: `79` (`19.13%`), **Android 17: `47` (`11.38%`)**, Android 14: `42` (`10.17%`).
  - **Form Factor (27d Acquisitions):** Phone **`470` (`95.53%`)**, Tablet `9` (`1.83%`), Unreported `13` (`2.64%`).
- **Play Store Traffic Sources (`376` tracked installs, `Nov 21 – Dec 16`):**
  - **Ads & Referrals:** **`238` (`63.3%`)** *(largely driven by `pharmacode.in` web → app funnel)*
  - **Google Play Explore:** **`68` (`18.1%`)**
  - **Google Play Search:** **`66` (`17.6%`)** *(opportunity to expand ASO keywords & activate `BPharm Core Keywords` custom listing)*

---

## 4. Website Daily Traffic Spline & Engagement Depth (Vercel)

![30-Day Real Traffic Spline and P/V Engagement Ribbon](./traffic-report/01_daily_traffic_spline_ribbon.png)

- **Peak Day:** `Dec 18, 2026` — **`174` unique visitors** and **`574` page views** (`3.30` pages/visitor).
- **Partial Day Note:** `Dec 19` (`58` vis / `212` pv up to ~1:29 PM IST) is marked as hollow diamonds.

---

## 5. Cumulative Web Velocity & Weekly Rhythm Radar

![Cumulative Growth S-Curve and Polar Radar](./traffic-report/02_cumulative_and_weekday_polar.png)

- **Acceleration Bonus:** `+815` extra visitors above the early-period pace (`37.5 vis/day`) across full days (`Nov 19 – Dec 18`).
- **Best Days of Week:** **Wednesday** (`78` avg vis/day) for reach; **Friday** (`237` avg pv/day) for deepest reading sessions.

---

## 6. Visitor Flow Architecture (Alluvial / Sankey)

![Visitor Flow Alluvial Sankey Diagram](./traffic-report/03_traffic_flow_sankey_channels.png)

- **Canonical Redirect Opportunity:** **`645` visitors (`32.3%`)** still arrive on `pharmacode.vercel.app` instead of `pharmacode.in`. Adding a `308` redirect in Vercel Domains consolidates SEO equity cleanly onto `pharmacode.in`.

---

## 7. Referrers (Search vs AI/GEO) & Fastest-Growing Pages

![Referrer Bubble Matrix and Top Pages Slope](./traffic-report/04_referrers_and_pages_lollipop_bubble.png)

| Top Page | 30d Visitors | Last 7d Visitors | Weekly Pace Change |
| :--- | :---: | :---: | :---: |
| `/syllabus/semester-1` | `323` | **`186`** | **`+346%`** |
| `/syllabus` | `125` | **`59`** | **`+194%`** |
| `/` (Home) | `523` | **`240`** | **`+179%`** |
| `/syllabus/semester-1/bp101t-basics-of-python-programming-for-pharmaceutical-sciences` | `227` | **`91`** | **`+120%`** |
| `/notes` | `509` | **`172`** | `+68%` |
| `/blog/free-pharmaceutical-quality-assurance-certification` | `202` | **`68`** | `+67%` |
| `/blog/free-pharmacovigilance-courses-who-umc` | `363` | **`99`** | `+23%` |

---

## 8. Web Audience Tech Stack Sunburst & Geographic Shift

![3-Ring Sunburst and Geographic Slope](./traffic-report/05_audience_nested_donut_sunburst.png)

- **Mobile-First India Student Base:** India jumped **`77% → 85%`** (`+8pp`) and Mobile jumped **`66% → 73%`** (`+7pp`) in the last 7 days (`69%` Android, `63%` Chrome Mobile).

---

## 9. Vercel Infrastructure Health & Quota Telemetry

![Executive Health Gauges and Vercel Infrastructure Telemetry](./traffic-report/06_infrastructure_radial_gauges.png)

- **30d Usage (`Nov 18 – Dec 18`):** `260K` CDN requests • `4.38 GB` Fast Data Transfer • `3.02 GB` Origin Transfer • `368K` ISR Reads / `946` Writes (**`99.7%`** efficiency) • `40.5K` Function Invocations (**`0%` Error, `0%` Timeout**) • Web Analytics `5.7K / 50K` Hobby events.
- **Missing Telemetry:** Enable `@vercel/speed-insights` (`0` events currently) to collect real student Core Web Vitals (`LCP`, `INP`, `CLS`).

---

## Priority Action Plan

1. **Redirect `pharmacode.vercel.app` → `pharmacode.in` (`308`):** Recovers `32.3%` split traffic and strengthens SEO authority.
2. **Enable `@vercel/speed-insights`:** Unlock real-user mobile `LCP/INP/CLS` metrics.
3. **Optimize Flutter Cold Start (`6.67%` → `<3%`):** Defer secondary SDK init (`FCM`, ads preload, remote sync) past first frame.
4. **Boost Play Store Search ASO (`17.6%` → `30%+`):** Impressions dropped `-38%` while CVR stayed huge (`52.6%`) — scale keywords & custom store listing `BPharm Core Keywords` to capture more organic pharmacy students.
5. **Double Down on Sem-1 & GEO Content:** `/syllabus/semester-1` (`+346%`) and AI referrals (`31` visits from ChatGPT/Gemini/Perplexity/Claude) prove B.Pharm students are discovering PharmaCode via both Google & AI search.

---

## Complete Aligned Daily Data Log (`2026-11-19` to `2026-12-19`)

| Date | Web Vis | Web PV | App Acq | App Loss | App DAU | App MAU | Installed Aud |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `2026-11-19` | 38 | 209 | — | — | — | — | — |
| `2026-11-20` | 31 | 111 | — | — | — | — | — |
| `2026-11-21` | 43 | 191 | 9 | 5 | 24 | 192 | 132 |
| `2026-11-22` | 26 | 140 | 2 | 3 | 11 | 188 | 131 |
| `2026-11-23` | 29 | 118 | 3 | 2 | 11 | 188 | 133 |
| `2026-11-24` | 24 | 85 | 3 | 4 | 7 | 183 | 126 |
| `2026-11-25` | 47 | 142 | 3 | 5 | 11 | 187 | 133 |
| `2026-11-26` | 33 | 72 | 9 | 8 | 14 | 185 | 139 |
| `2026-11-27` | 36 | 123 | 5 | 3 | 11 | 187 | 126 |
| `2026-11-28` | 31 | 143 | 4 | 5 | 16 | 186 | 130 |
| `2026-11-29` | 26 | 102 | 8 | 5 | 14 | 184 | 135 |
| `2026-11-30` | 56 | 145 | 6 | 6 | 12 | 181 | 129 |
| `2026-12-01` | 38 | 130 | 3 | 2 | 7 | 179 | 137 |
| `2026-12-02` | 41 | 118 | 5 | 1 | 15 | 179 | 137 |
| `2026-12-03` | 42 | 117 | 3 | 2 | 16 | 179 | 143 |
| `2026-12-04` | 47 | 162 | 6 | 2 | 17 | 180 | 154 |
| `2026-12-05` | 51 | 100 | 4 | 4 | 14 | 182 | 144 |
| `2026-12-06` | 77 | 222 | 17 | 3 | 30 | 192 | 162 |
| `2026-12-07` | 95 | 307 | 42 | 15 | 62 | 229 | 190 |
| `2026-12-08` | 81 | 180 | 31 | 7 | 67 | 260 | 213 |
| `2026-12-09` | 96 | 241 | 42 | 16 | 80 | 296 | 230 |
| `2026-12-10` | 82 | 163 | 37 | 12 | 77 | 320 | 249 |
| `2026-12-11` | 89 | 214 | 23 | 9 | 69 | 336 | 270 |
| `2026-12-12` | 80 | 241 | 31 | 16 | 73 | 364 | 287 |
| `2026-12-13` | 77 | 180 | 21 | 14 | 66 | 380 | 290 |
| `2026-12-14` | 79 | 267 | 33 | 15 | 85* | 419* | 311 |
| `2026-12-15` | 89 | 218 | 33 | 15 | 86* | 445* | 314 |
| `2026-12-16` | 129 | 297 | 40 | 18 | 92* | 476* | 341 |
| `2026-12-17` | 156 | 423 | **66** | 9 | — | — | **392** |
| `2026-12-18` | **174** | **574** | — | — | — | — | — |
| `2026-12-19`* | 58 | 212 | — | — | — | — | — |

*\*Preliminary (Play Console `Dec 14–16`) or partial day (Vercel `Dec 19` till ~1:29 PM IST).*

---

## Weekly Update Log

| Week Ending | Web Vis (7d / 30d) | Web PV (7d / 30d) | App Acq (28d) | App MAU | Install Base | Rating / Crash | Notes |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| **`2026-12-19`** | `838` / `1,994` | `2,412` / `5,947` | `492` (`+154%`) | `346` (`476*`) | `413` | `5.00★` / `0.00%` | Baseline weekly snapshot; Dec 6 co-explosion across Web & App |
| *(next week)* | — | — | — | — | — | — | Add weekly snapshot here |

### Weekly Refresh Checklist
1. Pull latest **7d & 30d** metrics from Vercel (`Analytics` + `Usage`).
2. Pull latest **28d** metrics from Play Console (`Dashboard` + `Statistics` + `Android Vitals`).
3. Regenerate charts into `docs/traffic-report/`, append one row to **Weekly Update Log**, and commit to `main`.
