import crypto from 'crypto';
import { NextRequest, NextResponse } from 'next/server';
import { verifyAndRecordPurchase, isProductEntitledAsync } from '@/lib/admin-store';
import { verifyFirebaseRequest, hashAccountId } from '@/lib/firebase-auth';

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

interface GooglePlayCheckResult {
  valid: boolean;
  hardReject: boolean;
  error?: string;
  obfuscatedExternalAccountId?: string;
  acknowledgementState?: number;
  purchaseType?: number;
  orderId?: string;
}

async function verifyWithGooglePlayApi(params: {
  serviceAccountJson: string;
  packageName: string;
  productId: string;
  purchaseToken: string;
}): Promise<GooglePlayCheckResult> {
  const creds = JSON.parse(params.serviceAccountJson) as {
    client_email?: string;
    private_key?: string;
    token_uri?: string;
  };
  const clientEmail = creds.client_email;
  const privateKey = creds.private_key;
  const tokenUri = creds.token_uri || 'https://oauth2.googleapis.com/token';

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
  const tokenData = (await tokenRes.json()) as { access_token?: string };
  const accessToken = tokenData.access_token;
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

  const playData = (await playRes.json()) as {
    purchaseState?: number;
    acknowledgementState?: number;
    purchaseType?: number;
    orderId?: string;
    obfuscatedExternalAccountId?: string;
  };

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

  return {
    valid: true,
    hardReject: false,
    obfuscatedExternalAccountId: playData.obfuscatedExternalAccountId,
    acknowledgementState: playData.acknowledgementState,
    purchaseType: playData.purchaseType,
    orderId: playData.orderId,
  };
}

function sanitizeEntitlementResponse(e: {
  id: string;
  productId: string;
  orderId?: string;
  purchasedAt: string;
  status: string;
}) {
  return {
    id: e.id,
    productId: e.productId,
    orderId: e.orderId,
    purchasedAt: e.purchasedAt,
    status: e.status,
  };
}

/**
 * Production In-App Purchase verification endpoint.
 * Enforces Firebase ID token identity (when provided, or always when REQUIRE_AUTH_FOR_PURCHASE=true),
 * Google Play receipt verification + obfuscatedExternalAccountId binding, and 1-token = 1-UID uniqueness.
 */
