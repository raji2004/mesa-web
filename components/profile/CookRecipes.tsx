'use client';

import { RecipeTiles } from '@/components/social/RecipeTiles';
import { useUserRecipes } from '@/hooks/use-social';
import type { CookRecipesProps } from '@/types/social-types';

export function CookRecipes({ userId }: CookRecipesProps) {
  const { items, error, isPending, hasMore, loadMore } = useUserRecipes(userId);
  return (
    <RecipeTiles
      recipes={items}
      error={error}
      isPending={isPending}
      empty="No recipes yet."
      hasMore={hasMore}
      onLoadMore={loadMore}
    />
  );
}
