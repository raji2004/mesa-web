'use client';

import { FieldError } from '@/components/layout/FieldError';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Symbol } from '@/components/ui/symbol';
import { useFormFields } from '@/hooks/use-form-fields';
import { useAddItem } from '@/hooks/use-market';
import { useValidator } from '@/hooks/use-validator';
import { marketItemSchema } from '@/lib/schemas/market-item.schema';
import type * as React from 'react';

export function AddItemField() {
  const { form, setFormFields } = useFormFields({ label: '' });
  const { errors, validate } = useValidator({ store: form, schema: marketItemSchema });
  const add = useAddItem(() => setFormFields('label', ''));
  const onSubmit = (event: React.SyntheticEvent) => {
    event.preventDefault();
    if (!validate() || add.isPending) return;
    add.submit(form.label.trim());
  };

  return (
    <form noValidate onSubmit={onSubmit} className="flex flex-col gap-2">
      <div className="flex gap-2">
        <Input
          variant="outline"
          aria-label="Add an item"
          placeholder="Add an item to your list..."
          value={form.label}
          onChange={(e) => setFormFields('label', e.target.value)}
        />
        <Button type="submit" size="lg" disabled={add.isPending}>
          <Symbol name="add" />
          Add
        </Button>
      </div>
      <FieldError message={errors.label ?? add.error} />
    </form>
  );
}
