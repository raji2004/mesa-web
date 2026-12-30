import { Comments } from '@/components/comments/Comments';
import { RecipeActions } from '@/components/recipes/RecipeActions';
import { RecipeMethod } from '@/components/recipes/RecipeMethod';
import { PostCard } from '@/components/social/PostCard';
import { Text } from '@/components/ui/text';
import type { RecipePostProps } from '@/types/social-types';

/** The post, then everything needed to cook it, then the conversation. */
export function RecipePost({ recipe }: RecipePostProps) {
  return (
    <article className="mx-auto flex max-w-xl flex-col gap-8">
      <PostCard recipe={recipe} />
      <RecipeActions recipeId={recipe.id} ingredients={recipe.ingredients} />
      {recipe.description ? (
        <Text variant="lead" className="whitespace-pre-line">
          {recipe.description}
        </Text>
      ) : null}
      {recipe.tags.length ? (
        <Text className="text-primary text-sm font-semibold">
          {recipe.tags.map((tag) => `#${tag.replace(/\s+/g, '')}`).join(' ')}
        </Text>
      ) : null}
      <RecipeMethod recipe={recipe} />
      <Comments recipeId={recipe.id} />
    </article>
  );
}
