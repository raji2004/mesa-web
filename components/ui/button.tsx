import { cn } from '@/lib/utils';
import { cva, type VariantProps } from 'class-variance-authority';
import { Slot } from 'radix-ui';
import type * as React from 'react';

const buttonVariants = cva(
  'focus-visible:ring-ring inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full text-sm font-bold transition outline-none focus-visible:ring-2 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground hover:bg-primary/90 shadow-md',
        container:
          'bg-primary-container text-primary-container-foreground hover:bg-primary-container/90 shadow-md',
        highlight: 'bg-highlight text-highlight-foreground hover:bg-highlight/90 shadow-md',
        tonal: 'bg-primary-soft text-primary-soft-foreground hover:bg-primary-soft/80',
        secondary: 'bg-secondary text-secondary-foreground hover:bg-muted',
        outline: 'border-border bg-card text-primary hover:bg-accent border',
        inverse: 'bg-foreground text-background hover:bg-foreground/90',
        ghost: 'text-foreground hover:bg-accent',
        destructive: 'bg-destructive text-destructive-foreground hover:bg-destructive/90',
        action: 'bg-action text-on-action hover:bg-action/90 shadow-md',
        accent:
          'bg-secondary-container text-on-secondary-container hover:bg-secondary-container/90 shadow-md',
        link: 'text-primary underline-offset-4 hover:underline',
      },
      size: {
        sm: 'h-11 gap-1.5 px-4',
        default: 'h-12 px-6',
        lg: 'h-14 px-8 text-base',
        icon: 'size-11',
      },
    },
    defaultVariants: { variant: 'default', size: 'default' },
  }
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<'button'> & VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Component = asChild ? Slot.Root : 'button';
  return <Component className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}

export { Button, buttonVariants };
