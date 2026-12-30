'use client';

import { DeleteDraftDialog } from '@/components/create/DeleteDraftDialog';
import { DraftRow } from '@/components/create/DraftRow';
import { QueryState } from '@/components/layout/QueryState';
import { Button } from '@/components/ui/button';
import { Symbol } from '@/components/ui/symbol';
import { Text } from '@/components/ui/text';
import { useDrafts } from '@/hooks/use-drafts';
import type { DraftSummary } from '@/types/draft-types';
import Link from 'next/link';
import { useState } from 'react';

/** Draft layout: the design has no drafts screen. */
export default function DraftsPage() {
  const { data: drafts = [], error, isPending } = useDrafts();
  const [deleting, setDeleting] = useState<DraftSummary>();

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Text variant="headline" className="text-foreground text-5xl leading-tight">
            Drafts
          </Text>
          <Text variant="lead">Unfinished recipes saved from The Studio.</Text>
        </div>
        <Button asChild>
          <Link href="/create">
            <Symbol name="add" />
            Start a new recipe
          </Link>
        </Button>
      </header>
      <QueryState
        error={error}
        isPending={isPending}
        empty={drafts.length ? undefined : 'No drafts yet.'}
      />
      {drafts.map((draft) => (
        <DraftRow key={draft.id} draft={draft} onDelete={() => setDeleting(draft)} />
      ))}
      <DeleteDraftDialog draft={deleting} onClose={() => setDeleting(undefined)} />
    </div>
  );
}
