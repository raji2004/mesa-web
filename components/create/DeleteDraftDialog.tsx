'use client';

import { FieldError } from '@/components/layout/FieldError';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription } from '@/components/ui/dialog';
import { useDeleteDraft } from '@/hooks/use-drafts';
import type { DeleteDraftDialogProps } from '@/types/draft-types';

export function DeleteDraftDialog({ draft, onClose }: DeleteDraftDialogProps) {
  const remove = useDeleteDraft();

  return (
    <Dialog open={!!draft} onOpenChange={(open) => (open ? null : onClose())}>
      <DialogContent title="Delete draft?">
        <DialogDescription>&quot;{draft?.title}&quot; will be gone for good.</DialogDescription>
        <FieldError message={remove.error} />
        <div className="flex justify-end gap-2">
          <Button variant="outline" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant="destructive"
            size="sm"
            disabled={remove.isPending}
            onClick={() => draft && remove.submit(draft.id, { onSuccess: onClose })}>
            Delete
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
