import { signUpload } from '@/api/media/media-api';
import type { ApiResult, MediaItem, UploadPurpose } from '@/types/api-types';
import axios from 'axios';
import { z } from 'zod';

const uploadedSchema = z.object({ secure_url: z.string() });

/** Sends a photo straight to Cloudinary; the API only ever sees the URL. */
export async function uploadPhoto(
  file: File,
  purpose: UploadPurpose
): Promise<ApiResult<MediaItem>> {
  const signed = await signUpload(purpose);
  if (!signed.success) return signed;
  const { upload_url, ...fields } = signed.data;

  const form = new FormData();
  Object.entries(fields).forEach(([key, value]) => form.append(key, value));
  form.append('file', file);

  const { data, status } = await axios.post(upload_url, form, { validateStatus: () => true });
  const uploaded = uploadedSchema.safeParse(data);
  return uploaded.success
    ? { success: true, data: { type: 'image', url: uploaded.data.secure_url } }
    : { success: false, error: data?.error?.message ?? `Upload failed (${status})` };
}
