'use client';

import { QueryState } from '@/components/layout/QueryState';
import { CookRecipes } from '@/components/profile/CookRecipes';
import { ProfileHeader } from '@/components/profile/ProfileHeader';
import { ProfileSettings } from '@/components/profile/ProfileSettings';
import { SavedRecipes } from '@/components/profile/SavedRecipes';
import { Button } from '@/components/ui/button';
import { useMe } from '@/hooks/use-profile';
import { profileTabOptions } from '@/lib/options/profile.options';
import { searchParams } from '@/lib/search-params';
import { useQueryState } from 'nuqs';

export function MyProfile() {
  const { data: me, error, isPending } = useMe();
  const [tab, setTab] = useQueryState('tab', searchParams.tab);
  if (!me) return <QueryState error={error} isPending={isPending} />;

  return (
    <div className="mx-auto flex max-w-4xl flex-col items-center gap-6">
      <ProfileHeader profile={{ ...me, is_me: true }} />
      <div
        role="group"
        aria-label="Profile section"
        className="border-outline-variant/30 flex w-full justify-center gap-2 border-t pt-4">
        {profileTabOptions.map(({ label, value }) => (
          <Button
            key={value}
            variant={tab === value ? 'tonal' : 'ghost'}
            size="sm"
            aria-pressed={tab === value}
            onClick={() => setTab(value)}>
            {label}
          </Button>
        ))}
      </div>
      {tab === 'recipes' ? <CookRecipes userId={me.id} /> : null}
      {tab === 'saved' ? <SavedRecipes /> : null}
      {tab === 'settings' ? <ProfileSettings /> : null}
    </div>
  );
}
