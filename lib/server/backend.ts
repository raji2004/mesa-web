import 'server-only';
import { ACCESS_COOKIE, REFRESH_COOKIE, SESSION_COOKIE } from '@/lib/api/cookies';
import { NextResponse, type NextRequest } from 'next/server';
import { z } from 'zod';

const tokensSchema = z.looseObject({ access_token: z.string(), refresh_token: z.string() });

/** Routes that answer with a token pair. */
const ISSUES_TOKENS = new Set(['auth/login', 'auth/register', 'auth/refresh']);
/** Routes that end the session. */
const ENDS_SESSION = new Set(['auth/logout', 'auth/password/reset']);
/** Routes whose body is the refresh token, which only the server can read. */
const NEEDS_REFRESH_TOKEN = new Set(['auth/refresh', 'auth/logout']);

const COOKIE = {
  sameSite: 'lax',
  secure: process.env.NODE_ENV === 'production',
  path: '/',
  maxAge: 60 * 60 * 24 * 30,
} as const;

const fail = (status: number, code: string, message: string) =>
  NextResponse.json({ error: { code, message } }, { status });

/** Cookies are sent automatically, so writes must come from our own pages. */
function sameOrigin(request: NextRequest) {
  const site = request.headers.get('sec-fetch-site');
  if (site && site !== 'same-origin' && site !== 'none') return false;
  const origin = request.headers.get('origin');
  return !origin || new URL(origin).host === request.headers.get('host');
}

function setSession(response: NextResponse, access: string, refresh: string) {
  response.cookies.set(ACCESS_COOKIE, access, { ...COOKIE, httpOnly: true });
  response.cookies.set(REFRESH_COOKIE, refresh, { ...COOKIE, httpOnly: true });
  response.cookies.set(SESSION_COOKIE, crypto.randomUUID(), COOKIE);
}

function clearSession(response: NextResponse) {
  [ACCESS_COOKIE, REFRESH_COOKIE, SESSION_COOKIE].forEach((name) => response.cookies.delete(name));
}

/** Passes a browser request to the Mesa API, keeping tokens out of page scripts. */
export async function forward(request: NextRequest, segments: string[]) {
  const baseURL = process.env.API_URL;
  if (!baseURL) return fail(500, 'server_config', 'API_URL is not set');
  if (request.method !== 'GET' && !sameOrigin(request))
    return fail(403, 'forbidden', 'Cross-origin request refused');
  if (segments.some((part) => part === '.' || part === '..' || /[/\\]/.test(part)))
    return fail(400, 'bad_path', 'Invalid path');

  const path = segments.join('/');
  const access = request.cookies.get(ACCESS_COOKIE)?.value;
  const body = NEEDS_REFRESH_TOKEN.has(path)
    ? JSON.stringify({ refresh_token: request.cookies.get(REFRESH_COOKIE)?.value ?? '' })
    : request.method === 'GET'
      ? undefined
      : (await request.text()) || undefined;

  const headers = new Headers();
  if (body) headers.set('Content-Type', 'application/json');
  if (access) headers.set('Authorization', `Bearer ${access}`);

  const url = `${baseURL}/${segments.map(encodeURIComponent).join('/')}${request.nextUrl.search}`;
  let upstream: Response;
  try {
    upstream = await fetch(url, {
      method: request.method,
      headers,
      body,
      cache: 'no-store',
      redirect: 'manual',
      signal: AbortSignal.timeout(15000),
    });
  } catch (error) {
    return fail(502, 'unreachable', `Could not reach the Mesa server: ${(error as Error).message}`);
  }

  const text = await upstream.text();

  if (upstream.ok && ISSUES_TOKENS.has(path)) {
    const tokens = tokensSchema.safeParse(JSON.parse(text || 'null'));
    // Never pass an unrecognised body on: it may contain tokens.
    if (!tokens.success) return fail(502, 'bad_response', 'Unexpected sign-in response');
    const { access_token, refresh_token, ...rest } = tokens.data;
    const response = NextResponse.json(rest, { status: upstream.status });
    setSession(response, access_token, refresh_token);
    return response;
  }

  const response = new NextResponse(text || null, {
    status: upstream.status,
    headers: { 'Content-Type': upstream.headers.get('content-type') ?? 'application/json' },
  });
  // A server fault leaves the session alone; only a rejection ends it.
  const rejected = path === 'auth/refresh' && (upstream.status === 401 || upstream.status === 403);
  const suspended = !upstream.ok && text.includes('"account_suspended"');
  if (ENDS_SESSION.has(path) || rejected || suspended) clearSession(response);
  return response;
}
