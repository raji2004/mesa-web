'use client';

import { QueryState } from '@/components/layout/QueryState';
import { AddItemField } from '@/components/market/AddItemField';
import { ChecklistItem } from '@/components/market/ChecklistItem';
import { SuggestionChips } from '@/components/market/SuggestionChips';
import { Text } from '@/components/ui/text';
import { useCheckItem, useMarketList, useRemoveItem } from '@/hooks/use-market';
import { isListed } from '@/lib/ingredients';
import { plural } from '@/lib/plural';
import { cn } from '@/lib/utils';
import { AnimatePresence, motion } from 'motion/react';

export default function ShoppingPage() {
  const { data, error, isPending } = useMarketList();
  const { items = [], suggestions = [] } = data ?? {};
  // The server matches names exactly, so "prawns" is still offered beside "300 g prawns".
  const names = items.map((item) => item.item_name);
  const missing = suggestions.filter((item) => !isListed(names, item.item_name));
  const check = useCheckItem();
  const remove = useRemoveItem();
  const listError = error ?? check.error ?? remove.error;

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-8">
      <header className="flex flex-wrap items-end justify-between gap-2">
        <Text variant="headline" className="text-foreground text-5xl leading-tight">
          Market list
        </Text>
        <Text
          variant="caption"
          className="bg-primary-soft text-primary-soft-foreground rounded-full px-4 py-2 font-semibold">
          {plural(items.length, 'item')} · {items.filter((item) => item.is_checked).length} checked
        </Text>
      </header>
      <AddItemField />
      <SuggestionChips suggestions={missing} />
      <QueryState
        error={listError}
        isPending={isPending}
        empty={items.length ? undefined : 'Your list is empty.'}
      />
      <ul
        className={cn(
          'divide-outline-variant/40 border-outline-variant/40 bg-card divide-y overflow-hidden rounded-3xl border',
          !items.length && 'hidden'
        )}>
        <AnimatePresence initial={false}>
          {items.map((item) => (
            <motion.li
              key={item.id}
              layout
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: 40 }}>
              <ChecklistItem
                label={item.item_name}
                checked={item.is_checked}
                onToggle={() => check.submit(item)}
                onRemove={() => remove.submit(item.id)}
              />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
}
