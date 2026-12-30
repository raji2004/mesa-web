'use client';

import { FieldError } from '@/components/layout/FieldError';
import { Button } from '@/components/ui/button';
import { TextField } from '@/components/ui/text-field';
import { useForgotPassword, useLogIn } from '@/hooks/use-auth';
import { useFormFields } from '@/hooks/use-form-fields';
import { useValidator } from '@/hooks/use-validator';
import { logInSchema } from '@/lib/schemas/auth.schema';
import { useRouter } from 'next/navigation';
import type * as React from 'react';

export function LogInForm() {
  const router = useRouter();
  const { form, setFormFields } = useFormFields({ email: '', password: '' });
  const { errors, validate } = useValidator({ store: form, schema: logInSchema });
  const { submit, isPending, error } = useLogIn(() => router.replace('/explore'));
  const forgot = useForgotPassword();
  // The server answers the same whether or not the account exists.
  const sent = forgot.data !== undefined;
  const onSubmit = (event: React.SyntheticEvent) => {
    event.preventDefault();
    if (!validate() || isPending) return;
    submit(form);
  };

  return (
    <form noValidate onSubmit={onSubmit} className="flex flex-col gap-4">
      <TextField
        label="Email address"
        type="email"
        placeholder="gourmet@mesa.com"
        autoComplete="email"
        value={form.email}
        onChange={(e) => setFormFields('email', e.target.value)}
        error={errors.email}
      />
      <TextField
        label="Password"
        type="password"
        placeholder="••••••••"
        autoComplete="current-password"
        value={form.password}
        onChange={(e) => setFormFields('password', e.target.value)}
        error={errors.password}
      />
      <Button
        type="button"
        variant="link"
        disabled={!form.email || forgot.isPending}
        onClick={() => forgot.submit(form.email.trim())}
        className="h-auto self-end px-0 text-xs">
        {sent ? 'Check your email for a reset link' : 'Forgot password?'}
      </Button>
      <FieldError message={error ?? forgot.error} />
      <Button type="submit" variant="container" size="lg" disabled={isPending}>
        Sign In
      </Button>
    </form>
  );
}
