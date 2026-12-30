'use client';

import { UserAvatar } from '@/components/layout/UserAvatar';
import { Button } from '@/components/ui/button';
import { Symbol } from '@/components/ui/symbol';
import { Text } from '@/components/ui/text';
import { useMe } from '@/hooks/use-profile';
import { useSignedIn } from '@/lib/api/session';
import Link from 'next/link';

export function SidebarAccount() {
  const signedIn = useSignedIn();
  const { data: me } = useMe();

  if (signedIn === false)
    return (
      <Button asChild size="icon" className="mt-auto w-full">
        <Link href="/log-in" aria-label="Sign in">
          <Symbol name="person" />
          <Text as="span" className="hidden xl:inline">
            Sign in
          </Text>
        </Link>
      </Button>
    );

  return (
    <Link
      href="/profile"
      aria-label="Your profile"
      className="hover:bg-accent mt-auto flex items-center justify-center gap-3 rounded-full p-2 xl:justify-start">
      <UserAvatar name={me?.display_name ?? ''} source={me?.avatar_url ?? undefined} />
      <Text as="span" variant="label" className="hidden truncate xl:inline">
        {me?.display_name}
      </Text>
    </Link>
  );
}
