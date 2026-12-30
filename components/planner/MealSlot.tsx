'use client';

import { FoodImage } from '@/components/layout/FoodImage';
import { Symbol } from '@/components/ui/symbol';
import { Text } from '@/components/ui/text';
import { coverUrl } from '@/lib/images';
import { cn } from '@/lib/utils';
import type { MealSlotProps } from '@/types/planner-types';
import { AnimatePresence, motion } from 'motion/react';
import Link from 'next/link';

export function MealSlot({ label, entries, onAdd, onRemove }: MealSlotProps) {
  // Snacks can hold several recipes; the other slots hold one.
  const many = label === 'Snack';
  const open = many || !entries.length;

  return (
    <section className="flex flex-1 flex-col gap-4">
      <Text variant="title">{label}</Text>
      <div className={cn('grid flex-1 gap-6', many && 'sm:grid-cols-2 lg:grid-cols-3')}>
        <AnimatePresence mode="popLayout">
          {entries.map((entry) => (
            <motion.article
              key={entry.id}
              layout
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              className="group border-outline-variant/40 bg-card relative overflow-hidden rounded-2xl border transition-shadow hover:shadow-xl">
              <Link href={`/recipe/${entry.recipe.id}`} className="flex h-full flex-col">
                <FoodImage
                  alt={entry.recipe.title}
                  source={coverUrl(entry.recipe.cover)}
                  className="aspect-4/3 [&_img]:transition-transform [&_img]:duration-700 group-hover:[&_img]:scale-105"
                />
                <span className="bg-card relative flex flex-1 flex-col justify-between gap-3 p-5">
                  <Text as="span" className="font-serif text-xl font-bold">
                    {entry.recipe.title}
                  </Text>
                  <Text as="span" variant="caption">
                    {entry.recipe.author.display_name}
                  </Text>
                </span>
              </Link>
              <button
                type="button"
                aria-label={`Remove ${entry.recipe.title}`}
                onClick={() => onRemove(entry)}
                className="bg-card/90 hover:text-destructive absolute top-3 right-3 cursor-pointer rounded-full p-2 transition">
                <Symbol name="close" size={18} />
              </button>
            </motion.article>
          ))}
        </AnimatePresence>
        {open ? (
          <button
            type="button"
            onClick={onAdd}
            className="group border-outline-variant/60 hover:border-primary hover:bg-card flex min-h-64 cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed transition-colors">
            <span className="bg-primary-soft text-primary-soft-foreground flex size-12 items-center justify-center rounded-full transition-transform group-hover:scale-110">
              <Symbol name="add" />
            </span>
            <Text as="span" variant="label" className="text-muted-foreground">
              Add {label}
            </Text>
          </button>
        ) : null}
      </div>
    </section>
  );
}
