import { SESSION_COOKIE } from '@/lib/api/cookies';
import { isPublicPath } from '@/lib/routes';
import { NextResponse, type NextRequest } from 'next/server';

/** Page redirects only. The backend is what actually protects data. */
export function proxy(request: NextRequest) {
  const signedIn = request.cookies.has(SESSION_COOKIE);
  const { pathname } = request.nextUrl;
  // There is no landing page: the home feed is the front door, signed in or not.
  if (pathname === '/') return NextResponse.redirect(new URL('/explore', request.url));
  if (!signedIn && !isPublicPath(pathname))
    return NextResponse.redirect(new URL('/log-in', request.url));
  return NextResponse.next();
}

export const config = { matcher: ['/((?!api|_next|.*\\..*).*)'] };
