'use client';

import { BrandHeader } from '@/components/layout/BrandHeader';
import { FoodImage } from '@/components/layout/FoodImage';
import { Text } from '@/components/ui/text';
import type { AuthShellProps } from '@/types/auth-types';
import { motion } from 'motion/react';
import Link from 'next/link';

export function AuthShell({ title, subtitle, children }: AuthShellProps) {
  return (
    <div className="grid min-h-dvh lg:grid-cols-2">
      <div className="hidden p-4 lg:block">
        <FoodImage
          source="/images/sourdough.jpg"
          alt="Sourdough with roasted figs and burrata"
          className="size-full rounded-lg"
        />
      </div>
      <main className="flex flex-col px-6 py-4">
        <Link href="/explore" className="self-start">
          <BrandHeader className="px-0" />
        </Link>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto my-auto flex w-full max-w-sm flex-col gap-8 py-8">
          <div className="flex flex-col gap-2">
            <Text variant="headline">{title}</Text>
            <Text variant="lead">{subtitle}</Text>
          </div>
          {children}
        </motion.div>
      </main>
    </div>
  );
}
