import {
  addComment,
  deleteComment,
  getComments,
  getReplies,
  setCommentLiked,
} from '@/api/social/comment-api';
import { useApiList, useApiMutation } from '@/hooks/use-api';
import { useOptimisticToggle } from '@/hooks/use-optimistic-toggle';
import type { Comment, CommentInput } from '@/types/social-types';

export const useComments = (recipeId: string) =>
  useApiList(['comments', recipeId], (cursor) => getComments(recipeId, cursor));

export const useReplies = (commentId: string, enabled: boolean) =>
  useApiList(
    ['comments', 'replies', commentId],
    (cursor) => getReplies(commentId, cursor),
    enabled
  );

export const useAddComment = (recipeId: string, onDone: () => void) =>
  useApiMutation((input: CommentInput) => addComment(recipeId, input), {
    // Comment counts also show on posts and tiles.
    invalidates: [],
    onDone,
  });

export const useDeleteComment = () => useApiMutation(deleteComment, { invalidates: [] });

export const useCommentLike = (comment: Comment) =>
  useOptimisticToggle(!!comment.liked_by_me, (on) => setCommentLiked(comment.id, on), ['comments']);
