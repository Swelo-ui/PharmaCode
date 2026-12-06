import { NextRequest, NextResponse } from 'next/server';
import { invalidateSessionToken, validateAdminCsrf } from '@/lib/admin-store';

export async function POST(req: NextRequest) {
  // 0. CSRF & Origin Validation
  if (!validateAdminCsrf(req)) {
    return NextResponse.json(
      { error: 'Forbidden: CSRF validation failed (invalid origin).' },
      { status: 403 }
    );
  }

  // 1. Invalidate session token across all distributed serverless instances
  const sessionCookie = req.cookies.get('pharmacode_admin_session')?.value;
  if (sessionCookie) {
    await invalidateSessionToken(sessionCookie);
  }

  // 2. Clear client cookie
  const response = NextResponse.json({ success: true, message: 'Logged out successfully.' });
  response.cookies.delete('pharmacode_admin_session');
  return response;
}
