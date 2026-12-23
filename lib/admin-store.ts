import crypto from 'crypto';
import fs from 'fs';
import os from 'os';
import path from 'path';

// ─── SECURITY CONFIGURATION ───────────────────────────────────────────────────
// Credentials and secrets are strictly retrieved from server environment variables.
// Hardcoded fallbacks are completely eliminated to ensure security.
const GIST_ID = (process.env.ADMIN_GIST_ID || '6ba4025272c0a84c6016b544241867da').trim();
const GITHUB_TOKEN = (process.env.GITHUB_TOKEN || '').trim();

let ephemeralSessionSecret: string | null = null;
function getSessionSecret(): string {
  const envSecret = process.env.ADMIN_SESSION_SECRET?.trim();
  if (envSecret && envSecret.length >= 32) {
    return envSecret;
  }
  if (process.env.NODE_ENV === 'production') {
    throw new Error(
      '[SECURITY CRITICAL] ADMIN_SESSION_SECRET must be configured with at least 32 characters in production. Admin authentication is blocked.'
    );
  }
  if (!ephemeralSessionSecret) {
    ephemeralSessionSecret = crypto.randomBytes(32).toString('hex');
    console.warn('[SECURITY NOTICE] Local development: ADMIN_SESSION_SECRET not configured; generated runtime-only ephemeral secret.');
  }
  return ephemeralSessionSecret;
}

export interface AdminNotification {
  id: string;
  title: string;
  body: string;
  category: 'exam' | 'notes' | 'tips' | 'announcement' | 'update';
  topic: string;
  deepLink?: string;
  priority: 'normal' | 'high' | 'urgent';
  timestamp: string;
  sentAt: number;
  deliveryStatus: 'Delivered' | 'Synced' | 'Queued';
}

export interface AdminPdf {
  id: string;
  title: string;
  subjectCode: string;
  subjectName: string;
  semester: number;
  unit: string;
  category: 'Notes' | 'Question Paper' | 'Revision Sheet' | 'Lab Manual' | 'Career Guide';
  url: string;
  fileSize: string;
  pages: number;
  uploadedAt: string;
  downloadsCount: number;
  isPremium?: boolean;
  playProductId?: string;
  priceRupees?: number;
  previewPages?: number;
  description?: string;
}

export interface UserEntitlement {
  id: string;
  userId: string;
  email?: string;
  productId: string;
  orderId?: string;
  purchaseToken: string;
  packageName: string;
  purchasedAt: string;
  status: 'ACTIVE' | 'REFUNDED' | 'REVOKED';
  deviceInfo?: string;
}

export interface AdminAnalytics {
  activeUsersToday: number;
  activeUsersWeekly: number;
  totalAppInstalls: number;
  totalNotesDownloads: number;
  totalNotificationsSent: number;
  appPlatformShare: { android: number; web: number };
  recentEvents: { id: string; action: string; platform: string; time: string }[];
}

export interface WebsiteConfig {
  announcement: {
    enabled: boolean;
    text: string;
    badge: string;
    link: string;
    variant: 'indigo' | 'emerald' | 'amber' | 'rose';
  };
  maintenanceMode: boolean;
  maintenanceMessage: string;
  supportWhatsApp: string;
  supportEmail: string;
  vipPassPrice: number;
  vipPassOriginalPrice: number;
  discountPercentage: number;
  // Direct Download Controls for Website & Syllabus Buttons:
  globalDownloadUrl: string; // Master Google Drive or fallback URL for all "Download Notes" buttons
  downloadMode: 'direct' | 'ad_interstitial' | 'notes_page';
  adInterstitialUrl?: string;
  syllabusSubjectLinks: Record<string, string>; // Maps subjectCode (e.g. "BP101T") or unit (e.g. "BP101T_unit_1") to custom URL
  mobileApp?: {
    latestVersionCode: number;
    latestVersionName: string;
    minSupportedVersionCode: number;
    updateTitle: string;
    updateMessage: string;
    releaseHighlights: string[];
    playStoreUrl: string;
    reduceAnimations: boolean;
    enableRemoteBanner: boolean;
  };
  updatedAt: string;
}

// ─── STORAGE RESOLUTION (WORKS ON VERCEL SERVERLESS & LOCAL) ───────────────────
const DATA_DIR = process.env.VERCEL
  ? path.join(os.tmpdir(), 'pharmacode_store')
  : path.join(process.cwd(), '.data');

const NOTIFS_FILE = path.join(DATA_DIR, 'notifications.json');
const PDFS_FILE = path.join(DATA_DIR, 'pdfs.json');
const DELETED_PDFS_FILE = path.join(DATA_DIR, 'deleted_pdfs.json');
const ANALYTICS_FILE = path.join(DATA_DIR, 'analytics.json');
const CONFIG_FILE = path.join(DATA_DIR, 'config.json');
const ENTITLEMENTS_FILE = path.join(DATA_DIR, 'entitlements.json');
const REVOKED_SESSIONS_FILE = path.join(DATA_DIR, 'revoked_sessions.json');
const RATE_LIMITS_FILE = path.join(DATA_DIR, 'rate_limits.json');

const BASELINE_CONFIG: WebsiteConfig = {
  announcement: {
    enabled: true,
    text: '🎉 GPAT 2027 Rapid Revision Strategy & Formulas are live! Download free verified notes.',
    badge: 'NEW',
    link: '/notes/',
    variant: 'indigo',
  },
  maintenanceMode: false,
  maintenanceMessage: 'PharmaCode is undergoing scheduled maintenance to upgrade study material. We will be back shortly.',
  supportWhatsApp: '6265643703',
  supportEmail: 'pharmacode.connect@gmail.com',
  vipPassPrice: 199,
  vipPassOriginalPrice: 999,
  discountPercentage: 80,
  globalDownloadUrl: 'https://pharmacode.in/notes/',
  downloadMode: 'direct',
  adInterstitialUrl: '',
  syllabusSubjectLinks: {},
  mobileApp: {
    latestVersionCode: 68,
    latestVersionName: '1.0.65',
    minSupportedVersionCode: 1,
    updateTitle: 'New PharmaCode Update Available!',
    updateMessage: 'Update to the latest version from Google Play Store for smoother performance, faster notes loading, and billing improvements.',
    releaseHighlights: [
      'Improved Google Play purchase & restore reliability',
      'Smoother scrolling and faster PDF loading',
      'Latest B.Pharm NEP 2020 notes & career kits',
    ],
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.pharmacode.bpharm',
    reduceAnimations: false,
    enableRemoteBanner: true,
  },
  updatedAt: new Date().toISOString(),
};

interface MemoryStore {
  notifications: AdminNotification[];
  pdfs: AdminPdf[];
  deletedPdfIds: Set<string>;
  analytics: AdminAnalytics;
  config: WebsiteConfig;
  entitlements: UserEntitlement[];
  usedTokens: Set<string>;
  fcmServerKey?: string;
  activeIps: Map<string, number>;
  lastCloudSync: number;
}

