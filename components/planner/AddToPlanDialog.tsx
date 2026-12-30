'use client';

import { FieldError } from '@/components/layout/FieldError';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription } from '@/components/ui/dialog';
import { useFormFields } from '@/hooks/use-form-fields';
import { useAddMeal } from '@/hooks/use-planner';
import { toDateParam } from '@/lib/dates';
import { planSlotOptions } from '@/lib/options/planner.options';
import type { AddToPlanDialogProps, PlanSlot } from '@/types/planner-types';

/** The next seven days, starting today. */
const upcoming = () =>
  Array.from({ length: 7 }, (_, i) => {
    const day = new Date();
    day.setDate(day.getDate() + i);
    return {
      value: toDateParam(day),
      label: day.toLocaleDateString('en-US', { weekday: 'short', day: 'numeric' }),
    };
  });

export function AddToPlanDialog({ recipeId, open, onClose }: AddToPlanDialogProps) {
  const { form, setFormFields } = useFormFields({
    date: toDateParam(new Date()),
    slot: 'Dinner' as PlanSlot,
  });
  const addMeal = useAddMeal(onClose);

  return (
    <Dialog open={open} onOpenChange={(next) => (next ? null : onClose())}>
      <DialogContent title="Add to plan">
        <DialogDescription className="text-muted-foreground text-sm">
          Breakfast, lunch and dinner hold one recipe, so this replaces what is there.
        </DialogDescription>
        <div role="group" aria-label="Day" className="flex flex-wrap gap-2">
          {upcoming().map(({ value, label }) => (
            <Button
              key={value}
              variant={form.date === value ? 'tonal' : 'secondary'}
              size="sm"
              aria-pressed={form.date === value}
              onClick={() => setFormFields('date', value)}>
              {label}
            </Button>
          ))}
        </div>
        <div role="group" aria-label="Meal" className="flex flex-wrap gap-2">
          {planSlotOptions.map(({ value, label }) => (
            <Button
              key={value}
              variant={form.slot === value ? 'tonal' : 'secondary'}
              size="sm"
              aria-pressed={form.slot === value}
              onClick={() => setFormFields('slot', value)}>
              {label}
            </Button>
          ))}
        </div>
        <FieldError message={addMeal.error} />
        <Button disabled={addMeal.isPending} onClick={() => addMeal.submit({ ...form, recipeId })}>
          Add
        </Button>
      </DialogContent>
    </Dialog>
  );
}
