export type UserSummary = {
  id: string;
  display_name: string;
  avatar_url?: string | null;
  rank: string;
  followed_by_me?: boolean;
};

export type Me = UserSummary & {
  bio?: string | null;
  email: string;
  interests?: string[];
  total_xp: number;
  next_rank_xp?: number | null;
  recipe_count?: number;
  follower_count?: number;
  following_count?: number;
  remake_count?: number;
};
