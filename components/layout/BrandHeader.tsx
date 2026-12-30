import { Symbol } from '@/components/ui/symbol';
import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';
import type { BrandHeaderProps } from '@/types/layout-types';

/** The only brand lockup in the app. */
export function BrandHeader({ className }: BrandHeaderProps) {
  return (
    <div className={cn('text-primary flex h-16 items-center gap-3 px-6', className)}>
      <Symbol name="restaurant_menu" />
      <Text as="span" className="font-serif text-2xl font-bold italic">
        Mesa
      </Text>
    </div>
  );
}
