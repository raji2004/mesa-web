import type { MediaItem } from '@/types/api-types';
import type { UserSummary } from '@/types/profile-types';
import type { RecipeDetail, RecipeSummary } from '@/types/recipe-types';

export type Comment = {
  id: string;
  recipe_id: string;
  body: string;
  author: UserSummary;
  like_count: number;
  liked_by_me?: boolean;
  reply_count?: number;
  is_mine?: boolean;
  created_at: string;
};

export type CommentInput = { body: string; parent_comment_id?: string };

export type Discover = {
  trending_categories: { category: string; recipe_count: number; cover_url?: string | null }[];
  popular_chefs: UserSummary[];
};

export type UserProfile = UserSummary & {
  bio?: string | null;
  total_xp: number;
  recipe_count?: number;
  follower_count?: number;
  following_count?: number;
  is_me?: boolean;
};

export type Pantry = {
  id: string;
  name: string;
  recipe_count: number;
  is_default: boolean;
};

export type RecipeProps = { recipe: RecipeSummary };

export type RecipeTilesProps = {
  recipes: RecipeSummary[];
  error?: string;
  isPending: boolean;
  empty: string;
  hasMore: boolean;
  onLoadMore: () => void;
};

export type PostActionsProps = RecipeProps & {
  /** Owned by the parent, so a double-click on the photo and the button agree. */
  like: { on: boolean; toggle: () => void; error?: string };
};

export type ShareButtonProps = RecipeProps & { className?: string };

export type FollowButtonProps = { user: UserSummary; className?: string };

export type CookRowProps = { cook: UserSummary };

export type PostMediaProps = { media: MediaItem | null; title: string; onDoubleClick: () => void };

export type ProfileHeaderProps = { profile: UserProfile };

export type CommentsProps = { recipeId: string };

export type CommentItemProps = { comment: Comment; onReply?: (comment: Comment) => void };

export type CommentFormProps = {
  recipeId: string;
  replyTo?: Comment;
  onDone: () => void;
};

export type CookRecipesProps = { userId: string };

export type RecipePostProps = { recipe: RecipeDetail };
