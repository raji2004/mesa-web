'use client';

import { QueryState } from '@/components/layout/QueryState';
import { RecipePost } from '@/components/recipes/RecipePost';
import { useRecipe } from '@/hooks/use-recipes';
import { useParams } from 'next/navigation';

export default function RecipePage() {
  const { id } = useParams<{ id: string }>();
  const { data: recipe, error, isPending } = useRecipe(id);
  if (!recipe) return <QueryState error={error} isPending={isPending} />;
  return <RecipePost recipe={recipe} />;
}
