'use client';

import { FieldError } from '@/components/layout/FieldError';
import { Button } from '@/components/ui/button';
import { useMe } from '@/hooks/use-profile';
import { useFollow, useRequireSignIn } from '@/hooks/use-social';
import type { FollowButtonProps } from '@/types/social-types';

export function FollowButton({ user, className }: FollowButtonProps) {
  const follow = useFollow(user);
  const guard = useRequireSignIn();
  const { data: me } = useMe();
  if (me?.id === user.id) return null;

  return (
    <div className={className}>
      <Button
        variant={follow.on ? 'secondary' : 'tonal'}
        size="sm"
        className="h-9"
        aria-pressed={follow.on}
        onClick={guard(follow.toggle)}>
        {follow.on ? 'Following' : 'Follow'}
      </Button>
      <FieldError message={follow.error} />
    </div>
  );
}
