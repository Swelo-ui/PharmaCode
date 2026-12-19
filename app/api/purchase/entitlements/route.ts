import { NextRequest, NextResponse } from 'next/server';
import { getUserEntitlements } from '@/lib/admin-store';
import { verifyFirebaseRequest } from '@/lib/firebase-auth';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

function sanitizeEntitlement(e: {
  productId: string;
  status: string;
  purchasedAt?: string;
  orderId?: string;
}) {
  return {
    productId: e.productId,
    status: e.status,
    verifiedAt: e.purchasedAt,
    orderId: e.orderId,
  };
}

function withNoStoreHeaders(res: NextResponse): NextResponse {
  res.headers.set('Cache-Control', 'no-store, private');
  res.headers.set('Access-Control-Allow-Origin', '*');
  res.headers.set('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  return res;
}

async function handleEntitlementLookup(
  req: NextRequest,
  fallbackUserId: string | null,
  fallbackEmail: string | null
) {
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
        { success: false, error: 'Authentication required to fetch entitlements.' },
        { status: 401 }
      )
    );
  }

  const effectiveUserId = authResult.user
    ? authResult.user.uid
    : fallbackUserId?.trim() || '';

  if (!effectiveUserId) {
    return withNoStoreHeaders(
      NextResponse.json(
        { success: false, error: 'User ID is required to fetch entitlements.' },
        { status: 400 }
      )
    );
  }

  // Only pass verified token email for legacy userId-less lookup.
  // Never allow unauthenticated email-based enumeration of another student's purchases.
  const trustedEmail = authResult.user ? authResult.user.email : undefined;
  const entitlements = await getUserEntitlements(effectiveUserId, trustedEmail);
  const productIds = entitlements.map((e) => e.productId);

  return withNoStoreHeaders(
    NextResponse.json({
      success: true,
      userId: effectiveUserId,
      email: trustedEmail || (authResult.user ? null : fallbackEmail),
      productIds,
      entitlements: entitlements.map(sanitizeEntitlement),
      totalUnlocked: productIds.length,
    })
  );
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    return await handleEntitlementLookup(
      req,
      searchParams.get('userId'),
      searchParams.get('email')
    );
  } catch {
    return withNoStoreHeaders(
      NextResponse.json(
        { success: false, error: 'Failed to fetch entitlements.' },
        { status: 500 }
      )
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { userId?: unknown; email?: unknown };
    return await handleEntitlementLookup(
      req,
      typeof body.userId === 'string' ? body.userId : null,
      typeof body.email === 'string' ? body.email : null
    );
  } catch {
    return withNoStoreHeaders(
      NextResponse.json(
        { success: false, error: 'Failed to fetch entitlements.' },
        { status: 500 }
      )
    );
  }
}

export async function OPTIONS() {
  return withNoStoreHeaders(new NextResponse(null, { status: 204 }));
}
