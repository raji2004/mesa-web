'use client';

import { FieldError } from '@/components/layout/FieldError';
import { QueryState } from '@/components/layout/QueryState';
import { DayPicker } from '@/components/planner/DayPicker';
import { MealSlot } from '@/components/planner/MealSlot';
import { RecipePickerDialog } from '@/components/planner/RecipePickerDialog';
import { Button } from '@/components/ui/button';
import { Symbol } from '@/components/ui/symbol';
import { Text } from '@/components/ui/text';
import { useGenerateList } from '@/hooks/use-market';
import { usePlanWeek, useRemoveMeal } from '@/hooks/use-planner';
import { formatRange, toDateParam, weekOf } from '@/lib/dates';
import { searchParams } from '@/lib/search-params';
import { cn } from '@/lib/utils';
import type { PlanEntry, PlanSlot } from '@/types/planner-types';
import { useRouter } from 'next/navigation';
import { useQueryState } from 'nuqs';
import { useState } from 'react';

export function PlanBoard() {
  const router = useRouter();
  const [offset, setOffset] = useQueryState('week', searchParams.week);
  const [day, setDay] = useQueryState('day', searchParams.day);
  const [adding, setAdding] = useState<PlanSlot>();
  const selected = day ?? new Date().getDay();
  const anchor = new Date();
  anchor.setDate(anchor.getDate() + offset * 7);
  const days = weekOf(anchor);
  const date = toDateParam(days[selected] ?? days[0]);
  const { data: week, error, isPending } = usePlanWeek(date);
  const plan = week?.days.find((d) => d.date === date);
  const removeMeal = useRemoveMeal();
  const generate = useGenerateList(() => router.push('/shopping'));
  const slots: [PlanSlot, PlanEntry[]][] = [
    ['Breakfast', plan?.breakfast ? [plan.breakfast] : []],
    ['Lunch', plan?.lunch ? [plan.lunch] : []],
    ['Dinner', plan?.dinner ? [plan.dinner] : []],
    ['Snack', plan?.snacks ?? []],
  ];

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Text variant="eyebrowLg" className="text-primary">
            Weekly cadence
          </Text>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <Text variant="headline" className="text-foreground text-4xl leading-tight md:text-5xl">
              {formatRange(days[0], days[6])}, {days[6].getFullYear()}
            </Text>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="icon"
                aria-label="Previous week"
                onClick={() => setOffset(offset - 1)}>
                <Symbol name="chevron_left" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                aria-label="Next week"
                onClick={() => setOffset(offset + 1)}>
                <Symbol name="chevron_right" />
              </Button>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <Button disabled={generate.isPending} onClick={() => generate.submit(date)}>
            <Symbol name="list_alt" />
            {generate.isPending ? 'Adding ingredients…' : 'Generate shopping list'}
          </Button>
        </div>
      </header>
      <FieldError message={generate.error} />
      <DayPicker days={days} value={selected} onChange={setDay} />
      <QueryState error={error ?? removeMeal.error} isPending={isPending} />
      {plan ? (
        <div className="grid gap-x-6 gap-y-8 md:grid-cols-3">
          {slots.map(([slot, entries]) => (
            <div
              key={slot}
              className={cn(
                'flex flex-col',
                slot === 'Snack' && 'border-outline-variant/40 border-t pt-8 md:col-span-3'
              )}>
              <MealSlot
                label={slot}
                entries={entries}
                onAdd={() => setAdding(slot)}
                onRemove={(entry) => removeMeal.submit({ date, slot, entry })}
              />
            </div>
          ))}
        </div>
      ) : null}
      <RecipePickerDialog date={date} slot={adding} onClose={() => setAdding(undefined)} />
    </div>
  );
}
