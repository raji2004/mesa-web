'use client';

import { QueryState } from '@/components/layout/QueryState';
import { CookRecipes } from '@/components/profile/CookRecipes';
import { ProfileHeader } from '@/components/profile/ProfileHeader';
import { useUser } from '@/hooks/use-social';
import { useParams } from 'next/navigation';

export default function CookPage() {
  const { id } = useParams<{ id: string }>();
  const { data: profile, error, isPending } = useUser(id);
  if (!profile) return <QueryState error={error} isPending={isPending} />;

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-6">
      <ProfileHeader profile={profile} />
      <CookRecipes userId={id} />
    </div>
  );
}
