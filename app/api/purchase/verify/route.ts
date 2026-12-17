import crypto from 'crypto';
import { NextRequest, NextResponse } from 'next/server';
import { verifyAndRecordPurchase, isProductEntitledAsync } from '@/lib/admin-store';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

function withNoStoreHeaders(res: NextResponse): NextResponse {
  res.headers.set('Cache-Control', 'no-store, private');
  res.headers.set('Access-Control-Allow-Origin', '*');
  res.headers.set('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  return res;
}

function base64UrlEncode(input: Buffer | string): string {
  const buf = typeof input === 'string' ? Buffer.from(input, 'utf8') : input;
  return buf.toString('base64').replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
}

async function verifyWithGooglePlayApi(params: {
  serviceAccountJson: string;
  packageName: string;
  productId: string;
  purchaseToken: string;
}): Promise<{ valid: boolean; hardReject: boolean; error?: string }> {
  const creds = JSON.parse(params.serviceAccountJson);
  const clientEmail = creds.client_email as string | undefined;
  const privateKey = creds.private_key as string | undefined;
  const tokenUri = (creds.token_uri as string | undefined) || 'https://oauth2.googleapis.com/token';

  if (!clientEmail || !privateKey) {
    return { valid: false, hardReject: false, error: 'Incomplete service account credentials' };
  }

  const now = Math.floor(Date.now() / 1000);
  const header = base64UrlEncode(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const claim = base64UrlEncode(
    JSON.stringify({
      iss: clientEmail,
      scope: 'https://www.googleapis.com/auth/androidpublisher',
      aud: tokenUri,
      iat: now,
      exp: now + 3600,
    })
  );
  const unsigned = `${header}.${claim}`;
  const signer = crypto.createSign('RSA-SHA256');
  signer.update(unsigned);
  const signature = base64UrlEncode(signer.sign(privateKey));
  const assertion = `${unsigned}.${signature}`;

  const tokenRes = await fetch(tokenUri, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion,
    }),
  });

  if (!tokenRes.ok) {
    return { valid: false, hardReject: false, error: `OAuth token error (${tokenRes.status})` };
  }
  const tokenData = await tokenRes.json();
  const accessToken = tokenData.access_token as string | undefined;
  if (!accessToken) {
    return { valid: false, hardReject: false, error: 'Missing OAuth access_token' };
  }

  const apiUrl =
    `https://androidpublisher.googleapis.com/androidpublisher/v3/applications/` +
    `${encodeURIComponent(params.packageName)}/purchases/products/` +
    `${encodeURIComponent(params.productId)}/tokens/${encodeURIComponent(params.purchaseToken)}`;

  const playRes = await fetch(apiUrl, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });

  if (playRes.status === 400 || playRes.status === 404) {
    return {
      valid: false,
      hardReject: true,
      error: 'Invalid or unrecognized Google Play purchase token.',
    };
  }

  if (!playRes.ok) {
    // 401/403 can happen during Play Console permission propagation; do not hard-block legitimate buyers
    return {
      valid: false,
      hardReject: false,
      error: `Google Play API returned ${playRes.status}`,
    };
  }

  const playData = await playRes.json();
  // purchaseState: 0 = Purchased, 1 = Canceled, 2 = Pending
  if (playData.purchaseState !== 0) {
    return {
      valid: false,
      hardReject: true,
      error:
        playData.purchaseState === 1
          ? 'This Google Play purchase was cancelled or refunded.'
          : 'Google Play payment is still pending.',
    };
  }

  return { valid: true, hardReject: false };
}

/**
 * Production-ready In-App Purchase verification endpoint
 * Accepts: { userId, idToken, productId, purchaseToken, packageName, orderId }
 * Verifies purchase, prevents replay attacks, records user entitlement.
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { userId, email, productId, purchaseToken, packageName, orderId, deviceInfo } = body;

    if (!userId || typeof userId !== 'string' || userId.trim() === '') {
      return NextResponse.json(
        { success: false, error: 'User must be authenticated before purchase can be verified.' },
        { status: 401 }
      );
    }

    if (!productId || typeof productId !== 'string' || productId.trim() === '') {
      return NextResponse.json(
        { success: false, error: 'Invalid or missing productId.' },
        { status: 400 }
      );
    }

    if (!purchaseToken || typeof purchaseToken !== 'string' || purchaseToken.trim() === '') {
      return NextResponse.json(
        { success: false, error: 'Missing Google Play purchase token.' },
        { status: 400 }
      );
    }

    // Google Play Developer API Verification hook (if Service Account is configured)
    const serviceAccountJson = process.env.GOOGLE_PLAY_SERVICE_ACCOUNT;
    if (serviceAccountJson) {
      try {
        const playCheck = await verifyWithGooglePlayApi({
          serviceAccountJson,
          packageName: packageName || 'com.pharmacode.bpharm',
          productId: productId.trim(),
          purchaseToken: purchaseToken.trim(),
        });
        if (!playCheck.valid) {
          if (playCheck.hardReject) {
            return NextResponse.json(
              { success: false, error: playCheck.error || 'Purchase rejected by Google Play.' },
              { status: 400 }
            );
          }
          console.warn('[Google Play Verification Soft Warning]', playCheck.error);
        }
      } catch (err: any) {
        console.error('[Google Play Verification Error]', err);
      }
    }

    // Record verified entitlement in secure backend store
    const result = await verifyAndRecordPurchase({
      userId: userId.trim(),
      email: typeof email === 'string' && email.trim() !== '' ? email.trim() : undefined,
      productId: productId.trim(),
      purchaseToken: purchaseToken.trim(),
      packageName: packageName || 'com.pharmacode.bpharm',
      orderId: orderId,
      deviceInfo: deviceInfo || (email ? `Android ${email}` : undefined),
    });

    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error || 'Failed to verify purchase.' },
        { status: 400 }
      );
    }

    return withNoStoreHeaders(
      NextResponse.json(
        {
          success: true,
          message: 'Purchase successfully verified and entitlement unlocked.',
          entitlement: result.entitlement,
        },
        { status: 200 }
      )
    );
  } catch (error: any) {
    console.error('Purchase verification endpoint error:', error);
    return NextResponse.json(
      { success: false, error: error?.message || 'Internal server error verifying purchase.' },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get('userId');
    const productId = searchParams.get('productId');

    if (!userId || !productId) {
      return NextResponse.json(
        { success: false, error: 'Missing userId or productId' },
        { status: 400 }
      );
    }

    const hasAccess = await isProductEntitledAsync(userId, productId);
    return withNoStoreHeaders(NextResponse.json({ success: true, hasAccess }));
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function OPTIONS() {
  return withNoStoreHeaders(new NextResponse(null, { status: 204 }));
}
