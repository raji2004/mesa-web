import { Text } from '@/components/ui/text';
import type { FieldErrorProps } from '@/types/layout-types';

export function FieldError({ message }: FieldErrorProps) {
  if (!message) return null;
  return (
    <Text role="alert" className="text-destructive px-4 text-center text-xs whitespace-pre-line">
      {message}
    </Text>
  );
}
