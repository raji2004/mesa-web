'use client';

import { FieldError } from '@/components/layout/FieldError';
import { Button } from '@/components/ui/button';
import { Symbol } from '@/components/ui/symbol';
import { Text } from '@/components/ui/text';
import { useAcceptSuggestion } from '@/hooks/use-market';
import type { SuggestionChipsProps } from '@/types/market-types';

export function SuggestionChips({ suggestions }: SuggestionChipsProps) {
  const accept = useAcceptSuggestion();
  if (!suggestions.length) return null;

  return (
    <section className="flex flex-col gap-3">
      <Text variant="eyebrowLg" className="text-muted-foreground">
        Suggested for you from meal plan
      </Text>
      <div className="flex flex-wrap gap-2">
        {suggestions.map((item) => (
          <Button
            key={item.id}
            variant="outline"
            size="sm"
            aria-label={`Add ${item.item_name}`}
            onClick={() => accept.submit(item.id)}>
            <Symbol name="add" size={16} />
            {item.item_name}
          </Button>
        ))}
      </div>
      <FieldError message={accept.error} />
    </section>
  );
}
