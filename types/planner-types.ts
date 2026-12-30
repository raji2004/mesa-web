import type { RecipeSummary } from '@/types/recipe-types';

export type MealName = 'Breakfast' | 'Lunch' | 'Dinner';

export type PlanSlot = MealName | 'Snack';

export type PlanEntry = { id: string; recipe: RecipeSummary };

export type PlanDay = {
  date: string;
  breakfast?: PlanEntry | null;
  lunch?: PlanEntry | null;
  dinner?: PlanEntry | null;
  snacks?: PlanEntry[];
};

export type PlanWeek = { week_start: string; days: PlanDay[] };

export type DayPickerProps = { days: Date[]; value: number; onChange: (index: number) => void };

export type MealSlotProps = {
  label: PlanSlot;
  entries: PlanEntry[];
  onAdd: () => void;
  onRemove: (entry: PlanEntry) => void;
};

export type RecipePickerDialogProps = {
  date: string;
  /** The meal being filled; the dialog is closed while this is unset. */
  slot?: PlanSlot;
  onClose: () => void;
};

export type PickerListProps = { disabled: boolean; onPick: (recipeId: string) => void };

export type AddToPlanDialogProps = { recipeId: string; open: boolean; onClose: () => void };
