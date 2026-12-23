import { NextResponse } from 'next/server';
import { getStoredNotificationsAsync } from '@/lib/admin-store';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET() {
  const notifications = await getStoredNotificationsAsync();
  const res = NextResponse.json({
    success: true,
    notifications,
    total: notifications.length,
    updatedAt: new Date().toISOString(),
  });

  // Enable CORS + explicit UTF-8 charset so emojis render properly on all mobile clients
  res.headers.set('Content-Type', 'application/json; charset=utf-8');
  res.headers.set('Access-Control-Allow-Origin', '*');
  res.headers.set('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization, Pragma, Cache-Control');
  
  // 60-second CDN edge cache to absorb notification spikes without losing freshness
  res.headers.set('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=120');

  return res;
}

export async function OPTIONS() {
  const res = new NextResponse(null, { status: 204 });
  res.headers.set('Access-Control-Allow-Origin', '*');
  res.headers.set('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization, Pragma, Cache-Control');
  return res;
}
