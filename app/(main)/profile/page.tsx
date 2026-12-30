import { MyProfile } from '@/components/profile/MyProfile';
import { Suspense } from 'react';

export default function ProfilePage() {
  // The open tab lives in the URL, which is only known in the browser.
  return (
    <Suspense>
      <MyProfile />
    </Suspense>
  );
}
