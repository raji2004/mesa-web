'use client';

import { FoodImage } from '@/components/layout/FoodImage';
import { QueryState } from '@/components/layout/QueryState';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Text } from '@/components/ui/text';
import { useFeed, useSearch } from '@/hooks/use-recipes';
import { coverUrl } from '@/lib/images';
import type { PickerListProps } from '@/types/planner-types';
import { useState } from 'react';

export function PickerList({ disabled, onPick }: PickerListProps) {
  // Local, not in the URL: the search ends with the dialog.
  const [query, setQuery] = useState('');
  const q = query.trim();
  const feed = useFeed();
  const found = useSearch(q);
  const { items, error, isPending, hasMore, loadMore } = q ? found : feed;

  return (
    <>
      <Input
        type="search"
        inputSize="sm"
        aria-label="Search recipes"
        placeholder="Search recipes..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <div className="flex min-h-64 flex-col gap-2 overflow-y-auto">
        {items.map((recipe) => (
          <button
            key={recipe.id}
            type="button"
            disabled={disabled}
            onClick={() => onPick(recipe.id)}
            className="hover:bg-surface-container-low flex cursor-pointer items-center gap-4 rounded-2xl p-2 text-left transition-colors disabled:opacity-50">
            <FoodImage
              alt=""
              source={coverUrl(recipe.cover, 200)}
              className="size-16 shrink-0 rounded-2xl"
            />
            <span>
              <Text as="span" className="block font-serif text-lg font-bold">
                {recipe.title}
              </Text>
              <Text as="span" variant="caption">
                {recipe.author.display_name} · {recipe.prep_time_minutes} min
              </Text>
            </span>
          </button>
        ))}
        {items.length ? null : (
          <QueryState error={error} isPending={isPending} empty="No recipes found." />
        )}
        {hasMore ? (
          <Button variant="ghost" size="sm" onClick={loadMore}>
            Load more
          </Button>
        ) : null}
      </div>
    </>
  );
}
