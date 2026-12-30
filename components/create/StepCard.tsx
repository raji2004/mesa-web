import { Symbol } from '@/components/ui/symbol';
import { Text } from '@/components/ui/text';
import { toggle } from '@/lib/toggle';
import { cn } from '@/lib/utils';
import type { StepCardProps } from '@/types/create-types';

export function StepCard({ index, step, ingredients, onChange, onRemove }: StepCardProps) {
  const pin = (item: string) => onChange({ ...step, ingredients: toggle(step.ingredients, item) });

  return (
    <div className="border-outline-variant/40 bg-background focus-within:border-primary flex flex-wrap gap-4 rounded-2xl border p-5 transition-colors sm:flex-nowrap">
      <span className="bg-primary text-primary-foreground flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-bold">
        {index + 1}
      </span>
      <div className="order-last flex w-full min-w-0 flex-col gap-3 sm:order-none sm:flex-1">
        <textarea
          aria-label={`Step ${index + 1} instructions`}
          placeholder="Describe the process for this step..."
          rows={2}
          value={step.text}
          onChange={(e) => onChange({ ...step, text: e.target.value })}
          className="placeholder:text-outline field-sizing-content min-h-14 w-full resize-none bg-transparent leading-6 outline-none"
        />
        {ingredients.length ? (
          <div className="flex flex-wrap items-center gap-2">
            <Text as="span" variant="caption">
              Pinned:
            </Text>
            {ingredients.map(({ name }, i) => {
              const on = step.ingredients.includes(name);
              return (
                <button
                  key={`${name}-${i}`}
                  type="button"
                  aria-pressed={on}
                  onClick={() => pin(name)}
                  className={cn(
                    'flex cursor-pointer items-center gap-1 rounded-full border px-3 py-1 text-xs font-semibold',
                    on
                      ? 'border-primary bg-primary/10 text-primary'
                      : 'border-outline-variant/60 bg-card text-muted-foreground'
                  )}>
                  {name}
                  {on ? <Symbol name="check" size={14} /> : null}
                </button>
              );
            })}
          </div>
        ) : null}
      </div>
      <div className="ml-auto flex items-center gap-2 self-start sm:ml-0 sm:flex-col sm:items-end">
        <label className="border-outline-variant/60 bg-card focus-within:border-primary flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs">
          <Symbol name="schedule" size={14} />
          <input
            type="number"
            min="0"
            aria-label={`Step ${index + 1} duration in minutes`}
            placeholder="0"
            value={step.minutes}
            onChange={(e) => onChange({ ...step, minutes: e.target.value })}
            className="w-10 bg-transparent text-right outline-none"
          />
          min
        </label>
        {onRemove ? (
          <button
            type="button"
            aria-label={`Remove step ${index + 1}`}
            onClick={onRemove}
            className="text-outline hover:text-destructive cursor-pointer rounded-full p-1.5">
            <Symbol name="delete" size={18} />
          </button>
        ) : null}
      </div>
    </div>
  );
}