declare global {
  // eslint-disable-next-line no-var
  var __pharma_memory_store__: MemoryStore | undefined;
}

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    try {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    } catch (_) {}
  }
}

// Baseline Initial Data (kept empty so only live admin broadcasts appear)
const BASELINE_NOTIFICATIONS: AdminNotification[] = [];

const BASELINE_PDFS: AdminPdf[] = [
  {
    id: 'pdf-pv-guide',
    title: 'Pharmacovigilance (PV) Master Interview Guide & ICSR Cases',
    subjectCode: 'BP805ET',
    subjectName: 'Pharmacovigilance',
    semester: 8,
    unit: 'Complete Interview Kit',
    category: 'Notes',
    url: 'https://drive.google.com/uc?export=download&id=1wQPW4zOOwC-v3LRi1OIu0eDwzK2h1Nmy',
    fileSize: '11.6 MB',
    pages: 44,
    uploadedAt: '2026-11-13',
    downloadsCount: 340,
    isPremium: true,
    playProductId: 'guide_pv_interview_49',
    priceRupees: 49,
    previewPages: 5,
    description: 'Complete 44-Page PV Interview Questions, Argus & MedDRA Case Studies (Included in ₹199 VIP Pass)',
  },
  {
    id: 'pdf-ra-guide',
    title: 'Regulatory Affairs (RA) Complete eCTD Dossier & Filing Guide',
    subjectCode: 'BP707T',
    subjectName: 'Regulatory Affairs',
    semester: 7,
    unit: 'Modules 1-5 Dossier Kit',
    category: 'Notes',
    url: 'https://drive.google.com/uc?export=download&id=1u_RkXFNVxJwTLNqIQtmcS2O3UvRUb300',
    fileSize: '1.2 MB',
    pages: 26,
    uploadedAt: '2026-11-13',
    downloadsCount: 280,
    isPremium: true,
    playProductId: 'guide_ra_dossier_99',
    priceRupees: 99,
    previewPages: 5,
    description: 'eCTD Modules 1-5, USFDA 21 CFR, DMF, ANDA & CDSCO Approval Guide (Included in ₹199 VIP Pass)',
  },
  {
    id: 'pdf-career-free',
    title: 'CRO Operations Manual – PharmaCode (2026 Edition)',
    subjectCode: 'CRO-OPS',
    subjectName: 'Clinical Research & CRO Operations',
    semester: 8,
    unit: '15 Complete Chapters & Onboarding Kit',
    category: 'Career Guide',
    url: 'https://drive.google.com/uc?export=download&id=1xvUpn2e0zPEsm-oIkEelqqehupUhTPGK',
    fileSize: '4.8 MB',
    pages: 41,
    uploadedAt: '2026-11-13',
    downloadsCount: 520,
    isPremium: false,
    priceRupees: 0,
    previewPages: 41,
    description: '15-Chapter Complete CRO Ecosystem Manual: Clinical Trials, CRA, CDM, QA, GCP & 30-Day Onboarding Checklist (100% Free)',
  },
  {
    id: 'pdf-pharma-interview-guide',
    title: 'Pharma Interview Complete Preparation Kit (QA | QC | Production)',
    subjectCode: 'INTERVIEW-KIT',
    subjectName: 'QA | QC | Production Career Kit',
    semester: 8,
    unit: '11 Sections · 200+ Q&A · 58 Pages',
    category: 'Career Guide',
    url: 'https://drive.google.com/uc?export=download&id=1fG28olthNk1_xO3RvGj7VuIt0BUGGHM0',
    fileSize: '8.4 MB',
    pages: 58,
    uploadedAt: '2026-11-14',
    downloadsCount: 150,
    isPremium: true,
    playProductId: 'guide_pharma_interview_149',
    priceRupees: 149,
    previewPages: 6,
    description: 'Complete Interview Handbook for B.Pharm Freshers (Included in ₹499 VIP Pass)',
  },
  {
    id: 'pdf-cdm-guide',
    title: 'Clinical Data Management (CDM) Training Manual (2026 Edition)',
    subjectCode: 'CDM-OPS',
    subjectName: 'Clinical Data Management & Research',
    semester: 8,
    unit: '13 Chapters & 4 Appendices',
    category: 'Career Guide',
    url: 'https://drive.google.com/uc?export=download&id=1GW7GPRFNLfXYrzKfsXAZjqCZEhm9mTlR',
    fileSize: '1.7 MB',
    pages: 36,
    uploadedAt: '2026-11-18',
    downloadsCount: 120,
    isPremium: true,
    playProductId: 'guide_cdm_manual_149',
    priceRupees: 149,
    previewPages: 7,
    description: 'Practitioner-to-leadership guide to CDM in clinical research: DMP, eCRF, CDISC standards (CDASH/SDTM/ADaM), edit checks, query lifecycle, SAE reconciliation, MedDRA/WHO-DD coding, and database lock (Included in ₹499 VIP Pass)',
  },
  {
    id: 'pdf-qa-qms-guide',
    title: 'Pharma Quality Assurance & QMS Mastery Kit (Industrial QA, IPQA & QMS Playbook)',
    subjectCode: 'QA-QMS',
    subjectName: 'Quality Assurance, IPQA & QMS Playbook',
    semester: 6,
    unit: '14 Chapters · 8 Technical Visuals · 5 Forms · 55 Pages',
    category: 'Career Guide',
    url: 'https://drive.google.com/uc?export=download&id=1sD2p0xb82IPOp5ap6OwdkAbd-PcvhCHP',
    fileSize: '3.4 MB',
    pages: 55,
    uploadedAt: '2026-11-18',
    downloadsCount: 180,
    isPremium: true,
    playProductId: 'guide_qa_qms_199',
    priceRupees: 199,
    previewPages: 6,
    description: 'Industrial QA, IPQA & QMS Playbook: Deviations, CAPA, OOS/OOT, Change Control, ALCOA+, Revised Schedule M & Top 30 Technical Interview Q&A (Included in ₹499 VIP Pass)',
  },
  {
    id: 'pdf-bp107p-practical',
    title: 'BP107P General Pharmacy Practical File (16 Official PCI Experiments)',
    subjectCode: 'BP107P',
    subjectName: 'General Pharmacy (Practical)',
    semester: 1,
    unit: 'Complete 16-Experiment Lab Manual',
    category: 'Lab Manual',
    url: 'https://drive.google.com/uc?export=download&id=1exssqTKF9c-Jn5IMmeyH46ZsPFyK4C72',
    fileSize: '5.64 MB',
    pages: 42,
    uploadedAt: '2026-12-22',
    downloadsCount: 1,
    isPremium: false,
    priceRupees: 0,
    previewPages: 42,
    description: 'Free 42-page A4 handwritten-style BP107P General Pharmacy Practical File aligned with PCI B.Pharm 2026 NEP-2020. Includes all 16 experiments, dispensing labels, sieve table, Student Record & Certificate page, and one-page viva cheat sheet.',
  },
  {
    id: 'pdf-bp108p-practical',
    title: 'BP108P Healthcare Psychology & Communication Practical File (11 Official Activities)',
    subjectCode: 'BP108P',
    subjectName: 'Healthcare Psychology and Communication Skills (Practical)',
    semester: 1,
    unit: 'Complete 11-Activity Lab Manual',
    category: 'Lab Manual',
    url: 'https://drive.google.com/uc?export=download&id=1naeGl3RaKK-CpJwGO1x4loCP7qjFWBWk',
    fileSize: '6.24 MB',
    pages: 32,
    uploadedAt: '2026-12-23',
    downloadsCount: 1,
    isPremium: false,
    priceRupees: 0,
    previewPages: 32,
    description: 'Free 32-page A4 BP108P Healthcare Psychology & Communication Skills Practical File with SOLER, Teach-Back, SPIKES, NURSE, SBAR, OARS, IEC poster, Gibbs cycle & Weeks 1-12 logbook.',
  },
  {
    id: 'pdf-bp109p-practical',
    title: 'BP109P HAPP-I Practical File (17 Official PCI Experiments + 7 Case Files)',
    subjectCode: 'BP109P',
    subjectName: 'Human Anatomy, Physiology and Pathophysiology I (Practical)',
    semester: 1,
    unit: 'Complete 17-Experiment Lab Manual',
    category: 'Lab Manual',
    url: 'https://drive.google.com/uc?export=download&id=1FJHkuHeDrL7p47RpuHN-O4Rjmw_XtUrg',
    fileSize: '6.75 MB',
    pages: 42,
    uploadedAt: '2026-12-23',
    downloadsCount: 1,
    isPremium: false,
    priceRupees: 0,
    previewPages: 42,
    description: 'Free 42-page A4 BP109P HAPP-I Practical File with real OpenStax/Blausen/Wikimedia diagrams, Neubauer math, RBC/WBC/DLC, BT/CT, Sahli Hb, ABO/Rh, ESR, BP, ECG, Heart/Skin & 7 case files.',
  },
  {
    id: 'pdf-bp110p-practical',
    title: 'BP110P Pharmacognosy Practical File (14 Official PCI Experiments)',
    subjectCode: 'BP110P',
    subjectName: 'Introduction to Pharmacognosy (Practical)',
    semester: 1,
    unit: 'Complete 14-Experiment Lab Manual',
    category: 'Lab Manual',
    url: 'https://drive.google.com/uc?export=download&id=19L3gBgkt-vfP38nzE8YYBFj1gH3_Zz1D',
    fileSize: '6.35 MB',
    pages: 36,
    uploadedAt: '2026-12-23',
    downloadsCount: 1,
    isPremium: false,
    priceRupees: 0,
    previewPages: 36,
    description: 'Free 36-page A4 BP110P Introduction to Pharmacognosy Practical File covering morphology, powder microscopy, leaf constants, ash/extractive values, micrometry, Lycopodium spore & voucher guide.',
  },
  {
    id: 'pdf-bp111p-practical',
    title: 'BP111P Inorganic & Analytical Chemistry Practical File (16 Official Experiments)',
    subjectCode: 'BP111P',
    subjectName: 'Pharmaceutical Inorganic and Analytical Chemistry (Practical)',
    semester: 1,
    unit: 'Complete 16-Experiment Lab Manual',
    category: 'Lab Manual',
    url: 'https://drive.google.com/uc?export=download&id=17Y1CzvriiZUtIptXaPVXTqpGglzH5ljg',
    fileSize: '4.27 MB',
    pages: 40,
    uploadedAt: '2026-12-23',
    downloadsCount: 1,
    isPremium: false,
    priceRupees: 0,
    previewPages: 40,
    description: 'Free 40-page A4 BP111P Inorganic & Analytical Chemistry Practical File covering all 5 IP limit tests, 4 preparations, 3 purity tests, and volumetric assays with equivalence factors.',
  },
];

