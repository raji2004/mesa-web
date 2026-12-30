import { FoodImage } from '@/components/layout/FoodImage';
import { QueryState } from '@/components/layout/QueryState';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Symbol } from '@/components/ui/symbol';
import { Text } from '@/components/ui/text';
import { coverUrl } from '@/lib/images';
import type { RecipeTilesProps } from '@/types/social-types';
import Link from 'next/link';

const grid = 'grid w-full grid-cols-3 gap-1 md:gap-3';

/** The photo grid used by explore, profiles and saved recipes. */
export function RecipeTiles({
  recipes,
  error,
  isPending,
  empty,
  hasMore,
  onLoadMore,
}: RecipeTilesProps) {
  if (isPending)
    return (
      <div role="status" aria-label="Loading recipes" className={grid}>
        {Array.from({ length: 9 }, (_, i) => (
          <Skeleton key={i} className="aspect-square" />
        ))}
      </div>
    );
  if (!recipes.length) return <QueryState error={error} isPending={false} empty={empty} />;

  return (
    <div className="flex w-full flex-col items-center gap-6">
      <ul className={grid}>
        {recipes.map((recipe) => (
          <li key={recipe.id}>
            <Link
              href={`/recipe/${recipe.id}`}
              className="group focus-visible:ring-ring relative block overflow-hidden rounded-md outline-none focus-visible:ring-2 md:rounded-2xl">
              <FoodImage
                alt=""
                source={coverUrl(recipe.cover, 600)}
                className="aspect-square [&_img]:transition-transform [&_img]:duration-500 group-hover:[&_img]:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 flex flex-col gap-1 bg-linear-to-t from-black/75 to-transparent p-2 pt-8 text-white md:p-3 md:pt-12">
                <Text as="span" className="line-clamp-2 font-serif text-xs font-bold md:text-base">
                  {recipe.title}
                </Text>
                <span className="hidden items-center gap-3 text-xs font-semibold sm:flex">
                  <span className="flex items-center gap-1">
                    <Symbol name="cooking" fill size={14} />
                    {recipe.like_count}
                  </span>
                  <span className="flex items-center gap-1">
                    <Symbol name="chat_bubble" fill size={14} />
                    {recipe.comment_count}
                  </span>
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
      <QueryState error={error} isPending={false} />
      {hasMore ? (
        <Button variant="outline" onClick={onLoadMore}>
          Load more
        </Button>
      ) : null}
    </div>
  );
}
