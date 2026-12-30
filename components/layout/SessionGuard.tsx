'use client';

import { useSignedIn } from '@/lib/api/session';
import { isPublicPath } from '@/lib/routes';
import { usePathname, useRouter } from 'next/navigation';
import * as React from 'react';

/** Leaves a private page when the session ends while it is open. */
export function SessionGuard() {
  const signedIn = useSignedIn();
  const pathname = usePathname();
  const router = useRouter();

  React.useEffect(() => {
    if (signedIn === false && !isPublicPath(pathname)) router.replace('/explore');
  }, [signedIn, pathname, router]);

  return null;
}
