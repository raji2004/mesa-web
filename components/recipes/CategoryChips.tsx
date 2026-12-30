'use client';

import { categoryOptions } from '@/lib/options/recipe.options';
import { cn } from '@/lib/utils';
import type { CategoryChipsProps } from '@/types/recipe-types';
import { motion } from 'motion/react';

const chips = [{ label: 'All recipes', value: '' }, ...categoryOptions];

export function CategoryChips({ value, onChange }: CategoryChipsProps) {
  return (
    <div role="group" aria-label="Category" className="flex gap-2 overflow-x-auto pb-1">
      {chips.map((chip) => {
        const on = chip.value === value;
        return (
          <button
            key={chip.label}
            type="button"
            aria-pressed={on}
            onClick={() => onChange(chip.value)}
            className={cn(
              'relative shrink-0 cursor-pointer rounded-full border px-5 py-2.5 text-xs font-semibold transition-colors',
              on
                ? 'border-primary text-primary-foreground'
                : 'border-outline-variant/60 hover:border-primary hover:text-primary'
            )}>
            {on ? (
              <motion.span layoutId="chip" className="bg-primary absolute inset-0 rounded-full" />
            ) : null}
            <span className="relative">{chip.label}</span>
          </button>
        );
      })}
    </div>
  );
}
