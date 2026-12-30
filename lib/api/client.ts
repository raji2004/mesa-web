import { getSessionMarker, notifySession } from '@/lib/api/session';
import type { ApiResult, RequestOptions } from '@/types/api-types';
import axios, { type AxiosResponse } from 'axios';
import { z } from 'zod';

const errorSchema = z.object({
  error: z.object({
    code: z.string(),
    message: z.string(),
    fields: z.record(z.string(), z.string()).nullish(),
  }),
});

// Same origin: app/api forwards to the backend and attaches the token from the cookie.
// Error statuses carry a readable body, so they are not thrown.
const http = axios.create({ baseURL: '/api', timeout: 20000, validateStatus: () => true });

function unwrap<T>({ data, status }: AxiosResponse): ApiResult<T> {
  if (status >= 200 && status < 300) return { success: true, data: (data || null) as T };
  const parsed = errorSchema.safeParse(data);
  if (!parsed.success) return { success: false, error: `Unexpected response (${status})` };
  const { code, message, fields } = parsed.data.error;
  const details = Object.entries(fields ?? {}).map(([field, reason]) => `${field}: ${reason}`);
  const error = [message, ...details].join('\n');
  return { success: false, error, code, fields: fields ?? undefined };
}

// A refresh token works once, so requests (and tabs) failing together must share one refresh.
let refreshing: Promise<unknown> | null = null;

function refreshSession(used: string) {
  const renew = async () => {
    // Skip if another tab already replaced the tokens we sent.
    if (getSessionMarker() === used) await http.post('/auth/refresh');
  };
  refreshing ??= (
    navigator.locks ? navigator.locks.request('mesa.refresh', renew) : renew()
  ).finally(() => {
    refreshing = null;
  });
  return refreshing;
}

/** The one way to reach the backend. */
export async function request<T>(
  path: string,
  options: RequestOptions = {}
): Promise<ApiResult<T>> {
  const send = () =>
    http.request({
      url: path,
      method: options.method ?? 'GET',
      data: options.body,
      params: options.query,
    });

  const used = getSessionMarker();
  let response = await send();

  // A 401 from /auth/ is a wrong password or a dead token, not an expired session.
  if (response.status === 401 && used && !path.startsWith('/auth/')) {
    await refreshSession(used);
    const current = getSessionMarker();
    if (current && current !== used) response = await send();
  }

  notifySession();
  return unwrap<T>(response);
}
