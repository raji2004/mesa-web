import { ChoiceChips } from '@/components/create/ChoiceChips';
import { SegmentedControl } from '@/components/create/SegmentedControl';
import { Stepper } from '@/components/create/Stepper';
import { Reveal } from '@/components/motion/Reveal';
import { FieldError } from '@/components/layout/FieldError';
import { Text } from '@/components/ui/text';
import { TextField } from '@/components/ui/text-field';
import { categoryOptions, difficultyOptions } from '@/lib/options/recipe.options';
import type { RecipeFormProps } from '@/types/create-types';

export function BasicsSection({ form, setFormFields, errors }: RecipeFormProps) {
  return (
    <Reveal className="border-outline-variant/40 bg-card flex flex-col gap-6 rounded-3xl border p-6 md:p-8">
      <label className="flex flex-col gap-2">
        <Text as="span" variant="eyebrowLg" className="text-muted-foreground">
          Recipe title
        </Text>
        <input
          placeholder="Name your dish"
          value={form.title}
          aria-invalid={!!errors.title}
          onChange={(e) => setFormFields('title', e.target.value)}
          className="border-outline-variant placeholder:text-outline/50 focus:border-primary aria-invalid:border-destructive w-full border-b bg-transparent pb-3 font-serif text-3xl font-bold outline-none md:text-4xl"
        />
      </label>
      <FieldError message={errors.title} />
      <ChoiceChips
        label="Category"
        options={categoryOptions}
        selected={[form.category]}
        onPick={(v) => setFormFields('category', v)}
      />
      <FieldError message={errors.category} />
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField
          label="Prep time (minutes)"
          variant="outline"
          inputMode="numeric"
          placeholder="e.g. 45"
          value={form.prepMinutes}
          onChange={(e) => setFormFields('prepMinutes', e.target.value)}
          error={errors.prepMinutes}
        />
        <TextField
          label="Nationality"
          variant="outline"
          placeholder="Region or cuisine"
          value={form.nationality}
          onChange={(e) => setFormFields('nationality', e.target.value)}
        />
        <SegmentedControl
          label="Difficulty"
          options={difficultyOptions}
          value={form.difficulty}
          onChange={(v) => setFormFields('difficulty', v as typeof form.difficulty)}
        />
        <Stepper value={form.servings} onChange={(v) => setFormFields('servings', v)} />
      </div>
    </Reveal>
  );
}