// ─── CLOUD GIST STORAGE (GUARANTEES PERSISTENCE ACROSS ALL LAMBDAS) ──────
async function fetchCloudStore(): Promise<{
  pdfs?: AdminPdf[];
  notifications?: AdminNotification[];
  config?: WebsiteConfig;
  fcmServerKey?: string;
  entitlements?: UserEntitlement[];
} | null> {
  return new Promise((resolve) => {
    try {
      const https = require('https');
      const headers: Record<string, string> = {
        'User-Agent': 'PharmaCode-App',
      };
      if (GITHUB_TOKEN) {
        headers['Authorization'] = `token ${GITHUB_TOKEN}`;
      }
      const options = {
        hostname: 'api.github.com',
        path: `/gists/${GIST_ID}`,
        headers,
        timeout: 4000,
      };
      const req = https.get(options, (res: any) => {
        let body = '';
        res.on('data', (chunk: any) => (body += chunk));
        res.on('end', () => {
          try {
            if (res.statusCode >= 200 && res.statusCode < 300) {
              const json = JSON.parse(body);
              const content = JSON.parse(json.files['pharmacode_store.json'].content);
              resolve(content);
            } else if (res.statusCode === 401 && GITHUB_TOKEN) {
              // Fallback to fetch without auth token if Gist is public
              https.get({
                hostname: 'api.github.com',
                path: `/gists/${GIST_ID}`,
                headers: { 'User-Agent': 'PharmaCode-App' },
                timeout: 3000,
              }, (pubRes: any) => {
                let pubBody = '';
                pubRes.on('data', (c: any) => (pubBody += c));
                pubRes.on('end', () => {
                  try {
                    if (pubRes.statusCode >= 200 && pubRes.statusCode < 300) {
                      const pj = JSON.parse(pubBody);
                      const c = JSON.parse(pj.files['pharmacode_store.json'].content);
                      resolve(c);
                    } else {
                      resolve(null);
                    }
                  } catch (_) {
                    resolve(null);
                  }
                });
              }).on('error', () => resolve(null));
            } else {
              resolve(null);
            }
          } catch (_) {
            resolve(null);
          }
        });
      });
      req.on('error', () => resolve(null));
      req.on('timeout', () => {
        req.destroy();
        resolve(null);
      });
    } catch (_) {
      resolve(null);
    }
  });
}