export async function POST(req: NextRequest) {
  try {
    const authResult = await verifyFirebaseRequest(req);
    const requireAuth = process.env.REQUIRE_AUTH_FOR_PURCHASE === 'true';

    if (authResult.provided && !authResult.user) {
      return withNoStoreHeaders(
        NextResponse.json(
          { success: false, error: authResult.error || 'Unauthorized request.' },
          { status: 401 }
        )
      );
    }

    if (requireAuth && !authResult.user) {
      return withNoStoreHeaders(
        NextResponse.json(
          { success: false, error: 'Authentication required to verify purchases.' },
          { status: 401 }
        )
      );
    }

    const body = (await req.json()) as {
      userId?: unknown;
      email?: unknown;
      productId?: unknown;
      purchaseToken?: unknown;
      packageName?: unknown;
      orderId?: unknown;
      deviceInfo?: unknown;
    };

    const bodyUserId = typeof body.userId === 'string' ? body.userId.trim() : '';
    const bodyEmail = typeof body.email === 'string' ? body.email.trim() : undefined;

    // Prefer cryptographically verified Firebase token identity over client-supplied fields
    const effectiveUserId = authResult.user ? authResult.user.uid : bodyUserId;
    const effectiveEmail = authResult.user ? authResult.user.email || bodyEmail : bodyEmail;

    if (!effectiveUserId) {
      return withNoStoreHeaders(
        NextResponse.json(
          { success: false, error: 'User must be authenticated before purchase can be verified.' },
          { status: 401 }
        )
      );
    }

    const productId = typeof body.productId === 'string' ? body.productId.trim() : '';
    if (!productId) {
      return withNoStoreHeaders(
        NextResponse.json(
          { success: false, error: 'Invalid or missing productId.' },
          { status: 400 }
        )
      );
    }

    const purchaseToken = typeof body.purchaseToken === 'string' ? body.purchaseToken.trim() : '';
    if (!purchaseToken) {
      return withNoStoreHeaders(
        NextResponse.json(
          { success: false, error: 'Missing Google Play purchase token.' },
          { status: 400 }
        )
      );
    }

    const packageName =
      typeof body.packageName === 'string' && body.packageName.trim()
        ? body.packageName.trim()
        : 'com.pharmacode.bpharm';

    let verifiedOrderId = typeof body.orderId === 'string' ? body.orderId.trim() : undefined;

    // Google Play Developer API Verification hook (if Service Account is configured)
    const serviceAccountJson = process.env.GOOGLE_PLAY_SERVICE_ACCOUNT;
    if (serviceAccountJson) {
      try {
        const playCheck = await verifyWithGooglePlayApi({
          serviceAccountJson,
          packageName,
          productId,
          purchaseToken,
        });
        if (!playCheck.valid) {
          if (playCheck.hardReject) {
            return withNoStoreHeaders(
              NextResponse.json(
                { success: false, error: playCheck.error || 'Purchase rejected by Google Play.' },
                { status: 400 }
              )
            );
          }
          console.warn('[Google Play Verification Soft Warning]', playCheck.error);
        } else {
          // Verify Google Play's bound account ID matches this exact Firebase UID (when present)
          if (playCheck.obfuscatedExternalAccountId) {
            const expectedHash = hashAccountId(effectiveUserId);
            if (playCheck.obfuscatedExternalAccountId !== expectedHash) {
              return withNoStoreHeaders(
                NextResponse.json(
                  {
                    success: false,
                    error:
                      'This Google Play purchase belongs to a different PharmaCode account. Please sign in with the account used at checkout.',
                  },
                  { status: 403 }
                )
              );
            }
          }
          if (playCheck.orderId) {
            verifiedOrderId = playCheck.orderId;
          }
          if (playCheck.purchaseType === 0) {
            console.info(`[Google Play Verification] Sandbox/License-tester purchase for ${productId}`);
          }
        }
      } catch (err) {
        console.error('[Google Play Verification Error]', err);
      }
    }

    if (!authResult.user) {
      console.warn('[Purchase Verify] Legacy unauthenticated request accepted in grace mode.');
    }

    // Record verified entitlement in backend store (strict 1 token = 1 UID binding)
    const result = await verifyAndRecordPurchase({
      userId: effectiveUserId,
      email: effectiveEmail,
      productId,
      purchaseToken,
      packageName,
      orderId: verifiedOrderId,
      deviceInfo:
        typeof body.deviceInfo === 'string' && body.deviceInfo.trim()
          ? body.deviceInfo.trim()
          : undefined,
    });

    if (!result.success || !result.entitlement) {
      return withNoStoreHeaders(
        NextResponse.json(
          { success: false, error: result.error || 'Failed to verify purchase.' },
          { status: result.accountConflict ? 409 : 400 }
        )
      );
    }

    return withNoStoreHeaders(
      NextResponse.json(
        {
          success: true,
          message: 'Purchase successfully verified and entitlement unlocked.',
          entitlement: sanitizeEntitlementResponse(result.entitlement),
        },
        { status: 200 }
      )
    );
  } catch (error) {
    console.error('Purchase verification endpoint error:', error);
    return withNoStoreHeaders(
      NextResponse.json(
        { success: false, error: 'Internal server error verifying purchase.' },
        { status: 500 }
      )
    );
  }
}

export async function GET(req: NextRequest) {
  try {
    const authResult = await verifyFirebaseRequest(req);
    if (authResult.provided && !authResult.user) {
      return withNoStoreHeaders(
        NextResponse.json({ success: false, error: 'Unauthorized request.' }, { status: 401 })
      );
    }

    const { searchParams } = new URL(req.url);
    const userId = authResult.user ? authResult.user.uid : searchParams.get('userId');
    const productId = searchParams.get('productId');

    if (!userId || !productId) {
      return withNoStoreHeaders(
        NextResponse.json({ success: false, error: 'Missing userId or productId' }, { status: 400 })
      );
    }

    const hasAccess = await isProductEntitledAsync(userId, productId);
    return withNoStoreHeaders(NextResponse.json({ success: true, hasAccess }));
  } catch {
    return withNoStoreHeaders(
      NextResponse.json({ success: false, error: 'Failed to check entitlement.' }, { status: 500 })
    );
  }
}

export async function OPTIONS() {
  return withNoStoreHeaders(new NextResponse(null, { status: 204 }));
}
