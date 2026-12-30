'use client';

import { BasicsSection } from '@/components/create/BasicsSection';
import { ChoiceChips } from '@/components/create/ChoiceChips';
import { IngredientsField } from '@/components/create/IngredientsField';
import { MethodSection } from '@/components/create/MethodSection';
import { PhotoField } from '@/components/create/PhotoField';
import { Section } from '@/components/create/Section';
import { StudioSidebar } from '@/components/create/StudioSidebar';
import { TagsField } from '@/components/create/TagsField';
import { FieldError } from '@/components/layout/FieldError';
import { Button } from '@/components/ui/button';
import { Symbol } from '@/components/ui/symbol';
import { Text } from '@/components/ui/text';
import { TextField } from '@/components/ui/text-field';
import { useRecipeForm } from '@/hooks/use-recipe-form';
import { MAX_PHOTOS } from '@/lib/schemas/recipe.schema';
import { dietaryOptions } from '@/lib/options/recipe.options';
import { toggle } from '@/lib/toggle';
import Link from 'next/link';

export function RecipeStudio() {
  const studio = useRecipeForm();
  const { form, setFormFields, errors } = studio;
  const fields = { form, setFormFields, errors };

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <Text variant="headline" className="text-foreground text-5xl leading-tight">
          The Studio
        </Text>
        <Button asChild variant="outline">
          <Link href="/drafts">
            <Symbol name="edit_note" />
            Drafts
          </Link>
        </Button>
      </header>
      <FieldError message={studio.draftError} />
      <div className="grid items-start gap-8 lg:grid-cols-[1fr_20rem]">
        <div className="flex min-w-0 flex-col gap-6">
          <Section
            title="Photography"
            action={
              <Text variant="caption">
                {form.photos.length} of {MAX_PHOTOS} photos
              </Text>
            }>
            <PhotoField value={form.photos} onChange={(v) => setFormFields('photos', v)} />
            <FieldError message={errors.photos} />
          </Section>
          <BasicsSection {...fields} />
          <Section title="Ingredients">
            <IngredientsField
              value={form.ingredients}
              onChange={(v) => setFormFields('ingredients', v)}
            />
            <FieldError message={errors.ingredients} />
          </Section>
          <MethodSection {...fields} />
          <Section title="Nutrition &amp; dietary">
            <TextField
              label="Nutritional note"
              variant="outline"
              placeholder="e.g. 10g protein, 450 kcal"
              value={form.nutrition}
              onChange={(e) => setFormFields('nutrition', e.target.value)}
            />
            <ChoiceChips
              label="Dietary labels"
              soft
              options={dietaryOptions}
              selected={form.dietary}
              onPick={(v) => setFormFields('dietary', toggle(form.dietary, v))}
            />
          </Section>
          <Section title="Tags">
            <TagsField
              value={form.tags}
              onChange={(v) => setFormFields('tags', v)}
              context={{
                title: form.title,
                category: form.category || undefined,
                nationality: form.nationality || undefined,
                ingredients: form.ingredients.map((i) => i.name),
              }}
            />
            <FieldError message={errors.tags} />
          </Section>
        </div>
        <StudioSidebar
          form={form}
          canSave={studio.canSave}
          isSaving={studio.isSaving}
          isSaved={studio.isSaved && !studio.draftError}
          isPosting={studio.isPosting}
          error={studio.error ?? Object.values(errors)[0]}
          onSave={studio.saveDraft}
          onPost={studio.post}
        />
      </div>
    </div>
  );
}