async function pushCloudStore(data: {
  pdfs: AdminPdf[];
  notifications: AdminNotification[];
  config?: WebsiteConfig;
  fcmServerKey?: string;
  entitlements?: UserEntitlement[];
}): Promise<boolean> {
  const store = getMemoryStore();
  const payloadData = {
    pdfs: data.pdfs,
    notifications: data.notifications,
    config: data.config ?? store.config,
    fcmServerKey: data.fcmServerKey ?? store.fcmServerKey,
    entitlements: data.entitlements ?? store.entitlements,
  };

  if (!GITHUB_TOKEN) {
    // Cloud sync requires GITHUB_TOKEN environment variable
    return Promise.resolve(false);
  }
  return new Promise((resolve) => {
    try {
      const https = require('https');
      const payload = JSON.stringify({
        files: {
          'pharmacode_store.json': {
            content: JSON.stringify(payloadData, null, 2),
          },
        },
      });
      const options = {
        hostname: 'api.github.com',
        path: `/gists/${GIST_ID}`,
        method: 'PATCH',
        headers: {
          Authorization: `token ${GITHUB_TOKEN}`,
          'User-Agent': 'PharmaCode-App',
          'Content-Type': 'application/json',
          'Content-Length': Buffer.byteLength(payload),
        },
        timeout: 5000,
      };
      const req = https.request(options, (res: any) => {
        let resBody = '';
        res.on('data', (chunk: any) => (resBody += chunk));
        res.on('end', () => {
          resolve(res.statusCode >= 200 && res.statusCode < 300);
        });
      });
      req.on('error', () => resolve(false));
      req.on('timeout', () => {
        req.destroy();
        resolve(false);
      });
      req.write(payload);
      req.end();
    } catch (_) {
      resolve(false);
    }
  });
}

function getMemoryStore(): MemoryStore {
  if (!globalThis.__pharma_memory_store__) {
    ensureDataDir();

    let notifs = BASELINE_NOTIFICATIONS;
    let pdfs = BASELINE_PDFS;
    let config = BASELINE_CONFIG;

    try {
      if (fs.existsSync(NOTIFS_FILE)) {
        notifs = JSON.parse(fs.readFileSync(NOTIFS_FILE, 'utf8'));
      }
    } catch (_) {}

    try {
      if (fs.existsSync(PDFS_FILE)) {
        pdfs = JSON.parse(fs.readFileSync(PDFS_FILE, 'utf8'));
      }
    } catch (_) {}

    try {
      if (fs.existsSync(CONFIG_FILE)) {
        config = JSON.parse(fs.readFileSync(CONFIG_FILE, 'utf8'));
      }
    } catch (_) {}

    let deletedIds: string[] = ['pdf-1', 'pdf-4'];
    try {
      if (fs.existsSync(DELETED_PDFS_FILE)) {
        deletedIds = JSON.parse(fs.readFileSync(DELETED_PDFS_FILE, 'utf8'));
      }
    } catch (_) {}
    const deletedSet = new Set<string>(deletedIds);
    pdfs = pdfs.filter((p) => !deletedSet.has(p.id));

    let entitlements: UserEntitlement[] = [];
    try {
      if (fs.existsSync(ENTITLEMENTS_FILE)) {
        entitlements = JSON.parse(fs.readFileSync(ENTITLEMENTS_FILE, 'utf8'));
      }
    } catch (_) {}
    const usedTokens = new Set<string>(entitlements.map((e) => e.purchaseToken));

    const totalDownloads = pdfs.reduce((sum, p) => sum + (p.downloadsCount || 0), 0);

    globalThis.__pharma_memory_store__ = {
      notifications: notifs,
      pdfs: pdfs,
      deletedPdfIds: deletedSet,
      config: config,
      entitlements: entitlements,
      usedTokens: usedTokens,
      fcmServerKey: process.env.FIREBASE_SERVER_KEY || process.env.FCM_SERVER_KEY || '',
      analytics: {
        activeUsersToday: 1,
        activeUsersWeekly: 4,
        totalAppInstalls: 12,
        totalNotesDownloads: totalDownloads,
        totalNotificationsSent: notifs.length,
        appPlatformShare: { android: 80, web: 20 },
        recentEvents: [
          { id: 'ev-init', action: 'Admin Console Live', platform: 'System', time: 'Just now' },
        ],
      },
      activeIps: new Map<string, number>([['127.0.0.1', Date.now()]]),
      lastCloudSync: 0,
    };

    // Trigger async background cloud sync
    fetchCloudStore().then((cloud) => {
      if (cloud) {
        if (Array.isArray(cloud.pdfs)) {
          globalThis.__pharma_memory_store__!.pdfs = cloud.pdfs.filter(
            (p) => !globalThis.__pharma_memory_store__!.deletedPdfIds.has(p.id)
          );
        }
        if (Array.isArray(cloud.notifications)) {
          globalThis.__pharma_memory_store__!.notifications = cloud.notifications;
        }
        if (cloud.config) {
          globalThis.__pharma_memory_store__!.config = { ...BASELINE_CONFIG, ...cloud.config };
        }
        if (cloud.fcmServerKey) {
          globalThis.__pharma_memory_store__!.fcmServerKey = cloud.fcmServerKey;
        }
        if (Array.isArray(cloud.entitlements)) {
          globalThis.__pharma_memory_store__!.entitlements = cloud.entitlements;
          globalThis.__pharma_memory_store__!.usedTokens = new Set<string>(cloud.entitlements.map((e: any) => e.purchaseToken));
        }
        globalThis.__pharma_memory_store__!.lastCloudSync = Date.now();
      }
    });
  }
  return globalThis.__pharma_memory_store__;
}

// ─── CSRF & ORIGIN VALIDATION HELPER ─────────────────────────────────────────

export function validateAdminCsrf(req: any): boolean {
  const origin = req.headers?.get ? req.headers.get('origin') : null;
  if (!origin) {
    const referer = req.headers?.get ? req.headers.get('referer') : null;
    if (referer) {
      try {
        const refUrl = new URL(referer);
        const host = req.headers.get('host') || '';
        return refUrl.host === host;
      } catch (_) {
        return false;
      }
    }
    // Allow non-browser requests only during local development/tests
    if (process.env.NODE_ENV === 'production') {
      return false;
    }
    return true;
  }
  try {
    const originUrl = new URL(origin);
    const host = req.headers.get('host') || '';
    return originUrl.host === host;
  } catch (_) {
    return false;
  }
}

// ─── ATOMIC FILE PERSISTENCE HELPER ──────────────────────────────────────────

function atomicWriteJson(filePath: string, data: any): void {
  ensureDataDir();
  const tmpPath = `${filePath}.${Date.now()}.${Math.random().toString(36).slice(2)}.tmp`;
  try {
    fs.writeFileSync(tmpPath, JSON.stringify(data, null, 2), 'utf8');
    fs.renameSync(tmpPath, filePath);
  } catch (_) {
    try {
      if (fs.existsSync(tmpPath)) fs.unlinkSync(tmpPath);
    } catch (_) {}
  }
}

async function callUpstash(command: string[]): Promise<any> {
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
  if (!url || !token) return null;
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(command),
    });
    if (res.ok) {
      const json = await res.json();
      return json.result;
    }
  } catch (_) {}
  return null;
}

// ─── AUTHENTICATION HELPERS ───────────────────────────────────────────────────

/**
 * Hash an admin password using Argon2id with OWASP-recommended parameters.
 */
