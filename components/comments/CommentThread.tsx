'use client';

import { CommentItem } from '@/components/comments/CommentItem';
import { QueryState } from '@/components/layout/QueryState';
import { Button } from '@/components/ui/button';
import { useReplies } from '@/hooks/use-comments';
import type { CommentItemProps } from '@/types/social-types';
import * as React from 'react';

export function CommentThread({ comment, onReply }: CommentItemProps) {
  const [open, setOpen] = React.useState(false);
  const replies = useReplies(comment.id, open);

  return (
    <li className="flex flex-col gap-3">
      <CommentItem comment={comment} onReply={onReply} />
      {comment.reply_count ? (
        <div className="ml-11 flex flex-col items-start gap-3">
          <Button variant="link" size="sm" className="h-6 px-0" onClick={() => setOpen(!open)}>
            {open ? 'Hide replies' : `View replies (${comment.reply_count})`}
          </Button>
          {open ? (
            <>
              {replies.items.map((reply) => (
                <div key={reply.id} className="w-full">
                  <CommentItem comment={reply} />
                </div>
              ))}
              <QueryState error={replies.error} isPending={replies.isPending} />
              {replies.hasMore ? (
                <Button variant="link" size="sm" className="h-6 px-0" onClick={replies.loadMore}>
                  More replies
                </Button>
              ) : null}
            </>
          ) : null}
        </div>
      ) : null}
    </li>
  );
}
