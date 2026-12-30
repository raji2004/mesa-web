'use client';

import { Input, type InputProps } from '@/components/ui/input';
import { Symbol } from '@/components/ui/symbol';
import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';
import * as React from 'react';

type TextFieldProps = InputProps & { label: string; error?: string };

/** Uppercase label + input + error, with a show/hide button on password fields. */
function TextField({ label, error, type, className, ...props }: TextFieldProps) {
  const id = React.useId();
  const [visible, setVisible] = React.useState(false);
  const password = type === 'password';
  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor={id}
        className="text-muted-foreground px-4 text-xs font-semibold tracking-widest uppercase">
        {label}
      </label>
      <div className="relative">
        <Input
          id={id}
          type={password && visible ? 'text' : type}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className={cn(password && 'pr-14', className)}
          {...props}
        />
        {password ? (
          <button
            type="button"
            aria-label={visible ? 'Hide password' : 'Show password'}
            onClick={() => setVisible(!visible)}
            className="text-outline absolute inset-y-0 right-4 flex cursor-pointer items-center">
            <Symbol name={visible ? 'visibility_off' : 'visibility'} />
          </button>
        ) : null}
      </div>
      {error ? (
        <Text id={`${id}-error`} className="text-destructive px-4 text-xs">
          {error}
        </Text>
      ) : null}
    </div>
  );
}

export { TextField };
