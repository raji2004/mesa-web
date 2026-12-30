'use client';

import { FieldError } from '@/components/layout/FieldError';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Symbol } from '@/components/ui/symbol';
import { Text } from '@/components/ui/text';
import { useSuggestTags } from '@/hooks/use-recipes';
import type { TagsFieldProps } from '@/types/create-types';
import { useState } from 'react';
import type * as React from 'react';

export function TagsField({ value, onChange, context }: TagsFieldProps) {
  const suggest = useSuggestTags();
  const suggestions = (suggest.data?.tags ?? []).filter((tag) => !value.includes(tag));
  const [draft, setDraft] = useState('');
  const add = (tag: string) => {
    const next = tag.trim();
    if (next && !value.includes(next)) onChange([...value, next]);
  };
  const onSubmit = (event: React.SyntheticEvent) => {
    event.preventDefault();
    add(draft);
    setDraft('');
  };

  return (
    <div className="flex flex-col gap-4">
      <form onSubmit={onSubmit}>
        <Input
          inputSize="sm"
          variant="outline"
          aria-label="Add custom tag"
          placeholder="Type a tag and press Enter"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
        />
      </form>
      <div className="flex flex-wrap items-center gap-2">
        <Button
          variant="accent"
          size="sm"
          disabled={!context.title.trim() || suggest.isPending}
          onClick={() => suggest.submit({ ...context, existing_tags: value })}>
          <Symbol name="wand_stars" size={18} />
          {suggest.isPending ? 'Thinking…' : 'Suggest tags'}
        </Button>
        {suggestions.map((tag) => (
          <Button key={tag} variant="secondary" size="sm" onClick={() => add(tag)}>
            <Symbol name="add" size={16} />
            {tag}
          </Button>
        ))}
      </div>
      <FieldError message={suggest.error} />
      <Text variant="caption">{value.length} added. 5 needed to publish.</Text>
      <div className="flex flex-wrap gap-2">
        {value.map((tag) => (
          <button
            key={tag}
            type="button"
            aria-label={`Remove ${tag}`}
            onClick={() => onChange(value.filter((x) => x !== tag))}
            className="border-primary/30 bg-primary/5 text-primary flex cursor-pointer items-center gap-2 rounded-full border px-3 py-1.5 text-xs">
            #{tag.replace(/ /g, '')}
            <Symbol name="close" size={14} />
          </button>
        ))}
      </div>
    </div>
  );
}
