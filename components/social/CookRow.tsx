import { UserAvatar } from '@/components/layout/UserAvatar';
import { FollowButton } from '@/components/social/FollowButton';
import { Text } from '@/components/ui/text';
import type { CookRowProps } from '@/types/social-types';
import Link from 'next/link';

export function CookRow({ cook }: CookRowProps) {
  return (
    <div className="flex items-center gap-3">
      <Link href={`/cook/${cook.id}`} className="flex min-w-0 flex-1 items-center gap-3">
        <UserAvatar name={cook.display_name} source={cook.avatar_url ?? undefined} />
        <div className="min-w-0">
          <Text variant="label" className="truncate">
            {cook.display_name}
          </Text>
          <Text variant="caption">{cook.rank}</Text>
        </div>
      </Link>
      <FollowButton user={cook} />
    </div>
  );
}
