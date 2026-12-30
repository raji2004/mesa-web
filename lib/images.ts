import type { MediaItem } from '@/types/api-types';

/** The cover photo at roughly the size it is shown, never the full original. */
export function coverUrl(media?: MediaItem | null, width = 800) {
  if (media?.type !== 'image') return undefined;
  return media.url.replace('/image/upload/', `/image/upload/w_${width},c_limit,f_auto,q_auto/`);
}
