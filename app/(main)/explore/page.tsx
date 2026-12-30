import { Feed } from '@/components/recipes/Feed';
import { Suspense } from 'react';

export default function ExplorePage() {
  // The category lives in the URL, which is only known in the browser.
  return (
    <Suspense>
      <Feed />
    </Suspense>
  );
}
