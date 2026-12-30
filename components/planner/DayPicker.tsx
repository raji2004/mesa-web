'use client';

import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';
import type { DayPickerProps } from '@/types/planner-types';
import { motion } from 'motion/react';

export function DayPicker({ days, value, onChange }: DayPickerProps) {
  return (
    <div role="group" aria-label="Day" className="grid grid-cols-7 gap-1.5 md:gap-3">
      {days.map((day, i) => {
        const on = i === value;
        return (
          <button
            key={day.toDateString()}
            type="button"
            aria-pressed={on}
            aria-label={day.toDateString()}
            onClick={() => onChange(i)}
            className={cn(
              'relative flex cursor-pointer flex-col items-center gap-1 rounded-2xl border py-4 transition-colors',
              on
                ? 'border-primary text-primary-foreground'
                : 'border-outline-variant/30 bg-card hover:border-primary'
            )}>
            {on ? (
              <motion.span layoutId="day" className="bg-primary absolute inset-0 rounded-2xl" />
            ) : null}
            <Text as="span" variant="eyebrow" className="relative opacity-70">
              {day.toLocaleDateString('en-US', { weekday: 'short' })}
            </Text>
            <Text as="span" className="relative font-serif text-2xl font-bold">
              {day.getDate()}
            </Text>
          </button>
        );
      })}
    </div>
  );
}
