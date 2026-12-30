import { SearchResults } from '@/components/recipes/SearchResults';
import { Suspense } from 'react';

/** Draft layout: the design has no search screen. */
export default function SearchPage() {
  // The query lives in the URL, which is only known in the browser.
  return (
    <Suspense>
      <SearchResults />
    </Suspense>
  );
}
