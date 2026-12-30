import { useApiMutation } from '@/hooks/use-api';
import { uploadPhoto } from '@/lib/api/media';
import type { ApiResult, MediaItem, UploadPurpose } from '@/types/api-types';

/** Uploads the chosen files one by one and hands their URLs to `onDone`. */
export function useUpload(purpose: UploadPurpose, onDone: (media: MediaItem[]) => void) {
  return useApiMutation(async (files: File[]): Promise<ApiResult<MediaItem[]>> => {
    const media: MediaItem[] = [];
    for (const file of files) {
      const result = await uploadPhoto(file, purpose);
      if (!result.success) return result;
      media.push(result.data);
    }
    if (media.length) onDone(media);
    return { success: true, data: media };
  });
}
