import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { LOCALE_COOKIE_NAME } from './lib/i18n-types';

const CANONICAL_HOST = 'www.livengage.com';
const APEX_HOST = 'livengage.com';

// Existing dedicated Next.js App Router pages under /app/hi/
const DEDICATED_HI_ROUTES = new Set([
  '/hi',
  '/hi/become-an-agent',
  '/hi/vone-app-agency',
  '/hi/chill-chat-agency',
  '/hi/blog/chill-chat-kya-hai',
  '/hi/blog/vone-app-kya-hai',
]);

export function middleware(request: NextRequest) {
  const host = (request.headers.get('host') || '').toLowerCase().split(':')[0];
  const proto = request.headers.get('x-forwarded-proto') || request.nextUrl.protocol.replace(':', '');
  const { pathname, search } = request.nextUrl;

  // 1. Production canonical host redirect: non-www or http -> https://www.livengage.com in ONE 301 hop
  if (host === APEX_HOST || (host === CANONICAL_HOST && proto === 'http')) {
    const targetUrl = `https://${CANONICAL_HOST}${pathname}${search}`;
    return NextResponse.redirect(targetUrl, 301);
  }

  const isHiPath = pathname === '/hi' || pathname.startsWith('/hi/');
  const cookieLocale = request.cookies.get(LOCALE_COOKIE_NAME)?.value;
  const effectiveLocale = isHiPath
    ? 'hi'
    : cookieLocale === 'hi'
    ? 'hi'
    : 'en';

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-pathname', pathname);
  requestHeaders.set('x-locale', effectiveLocale);

  // 2. Staging / Preview protection: prevent *.vercel.app or non-production deployments from indexing
  const isStagingHost =
    host.endsWith('.vercel.app') ||
    (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== 'production');

  // Rewrite /hi/<route> SEO URLs (when no dedicated file exists under /app/hi/) to underlying page in Hindi locale
  if (
    isHiPath &&
    !DEDICATED_HI_ROUTES.has(pathname) &&
    !pathname.startsWith('/hi/_next') &&
    !pathname.startsWith('/hi/api')
  ) {
    const rewrittenPath = pathname.replace(/^\/hi/, '') || '/';
    const rewriteUrl = new URL(`${rewrittenPath}${search}`, request.url);
    const response = NextResponse.rewrite(rewriteUrl, {
      request: {
        headers: requestHeaders,
      },
    });
    if (isStagingHost && host !== CANONICAL_HOST) {
      response.headers.set('X-Robots-Tag', 'noindex, nofollow');
    }
    return response;
  }

  const response = NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });

  if (isStagingHost && host !== CANONICAL_HOST) {
    response.headers.set('X-Robots-Tag', 'noindex, nofollow');
  }

  return response;
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|avif|ico|woff2|mp4|vtt)$).*)',
  ],
};
