'use client';

import { CookRow } from '@/components/social/CookRow';
import { Text } from '@/components/ui/text';
import { useDiscover } from '@/hooks/use-social';
import Link from 'next/link';

export function DiscoverRail() {
  const { data } = useDiscover();
  if (!data) return null;

  return (
    <aside className="sticky top-6 hidden w-80 shrink-0 flex-col gap-8 self-start lg:flex">
      <section className="flex flex-col gap-4">
        <Text variant="overline">Cooks to follow</Text>
        {data.popular_chefs.slice(0, 5).map((cook) => (
          <CookRow key={cook.id} cook={cook} />
        ))}
      </section>
      {data.trending_categories.length ? (
        <section className="flex flex-col gap-3">
          <Text variant="overline">Trending</Text>
          <div className="flex flex-wrap gap-2">
            {data.trending_categories.map(({ category }) => (
              <Link
                key={category}
                href={`/explore?category=${encodeURIComponent(category)}`}
                className="bg-surface-container-low hover:bg-accent rounded-full px-4 py-2 text-xs font-semibold">
                {category}
              </Link>
            ))}
          </div>
        </section>
      ) : null}
    </aside>
  );
}
