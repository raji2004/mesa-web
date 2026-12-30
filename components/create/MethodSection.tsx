import { Section } from '@/components/create/Section';
import { StepCard } from '@/components/create/StepCard';
import { FieldError } from '@/components/layout/FieldError';
import { Button } from '@/components/ui/button';
import { Symbol } from '@/components/ui/symbol';
import type { RecipeFormProps } from '@/types/create-types';

export function MethodSection({ form, setFormFields, errors }: RecipeFormProps) {
  const { steps } = form;
  return (
    <Section
      title="Method"
      action={
        <Button
          variant="outline"
          size="sm"
          onClick={() =>
            setFormFields('steps', [...steps, { text: '', minutes: '', ingredients: [] }])
          }>
          <Symbol name="add" size={18} />
          Add step
        </Button>
      }>
      {steps.map((step, i) => (
        <StepCard
          key={i}
          index={i}
          step={step}
          ingredients={form.ingredients}
          onChange={(next) =>
            setFormFields(
              'steps',
              steps.map((s, n) => (n === i ? next : s))
            )
          }
          onRemove={
            steps.length > 1
              ? () =>
                  setFormFields(
                    'steps',
                    steps.filter((_, n) => n !== i)
                  )
              : undefined
          }
        />
      ))}
      <FieldError message={errors.steps} />
    </Section>
  );
}
