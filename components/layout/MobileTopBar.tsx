'use client';

import { BrandHeader } from '@/components/layout/BrandHeader';
import { Button } from '@/components/ui/button';
import { Symbol } from '@/components/ui/symbol';
import { useSignedIn } from '@/lib/api/session';
import Link from 'next/link';

export function MobileTopBar() {
  const signedIn = useSignedIn();

  return (
    <header className="border-outline-variant/30 bg-background/90 sticky top-0 z-20 flex h-14 items-center justify-between border-b px-4 backdrop-blur-lg md:hidden">
      <Link href="/explore">
        <BrandHeader className="h-14 px-0" />
      </Link>
      {signedIn === false ? (
        <Button asChild size="sm" className="h-9">
          <Link href="/log-in">Sign in</Link>
        </Button>
      ) : (
        <Link href="/shopping" aria-label="Shopping list" className="rounded-full p-2">
          <Symbol name="shopping_cart" />
        </Link>
      )}
    </header>
  );
}
