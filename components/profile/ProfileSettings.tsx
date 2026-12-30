'use client';

import { FieldError } from '@/components/layout/FieldError';
import { ThemePicker } from '@/components/profile/ThemePicker';
import { Button } from '@/components/ui/button';
import { useLogOut } from '@/hooks/use-auth';
import { useRouter } from 'next/navigation';

export function ProfileSettings() {
  const router = useRouter();
  const logOut = useLogOut(() => router.replace('/explore'));

  return (
    <div className="flex w-full max-w-md flex-col items-center gap-6">
      <ThemePicker />
      <FieldError message={logOut.error} />
      <Button
        variant="outline"
        disabled={logOut.isPending}
        onClick={() => logOut.submit(undefined)}>
        Log out
      </Button>
    </div>
  );
}
