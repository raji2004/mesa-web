'use client';

import { UserAvatar } from '@/components/layout/UserAvatar';
import { Text } from '@/components/ui/text';
import { useDiscover } from '@/hooks/use-social';
import Link from 'next/link';

/** Story-style row of popular cooks, where the right rail does not fit. */
export function CookStrip() {
  const { data } = useDiscover();
  if (!data?.popular_chefs.length) return null;

  return (
    <nav aria-label="Popular cooks" className="flex gap-4 overflow-x-auto pb-1 lg:hidden">
      {data.popular_chefs.map((cook) => (
        <Link
          key={cook.id}
          href={`/cook/${cook.id}`}
          className="flex w-18 shrink-0 flex-col items-center gap-1.5">
          <span className="from-action to-tertiary rounded-full bg-linear-to-tr p-0.5">
            <UserAvatar
              name={cook.display_name}
              source={cook.avatar_url ?? undefined}
              className="border-background size-16 border-2"
            />
          </span>
          <Text as="span" variant="caption" className="w-full truncate text-center">
            {cook.display_name}
          </Text>
        </Link>
      ))}
    </nav>
  );
}