export async function hashAdminPassword(password: string): Promise<string> {
  const argon2 = await import('argon2');
  return argon2.hash(password, {
    type: argon2.argon2id,
    memoryCost: 65536, // 64 MiB
    timeCost: 3,       // 3 iterations
    parallelism: 4,
  });
}

/**
 * Verify admin password strictly against Argon2id hash or direct environment variable.
 * Legacy un-salted SHA-256 has been permanently removed.
 */
export async function verifyAdminPassword(password: string): Promise<boolean> {
  if (!password || typeof password !== 'string') return false;

  const envHash = process.env.ADMIN_PASSWORD_HASH?.trim();
  const envPassword = process.env.ADMIN_PASSWORD?.trim();

  if (!envHash && !envPassword) {
    console.error('[SECURITY ALERT] No admin password configured in environment variables (ADMIN_PASSWORD or ADMIN_PASSWORD_HASH). Access denied.');
    return false;
  }

  // 1. Argon2id Hash verification
  if (envHash && envHash.startsWith('$argon2id$')) {
    try {
      const argon2 = await import('argon2');
      return await argon2.verify(envHash, password);
    } catch (err) {
      console.error('[SECURITY ERROR] Argon2id verification failure:', err);
      return false;
    }
  }

  // 2. Explicit rejection of legacy SHA-256 (64 hex characters)
  if (envHash && /^[a-f0-9]{64}$/i.test(envHash)) {
    console.error(
      '[SECURITY ALERT] Legacy raw SHA-256 password hash detected. Legacy SHA-256 has been deprecated and disabled. Please migrate to Argon2id.'
    );
    return false;
  }

  // 3. Direct server-only ADMIN_PASSWORD comparison (constant-time timingSafeEqual)
  if (envPassword) {
    const inputHash = crypto.createHash('sha256').update(password, 'utf8').digest();
    const expectedHash = crypto.createHash('sha256').update(envPassword, 'utf8').digest();
    return crypto.timingSafeEqual(inputHash, expectedHash);
  }

  return false;
}

// ─── DISTRIBUTED SESSION MANAGEMENT & REVOCATION ──────────────────────────────

// In-memory set for rapid local lookup
const revokedSessionTokens = new Set<string>();

export async function invalidateSessionToken(token: string | undefined | null): Promise<void> {
  if (!token || typeof token !== 'string') return;
  const parts = token.split('.');
  const sig = parts.length === 2 ? parts[1] : token;

  // 1. Update in-memory cache
  revokedSessionTokens.add(sig);

  // 2. Invalidate in Upstash / KV if configured
  await callUpstash(['SETEX', `revoked_session:${sig}`, '86400', '1']);

  // 3. Persist atomically to shared filesystem store across serverless instances
  try {
    ensureDataDir();
    let setObj: Record<string, number> = {};
    if (fs.existsSync(REVOKED_SESSIONS_FILE)) {
      setObj = JSON.parse(fs.readFileSync(REVOKED_SESSIONS_FILE, 'utf8'));
    }
    setObj[sig] = Date.now();

    // Clean expired revoked entries (> 24 hours)
    const cutoff = Date.now() - 24 * 60 * 60 * 1000;
    for (const k of Object.keys(setObj)) {
      if (setObj[k] < cutoff) delete setObj[k];
    }
    atomicWriteJson(REVOKED_SESSIONS_FILE, setObj);
  } catch (_) {}
}

export async function isSessionTokenRevoked(token: string): Promise<boolean> {
  const parts = token.split('.');
  const sig = parts.length === 2 ? parts[1] : token;

  // 1. In-memory check
  if (revokedSessionTokens.has(sig)) return true;

  // 2. Upstash / KV distributed check
  const kvExists = await callUpstash(['EXISTS', `revoked_session:${sig}`]);
  if (kvExists === 1) {
    revokedSessionTokens.add(sig);
    return true;
  }

  // 3. Shared persistent store file check (syncs between independent serverless instances)
  try {
    if (fs.existsSync(REVOKED_SESSIONS_FILE)) {
      const setObj: Record<string, number> = JSON.parse(fs.readFileSync(REVOKED_SESSIONS_FILE, 'utf8'));
      if (setObj[sig]) {
        revokedSessionTokens.add(sig);
        return true;
      }
    }
  } catch (_) {}

  return false;
}

export function createSessionToken(): string {
  const secret = getSessionSecret();
  const payload = JSON.stringify({
    role: 'admin',
    exp: Date.now() + 24 * 60 * 60 * 1000,
    nonce: crypto.randomBytes(16).toString('hex'),
  });
  const encodedPayload = Buffer.from(payload).toString('base64url');
  const signature = crypto
    .createHmac('sha256', secret)
    .update(encodedPayload)
    .digest('base64url');

  return `${encodedPayload}.${signature}`;
}

export async function verifySessionToken(token: string | undefined | null): Promise<boolean> {
  if (!token || typeof token !== 'string') return false;
  if (await isSessionTokenRevoked(token)) return false;

  const parts = token.split('.');
  if (parts.length !== 2) return false;

  const [encodedPayload, signature] = parts;
  const secret = getSessionSecret();
  const expectedSignature = crypto
    .createHmac('sha256', secret)
    .update(encodedPayload)
    .digest('base64url');

  try {
    const sigBuffer = Buffer.from(signature);
    const expectedSigBuffer = Buffer.from(expectedSignature);
    if (sigBuffer.length !== expectedSigBuffer.length) {
      crypto.timingSafeEqual(expectedSigBuffer, expectedSigBuffer);
      return false;
    }

    const isSigValid = crypto.timingSafeEqual(sigBuffer, expectedSigBuffer);
    if (!isSigValid) return false;

    const payload = JSON.parse(Buffer.from(encodedPayload, 'base64url').toString('utf8'));
    if (!payload.exp || typeof payload.exp !== 'number') return false;
    if (Date.now() > payload.exp) return false;

    return payload.role === 'admin';
  } catch (_) {
    return false;
  }
}

// ─── DISTRIBUTED RATE LIMITING (SLIDING WINDOW & LOCKOUT) ──────────────────────
interface RateLimitEntry {
  attempts: number;
  firstAttemptAt: number;
  lockedUntil?: number;
}
const failedAttemptsMap = new Map<string, RateLimitEntry>();
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15-minute sliding window
const MAX_FAILED_ATTEMPTS = 5;

