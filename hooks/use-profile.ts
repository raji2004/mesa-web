import { getMe } from '@/api/users/profile-api';
import { useApiQuery } from '@/hooks/use-api';

export const useMe = () => useApiQuery(['profile', 'me'], getMe);
