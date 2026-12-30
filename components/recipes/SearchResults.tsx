'use client';

import { CookRow } from '@/components/social/CookRow';
import { RecipeTiles } from '@/components/social/RecipeTiles';
import { Input } from '@/components/ui/input';
import { Text } from '@/components/ui/text';
import { useFeed, useSearch } from '@/hooks/use-recipes';
import { searchParams } from '@/lib/search-params';
import { useQueryState } from 'nuqs';

export function SearchResults() {
  const [query, setQuery] = useQueryState('q', searchParams.q);
  const q = query.trim();
  const feed = useFeed();
  const found = useSearch(q);
  const { items, error, isPending, hasMore, loadMore } = q ? found : feed;

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-6">
      <Text variant="title" as="h1" className="sr-only">
        Explore
      </Text>
      <Input
        type="search"
        aria-label="Search recipes and cooks"
        placeholder="Search recipes, cooks, ingredients"
        inputSize="sm"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      {q && found.chefs.length ? (
        <section className="flex flex-col gap-4">
          <Text variant="overline">Cooks</Text>
          {found.chefs.map((cook) => (
            <CookRow key={cook.id} cook={cook} />
          ))}
        </section>
      ) : null}
      <RecipeTiles
        recipes={items}
        error={error}
        isPending={isPending}
        empty="No recipes found."
        hasMore={hasMore}
        onLoadMore={loadMore}
      />
    </div>
  );
}
