import { AppSidebar } from '@/components/layout/AppSidebar';
import { MobileNav } from '@/components/layout/MobileNav';
import { MobileTopBar } from '@/components/layout/MobileTopBar';
import { SessionGuard } from '@/components/layout/SessionGuard';
import type { ProvidersProps } from '@/types/layout-types';

export default function MainLayout({ children }: ProvidersProps) {
  return (
    <>
      <SessionGuard />
      <AppSidebar />
      <MobileTopBar />
      <div className="md:pl-20 xl:pl-60">
        <main className="mx-auto w-full max-w-6xl px-4 py-6 pb-32 md:px-6 md:pb-16">
          {children}
        </main>
      </div>
      <MobileNav />
    </>
  );
}
