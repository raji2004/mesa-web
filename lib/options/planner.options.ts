import type { Option } from '@/types/options';

export const planSlotOptions = [
  { label: 'Breakfast', value: 'Breakfast' },
  { label: 'Lunch', value: 'Lunch' },
  { label: 'Dinner', value: 'Dinner' },
  { label: 'Snack', value: 'Snack' },
] as const satisfies readonly Option[];
