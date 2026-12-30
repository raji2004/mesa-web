import { request } from '@/lib/api/client';
import type { Me } from '@/types/profile-types';

export function getMe() {
  return request<Me>('/me');
}
