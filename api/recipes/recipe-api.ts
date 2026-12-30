import { request } from '@/lib/api/client';
import type { Page } from '@/types/api-types';
import type {
  RecipeDetail,
  RecipeInput,
  RecipeSummary,
  SearchResult,
  TagContext,
} from '@/types/recipe-types';

export function getFeed(category?: string, cursor?: string) {
  return request<Page<RecipeSummary>>('/feed', { query: { category, cursor, limit: 20 } });
}

export function search(q: string, cursor?: string) {
  return request<SearchResult>('/search', { query: { q, cursor, limit: 20 } });
}

export function getRecipe(id: string) {
  return request<RecipeDetail>(`/recipes/${id}`);
}

export function setLiked(id: string, on: boolean) {
  return request<null>(`/recipes/${id}/like`, { method: on ? 'PUT' : 'DELETE' });
}

export function createRecipe(body: RecipeInput) {
  return request<RecipeDetail>('/recipes', { method: 'POST', body });
}

export function suggestTags(body: TagContext) {
  return request<{ tags: string[] }>('/recipes/suggest-tags', { method: 'POST', body });
}
