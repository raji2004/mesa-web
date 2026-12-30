'use client';

import { FieldError } from '@/components/layout/FieldError';
import { UserAvatar } from '@/components/layout/UserAvatar';
import { Button } from '@/components/ui/button';
import { Symbol } from '@/components/ui/symbol';
import { Text } from '@/components/ui/text';
import { useCommentLike, useDeleteComment } from '@/hooks/use-comments';
import { useRequireSignIn } from '@/hooks/use-social';
import { timeAgo } from '@/lib/dates';
import { adjustedCount } from '@/lib/toggle';
import { cn } from '@/lib/utils';
import type { CommentItemProps } from '@/types/social-types';
import Link from 'next/link';
import * as React from 'react';

const link = 'text-muted-foreground h-auto px-0 text-xs';

export function CommentItem({ comment, onReply }: CommentItemProps) {
  const { author } = comment;
  const like = useCommentLike(comment);
  const remove = useDeleteComment();
  const guard = useRequireSignIn();
  // Deleting cannot be undone, so it takes a second click.
  const [confirming, setConfirming] = React.useState(false);
  const likes = adjustedCount(comment.like_count, like.on, comment.liked_by_me);

  return (
    <div className="flex gap-3">
      <Link href={`/cook/${author.id}`} className="shrink-0">
        <UserAvatar
          name={author.display_name}
          source={author.avatar_url ?? undefined}
          className="size-8"
        />
      </Link>
      <div className="min-w-0 flex-1">
        <Text variant="small" className="break-words">
          <Link href={`/cook/${author.id}`} className="mr-2 font-bold">
            {author.display_name}
          </Link>
          {comment.body}
        </Text>
        <div className="mt-1 flex gap-4">
          <Text as="span" variant="caption">
            {timeAgo(comment.created_at)}
          </Text>
          {onReply ? (
            <Button variant="link" size="sm" className={link} onClick={() => onReply(comment)}>
              Reply
            </Button>
          ) : null}
          {comment.is_mine ? (
            <Button
              variant="link"
              size="sm"
              className={cn(link, confirming && 'text-destructive')}
              disabled={remove.isPending}
              onClick={() => (confirming ? remove.submit(comment.id) : setConfirming(true))}>
              {confirming ? 'Confirm delete' : 'Delete'}
            </Button>
          ) : null}
        </div>
        <FieldError message={like.error ?? remove.error} />
      </div>
      <button
        type="button"
        aria-label="Like comment"
        aria-pressed={like.on}
        onClick={guard(like.toggle)}
        className={cn('flex cursor-pointer flex-col items-center', like.on && 'text-primary')}>
        <Symbol name="cooking" size={18} fill={like.on} />
        <Text as="span" className="text-xs">
          {likes || null}
        </Text>
      </button>
    </div>
  );
}
