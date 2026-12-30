import { FoodImage } from '@/components/layout/FoodImage';
import { Symbol } from '@/components/ui/symbol';
import { Text } from '@/components/ui/text';
import { timeAgo } from '@/lib/dates';
import type { DraftRowProps } from '@/types/draft-types';
import Link from 'next/link';

export function DraftRow({ draft, onDelete }: DraftRowProps) {
  const edited = timeAgo(draft.updated_at);
  return (
    <div className="border-outline-variant/40 bg-card flex items-center gap-3 rounded-2xl border p-4 transition hover:-translate-y-0.5 hover:shadow-lg md:p-5">
      <Link
        href={`/create?draft=${draft.id}`}
        className="flex min-w-0 flex-1 flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
        <span className="flex min-w-0 flex-1 items-center gap-4 sm:gap-6">
          <FoodImage
            alt=""
            source={draft.cover_url ?? undefined}
            className="size-20 shrink-0 rounded-2xl md:size-32"
          />
          <span className="min-w-0">
            <Text as="span" variant="subtitle" className="block truncate">
              {draft.title}
            </Text>
            <Text as="span" variant="caption">
              Edited {edited === 'now' ? 'just now' : `${edited} ago`}
            </Text>
          </span>
        </span>
        <span className="flex shrink-0 flex-col gap-2 sm:w-48">
          <span className="flex justify-between text-xs">
            Progress
            <span className="text-primary font-bold">{draft.completion_pct}%</span>
          </span>
          <span
            role="progressbar"
            aria-label="Progress"
            aria-valuenow={draft.completion_pct}
            className="bg-surface-container-high h-2 overflow-hidden rounded-full">
            <span
              className="bg-primary block h-full rounded-full"
              style={{ width: `${draft.completion_pct}%` }}
            />
          </span>
        </span>
      </Link>
      <button
        type="button"
        aria-label={`Delete ${draft.title}`}
        onClick={onDelete}
        className="text-outline hover:text-destructive cursor-pointer rounded-full p-2">
        <Symbol name="delete" />
      </button>
    </div>
  );
}
