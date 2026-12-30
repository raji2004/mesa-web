'use client';

import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';
import type { SegmentedControlProps } from '@/types/create-types';
import { motion } from 'motion/react';

export function SegmentedControl({ label, options, value, onChange }: SegmentedControlProps) {
  return (
    <div className="flex flex-col gap-2">
      <Text variant="eyebrowLg" className="text-muted-foreground px-4">
        {label}
      </Text>
      <div
        role="group"
        aria-label={label}
        className="border-outline-variant/60 bg-surface-container-low flex h-14 items-center rounded-full border p-1">
        {options.map((option) => {
          const on = option.value === value;
          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={on}
              onClick={() => onChange(option.value)}
              className={cn(
                'relative h-full flex-auto cursor-pointer rounded-full px-2 text-xs font-semibold',
                on && 'text-primary-foreground'
              )}>
              {on ? (
                <motion.span
                  layoutId={label}
                  className="bg-primary absolute inset-0 rounded-full"
                />
              ) : null}
              <span className="relative">{option.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
