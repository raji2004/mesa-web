import type { Ingredient } from '@/types/recipe-types';

export const describeIngredient = ({ qty, unit, name }: Ingredient) =>
  [qty, unit, name].filter(Boolean).join(' ');

/** Whether a list line is this ingredient, with or without an amount in front. */
export function isListed(lines: string[], name: string) {
  const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const amount = '(?:[\\d.,/½¼¾]+ (?:(?:g|kg|ml|l|tbsp|tsp|cups?) )?)?';
  const line = new RegExp(`^${amount}${escaped}$`, 'i');
  return lines.some((item) => line.test(item));
}

/** "2", "1.5" or "1/2" as a number; NaN for anything else. */
function toAmount(qty: string) {
  const [top, bottom = '1'] = qty.split('/');
  return Number(top) / Number(bottom);
}

/** One entry per ingredient and unit, adding up the amounts that are numbers. */
export function combineIngredients(ingredients: Ingredient[]) {
  const totals = new Map<string, Ingredient>();
  for (const item of ingredients) {
    const amount = item.qty ? toAmount(item.qty) : NaN;
    const summable = Number.isFinite(amount);
    // Amounts like "a pinch" cannot be added, so each wording keeps its own line.
    const key = [item.name, item.unit ?? '', summable ? '#' : (item.qty ?? '')]
      .join('|')
      .toLowerCase();
    const seen = summable ? totals.get(key) : undefined;
    const total = seen ? toAmount(seen.qty ?? '') + amount : amount;
    totals.set(key, seen ? { ...seen, qty: String(Math.round(total * 100) / 100) } : item);
  }
  return [...totals.values()];
}
