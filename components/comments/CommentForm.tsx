'use client';

import { FieldError } from '@/components/layout/FieldError';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useAddComment } from '@/hooks/use-comments';
import { useFormFields } from '@/hooks/use-form-fields';
import { useRequireSignIn } from '@/hooks/use-social';
import { useValidator } from '@/hooks/use-validator';
import { commentSchema } from '@/lib/schemas/comment.schema';
import type { CommentFormProps } from '@/types/social-types';
import type * as React from 'react';

export function CommentForm({ recipeId, replyTo, onDone }: CommentFormProps) {
  const { form, setForm, setFormFields } = useFormFields({ body: '' });
  const { errors, validate } = useValidator({ store: form, schema: commentSchema });
  const add = useAddComment(recipeId, () => {
    setForm({ body: '' });
    onDone();
  });
  const guard = useRequireSignIn();

  const send = guard(() => {
    if (!validate() || add.isPending) return;
    add.submit({ body: form.body.trim(), parent_comment_id: replyTo?.id });
  });

  return (
    <form
      onSubmit={(e: React.FormEvent) => {
        e.preventDefault();
        send();
      }}>
      <div className="flex gap-2">
        <Input
          aria-label="Comment"
          aria-invalid={!!errors.body}
          placeholder={replyTo ? `Reply to ${replyTo.author.display_name}` : 'Add a comment'}
          inputSize="sm"
          value={form.body}
          onChange={(e) => setFormFields('body', e.target.value)}
        />
        <Button type="submit" size="sm" disabled={add.isPending}>
          Post
        </Button>
      </div>
      <FieldError message={errors.body ?? add.error} />
    </form>
  );
}
