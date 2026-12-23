import { NextResponse } from 'next/server';
import { getStoredPdfsAsync } from '@/lib/admin-store';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET() {
  const pdfs = await getStoredPdfsAsync();
  const res = NextResponse.json({
    success: true,
    pdfs,
    total: pdfs.length,
    updatedAt: new Date().toISOString(),
  });

  // Enable CORS for Flutter mobile app
  res.headers.set('Access-Control-Allow-Origin', '*');
  res.headers.set('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization, Pragma, Cache-Control');
  
  // 5-minute CDN edge cache to protect Vercel Hobby origin & function quota
  res.headers.set('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=600');

  return res;
}

export async function OPTIONS() {
  const res = new NextResponse(null, { status: 204 });
  res.headers.set('Access-Control-Allow-Origin', '*');
  res.headers.set('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization, Pragma, Cache-Control');
  return res;
}
