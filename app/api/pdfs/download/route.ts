import { NextRequest, NextResponse } from 'next/server';
import {
  getStoredPdfsAsync,
  getUserEntitlements,
  getWebsiteConfigAsync,
  incrementPdfDownload,
  type AdminPdf,
} from '@/lib/admin-store';
import { verifyFirebaseRequest } from '@/lib/firebase-auth';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

const VIP_PRODUCT_IDS = new Set([
  'pharmacode_prebook_vip_499',
  'vip_prebook_499',
  'pharmacode_prebook_vip_199',
  'vip_prebook_199',
  'pdf_vip_all_access',
]);

function withCorsHeaders(res: NextResponse): NextResponse {
  res.headers.set('Access-Control-Allow-Origin', '*');
  res.headers.set('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.headers.set('Cache-Control', 'no-store, private');
  return res;
}

function userOwnsPdf(entitledProductIds: Set<string>, pdf: AdminPdf): boolean {
  for (const vipId of Array.from(VIP_PRODUCT_IDS)) {
    if (entitledProductIds.has(vipId)) return true;
  }
  if (entitledProductIds.has(pdf.id)) return true;
  if (pdf.playProductId && entitledProductIds.has(pdf.playProductId)) return true;
  return false;
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');
  const subjectCode = searchParams.get('subjectCode');
  const unit = searchParams.get('unit');
  const isAppClient =
    searchParams.get('source') === 'app' ||
    searchParams.get('raw') === '1' ||
    (req.headers.get('user-agent') || '').toLowerCase().includes('dart');

  const [pdfs, config] = await Promise.all([
    getStoredPdfsAsync(),
    getWebsiteConfigAsync(),
  ]);

  let targetUrl: string | null = null;
  let targetId: string | null = null;
  let targetPdf: AdminPdf | null = null;

  // 1. Direct PDF Kit by ID (from /notes/ verified cards or Play Product ID)
  if (id) {
    const target = pdfs.find((p) => p.id === id || p.playProductId === id);
    if (target && target.url) {
      targetUrl = target.url;
      targetId = target.id;
      targetPdf = target;
    }
  }

  // 2. Syllabus Subject & Unit matching (from /syllabus/[sem]/[subject] unit buttons)
  if (!targetUrl && subjectCode) {
    const cleanCode = subjectCode.trim().toUpperCase();
    const linksMap = config.syllabusSubjectLinks || {};

    // Check specific unit link first
    if (unit) {
      const unitNumMatch = unit.match(/\d+/);
      const unitNum = unitNumMatch ? unitNumMatch[0] : '';

      const keyVariants = [
        `${cleanCode}_unit_${unitNum}`,
        `${cleanCode}_${unitNum}`,
        `${cleanCode}_unit${unitNum}`,
        `${cleanCode}_${unit.trim().toLowerCase().replace(/\s+/g, '_')}`,
        `${cleanCode}_${unit.trim()}`,
      ];

      for (const k of keyVariants) {
        if (linksMap[k] && linksMap[k].trim()) {
          targetUrl = linksMap[k].trim();
          break;
        }
      }
    }

    // Check subject-level link (e.g. "BP101T")
    if (!targetUrl && linksMap[cleanCode] && linksMap[cleanCode].trim()) {
      targetUrl = linksMap[cleanCode].trim();
    }

    // 3. Fallback to managed PDF kits library
    if (!targetUrl) {
      let matched: AdminPdf | undefined;
      if (unit) {
        const cleanUnit = unit.toLowerCase();
        matched = pdfs.find(
          (p) =>
            p.subjectCode.toUpperCase() === cleanCode &&
            (p.unit.toLowerCase().includes(cleanUnit) || cleanUnit.includes(p.unit.toLowerCase()))
        );
      }
      if (!matched) {
        matched = pdfs.find((p) => p.subjectCode.toUpperCase() === cleanCode);
      }
      if (matched && matched.url) {
        targetUrl = matched.url;
        targetId = matched.id;
        targetPdf = matched;
      }
    }

    // 4. Fallback to global master notes/drive URL
    if (!targetUrl && config.globalDownloadUrl && config.globalDownloadUrl.trim() !== '') {
      targetUrl = config.globalDownloadUrl.trim();
    }
  }

  // Enforce authentication & entitlement check for paid PDFs (prevents direct URL bypass)
  if (targetPdf && targetPdf.isPremium) {
    const authResult = await verifyFirebaseRequest(req);
    if (!authResult.user) {
      if (isAppClient || req.headers.get('authorization')) {
        return withCorsHeaders(
          NextResponse.json(
            {
              success: false,
              error: authResult.provided
                ? authResult.error || 'Invalid authentication token.'
                : 'Authentication required to download premium PDFs.',
            },
            { status: 401 }
          )
        );
      }
      return withCorsHeaders(NextResponse.redirect(new URL('/notes/', req.url), 302));
    }

    const entitlements = await getUserEntitlements(authResult.user.uid, authResult.user.email);
    const entitledIds = new Set(entitlements.map((e) => e.productId));
    if (!userOwnsPdf(entitledIds, targetPdf)) {
      if (isAppClient || req.headers.get('authorization')) {
        return withCorsHeaders(
          NextResponse.json(
            {
              success: false,
              error: 'Active purchase or VIP Pass required to access this premium guide.',
            },
            { status: 403 }
          )
        );
      }
      return withCorsHeaders(NextResponse.redirect(new URL('/notes/', req.url), 302));
    }
  }

  // Record download metric
  if (targetId) {
    incrementPdfDownload(targetId);
  }

  // Handle destination redirection
  if (targetUrl) {
    // If Admin configured Ad-Interstitial mode (browser only; skip for mobile app binary downloads):
    if (
      !isAppClient &&
      config.downloadMode === 'ad_interstitial' &&
      config.adInterstitialUrl &&
      config.adInterstitialUrl.trim()
    ) {
      const adBase = config.adInterstitialUrl.trim();
      const finalRedirect = adBase.includes('?')
        ? `${adBase}&url=${encodeURIComponent(targetUrl)}`
        : `${adBase}?url=${encodeURIComponent(targetUrl)}`;
      return withCorsHeaders(NextResponse.redirect(finalRedirect, 302));
    }

    const finalTarget = targetUrl.startsWith('http')
      ? targetUrl
      : new URL(targetUrl, req.url).toString();

    return withCorsHeaders(NextResponse.redirect(finalTarget, 302));
  }

  if (isAppClient) {
    return withCorsHeaders(
      NextResponse.json({ success: false, error: 'PDF document not found.' }, { status: 404 })
    );
  }

  // Fallback to website free notes directory
  return NextResponse.redirect(new URL('/notes/', req.url), 302);
}

export async function OPTIONS() {
  return withCorsHeaders(new NextResponse(null, { status: 204 }));
}
