import { PlanBoard } from '@/components/planner/PlanBoard';
import { Suspense } from 'react';

export default function PlanPage() {
  // The week and day live in the URL, which is only known in the browser.
  return (
    <Suspense>
      <PlanBoard />
    </Suspense>
  );
}
