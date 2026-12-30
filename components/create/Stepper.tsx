import { Symbol } from '@/components/ui/symbol';
import { Text } from '@/components/ui/text';
import type { StepperProps } from '@/types/create-types';

const button =
  'cursor-pointer rounded-full p-2 transition hover:bg-accent disabled:cursor-default disabled:opacity-30';

export function Stepper({ value, onChange }: StepperProps) {
  return (
    <div className="flex flex-col gap-2">
      <Text variant="eyebrowLg" className="text-muted-foreground px-4">
        Servings
      </Text>
      <div className="border-outline-variant/60 bg-card flex h-14 items-center justify-between rounded-full border px-2">
        <button
          type="button"
          aria-label="Fewer servings"
          disabled={value <= 1}
          onClick={() => onChange(value - 1)}
          className={button}>
          <Symbol name="remove" />
        </button>
        <output className="font-serif text-2xl font-bold">{value}</output>
        <button
          type="button"
          aria-label="More servings"
          onClick={() => onChange(value + 1)}
          className={button}>
          <Symbol name="add" />
        </button>
      </div>
    </div>
  );
}
