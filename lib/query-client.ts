import { environmentManager, QueryClient } from '@tanstack/react-query';

let browserClient: QueryClient | undefined;

/** A fresh client per server render, so users never share a cache; one in the browser. */
export function getQueryClient() {
  if (environmentManager.isServer()) return new QueryClient();
  return (browserClient ??= new QueryClient());
}
