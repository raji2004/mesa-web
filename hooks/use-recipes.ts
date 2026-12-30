import { createRecipe, getFeed, getRecipe, search, suggestTags } from '@/api/recipes/recipe-api';
import { useApiList, useApiMutation, useApiQuery } from '@/hooks/use-api';
import type { SearchResult } from '@/types/recipe-types';

export const useFeed = (category = '') =>
  useApiList(['recipes', 'feed', category], (cursor) => getFeed(category || undefined, cursor));

/** Cooks come back on the first page only, beside the paged recipes. */
export function useSearch(q: string) {
  const list = useApiList(
    ['recipes', 'search', q],
    async (cursor) => {
      const result = await search(q, cursor);
      if (!result.success) return result;
      const { recipes = [], chefs = [], next_cursor } = result.data;
      return { success: true, data: { items: recipes, chefs, next_cursor } };
    },
    !!q
  );
  const first = list.firstPage as SearchResult | undefined;
  return { ...list, chefs: first?.chefs ?? [] };
}

export const useRecipe = (id: string) =>
  useApiQuery(['recipes', 'detail', id], () => getRecipe(id));

export const useCreateRecipe = (onDone: () => void) =>
  useApiMutation(createRecipe, { invalidates: ['recipes'], onDone });

export const useSuggestTags = () => useApiMutation(suggestTags);
