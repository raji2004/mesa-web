import { request } from '@/lib/api/client';
import type { Page } from '@/types/api-types';
import type { RecipeSummary } from '@/types/recipe-types';
import type { Discover, Pantry, UserProfile } from '@/types/social-types';

export function getDiscover() {
  return request<Discover>('/discover');
}

export function getUser(id: string) {
  return request<UserProfile>(`/users/${id}`);
}

export function getUserRecipes(id: string, cursor?: string) {
  return request<Page<RecipeSummary>>(`/users/${id}/recipes`, { query: { cursor, limit: 24 } });
}

export function setFollowing(id: string, on: boolean) {
  return request<null>(`/users/${id}/follow`, { method: on ? 'PUT' : 'DELETE' });
}

export function getPantries() {
  return request<Pantry[]>('/pantries');
}

export function getPantryRecipes(id: string, cursor?: string) {
  return request<Page<RecipeSummary>>(`/pantries/${id}/recipes`, { query: { cursor, limit: 24 } });
}

export function setInPantry(pantryId: string, recipeId: string, on: boolean) {
  return request<null>(`/pantries/${pantryId}/recipes/${recipeId}`, {
    method: on ? 'PUT' : 'DELETE',
  });
}