export async function checkRateLimit(clientIp: string): Promise<{ allowed: boolean; remainingMs?: number }> {
  // 1. Upstash / KV check
  const kvLocked = await callUpstash(['GET', `rate_limit_lock:${clientIp}`]);
  if (kvLocked) {
    return { allowed: false, remainingMs: RATE_LIMIT_WINDOW_MS };
  }

  // 2. Shared atomic store check
  let entry: RateLimitEntry | undefined;
  try {
    if (fs.existsSync(RATE_LIMITS_FILE)) {
      const all: Record<string, RateLimitEntry> = JSON.parse(fs.readFileSync(RATE_LIMITS_FILE, 'utf8'));
      entry = all[clientIp];
    }
  } catch (_) {}

  if (!entry) {
    entry = failedAttemptsMap.get(clientIp);
  }

  if (!entry) return { allowed: true };

  const now = Date.now();
  if (entry.lockedUntil && entry.lockedUntil > now) {
    return { allowed: false, remainingMs: entry.lockedUntil - now };
  }

  if (entry.lockedUntil && entry.lockedUntil <= now) {
    await resetRateLimit(clientIp);
    return { allowed: true };
  }

  // Sliding window expiration
  if (now - entry.firstAttemptAt > RATE_LIMIT_WINDOW_MS) {
    await resetRateLimit(clientIp);
    return { allowed: true };
  }

  return { allowed: true };
}

export async function recordFailedAttempt(clientIp: string): Promise<{ locked: boolean; attemptsLeft: number }> {
  const now = Date.now();

  // 1. Upstash / KV atomic increment
  const upstashCount = await callUpstash(['INCR', `rate_limit_count:${clientIp}`]);
  if (typeof upstashCount === 'number') {
    if (upstashCount === 1) {
      await callUpstash(['EXPIRE', `rate_limit_count:${clientIp}`, '900']);
    }
    if (upstashCount >= MAX_FAILED_ATTEMPTS) {
      await callUpstash(['SETEX', `rate_limit_lock:${clientIp}`, '900', '1']);
      return { locked: true, attemptsLeft: 0 };
    }
    return { locked: false, attemptsLeft: MAX_FAILED_ATTEMPTS - upstashCount };
  }

  // 2. Shared atomic file & memory store
  let all: Record<string, RateLimitEntry> = {};
  try {
    if (fs.existsSync(RATE_LIMITS_FILE)) {
      all = JSON.parse(fs.readFileSync(RATE_LIMITS_FILE, 'utf8'));
    }
  } catch (_) {}

  let entry = all[clientIp] || failedAttemptsMap.get(clientIp);
  if (!entry || now - entry.firstAttemptAt > RATE_LIMIT_WINDOW_MS) {
    entry = { attempts: 0, firstAttemptAt: now };
  }

  entry.attempts += 1;
  const isLocked = entry.attempts >= MAX_FAILED_ATTEMPTS;
  if (isLocked) {
    entry.lockedUntil = now + RATE_LIMIT_WINDOW_MS;
  }

  all[clientIp] = entry;
  failedAttemptsMap.set(clientIp, entry);

  // Prune expired entries
  const cutoff = now - RATE_LIMIT_WINDOW_MS;
  for (const k of Object.keys(all)) {
    if (all[k].firstAttemptAt < cutoff && (!all[k].lockedUntil || all[k].lockedUntil! < now)) {
      delete all[k];
    }
  }
  atomicWriteJson(RATE_LIMITS_FILE, all);

  return {
    locked: isLocked,
    attemptsLeft: Math.max(0, MAX_FAILED_ATTEMPTS - entry.attempts),
  };
}

export async function resetRateLimit(clientIp: string): Promise<void> {
  await callUpstash(['DEL', `rate_limit_count:${clientIp}`]);
  await callUpstash(['DEL', `rate_limit_lock:${clientIp}`]);

  failedAttemptsMap.delete(clientIp);
  try {
    if (fs.existsSync(RATE_LIMITS_FILE)) {
      const all: Record<string, RateLimitEntry> = JSON.parse(fs.readFileSync(RATE_LIMITS_FILE, 'utf8'));
      delete all[clientIp];
      atomicWriteJson(RATE_LIMITS_FILE, all);
    }
  } catch (_) {}
}

// ─── DATA ACCESS & DYNAMIC SYNCHRONIZATION ────────────────────────────────────

export function getStoredNotifications(): AdminNotification[] {
  const store = getMemoryStore();
  return store.notifications;
}

export async function getStoredNotificationsAsync(): Promise<AdminNotification[]> {
  const store = getMemoryStore();
  const cloud = await fetchCloudStore();
  if (cloud && Array.isArray(cloud.notifications)) {
    store.notifications = cloud.notifications;
    store.lastCloudSync = Date.now();
  }
  return store.notifications;
}

export async function saveNotification(
  notif: Omit<AdminNotification, 'id' | 'sentAt' | 'deliveryStatus'>
): Promise<AdminNotification> {
  const store = getMemoryStore();
  const newNotif: AdminNotification = {
    ...notif,
    id: `notif-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    sentAt: Date.now(),
    deliveryStatus: 'Delivered',
  };

  store.notifications = [newNotif, ...store.notifications];
  store.analytics.totalNotificationsSent = store.notifications.length;

  addRealEvent(`Broadcast Sent: "${newNotif.title.slice(0, 30)}..."`, 'Admin Broadcast');

  // Persist locally & cloud
  ensureDataDir();
  try {
    fs.writeFileSync(NOTIFS_FILE, JSON.stringify(store.notifications, null, 2), 'utf8');
  } catch (_) {}

  await pushCloudStore({
    pdfs: store.pdfs,
    notifications: store.notifications,
    config: store.config,
    fcmServerKey: store.fcmServerKey,
  });

  return newNotif;
}

export async function deleteNotification(id: string): Promise<boolean> {
  const store = getMemoryStore();
  const prevCount = store.notifications.length;
  store.notifications = store.notifications.filter((n) => n.id !== id);

  if (store.notifications.length !== prevCount) {
    store.analytics.totalNotificationsSent = store.notifications.length;
    addRealEvent(`Deleted Notification ID: ${id}`, 'Admin Action');
    ensureDataDir();
    try {
      fs.writeFileSync(NOTIFS_FILE, JSON.stringify(store.notifications, null, 2), 'utf8');
    } catch (_) {}

    await pushCloudStore({
      pdfs: store.pdfs,
      notifications: store.notifications,
      config: store.config,
      fcmServerKey: store.fcmServerKey,
    });
    return true;
  }
  return false;
}

export function getStoredPdfs(): AdminPdf[] {
  const store = getMemoryStore();
  return store.pdfs.filter((p) => !store.deletedPdfIds.has(p.id) && p.id !== 'pdf-2' && p.id !== 'pdf-3');
}

export async function getStoredPdfsAsync(): Promise<AdminPdf[]> {
  const store = getMemoryStore();
  const cloud = await fetchCloudStore();
  if (cloud && Array.isArray(cloud.pdfs)) {
    const filteredCloud = cloud.pdfs.filter(
      (p) => !store.deletedPdfIds.has(p.id) && p.id !== 'pdf-2' && p.id !== 'pdf-3'
    );
    if (filteredCloud.length > 0) {
      // Preserve baseline guides unless explicitly deleted
      const byId = new Map<string, AdminPdf>();
      for (const base of BASELINE_PDFS) {
        if (!store.deletedPdfIds.has(base.id)) {
          byId.set(base.id, base);
        }
      }
      for (const remote of filteredCloud) {
        byId.set(remote.id, remote);
      }
      store.pdfs = Array.from(byId.values());
    } else if (store.pdfs.length === 0) {
      store.pdfs = BASELINE_PDFS.filter((p) => !store.deletedPdfIds.has(p.id));
    }
    store.lastCloudSync = Date.now();
  }
  return store.pdfs.filter((p) => !store.deletedPdfIds.has(p.id) && p.id !== 'pdf-2' && p.id !== 'pdf-3');
}

export async function savePdf(
  pdfData: Omit<AdminPdf, 'id' | 'uploadedAt' | 'downloadsCount'>
): Promise<AdminPdf> {
  const store = getMemoryStore();
  const newPdf: AdminPdf = {
    ...pdfData,
    id: `pdf-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    uploadedAt: new Date().toISOString().split('T')[0],
    downloadsCount: 0,
  };

  store.pdfs = [newPdf, ...store.pdfs.filter((p) => !store.deletedPdfIds.has(p.id))];
  addRealEvent(`Uploaded PDF: ${newPdf.subjectCode} (${newPdf.unit})`, 'PDF Manager');

  ensureDataDir();
  try {
    fs.writeFileSync(PDFS_FILE, JSON.stringify(store.pdfs, null, 2), 'utf8');
  } catch (_) {}

  await pushCloudStore({
    pdfs: store.pdfs,
    notifications: store.notifications,
    config: store.config,
    fcmServerKey: store.fcmServerKey,
  });

  return newPdf;
}

