import { z } from 'zod';

export const commentSchema = z.object({
  body: z
    .string()
    .trim()
    .min(1, 'Write something first')
    .max(2200, 'Keep it under 2200 characters'),
});
