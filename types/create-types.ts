import type { RecipeValues } from '@/lib/schemas/recipe.schema';
import type { MediaItem } from '@/types/api-types';
import type { Option } from '@/types/options';
import type { TagContext } from '@/types/recipe-types';
import type { ReactNode } from 'react';

export type RecipeFormProps = {
  form: RecipeValues;
  setFormFields: <K extends keyof RecipeValues>(key: K, value: RecipeValues[K]) => void;
  errors: Partial<Record<keyof RecipeValues, string>>;
};

export type SectionProps = { title: string; action?: ReactNode; children: ReactNode };

export type SegmentedControlProps = {
  label: string;
  options: readonly Option[];
  value: string;
  onChange: (value: string) => void;
};

export type StepperProps = { value: number; onChange: (value: number) => void };

export type ChoiceChipsProps = {
  label: string;
  options: readonly Option[];
  selected: string[];
  onPick: (value: string) => void;
  /** Mint instead of solid green, for choices that stack. */
  soft?: boolean;
};

export type PhotosFieldProps = { value: MediaItem[]; onChange: (value: MediaItem[]) => void };

export type IngredientsFieldProps = {
  value: RecipeValues['ingredients'];
  onChange: (value: RecipeValues['ingredients']) => void;
};

export type TagsFieldProps = {
  value: string[];
  onChange: (value: string[]) => void;
  context: TagContext;
};

export type StepCardProps = {
  index: number;
  step: RecipeValues['steps'][number];
  ingredients: RecipeValues['ingredients'];
  onChange: (step: RecipeValues['steps'][number]) => void;
  /** Left out for the only step. */
  onRemove?: () => void;
};

export type StudioSidebarProps = {
  form: RecipeValues;
  canSave: boolean;
  isSaving: boolean;
  isSaved: boolean;
  isPosting: boolean;
  error?: string;
  onSave: () => void;
  onPost: () => void;
};
