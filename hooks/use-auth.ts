import { forgotPassword, logIn, register, logOut as revoke } from '@/api/auth/auth-api';
import { useApiMutation } from '@/hooks/use-api';
import { notifySession } from '@/lib/api/session';
import { getQueryClient } from '@/lib/query-client';
import type { ApiResult } from '@/types/api-types';
import type { Credentials, Session } from '@/types/auth-types';

function useSession(call: (body: Credentials) => Promise<ApiResult<Session>>, onDone: () => void) {
  return useApiMutation(
    async (body: Credentials) => {
      const result = await call(body);
      // Drop anything cached for whoever was here before.
      if (result.success) getQueryClient().clear();
      return result;
    },
    { onDone }
  );
}

export const useLogIn = (onDone: () => void) => useSession(logIn, onDone);

export const useRegister = (onDone: () => void) => useSession(register, onDone);

export const useForgotPassword = () => useApiMutation(forgotPassword);

export const useLogOut = (onDone: () => void) =>
  useApiMutation(async () => {
    const result = await revoke();
    // The server route clears the cookies even when the backend refuses.
    getQueryClient().clear();
    notifySession();
    onDone();
    return result;
  }, {});
