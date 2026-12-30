import { FieldError } from '@/components/layout/FieldError';
import { FoodImage } from '@/components/layout/FoodImage';
import { Button } from '@/components/ui/button';
import { Symbol } from '@/components/ui/symbol';
import { Text } from '@/components/ui/text';
import { coverUrl } from '@/lib/images';
import { requirementOptions } from '@/lib/options/recipe.options';
import { recipeSchema } from '@/lib/schemas/recipe.schema';
import { cn } from '@/lib/utils';
import type { StudioSidebarProps } from '@/types/create-types';

/** Live preview, what is still missing, and the two ways out of the studio. */
export function StudioSidebar(props: StudioSidebarProps) {
  const { form, canSave, isSaving, isSaved, isPosting, error, onSave, onPost } = props;
  const issues = recipeSchema.safeParse(form).error?.issues ?? [];
  const missing = new Set(issues.map((issue) => issue.path[0]));

  return (
    <aside className="flex flex-col gap-6 lg:sticky lg:top-24">
      <div className="border-outline-variant/40 bg-card flex flex-col gap-4 rounded-3xl border p-5">
        <Text variant="eyebrowLg" className="text-muted-foreground">
          Live card preview
        </Text>
        <div className="border-outline-variant/40 bg-background overflow-hidden rounded-2xl border">
          <FoodImage alt="" source={coverUrl(form.photos[0])} className="aspect-5/3" />
          <div className="flex flex-col gap-1 p-4">
            <div className="flex justify-between gap-2">
              <Text variant="eyebrow" className="text-primary">
                {form.category || 'Category'}
              </Text>
              <Text variant="caption">{form.prepMinutes || '–'} min</Text>
            </div>
            <Text variant="subtitle">{form.title || 'Your recipe title'}</Text>
            <Text variant="caption">
              Serves {form.servings} · {form.difficulty}
            </Text>
          </div>
        </div>
      </div>
      <div className="border-outline-variant/40 bg-card flex flex-col gap-3 rounded-3xl border p-5">
        <Text variant="eyebrowLg" className="text-muted-foreground">
          Ready to publish
        </Text>
        <ul className="flex flex-col gap-2">
          {requirementOptions.map(({ label, value }) => {
            const done = !missing.has(value);
            return (
              <li
                key={value}
                className={cn('flex items-center gap-2 text-sm', !done && 'text-muted-foreground')}>
                <Symbol
                  name="check_circle"
                  size={18}
                  fill={done}
                  className={cn(
                    'transition-colors',
                    done ? 'text-primary' : 'text-outline-variant'
                  )}
                />
                {label}
                <span className="sr-only">{done ? ': done' : ': missing'}</span>
              </li>
            );
          })}
        </ul>
        <hr className="border-outline-variant/40" />
        <FieldError message={error} />
        <Button variant="action" size="lg" disabled={isPosting} onClick={onPost}>
          {isPosting ? 'Posting…' : 'Post to Mesa'}
          <Symbol name="send" />
        </Button>
        <Button variant="outline" disabled={!canSave || isSaving} onClick={onSave}>
          {isSaving ? 'Saving…' : isSaved ? 'Draft saved' : 'Save draft'}
        </Button>
      </div>
    </aside>
  );
}