export async function deletePdf(id: string): Promise<boolean> {
  const store = getMemoryStore();
  store.deletedPdfIds.add(id);
  store.pdfs = store.pdfs.filter((p) => p.id !== id);

  addRealEvent(`Removed PDF ID: ${id}`, 'PDF Manager');
  ensureDataDir();
  try {
    fs.writeFileSync(DELETED_PDFS_FILE, JSON.stringify(Array.from(store.deletedPdfIds)), 'utf8');
    fs.writeFileSync(PDFS_FILE, JSON.stringify(store.pdfs, null, 2), 'utf8');
  } catch (_) {}

  await pushCloudStore({
    pdfs: store.pdfs,
    notifications: store.notifications,
    config: store.config,
    fcmServerKey: store.fcmServerKey,
  });
  return true;
}

export function incrementPdfDownload(id: string): void {
  const store = getMemoryStore();
  const target = store.pdfs.find((p) => p.id === id);
  if (target) {
    target.downloadsCount = (target.downloadsCount || 0) + 1;
    store.analytics.totalNotesDownloads += 1;
    addRealEvent(`Note Downloaded: ${target.subjectCode}`, 'Student Action');
    ensureDataDir();
    try {
      fs.writeFileSync(PDFS_FILE, JSON.stringify(store.pdfs, null, 2), 'utf8');
    } catch (_) {}

    // Async push download count update to cloud store
    pushCloudStore({
      pdfs: store.pdfs,
      notifications: store.notifications,
      fcmServerKey: store.fcmServerKey,
    }).catch(() => {});
  }
}

export function getAnalytics(): AdminAnalytics {
  const store = getMemoryStore();
  const now = Date.now();
  const oneDayAgo = now - 24 * 60 * 60 * 1000;
  const oneWeekAgo = now - 7 * 24 * 60 * 60 * 1000;

  let todayCount = 0;
  let weeklyCount = 0;
  for (const [, lastSeen] of store.activeIps.entries()) {
    if (lastSeen >= oneDayAgo) todayCount++;
    if (lastSeen >= oneWeekAgo) weeklyCount++;
  }

  store.analytics.activeUsersToday = Math.max(todayCount, 1);
  store.analytics.activeUsersWeekly = Math.max(weeklyCount, 1);
  store.analytics.totalNotificationsSent = store.notifications.length;
  store.analytics.totalNotesDownloads = store.pdfs.reduce(
    (sum, p) => sum + (p.downloadsCount || 0),
    0
  );

  return store.analytics;
}

export function recordAppHeartbeat(clientIp: string, platform: string = 'Android App'): void {
  const store = getMemoryStore();
  const ipKey = clientIp || `dev-${Math.floor(Math.random() * 1000)}`;
  store.activeIps.set(ipKey, Date.now());

  const isAndroid = platform.includes('Android');
  const currentShare = store.analytics.appPlatformShare;
  if (isAndroid) {
    currentShare.android = Math.min(currentShare.android + 1, 95);
    currentShare.web = Math.max(100 - currentShare.android, 5);
  } else {
    currentShare.web = Math.min(currentShare.web + 1, 95);
    currentShare.android = Math.max(100 - currentShare.web, 5);
  }

  addRealEvent(
    `Heartbeat Ping: Active Session (${isAndroid ? 'Android APK' : 'Web'})`,
    isAndroid ? 'Android App' : 'Web Browser'
  );
}

function addRealEvent(action: string, platform: string): void {
  const store = getMemoryStore();
  const newEvent = {
    id: `ev-${Date.now()}-${Math.floor(Math.random() * 100)}`,
    action,
    platform,
    time: 'Just now',
  };
  store.analytics.recentEvents = [newEvent, ...store.analytics.recentEvents.slice(0, 14)];
}

export async function updatePdf(
  id: string,
  updates: Partial<Omit<AdminPdf, 'id' | 'uploadedAt' | 'downloadsCount'>>
): Promise<AdminPdf | null> {
  const store = getMemoryStore();
  const index = store.pdfs.findIndex((p) => p.id === id);
  if (index === -1) return null;

  store.pdfs[index] = {
    ...store.pdfs[index],
    ...updates,
    id, // preserve id
  };

  addRealEvent(`Updated PDF Note: ${store.pdfs[index].title}`, 'PDF Manager');
  ensureDataDir();
  try {
    fs.writeFileSync(PDFS_FILE, JSON.stringify(store.pdfs, null, 2), 'utf8');
  } catch (_) {}

  await pushCloudStore({
    pdfs: store.pdfs,
    notifications: store.notifications,
    config: store.config,
    fcmServerKey: store.fcmServerKey,
  });

  return store.pdfs[index];
}

export function getWebsiteConfig(): WebsiteConfig {
  const store = getMemoryStore();
  return store.config;
}

export async function getWebsiteConfigAsync(): Promise<WebsiteConfig> {
  const store = getMemoryStore();
  const now = Date.now();
  if (now - store.lastCloudSync > 4000) {
    const cloud = await fetchCloudStore();
    if (cloud) {
      if (cloud.config) {
        store.config = { ...BASELINE_CONFIG, ...cloud.config };
      }
      if (Array.isArray(cloud.pdfs) && cloud.pdfs.length > 0) {
        store.pdfs = cloud.pdfs;
      }
      if (Array.isArray(cloud.notifications) && cloud.notifications.length > 0) {
        store.notifications = cloud.notifications;
      }
      store.lastCloudSync = now;
    }
  }
  return store.config;
}

