import crypto from 'crypto';
import type { NextRequest } from 'next/server';

const FIREBASE_PROJECT_ID = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || 'pharmacode-f95c9';
const GOOGLE_CERTS_URL =
  'https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com';

export interface VerifiedFirebaseUser {
  uid: string;
  email?: string;
  emailVerified?: boolean;
}

interface CertCache {
  certs: Record<string, string>;
  expiresAt: number;
}

let certCache: CertCache | null = null;

function base64UrlDecodeToBuffer(input: string): Buffer {
  const normalized = input.replace(/-/g, '+').replace(/_/g, '/');
  const padded = normalized + '='.repeat((4 - (normalized.length % 4)) % 4);
  return Buffer.from(padded, 'base64');
}

async function getGooglePublicCerts(): Promise<Record<string, string>> {
  const now = Date.now();
  if (certCache && certCache.expiresAt > now) {
    return certCache.certs;
  }

  const res = await fetch(GOOGLE_CERTS_URL, { cache: 'no-store' });
  if (!res.ok) {
    throw new Error(`Failed to fetch Firebase public certs (${res.status})`);
  }

  const cacheControl = res.headers.get('cache-control') || '';
  const maxAgeMatch = cacheControl.match(/max-age=(\d+)/i);
  const maxAgeSeconds = maxAgeMatch ? parseInt(maxAgeMatch[1], 10) : 3600;
  const certs = (await res.json()) as Record<string, string>;

  certCache = {
    certs,
    expiresAt: now + Math.max(60, maxAgeSeconds - 60) * 1000,
  };
  return certs;
}

/**
 * Extracts and cryptographically verifies a Firebase Auth ID Token from
 * the `Authorization: Bearer <token>` header using Google's public X.509 certs.
 *
 * Returns:
 * - `{ provided: false, user: null }` when no Authorization header is sent
 * - `{ provided: true, user }` when a valid token is verified
 * - `{ provided: true, user: null, error }` when a token is present but invalid/expired
 */
export async function verifyFirebaseRequest(req: NextRequest): Promise<{
  provided: boolean;
  user: VerifiedFirebaseUser | null;
  error?: string;
}> {
  const authHeader = req.headers.get('authorization') || req.headers.get('Authorization');
  if (!authHeader || !authHeader.trim()) {
    return { provided: false, user: null };
  }

  if (!authHeader.startsWith('Bearer ')) {
    return { provided: true, user: null, error: 'Invalid Authorization header format.' };
  }

  const token = authHeader.slice(7).trim();
  const parts = token.split('.');
  if (parts.length !== 3) {
    return { provided: true, user: null, error: 'Malformed Firebase ID token.' };
  }

  try {
    const [headerB64, payloadB64, signatureB64] = parts;
    const header = JSON.parse(base64UrlDecodeToBuffer(headerB64).toString('utf8')) as {
      alg?: string;
      kid?: string;
    };
    const payload = JSON.parse(base64UrlDecodeToBuffer(payloadB64).toString('utf8')) as {
      aud?: string;
      iss?: string;
      sub?: string;
      exp?: number;
      iat?: number;
      email?: string;
      email_verified?: boolean;
    };

    if (header.alg !== 'RS256' || !header.kid) {
      return { provided: true, user: null, error: 'Unsupported token algorithm or missing key ID.' };
    }

    const nowSec = Math.floor(Date.now() / 1000);
    if (typeof payload.exp !== 'number' || payload.exp <= nowSec) {
      return { provided: true, user: null, error: 'Firebase ID token has expired.' };
    }
    if (typeof payload.iat !== 'number' || payload.iat > nowSec + 60) {
      return { provided: true, user: null, error: 'Invalid token issued-at timestamp.' };
    }
    if (payload.aud !== FIREBASE_PROJECT_ID) {
      return { provided: true, user: null, error: 'Token audience mismatch.' };
    }
    if (payload.iss !== `https://securetoken.google.com/${FIREBASE_PROJECT_ID}`) {
      return { provided: true, user: null, error: 'Token issuer mismatch.' };
    }
    if (!payload.sub || typeof payload.sub !== 'string' || payload.sub.trim() === '') {
      return { provided: true, user: null, error: 'Token missing subject UID.' };
    }

    const certs = await getGooglePublicCerts();
    const cert = certs[header.kid];
    if (!cert) {
      return { provided: true, user: null, error: 'Unknown signing key for Firebase ID token.' };
    }

    const verifier = crypto.createVerify('RSA-SHA256');
    verifier.update(`${headerB64}.${payloadB64}`);
    verifier.end();
    const signature = base64UrlDecodeToBuffer(signatureB64);
    const isValid = verifier.verify(cert, signature);

    if (!isValid) {
      return { provided: true, user: null, error: 'Invalid Firebase ID token signature.' };
    }

    return {
      provided: true,
      user: {
        uid: payload.sub.trim(),
        email: typeof payload.email === 'string' ? payload.email.trim() : undefined,
        emailVerified: payload.email_verified === true,
      },
    };
  } catch (err) {
    console.error('[verifyFirebaseRequest] Token verification error:', err);
    return { provided: true, user: null, error: 'Failed to verify Firebase ID token.' };
  }
}

/**
 * Deterministic SHA-256 hex hash of the app user's Firebase UID.
 * Matches Google Play Billing's `applicationUserName` / `obfuscatedExternalAccountId`.
 */
export function hashAccountId(uid: string): string {
  return crypto.createHash('sha256').update(uid.trim(), 'utf8').digest('hex');
}

/**
 * Masks an email address for privacy-safe error messages (e.g. `h***@gmail.com`).
 */
export function maskEmail(email?: string): string {
  if (!email) return 'another PharmaCode account';
  const trimmed = email.trim();
  const atIdx = trimmed.indexOf('@');
  if (atIdx <= 0) return 'another PharmaCode account';
  const local = trimmed.slice(0, atIdx);
  const domain = trimmed.slice(atIdx + 1);
  if (!domain) return 'another PharmaCode account';
  return `${local[0]}***@${domain}`;
}
