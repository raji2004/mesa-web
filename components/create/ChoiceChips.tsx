import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';
import type { ChoiceChipsProps } from '@/types/create-types';

export function ChoiceChips({ label, options, selected, onPick, soft }: ChoiceChipsProps) {
  return (
    <div className="flex flex-col gap-3">
      <Text variant="eyebrowLg" className="text-muted-foreground">
        {label}
      </Text>
      <div role="group" aria-label={label} className="flex flex-wrap gap-2">
        {options.map((option) => {
          const on = selected.includes(option.value);
          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={on}
              onClick={() => onPick(option.value)}
              className={cn(
                'cursor-pointer rounded-full border px-4 py-2.5 text-sm font-medium transition active:scale-95',
                !on && 'border-outline-variant/60 bg-card hover:border-primary',
                on && soft && 'bg-primary-soft text-primary-soft-foreground border-transparent',
                on && !soft && 'border-primary bg-primary text-primary-foreground'
              )}>
              {option.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
