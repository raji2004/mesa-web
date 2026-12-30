'use client';

import { FieldError } from '@/components/layout/FieldError';
import { Button } from '@/components/ui/button';
import { Symbol } from '@/components/ui/symbol';
import { TextField } from '@/components/ui/text-field';
import { useRegister } from '@/hooks/use-auth';
import { useFormFields } from '@/hooks/use-form-fields';
import { useValidator } from '@/hooks/use-validator';
import { signUpSchema } from '@/lib/schemas/auth.schema';
import { useRouter } from 'next/navigation';
import type * as React from 'react';

export function SignUpForm() {
  const router = useRouter();
  const { form, setFormFields } = useFormFields({ email: '', password: '', confirm: '' });
  const { errors, validate } = useValidator({ store: form, schema: signUpSchema });
  const { submit, isPending, error } = useRegister(() => router.replace('/explore'));
  const onSubmit = (event: React.SyntheticEvent) => {
    event.preventDefault();
    if (!validate() || isPending) return;
    submit({ email: form.email, password: form.password });
  };

  return (
    <form noValidate onSubmit={onSubmit} className="flex flex-col gap-4">
      <TextField
        label="Email address"
        type="email"
        inputSize="lg"
        placeholder="epicurean@mesa.com"
        autoComplete="email"
        value={form.email}
        onChange={(e) => setFormFields('email', e.target.value)}
        error={errors.email}
      />
      <TextField
        label="Password"
        type="password"
        inputSize="lg"
        placeholder="••••••••"
        autoComplete="new-password"
        value={form.password}
        onChange={(e) => setFormFields('password', e.target.value)}
        error={errors.password}
      />
      <TextField
        label="Confirm password"
        type="password"
        inputSize="lg"
        placeholder="••••••••"
        autoComplete="new-password"
        value={form.confirm}
        onChange={(e) => setFormFields('confirm', e.target.value)}
        error={errors.confirm}
      />
      <FieldError message={error} />
      <Button type="submit" size="lg" disabled={isPending}>
        Sign Up
        <Symbol name="arrow_forward" />
      </Button>
    </form>
  );
}