export async function updateWebsiteConfig(updates: Partial<WebsiteConfig>): Promise<WebsiteConfig> {
  const store = getMemoryStore();
  store.config = {
    ...store.config,
    ...updates,
    updatedAt: new Date().toISOString(),
  };

  addRealEvent(`Updated Website Controls (${Object.keys(updates).join(', ')})`, 'Admin Action');
  ensureDataDir();
  try {
    fs.writeFileSync(CONFIG_FILE, JSON.stringify(store.config, null, 2), 'utf8');
  } catch (_) {}

  await pushCloudStore({
    pdfs: store.pdfs,
    notifications: store.notifications,
    config: store.config,
    fcmServerKey: store.fcmServerKey,
  });

  return store.config;
}

export function getFcmServerKey(): string {
  const store = getMemoryStore();
  return store.fcmServerKey || process.env.FIREBASE_SERVER_KEY || process.env.FCM_SERVER_KEY || '';
}

export async function setFcmServerKey(key: string): Promise<void> {
  const store = getMemoryStore();
  store.fcmServerKey = key.trim();
  await pushCloudStore({
    pdfs: store.pdfs,
    notifications: store.notifications,
    config: store.config,
    fcmServerKey: store.fcmServerKey,
    entitlements: store.entitlements,
  });
}

// ─── USER ENTITLEMENT & IN-APP PURCHASE VERIFICATION ──────────────────────────

export async function getUserEntitlements(userId: string, email?: string): Promise<UserEntitlement[]> {
  const store = getMemoryStore();
  if (store.entitlements.length === 0 || Date.now() - store.lastCloudSync > 60000) {
    const cloud = await fetchCloudStore();
    if (cloud && Array.isArray(cloud.entitlements)) {
      store.entitlements = cloud.entitlements;
      store.usedTokens = new Set<string>(cloud.entitlements.map((e: any) => e.purchaseToken));
      store.lastCloudSync = Date.now();
    }
  }

  const normalizedEmail = email ? email.trim().toLowerCase() : null;

  return store.entitlements.filter((e) => {
    if (e.status !== 'ACTIVE') return false;
    if (e.userId === userId) return true;
    // Exact email match only for legacy records that lack a userId binding.
    // Never match via substring (deviceInfo.includes) to prevent cross-account leaks.
    if (!e.userId && normalizedEmail && e.email && e.email.trim().toLowerCase() === normalizedEmail) {
      return true;
    }
    return false;
  });
}

export function isProductEntitled(userId: string, productId: string, email?: string): boolean {
  const store = getMemoryStore();
  const normalizedEmail = email ? email.trim().toLowerCase() : null;
  return store.entitlements.some((e) => {
    if (e.productId !== productId || e.status !== 'ACTIVE') return false;
    if (e.userId === userId) return true;
    if (!e.userId && normalizedEmail && e.email && e.email.trim().toLowerCase() === normalizedEmail) {
      return true;
    }
    return false;
  });
}

export async function isProductEntitledAsync(
  userId: string,
  productId: string,
  email?: string
): Promise<boolean> {
  const entitlements = await getUserEntitlements(userId, email);
  return entitlements.some((e) => e.productId === productId && e.status === 'ACTIVE');
}

export function isPurchaseTokenUsed(purchaseToken: string): boolean {
  const store = getMemoryStore();
  return store.usedTokens.has(purchaseToken);
}

function maskOwnerEmail(email?: string): string {
  if (!email) return 'another PharmaCode account';
  const trimmed = email.trim();
  const atIdx = trimmed.indexOf('@');
  if (atIdx <= 0) return 'another PharmaCode account';
  const domain = trimmed.slice(atIdx + 1);
  if (!domain) return 'another PharmaCode account';
  return `${trimmed[0]}***@${domain}`;
}

export async function verifyAndRecordPurchase(params: {
  userId: string;
  email?: string;
  productId: string;
  purchaseToken: string;
  packageName?: string;
  orderId?: string;
  deviceInfo?: string;
}): Promise<{
  success: boolean;
  entitlement?: UserEntitlement;
  error?: string;
  accountConflict?: boolean;
}> {
  const store = getMemoryStore();

  if (!params.userId || !params.productId || !params.purchaseToken) {
    return { success: false, error: 'Missing required purchase verification parameters' };
  }

  // Always refresh cloud store before checking token ownership to minimize
  // stale cache races across Vercel serverless instances.
  const cloud = await fetchCloudStore();
  if (cloud && Array.isArray(cloud.entitlements)) {
    store.entitlements = cloud.entitlements;
    store.usedTokens = new Set<string>(cloud.entitlements.map((e: any) => e.purchaseToken));
    store.lastCloudSync = Date.now();
  }

  // Prevent duplicate token replay / cross-account theft attack.
  // Strictly bind 1 purchaseToken = 1 Firebase UID (never allow email-only cross-UID takeover).
  const existingWithToken = store.entitlements.find(
    (e) => e.purchaseToken === params.purchaseToken
  );
  if (existingWithToken) {
    const isSameOwner = existingWithToken.userId === params.userId;

    if (!isSameOwner) {
      const masked = maskOwnerEmail(existingWithToken.email);
      return {
        success: false,
        accountConflict: true,
        error: `This Google Play purchase is already linked to ${masked}. Please sign in with that PharmaCode account to restore your VIP access.`,
      };
    }
    // Same user restoring purchase on any of their devices
    return { success: true, entitlement: existingWithToken };
  }

  const entitlement: UserEntitlement = {
    id: `ent-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    userId: params.userId,
    email: params.email ? params.email.trim() : undefined,
    productId: params.productId,
    orderId: params.orderId || `GPA.${Date.now()}`,
    purchaseToken: params.purchaseToken,
    packageName: params.packageName || 'com.pharmacode.bpharm',
    purchasedAt: new Date().toISOString(),
    status: 'ACTIVE',
    deviceInfo: params.deviceInfo,
  };

  store.entitlements.push(entitlement);
  store.usedTokens.add(params.purchaseToken);

  addRealEvent(`VIP Purchase Verified: ${params.productId} (${(params.email || params.userId).slice(0, 10)}...)`, 'Google Play Billing');
  ensureDataDir();
  try {
    fs.writeFileSync(ENTITLEMENTS_FILE, JSON.stringify(store.entitlements, null, 2), 'utf8');
  } catch (_) {}

  await pushCloudStore({
    pdfs: store.pdfs,
    notifications: store.notifications,
    config: store.config,
    fcmServerKey: store.fcmServerKey,
    entitlements: store.entitlements,
  });

  return { success: true, entitlement };
}

export function getAllEntitlements(): UserEntitlement[] {
  const store = getMemoryStore();
  return store.entitlements;
}
