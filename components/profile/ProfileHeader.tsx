import { UserAvatar } from '@/components/layout/UserAvatar';
import { FollowButton } from '@/components/social/FollowButton';
import { Text } from '@/components/ui/text';
import type { ProfileHeaderProps } from '@/types/social-types';

export function ProfileHeader({ profile }: ProfileHeaderProps) {
  const stats = [
    { label: 'recipes', value: profile.recipe_count ?? 0 },
    { label: 'followers', value: profile.follower_count ?? 0 },
    { label: 'following', value: profile.following_count ?? 0 },
    { label: 'XP', value: profile.total_xp },
  ];

  return (
    <header className="flex w-full flex-col gap-4">
      <div className="flex items-center gap-5 md:gap-10">
        <UserAvatar
          name={profile.display_name}
          source={profile.avatar_url ?? undefined}
          className="size-20 md:size-36"
        />
        <div className="flex min-w-0 flex-col gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <Text variant="title" as="h1" className="truncate">
              {profile.display_name}
            </Text>
            {profile.is_me ? null : <FollowButton user={profile} />}
          </div>
          <Text variant="eyebrowLg" className="text-primary">
            {profile.rank}
          </Text>
          <dl className="flex flex-wrap gap-x-6 gap-y-1">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-row-reverse items-baseline gap-1">
                <dt className="text-muted-foreground text-sm">{stat.label}</dt>
                <dd className="font-bold">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      {profile.bio ? <Text className="whitespace-pre-line">{profile.bio}</Text> : null}
    </header>
  );
}
