'use client';

import { FieldError } from '@/components/layout/FieldError';
import { AddToPlanDialog } from '@/components/planner/AddToPlanDialog';
import { Button } from '@/components/ui/button';
import { Symbol } from '@/components/ui/symbol';
import { Text } from '@/components/ui/text';
import { useAddIngredients } from '@/hooks/use-market';
import { useRequireSignIn } from '@/hooks/use-social';
import { plural } from '@/lib/plural';
import type { RecipeToCookProps } from '@/types/market-types';
import Link from 'next/link';
import * as React from 'react';

/** From reading a recipe to cooking it: schedule it, or buy for it. */
export function RecipeActions({ recipeId, ingredients }: RecipeToCookProps) {
  const [planning, setPlanning] = React.useState(false);
  const add = useAddIngredients();
  const guard = useRequireSignIn();

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap gap-2">
        <Button className="flex-1" onClick={guard(() => setPlanning(true))}>
          <Symbol name="calendar_add_on" />
          Add to plan
        </Button>
        <Button
          variant="outline"
          className="flex-1"
          disabled={add.isPending || !ingredients.length}
          onClick={guard(() => add.submit(ingredients))}>
          <Symbol name="shopping_cart" />
          Add ingredients
        </Button>
      </div>
      {add.data === undefined ? null : (
        <Text variant="muted" role="status">
          {add.data ? `Added ${plural(add.data, 'item')}.` : 'Already on your list.'}{' '}
          <Link href="/shopping" className="text-primary font-semibold underline">
            View list
          </Link>
        </Text>
      )}
      <FieldError message={add.error} />
      <AddToPlanDialog recipeId={recipeId} open={planning} onClose={() => setPlanning(false)} />
    </div>
  );
}
