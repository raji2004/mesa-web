import { Reveal } from '@/components/motion/Reveal';
import { Text } from '@/components/ui/text';
import type { RecipeMethodProps } from '@/types/recipe-types';

export function RecipeMethod({ recipe }: RecipeMethodProps) {
  return (
    <div className="flex flex-col gap-8">
      <section className="border-outline-variant/30 bg-card rounded-2xl border p-6">
        <Text variant="subtitle" className="mb-4">
          Ingredients
        </Text>
        <ul className="divide-outline-variant/30 divide-y">
          {recipe.ingredients.map((item, i) => (
            <li key={i} className="py-3">
              {[item.qty, item.unit, item.name].filter(Boolean).join(' ')}
            </li>
          ))}
        </ul>
      </section>
      <section>
        <Text variant="subtitle" className="mb-6">
          Method
        </Text>
        <ol className="flex flex-col gap-6">
          {recipe.instructions.map((step, i) => (
            <li key={i}>
              <Reveal className="flex gap-4">
                <span className="bg-primary-soft text-primary-soft-foreground flex size-9 shrink-0 items-center justify-center rounded-full font-serif font-bold">
                  {i + 1}
                </span>
                <Text className="pt-1.5 leading-7">{step.text}</Text>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
