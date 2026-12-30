import { setLiked } from '@/api/recipes/recipe-api';
import {
  getDiscover,
  getPantries,
  getPantryRecipes,
  getUser,
  getUserRecipes,
  setFollowing,
  setInPantry,
} from '@/api/social/social-api';
import { useApiList, useApiQuery } from '@/hooks/use-api';
import { useOptimisticToggle } from '@/hooks/use-optimistic-toggle';
import { useSignedIn } from '@/lib/api/session';
import type { ApiResult } from '@/types/api-types';
import type { UserSummary } from '@/types/profile-types';
import type { RecipeSummary } from '@/types/recipe-types';
import { useRouter } from 'next/navigation';

/** Sends signed-out visitors to log in instead of letting a write fail. */
export function useRequireSignIn() {
  const signedIn = useSignedIn();
  const router = useRouter();
  return (action: () => void) => () => (signedIn ? action() : router.push('/log-in'));
}

export const useLike = (recipe: RecipeSummary) =>
  useOptimisticToggle(!!recipe.liked_by_me, (on) => setLiked(recipe.id, on), ['recipes']);

// Follow state and counts appear in feeds, profiles and rails, so everything refetches.
export const useFollow = (user: UserSummary) =>
  useOptimisticToggle(!!user.followed_by_me, (on) => setFollowing(user.id, on), []);

/** Saving puts the recipe in the preselected pantry; unsaving takes it out of every pantry. */
async function save(recipeId: string, on: boolean): Promise<ApiResult<null>> {
  const pantries = await getPantries();
  if (!pantries.success) return pantries;
  const main = pantries.data.find((pantry) => pantry.is_default) ?? pantries.data[0];
  if (on) return setInPantry(main.id, recipeId, true);
  const removed = await Promise.all(
    pantries.data.map((pantry) => setInPantry(pantry.id, recipeId, false))
  );
  return removed.find((result) => !result.success) ?? { success: true, data: null };
}

export const useSave = (recipe: RecipeSummary) =>
  useOptimisticToggle(!!recipe.saved_by_me, (on) => save(recipe.id, on), ['recipes']);

export const useDiscover = () => useApiQuery(['people', 'discover'], getDiscover);

export const useUser = (id: string) =>
  useApiQuery(['people', 'profile', id], () => getUser(id), !!id);

export const useUserRecipes = (id: string) =>
  useApiList(['recipes', 'by', id], (cursor) => getUserRecipes(id, cursor), !!id);

export const usePantries = () => useApiQuery(['recipes', 'pantries'], getPantries);

export const usePantryRecipes = (id: string) =>
  useApiList(['recipes', 'pantry', id], (cursor) => getPantryRecipes(id, cursor), !!id);
