'use client';

import { FieldError } from '@/components/layout/FieldError';
import { ShareButton } from '@/components/social/ShareButton';
import { Symbol } from '@/components/ui/symbol';
import { Text } from '@/components/ui/text';
import { useRequireSignIn, useSave } from '@/hooks/use-social';
import { plural } from '@/lib/plural';
import { adjustedCount } from '@/lib/toggle';
import { cn } from '@/lib/utils';
import type { PostActionsProps } from '@/types/social-types';
import { motion } from 'motion/react';
import Link from 'next/link';

const action = 'hover:text-primary flex cursor-pointer items-center gap-1.5 rounded-full p-2';

export function PostActions({ recipe, like }: PostActionsProps) {
  const save = useSave(recipe);
  const guard = useRequireSignIn();
  const likes = adjustedCount(recipe.like_count, like.on, recipe.liked_by_me);

  return (
    <div>
      <div className="-mx-2 flex items-center">
        <button
          type="button"
          aria-label="Like"
          aria-pressed={like.on}
          onClick={guard(like.toggle)}
          className={cn(action, like.on && 'text-primary')}>
          {/* Keyed on the state so every toggle replays the pop. */}
          <motion.span
            key={String(like.on)}
            initial={{ scale: like.on ? 0.5 : 1 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 500, damping: 12 }}>
            <Symbol name="cooking" size={28} fill={like.on} />
          </motion.span>
        </button>
        <Link
          href={`/recipe/${recipe.id}#comments`}
          aria-label={plural(recipe.comment_count, 'comment')}
          className={action}>
          <Symbol name="chat_bubble" size={26} />
        </Link>
        <ShareButton recipe={recipe} className={action} />
        <button
          type="button"
          aria-label="Save"
          aria-pressed={save.on}
          onClick={guard(save.toggle)}
          className={cn(action, 'ml-auto', save.on && 'text-primary')}>
          <Symbol name="bookmark" size={28} fill={save.on} />
        </button>
      </div>
      <Text variant="label">{plural(likes, 'like')}</Text>
      <FieldError message={like.error ?? save.error} />
    </div>
  );
}
