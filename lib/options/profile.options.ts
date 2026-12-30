import type { Option } from '@/types/options';

export const profileTabOptions = [
  { label: 'Recipes', value: 'recipes' },
  { label: 'Saved', value: 'saved' },
  { label: 'Settings', value: 'settings' },
] as const satisfies readonly Option[];
