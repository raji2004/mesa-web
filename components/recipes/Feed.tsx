'use client';

import { QueryState } from '@/components/layout/QueryState';
import { CategoryChips } from '@/components/recipes/CategoryChips';
import { CookStrip } from '@/components/social/CookStrip';
import { DiscoverRail } from '@/components/social/DiscoverRail';
import { PostCard } from '@/components/social/PostCard';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Text } from '@/components/ui/text';
import { useFeed } from '@/hooks/use-recipes';
import { searchParams } from '@/lib/search-params';
import { useQueryState } from 'nuqs';

export function Feed() {
  const [category, setCategory] = useQueryState('category', searchParams.category);
  const { items, error, isPending, hasMore, loadMore } = useFeed(category);

  return (
    <div className="flex justify-center gap-10">
      <div className="flex w-full max-w-xl min-w-0 flex-col gap-5">
        <Text variant="title" as="h1" className="sr-only">
          Home feed
        </Text>
        <CookStrip />
        <CategoryChips value={category} onChange={setCategory} />
        {isPending ? <Skeleton className="aspect-3/4 rounded-2xl" /> : null}
        {items.map((recipe) => (
          <PostCard key={recipe.id} recipe={recipe} />
        ))}
        <QueryState
          error={error}
          isPending={false}
          empty={isPending || items.length ? '' : 'No recipes yet.'}
        />
        {hasMore ? (
          <Button variant="outline" onClick={loadMore}>
            Load more
          </Button>
        ) : null}
      </div>
      <DiscoverRail />
    </div>
  );
}
