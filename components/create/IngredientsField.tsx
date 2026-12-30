'use client';

import { FieldError } from '@/components/layout/FieldError';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Symbol } from '@/components/ui/symbol';
import { useFormFields } from '@/hooks/use-form-fields';
import { useValidator } from '@/hooks/use-validator';
import { describeIngredient } from '@/lib/ingredients';
import { ingredientSchema } from '@/lib/schemas/ingredient.schema';
import type { IngredientsFieldProps } from '@/types/create-types';
import type * as React from 'react';

const empty = { qty: '', unit: '', name: '' };

export function IngredientsField({ value, onChange }: IngredientsFieldProps) {
  const { form, setForm, setFormFields } = useFormFields(empty);
  const { errors, validate } = useValidator({ store: form, schema: ingredientSchema });
  const add = (event: React.SyntheticEvent) => {
    event.preventDefault();
    if (!validate()) return;
    const { name, qty, unit } = ingredientSchema.parse(form);
    onChange([...value, { name, qty: qty || undefined, unit: unit || undefined }]);
    setForm(empty);
  };

  return (
    <div className="flex flex-col gap-3">
      <form noValidate onSubmit={add} className="flex flex-wrap gap-2">
        <Input
          inputSize="sm"
          variant="outline"
          aria-label="Quantity"
          placeholder="Qty"
          className="w-24 px-4"
          value={form.qty}
          onChange={(e) => setFormFields('qty', e.target.value)}
        />
        <Input
          inputSize="sm"
          variant="outline"
          aria-label="Unit"
          placeholder="Unit"
          className="w-28 px-4"
          value={form.unit}
          onChange={(e) => setFormFields('unit', e.target.value)}
        />
        <Input
          inputSize="sm"
          variant="outline"
          aria-label="Ingredient"
          placeholder="Ingredient (e.g. Flour)"
          className="min-w-40 flex-1 px-4"
          value={form.name}
          onChange={(e) => setFormFields('name', e.target.value)}
        />
        <Button type="submit" size="sm" className="px-8">
          Add
        </Button>
      </form>
      <FieldError message={errors.name} />
      <div className="flex flex-wrap gap-2">
        {value.map((item, i) => (
          <button
            key={`${item.name}-${i}`}
            type="button"
            aria-label={`Remove ${item.name}`}
            onClick={() => onChange(value.filter((_, n) => n !== i))}
            className="bg-primary-soft text-primary-soft-foreground flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold">
            {describeIngredient(item)}
            <Symbol name="close" size={14} />
          </button>
        ))}
      </div>
    </div>
  );
}
