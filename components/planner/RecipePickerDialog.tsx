'use client';

import { FieldError } from '@/components/layout/FieldError';
import { QueryState } from '@/components/layout/QueryState';
import { PickerList } from '@/components/planner/PickerList';
import { Dialog, DialogContent, DialogDescription } from '@/components/ui/dialog';
import { useAddMeal } from '@/hooks/use-planner';
import type { RecipePickerDialogProps } from '@/types/planner-types';

export function RecipePickerDialog({ date, slot, onClose }: RecipePickerDialogProps) {
  const addMeal = useAddMeal(onClose);

  return (
    <Dialog open={!!slot} onOpenChange={(open) => (open ? null : onClose())}>
      <DialogContent title={`Add ${slot?.toLowerCase() ?? 'meal'}`}>
        <DialogDescription className="sr-only">Pick a recipe for this meal.</DialogDescription>
        <FieldError message={addMeal.error} />
        {slot ? (
          <PickerList
            disabled={addMeal.isPending}
            onPick={(recipeId) => addMeal.submit({ date, slot, recipeId })}
          />
        ) : (
          <QueryState isPending />
        )}
      </DialogContent>
    </Dialog>
  );
}
