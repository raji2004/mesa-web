'use client';

import { getQueryClient } from '@/lib/query-client';
import { MotionConfig } from 'motion/react';
import type { ProvidersProps } from '@/types/layout-types';
import { QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider } from 'next-themes';
import { NuqsAdapter } from 'nuqs/adapters/next/app';

export function Providers({ children }: ProvidersProps) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <NuqsAdapter>
        <QueryClientProvider client={getQueryClient()}>
          {/* Honours the system's reduce-motion setting everywhere. */}
          <MotionConfig reducedMotion="user">{children}</MotionConfig>
        </QueryClientProvider>
      </NuqsAdapter>
    </ThemeProvider>
  );
}
