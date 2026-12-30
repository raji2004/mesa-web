import { Reveal } from '@/components/motion/Reveal';
import { Text } from '@/components/ui/text';
import type { SectionProps } from '@/types/create-types';

export function Section({ title, action, children }: SectionProps) {
  return (
    <Reveal className="border-outline-variant/40 bg-card flex flex-col gap-6 rounded-3xl border p-6 md:p-8">
      <div className="flex items-center justify-between gap-4">
        <Text variant="title">{title}</Text>
        {action}
      </div>
      {children}
    </Reveal>
  );
}
