import { request } from '@/lib/api/client';
import type { Page } from '@/types/api-types';
import type { Comment, CommentInput } from '@/types/social-types';

export function getComments(recipeId: string, cursor?: string) {
  return request<Page<Comment>>(`/recipes/${recipeId}/comments`, { query: { cursor, limit: 20 } });
}

export function getReplies(commentId: string, cursor?: string) {
  return request<Page<Comment>>(`/comments/${commentId}/replies`, { query: { cursor, limit: 20 } });
}

export function addComment(recipeId: string, body: CommentInput) {
  return request<Comment>(`/recipes/${recipeId}/comments`, { method: 'POST', body });
}

export function deleteComment(id: string) {
  return request<null>(`/comments/${id}`, { method: 'DELETE' });
}

export function setCommentLiked(id: string, on: boolean) {
  return request<null>(`/comments/${id}/like`, { method: on ? 'PUT' : 'DELETE' });
}
