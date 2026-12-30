'use client';

import { UserAvatar } from '@/components/layout/UserAvatar';
import { FollowButton } from '@/components/social/FollowButton';
import { PostActions } from '@/components/social/PostActions';
import { PostMedia } from '@/components/social/PostMedia';
import { Text } from '@/components/ui/text';
import { useLike, useRequireSignIn } from '@/hooks/use-social';
import { timeAgo } from '@/lib/dates';
import { plural } from '@/lib/plural';
import type { RecipeProps } from '@/types/social-types';
import Link from 'next/link';

export function PostCard({ recipe }: RecipeProps) {
  const { author } = recipe;
  const like = useLike(recipe);
  const guard = useRequireSignIn();
  const href = `/recipe/${recipe.id}`;

  return (
    <article className="border-outline-variant/30 bg-card overflow-hidden rounded-2xl border">
      <header className="flex items-center gap-3 p-3">
        <Link href={`/cook/${author.id}`} className="flex min-w-0 flex-1 items-center gap-3">
          <UserAvatar name={author.display_name} source={author.avatar_url ?? undefined} />
          <div className="min-w-0">
            <Text variant="label" className="truncate">
              {author.display_name}
            </Text>
            <Text variant="caption">
              {recipe.category}
              {recipe.created_at ? ` · ${timeAgo(recipe.created_at)}` : ''}
            </Text>
          </div>
        </Link>
        <FollowButton user={author} />
      </header>
      {/* Double-click only ever adds a like, as on other social apps. */}
      <PostMedia
        media={recipe.cover}
        title={recipe.title}
        onDoubleClick={guard(() => {
          if (!like.on) like.toggle();
        })}
      />
      <div className="flex flex-col gap-2 p-4 pt-2">
        <PostActions recipe={recipe} like={like} />
        <Text variant="subtitle">
          <Link href={href}>{recipe.title}</Link>
        </Text>
        <Text variant="caption">
          {recipe.prep_time_minutes} min · serves {recipe.servings} · {recipe.difficulty}
          {recipe.review_count ? ` · ★ ${Number(recipe.mesa_score).toFixed(1)}` : ''}
        </Text>
        <Link href={`${href}#comments`} className="text-muted-foreground text-sm hover:underline">
          {recipe.comment_count
            ? `View ${plural(recipe.comment_count, 'comment')}`
            : 'Add a comment'}
        </Link>
      </div>
    </article>
  );
}
