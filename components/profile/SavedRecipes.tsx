'use client';

import { QueryState } from '@/components/layout/QueryState';
import { RecipeTiles } from '@/components/social/RecipeTiles';
import { Button } from '@/components/ui/button';
import { usePantries, usePantryRecipes } from '@/hooks/use-social';
import { searchParams } from '@/lib/search-params';
import { useQueryState } from 'nuqs';

export function SavedRecipes() {
  const pantries = usePantries();
  const [chosen, setChosen] = useQueryState('pantry', searchParams.pantry);
  const id = chosen ?? pantries.data?.[0]?.id ?? '';
  const { items, error, isPending, hasMore, loadMore } = usePantryRecipes(id);
  if (!pantries.data) return <QueryState error={pantries.error} isPending={pantries.isPending} />;

  return (
    <div className="flex w-full flex-col gap-4">
      <div role="group" aria-label="Pantry" className="flex gap-2 overflow-x-auto">
        {pantries.data.map((pantry) => (
          <Button
            key={pantry.id}
            variant={pantry.id === id ? 'tonal' : 'secondary'}
            size="sm"
            aria-pressed={pantry.id === id}
            onClick={() => setChosen(pantry.id)}>
            {pantry.name} · {pantry.recipe_count}
          </Button>
        ))}
      </div>
      <RecipeTiles
        recipes={items}
        error={error}
        isPending={isPending}
        empty="Nothing saved yet. Tap the bookmark on a recipe to keep it here."
        hasMore={hasMore}
        onLoadMore={loadMore}
      />
    </div>
  );
}
