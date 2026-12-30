import {
  acceptSuggestion,
  addItem,
  getMarketList,
  removeItem,
  setItemChecked,
  suggestFromPlan,
} from '@/api/market/market-api';
import { getWeek } from '@/api/planner/plan-api';
import { getRecipe } from '@/api/recipes/recipe-api';
import { useApiMutation, useApiQuery } from '@/hooks/use-api';
import { combineIngredients, describeIngredient } from '@/lib/ingredients';
import type { ApiResult } from '@/types/api-types';
import type { MarketItem } from '@/types/market-types';
import type { Ingredient } from '@/types/recipe-types';

const invalidates = ['market'];

export const useMarketList = () => useApiQuery(invalidates, getMarketList);

export const useAddItem = (onDone?: () => void) => useApiMutation(addItem, { invalidates, onDone });

export const useCheckItem = () =>
  useApiMutation((item: MarketItem) => setItemChecked(item.id, !item.is_checked), { invalidates });

export const useRemoveItem = () => useApiMutation(removeItem, { invalidates });

export const useAcceptSuggestion = () => useApiMutation(acceptSuggestion, { invalidates });

/** Puts a recipe's ingredients on the list, skipping lines already there. */
async function addIngredients(ingredients: Ingredient[]): Promise<ApiResult<number>> {
  const list = await getMarketList();
  if (!list.success) return list;
  const have = new Set(list.data.items.map((item) => item.item_name.toLowerCase()));
  let added = 0;
  // One at a time, so the list keeps the recipe's order.
  for (const ingredient of ingredients) {
    const line = describeIngredient(ingredient);
    // A bare name, from a suggestion or typed by hand, already covers it.
    if (have.has(line.toLowerCase()) || have.has(ingredient.name.toLowerCase())) continue;
    const result = await addItem(line);
    if (!result.success) return result;
    have.add(line.toLowerCase());
    added += 1;
  }
  return { success: true, data: added };
}

export const useAddIngredients = () => useApiMutation(addIngredients, { invalidates });

/**
 * Puts everything the week's plan needs on the list. The server's own suggestions stop at 20
 * names, so the ingredients are read from each planned recipe; suggestions are refreshed after.
 */
async function generateList(date: string): Promise<ApiResult<null>> {
  const week = await getWeek(date);
  if (!week.success) return week;
  // A recipe planned twice appears twice, so its amounts are counted twice.
  const planned = week.data.days.flatMap((day) =>
    [day.breakfast, day.lunch, day.dinner, ...(day.snacks ?? [])].flatMap((entry) =>
      entry ? [entry.recipe.id] : []
    )
  );
  const recipes = new Map(
    await Promise.all([...new Set(planned)].map(async (id) => [id, await getRecipe(id)] as const))
  );

  const needed: Ingredient[] = [];
  for (const id of planned) {
    const recipe = recipes.get(id)!;
    if (!recipe.success) return recipe;
    needed.push(...recipe.data.ingredients);
  }

  const added = await addIngredients(combineIngredients(needed));
  if (!added.success) return added;
  const suggested = await suggestFromPlan(date);
  return suggested.success ? { success: true, data: null } : suggested;
}

export const useGenerateList = (onDone: () => void) =>
  useApiMutation(generateList, { invalidates, onDone });
