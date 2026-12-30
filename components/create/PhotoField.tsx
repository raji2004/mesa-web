'use client';

import { FieldError } from '@/components/layout/FieldError';
import { FoodImage } from '@/components/layout/FoodImage';
import { Symbol } from '@/components/ui/symbol';
import { Text } from '@/components/ui/text';
import { useUpload } from '@/hooks/use-upload';
import { coverUrl } from '@/lib/images';
import { MAX_PHOTOS } from '@/lib/schemas/recipe.schema';
import { cn } from '@/lib/utils';
import type { PhotosFieldProps } from '@/types/create-types';
import { useId, useState } from 'react';

export function PhotoField({ value, onChange }: PhotosFieldProps) {
  const upload = useUpload('recipe', (media) => onChange([...value, ...media]));
  const [over, setOver] = useState(false);
  const inputId = useId();
  const add = (list: FileList | null) => {
    const room = MAX_PHOTOS - value.length;
    const images = Array.from(list ?? []).filter((file) => file.type.startsWith('image/'));
    if (room > 0 && images.length && !upload.isPending) upload.submit(images.slice(0, room));
  };

  return (
    <div className="flex flex-col gap-3">
      <label
        htmlFor={inputId}
        onDragOver={(e) => {
          e.preventDefault();
          setOver(true);
        }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setOver(false);
          add(e.dataTransfer.files);
        }}
        className={cn(
          'border-outline-variant bg-background has-focus-visible:ring-ring hover:border-primary flex min-h-44 cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed p-8 text-center transition has-focus-visible:ring-2',
          over && 'border-primary bg-primary-soft/40 scale-[1.01]'
        )}>
        <input
          id={inputId}
          type="file"
          accept="image/*"
          multiple
          className="sr-only"
          onChange={(e) => {
            add(e.target.files);
            // So that choosing the same file again still counts as a change.
            e.target.value = '';
          }}
        />
        <span className="bg-primary-soft text-primary-soft-foreground flex size-14 items-center justify-center rounded-full">
          <Symbol
            name="add_a_photo"
            size={28}
            className={cn(upload.isPending && 'animate-bounce')}
          />
        </span>
        <Text as="span" className="font-serif text-xl font-bold">
          {upload.isPending ? 'Uploading…' : 'Drop photos here or browse'}
        </Text>
        <Text as="span" variant="caption">
          Up to {MAX_PHOTOS}. The first one is the cover.
        </Text>
      </label>
      <FieldError message={upload.error} />
      {value.length ? (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {value.map((photo, i) => (
            <div key={photo.url} className="relative">
              <FoodImage
                alt=""
                source={coverUrl(photo, 400)}
                className={cn('aspect-4/3 rounded-2xl', !i && 'ring-primary ring-2')}
              />
              {i ? null : (
                <span className="bg-card absolute top-2 left-2 rounded-full px-2.5 py-1 text-xs font-semibold">
                  Cover
                </span>
              )}
              <button
                type="button"
                aria-label="Remove photo"
                onClick={() => onChange(value.filter((p) => p.url !== photo.url))}
                className="bg-card/90 hover:text-destructive absolute top-2 right-2 cursor-pointer rounded-full p-1.5 transition">
                <Symbol name="close" size={16} />
              </button>
            </div>
          ))}
          {value.length < MAX_PHOTOS ? (
            <label
              htmlFor={inputId}
              className="border-outline-variant text-muted-foreground hover:border-primary hover:text-primary flex aspect-4/3 cursor-pointer flex-col items-center justify-center gap-1 rounded-2xl border border-dashed transition">
              <Symbol name="add" />
              <Text as="span" variant="caption">
                Add photo
              </Text>
            </label>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
