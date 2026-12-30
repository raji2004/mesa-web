import { Symbol } from '@/components/ui/symbol';
import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';
import type { ChecklistItemProps } from '@/types/market-types';

export function ChecklistItem({ label, checked, onToggle, onRemove }: ChecklistItemProps) {
  return (
    <div
      className={cn(
        'flex items-center gap-2 px-5 transition-colors',
        checked ? 'bg-surface-container-low' : 'hover:bg-background'
      )}>
      <label className="flex flex-1 cursor-pointer items-center gap-4 py-5">
        <input type="checkbox" checked={checked} onChange={onToggle} className="peer sr-only" />
        <span
          aria-hidden
          className={cn(
            'peer-focus-visible:ring-ring flex size-5 shrink-0 items-center justify-center rounded-sm border-2 peer-focus-visible:ring-2',
            checked ? 'border-primary bg-primary text-primary-foreground' : 'border-outline'
          )}>
          {checked ? <Symbol name="check" size={16} /> : null}
        </span>
        <Text as="span" className={cn(checked && 'text-outline line-through')}>
          {label}
        </Text>
      </label>
      <button
        type="button"
        aria-label={`Delete ${label}`}
        onClick={onRemove}
        className="text-outline hover:text-destructive cursor-pointer rounded-full p-2">
        <Symbol name="delete" size={20} />
      </button>
    </div>
  );
}
