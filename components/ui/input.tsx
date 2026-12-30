import { cn } from '@/lib/utils';
import { cva, type VariantProps } from 'class-variance-authority';
import type * as React from 'react';

const inputVariants = cva(
  'text-foreground placeholder:text-outline focus:border-ring aria-invalid:border-destructive w-full min-w-0 rounded-[24px] border-2 px-6 text-base outline-none disabled:opacity-50',
  {
    variants: {
      variant: {
        filled: 'bg-surface-container-low border-transparent',
        high: 'bg-surface-container-high border-transparent',
        outline: 'border-border bg-card',
      },
      inputSize: { default: 'h-14', sm: 'h-11', lg: 'h-16' },
    },
    defaultVariants: { variant: 'filled', inputSize: 'default' },
  }
);

type InputProps = React.ComponentProps<'input'> & VariantProps<typeof inputVariants>;

function Input({ className, variant, inputSize, ...props }: InputProps) {
  return <input className={cn(inputVariants({ variant, inputSize }), className)} {...props} />;
}

export { Input, inputVariants };
export type { InputProps };
