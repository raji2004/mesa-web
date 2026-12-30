import { RecipeStudio } from '@/components/create/RecipeStudio';
import { Suspense } from 'react';

export default function CreatePage() {
  // The open draft lives in the URL, which is only known in the browser.
  return (
    <Suspense>
      <RecipeStudio />
    </Suspense>
  );
}
