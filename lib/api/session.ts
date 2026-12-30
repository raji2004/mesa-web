import { SESSION_COOKIE } from '@/lib/api/cookies';
import * as React from 'react';

const listeners = new Set<() => void>();

export function getSessionMarker() {
  const prefix = `${SESSION_COOKIE}=`;
  const cookie = document.cookie.split('; ').find((entry) => entry.startsWith(prefix));
  return cookie?.slice(prefix.length);
}

/** Cookies raise no events, so the API client calls this after each response. */
export const notifySession = () => listeners.forEach((listener) => listener());

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => void listeners.delete(listener);
};

/** Whether someone is signed in; null while rendering on the server. */
export function useSignedIn() {
  return React.useSyncExternalStore<boolean | null>(
    subscribe,
    () => !!getSessionMarker(),
    () => null
  );
}
