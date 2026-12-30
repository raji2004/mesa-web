'use client';

import { CommentForm } from '@/components/comments/CommentForm';
import { CommentThread } from '@/components/comments/CommentThread';
import { QueryState } from '@/components/layout/QueryState';
import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { useComments } from '@/hooks/use-comments';
import type { Comment, CommentsProps } from '@/types/social-types';
import * as React from 'react';

export function Comments({ recipeId }: CommentsProps) {
  const { items, error, isPending, hasMore, loadMore } = useComments(recipeId);
  const [replyTo, setReplyTo] = React.useState<Comment>();

  return (
    <section id="comments" className="flex scroll-mt-20 flex-col gap-4">
      <Text variant="subtitle">Comments</Text>
      {replyTo ? (
        <Button
          variant="link"
          size="sm"
          className="h-6 self-start px-0"
          onClick={() => setReplyTo(undefined)}>
          Cancel reply to {replyTo.author.display_name}
        </Button>
      ) : null}
      <CommentForm recipeId={recipeId} replyTo={replyTo} onDone={() => setReplyTo(undefined)} />
      <ul className="flex flex-col gap-5">
        {items.map((comment) => (
          <CommentThread key={comment.id} comment={comment} onReply={setReplyTo} />
        ))}
      </ul>
      <QueryState
        error={error}
        isPending={isPending}
        empty={items.length ? '' : 'No comments yet. Start the conversation.'}
      />
      {hasMore ? (
        <Button variant="outline" size="sm" onClick={loadMore}>
          Load more
        </Button>
      ) : null}
    </section>
  );
}
