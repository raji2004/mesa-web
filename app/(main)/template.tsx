'use client';

import type { ProvidersProps } from '@/types/layout-types';
import { motion } from 'motion/react';

/** A template remounts on every navigation, so each page eases in. */
export default function PageTransition({ children }: ProvidersProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}>
      {children}
    </motion.div>
  );
}
