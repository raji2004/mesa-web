import { cn } from '@/lib/utils';
import { cva, type VariantProps } from 'class-variance-authority';
import type * as React from 'react';

const textVariants = cva('', {
  variants: {
    variant: {
      default: '',
      display: 'text-display font-serif font-bold',
      headline: 'text-headline text-primary font-serif font-bold',
      title: 'text-title font-serif font-bold',
      subtitle: 'text-subtitle font-serif font-bold',
      section: 'text-subtitle font-serif italic',
      lead: 'text-muted-foreground text-base leading-6',
      label: 'text-sm font-semibold',
      small: 'text-sm leading-5',
      muted: 'text-muted-foreground text-sm leading-5',
      caption: 'text-muted-foreground text-xs',
      overline: 'text-overline text-muted-foreground font-bold uppercase',
      eyebrow: 'text-[10px] font-bold tracking-widest uppercase',
      eyebrowLg: 'text-xs font-bold tracking-widest uppercase',
    },
  },
  defaultVariants: { variant: 'default' },
});

type TextVariant = NonNullable<VariantProps<typeof textVariants>['variant']>;

const ELEMENT: Partial<Record<TextVariant, React.ElementType>> = {
  display: 'h1',
  headline: 'h1',
  title: 'h2',
  subtitle: 'h3',
  section: 'h3',
};

function Text({
  className,
  variant = 'default',
  as,
  ...props
}: React.HTMLAttributes<HTMLElement> & { variant?: TextVariant; as?: React.ElementType }) {
  const Component = as ?? ELEMENT[variant] ?? 'p';
  return <Component className={cn(textVariants({ variant }), className)} {...props} />;
}

export { Text, textVariants };
